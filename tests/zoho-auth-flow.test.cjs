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
  const localRequire = (name) => name === 'next/head' ? { __esModule: true, default: () => null } : name === '../lib/api' ? { authApi: { zohoSignInUrl: () => '/api/v1/auth/zoho?returnTo=%2Ftoday' } } : require(name)
  vm.runInNewContext('(function(require,module,exports){' + output.code + '\n})', {})(localRequire, module, module.exports)
  return module.exports
}

test('Post-login destinations allow only local routes and default to Today', async () => {
  const { safeNext } = await import('../src/lib/authFlow.js')
  assert.equal(safeNext('/people?tab=cards'), '/people?tab=cards')
  for (const value of [undefined, '', 'https://attacker.invalid', '//attacker.invalid', '/\\attacker.invalid', '/login?next=/people', '/\n/attacker.invalid', ['//attacker.invalid']]) assert.equal(safeNext(value), '/today')
})

test('Hybrid login renders V102 Zoho button alongside password login; unavailable mode remains accessible', () => {
  const { default: Login } = loginModule()
  const html = renderToStaticMarkup(React.createElement(Login, { authConfig: { authMode: 'hybrid', zohoConfigured: true, allowedDomains: ['clearenergy.ai'] } }))
  assert.match(html, /Sign in with Zoho/)
  assert.match(html, /\/api\/v1\/auth\/zoho\?returnTo=%2Ftoday/)
  assert.match(html, /type="password"/)
  assert.match(html, /autocomplete="username"/i)
  assert.match(html, /grid-zoho-mark/)
  const unavailable = renderToStaticMarkup(React.createElement(Login, { authConfig: { authMode: 'hybrid', zohoConfigured: false } }))
  assert.match(unavailable, /aria-disabled="true"/)
  assert.match(unavailable, /type="password"/)
})

test('Cancelled, expired, refused and unknown-account login feedback is rendered without unsafe HTML', () => {
  const { default: Login, zohoSignInMessage } = loginModule()
  for (const reason of ['cancelled', 'expired', 'failed', 'not_added', 'turned_off', 'wrong_domain', 'unverified']) {
    assert.ok(zohoSignInMessage(reason, '', 'clearenergy.ai'))
    const html = renderToStaticMarkup(React.createElement(Login, { authConfig: { authMode: 'hybrid', zohoConfigured: true }, zohoQuery: { error: reason, email: '<script>secret</script>' } }))
    assert.match(html, /role="alert"/)
    assert.equal(html.includes('<script>secret</script>'), false)
  }
})

test('Existing auth API supports password login, OAuth CSRF bootstrap, session identity and logout without exposing tokens', async (t) => {
  const originalFetch = global.fetch, originalWindow = global.window
  const storage = new Map(), calls = []
  global.window = { location: { hostname: 'localhost' }, localStorage: { getItem: (key) => storage.get(key) || null, setItem: (key, value) => storage.set(key, value), removeItem: (key) => storage.delete(key) } }
  t.after(() => { global.fetch = originalFetch; if (originalWindow === undefined) delete global.window; else global.window = originalWindow })
  const user = { id: 'user-1', organizationId: 'org-1', roleCode: 'Member', modulePermissions: [{ moduleCode: 'people', actions: ['read'], scope: 'own' }] }
  global.fetch = async (url, init) => {
    calls.push({ url: String(url), init })
    if (String(url).endsWith('/auth/login')) return Response.json({ data: { user, csrfToken: 'csrf-password' } })
    if (String(url).includes('/auth/me')) return Response.json({ data: { ...user, csrfToken: 'csrf-oauth-bootstrap' } })
    if (String(url).endsWith('/auth/logout')) return Response.json({ data: { loggedOut: true } })
    throw new Error('Unexpected request')
  }
  const { authApi, getCsrfToken, saveCsrfToken } = await import('../src/lib/api.js')
  saveCsrfToken(null)
  assert.equal((await authApi.login('emp@clearenergy.ai', 'password-fixture')).id, user.id)
  assert.equal(getCsrfToken(), 'csrf-password')
  saveCsrfToken(null) // OAuth returns with HttpOnly session; JS bootstraps only CSRF.
  const current = await authApi.me({ bootstrapCsrf: true })
  assert.equal(current.id, user.id)
  assert.deepEqual(current.modulePermissions, user.modulePermissions)
  assert.equal(getCsrfToken(), 'csrf-oauth-bootstrap')
  assert.match(calls[1].url, /bootstrapCsrf=1/)
  assert.ok(calls.every(({ init }) => init.credentials === 'include'))
  assert.match(authApi.zohoSignInUrl(), /\/auth\/zoho\?/)
  await authApi.logout()
  assert.equal(calls[2].init.headers.get('x-csrf-token'), 'csrf-oauth-bootstrap')
  assert.equal(getCsrfToken(), null)
  assert.equal(storage.has('grid.csrfToken'), false)
})
