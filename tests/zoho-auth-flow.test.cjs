const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const root = path.resolve(__dirname, '..')

function loginModule() {
  const bundle = require('next/dist/compiled/babel/bundle')
  const preset = bundle.presetReact()
  const plugin = bundle.pluginTransformModulesCommonjs()
  const output = bundle.core().transformSync(fs.readFileSync(path.join(root, 'src/pages/login.jsx'), 'utf8'), {
    filename: 'login.jsx', babelrc: false, configFile: false,
    presets: [[preset.default || preset, { runtime: 'automatic' }]], plugins: [plugin.default || plugin],
  })
  const module = { exports: {} }
  const localRequire = (name) =>
    name === 'next/head'
      ? { __esModule: true, default: () => null }
      : name === '../lib/api'
        ? { authApi: { zohoSignInUrl: (next = '/today') => `/api/v1/auth/zoho?returnTo=${encodeURIComponent(next)}` } }
        : name === '../lib/authFlow'
          ? { safeNext: (value, fallback = '/today') => (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && value !== '/login' ? value : fallback) }
          : name === '../components/PasswordLoginForm'
            ? { __esModule: true, default: () => null }
            : require(name)
  vm.runInNewContext('(function(require,module,exports){' + output.code + '\n})', {})(localRequire, module, module.exports)
  return module.exports
}

test('Post-login destinations allow only local routes and default to Today', async () => {
  const { safeNext } = await import('../src/lib/authFlow.js')
  assert.equal(safeNext('/people?tab=cards'), '/people?tab=cards')
  for (const value of [undefined, '', 'https://attacker.invalid', '//attacker.invalid', '/\\attacker.invalid', '/login?next=/people', '/\n/attacker.invalid', ['//attacker.invalid']]) assert.equal(safeNext(value), '/today')
})

test('Zoho-only login renders V102 Zoho button without password form and preserves safe returnTo', () => {
  const { default: Login } = loginModule()
  const html = renderToStaticMarkup(React.createElement(Login, { authConfig: { authMode: 'hybrid', zohoConfigured: true, allowedDomains: ['clearenergy.ai'] }, zohoQuery: { next: '/people' } }))
  assert.match(html, /Sign in with Zoho/)
  assert.match(html, /\/api\/v1\/auth\/zoho\?returnTo=%2Fpeople/)
  assert.equal(html.includes('type="password"'), false)
  assert.equal(html.includes('or use workspace credentials'), false)
  assert.match(html, /grid-zoho-mark/)
  const unavailable = renderToStaticMarkup(React.createElement(Login, { authConfig: { authMode: 'zoho_only', zohoConfigured: false } }))
  assert.match(unavailable, /aria-disabled="true"/)
  assert.equal(unavailable.includes('type="password"'), false)
  assert.match(unavailable, /currently unavailable/i)
})

test('Cancelled, expired, refused and unknown-account login feedback is rendered without unsafe HTML', () => {
  const { default: Login, zohoSignInMessage } = loginModule()
  for (const reason of ['cancelled', 'expired', 'failed', 'not_added', 'turned_off', 'wrong_domain', 'unverified']) {
    assert.ok(zohoSignInMessage(reason, '', 'clearenergy.ai'))
    const html = renderToStaticMarkup(React.createElement(Login, { authConfig: { authMode: 'zoho_only', zohoConfigured: true }, zohoQuery: { error: reason, email: '<script>secret</script>' } }))
    assert.match(html, /role="alert"/)
    assert.equal(html.includes('<script>secret</script>'), false)
  }
})

test('Auth API disables password login while keeping OAuth CSRF bootstrap, session identity, and logout intact', async (t) => {
  const originalFetch = global.fetch, originalWindow = global.window
  const storage = new Map(), calls = []
  global.window = { location: { hostname: 'localhost' }, localStorage: { getItem: (key) => storage.get(key) || null, setItem: (key, value) => storage.set(key, value), removeItem: (key) => storage.delete(key) } }
  t.after(() => { global.fetch = originalFetch; if (originalWindow === undefined) delete global.window; else global.window = originalWindow })
  const user = { id: 'user-1', organizationId: 'org-1', roleCode: 'Member', modulePermissions: [{ moduleCode: 'people', actions: ['read'], scope: 'own' }] }
  global.fetch = async (url, init) => {
    calls.push({ url: String(url), init })
    if (String(url).includes('/auth/me')) return Response.json({ data: { ...user, csrfToken: 'csrf-oauth-bootstrap' } })
    if (String(url).endsWith('/auth/logout')) return Response.json({ data: { loggedOut: true } })
    throw new Error('Unexpected request')
  }
  const { authApi, getCsrfToken, saveCsrfToken } = await import('../src/lib/api.js')
  saveCsrfToken(null)
  await assert.rejects(() => authApi.login('emp@clearenergy.ai', 'password-fixture'), /zoho/i)
  assert.equal(calls.length, 0)
  const current = await authApi.me({ bootstrapCsrf: true })
  assert.equal(current.id, user.id)
  assert.deepEqual(current.modulePermissions, user.modulePermissions)
  assert.equal(getCsrfToken(), 'csrf-oauth-bootstrap')
  assert.match(calls[0].url, /bootstrapCsrf=1/)
  assert.ok(calls.every(({ init }) => init.credentials === 'include'))
  assert.match(authApi.zohoSignInUrl(), /\/auth\/zoho\?/)
  await authApi.logout()
  assert.equal(calls[1].init.headers.get('x-csrf-token'), 'csrf-oauth-bootstrap')
  assert.equal(getCsrfToken(), null)
  assert.equal(storage.has('grid.csrfToken'), false)
})
