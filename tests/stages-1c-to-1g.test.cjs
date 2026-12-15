const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')

test('apiCache deduplicates in-flight requests, caches by user/org scope, never caches errors, and isolates scopes', async () => {
  const { cachedGet, clearApiCache, getCacheStats, setCacheScope } = await import('../src/lib/apiCache.js')
  clearApiCache()
  setCacheScope({ id: 'u1', organizationId: 'org1', roleCode: 'Admin' })

  let calls = 0
  const fetcher = () => new Promise((resolve) => setTimeout(() => { calls += 1; resolve({ ok: calls }) }, 15))
  const [a, b] = await Promise.all([cachedGet('/tasks', fetcher), cachedGet('/tasks', fetcher)])
  assert.equal(calls, 1)
  assert.deepEqual(a, { ok: 1 })
  assert.deepEqual(b, { ok: 1 })

  const cached = await cachedGet('/tasks', fetcher)
  assert.equal(calls, 1)
  assert.deepEqual(cached, { ok: 1 })

  // Switching user/org scope clears cache and isolates data
  setCacheScope({ id: 'u2', organizationId: 'org2', roleCode: 'Member' })
  assert.equal(getCacheStats().entries, 0)
  const otherUser = await cachedGet('/tasks', fetcher)
  assert.equal(calls, 2)
  assert.deepEqual(otherUser, { ok: 2 })

  // Changing modulePermissions while keeping same user/org/roleCode also clears cache
  setCacheScope({
    id: 'u2',
    organizationId: 'org2',
    roleCode: 'Member',
    modulePermissions: [{ moduleCode: 'tasks', actions: ['read'], scope: 'own' }],
  })
  assert.equal(getCacheStats().entries, 0)

  // Errors are never cached
  let errCalls = 0
  await assert.rejects(
    cachedGet('/leads', async () => { errCalls += 1; throw new Error('boom') }),
    /boom/,
  )
  await assert.rejects(
    cachedGet('/leads', async () => { errCalls += 1; throw new Error('boom') }),
    /boom/,
  )
  assert.equal(errCalls, 2)

  clearApiCache()
  setCacheScope(null)
})

test('apiCache invalidation prefixes cover task, lead, master, and role mutations without invalidating previews', async () => {
  const { invalidationPrefixesForMutation, invalidateApiCache, cachedGet, clearApiCache, setCacheScope } = await import('../src/lib/apiCache.js')
  assert.deepEqual(invalidationPrefixesForMutation('/leads/estimate-preview'), [])
  assert.ok(invalidationPrefixesForMutation('/tasks/123/complete').includes('/tasks'))
  assert.ok(invalidationPrefixesForMutation('/tasks/123/complete').includes('/today'))
  assert.ok(invalidationPrefixesForMutation('/leads/123/stage').includes('/leads'))
  assert.ok(invalidationPrefixesForMutation('/masters/fuels').includes('/leads/form-options'))

  clearApiCache()
  setCacheScope({ id: 'u1', organizationId: 'org1', roleCode: 'Admin' })
  let calls = 0
  await cachedGet('/tasks', async () => ({ v: ++calls }))
  await cachedGet('/today', async () => ({ v: ++calls }))
  invalidateApiCache(invalidationPrefixesForMutation('/tasks/1/status'))
  const nextTasks = await cachedGet('/tasks', async () => ({ v: ++calls }))
  assert.equal(nextTasks.v, 3)
  clearApiCache()
  setCacheScope(null)
})

test('AuthGate skips /auth/me on /login when no CSRF token exists', () => {
  const src = fs.readFileSync(path.join(root, 'src/components/AuthGate.jsx'), 'utf8')
  assert.match(src, /if\s*\(isLogin\s*&&\s*!getCsrfToken\(\)\)/)
})

test('officesApi avoids N+1 office and employee queries', () => {
  const src = fs.readFileSync(path.join(root, 'src/lib/officesApi.js'), 'utf8')
  assert.match(src, /async list\(\)\s*\{\s*return listAll\('\/offices'\)\s*\}/)
  assert.doesNotMatch(src, /\/employees\?officeId=/)
})
