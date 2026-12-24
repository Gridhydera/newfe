const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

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
  assert.match(src, /if\s*\(isLogin\s*&&\s*!getCsrfToken\(\)/)
})

test('officesApi avoids N+1 office and employee queries', () => {
  const src = fs.readFileSync(path.join(root, 'src/lib/officesApi.js'), 'utf8')
  assert.match(src, /async list\(\)\s*\{\s*return listAll\('\/offices'\)\s*\}/)
  assert.doesNotMatch(src, /\/employees\?officeId=/)
})

test('PersistentSidebar destructures router for prefetch and LeadsScreen does not duplicate LeadsContent', () => {
  const sidebar = fs.readFileSync(path.join(root, 'src/native/PersistentSidebar.jsx'), 'utf8')
  assert.match(sidebar, /const\s*\{[^}]*\brouter\b[^}]*\}\s*=\s*useNativeShell\(\)/)
  const leads = fs.readFileSync(path.join(root, 'src/native/screens/LeadsScreen.jsx'), 'utf8')
  const matches = leads.match(/data-native-key="leads-147"/g) || []
  assert.equal(matches.length, 1, 'LeadsScreen should render leads-147 only inside LeadsContent')
})

test('apiCache excludes inventory and item-requests and bounds stale SWR age', async () => {
  const mod = await import(pathToFileURL(path.join(root, 'src/lib/apiCache.js')).href)
  assert.equal(mod.getCachePolicy('/inventory/stock'), null)
  assert.equal(mod.getCachePolicy('/inventory/summary'), null)
  assert.equal(mod.getCachePolicy('/item-requests'), null)
  const src = fs.readFileSync(path.join(root, 'src/lib/apiCache.js'), 'utf8')
  assert.match(src, /maxStaleMs/)
})

test('FieldActivity sidebar data-tab links route via navRoute and never trigger generic creation modal', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(src, /const navRoute = d\.v4 \|\| d\.v4tab \|\| d\.v101go \|\| d\.pfopen \|\| d\.go \|\| dbOrTdTarget \|\| \(\(module === 'field-activity' \|\| inSidebar\) \? d\.tab : ''\)/)
  assert.match(src, /if \(!inSidebar && \/new\|add\|attach\|invite\|remind\|check\.in\|check\.out\|approve\|assign\|schedule\/i\.test\(text\)\)/)
})

test('Tasks List count keys tasks-list-281 and tasks-list-282 use live taskRows and tasks length', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(src, /key === 'task-filters-281' \|\| key === 'tasks-list-281'/)
  assert.match(src, /key === 'task-filters-282' \|\| key === 'tasks-list-282'/)
})

test('One Data Store V6: apiCache invalidates bidirectionally between tasks, leads, and follow-ups', async () => {
  const mod = await import(pathToFileURL(path.join(root, 'src/lib/apiCache.js')).href)
  const taskInvalidations = mod.invalidationPrefixesForMutation('/tasks/t1/complete')
  assert.ok(taskInvalidations.includes('/leads'), 'task mutation should invalidate /leads')
  assert.ok(taskInvalidations.includes('/follow-ups'), 'task mutation should invalidate /follow-ups')
  assert.ok(taskInvalidations.includes('/today'), 'task mutation should invalidate /today')
  assert.ok(taskInvalidations.includes('/dashboard'), 'task mutation should invalidate /dashboard')

  const leadInvalidations = mod.invalidationPrefixesForMutation('/leads/l1/owner')
  assert.ok(leadInvalidations.includes('/tasks'), 'lead mutation should invalidate /tasks')
  assert.ok(leadInvalidations.includes('/follow-ups'), 'lead mutation should invalidate /follow-ups')
  assert.ok(leadInvalidations.includes('/today'), 'lead mutation should invalidate /today')
  assert.ok(leadInvalidations.includes('/dashboard'), 'lead mutation should invalidate /dashboard')

  const leadHook = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  const taskHook = fs.readFileSync(path.join(root, 'src/native/hooks/useTaskManagement.js'), 'utf8')
  assert.match(leadHook, /onMutate\?\.\(\['leads', 'tasks'\]\)/)
  assert.match(taskHook, /onMutate\?\.\(\['tasks', 'leads'\]\)/)
})

test('PersistentSidebar mounts once in AppShell and SharedShell omits duplicate aside', () => {
  const nativeScreen = fs.readFileSync(path.join(root, 'src/native/NativeScreen.jsx'), 'utf8')
  const sharedShell = fs.readFileSync(path.join(root, 'src/native/SharedShell.jsx'), 'utf8')
  const css = fs.readFileSync(path.join(root, 'src/native/native.css'), 'utf8')
  assert.match(nativeScreen, /<PersistentSidebar\s+name=\{name\}\s*\/>/)
  assert.equal(/<aside\b/.test(sharedShell), false, 'SharedShell must not render a duplicate <aside>')
  assert.match(css, /\.native-app-frame/)
  assert.match(css, /\.native-persistent-side/)
})

test('useLeadManagement loads form-options in parallel without options dependency loop', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  assert.match(src, /const \[response, employeeResponse, stateResponse, outcomeResponse, nextStepResponse, fieldPolicyResponse\] = await Promise\.all\(\[\s*apiRequest\(`\/leads\/form-options/)
  assert.match(src, /const optionsRef = useRef\(null\)/)
  assert.match(src, /const needDetailMasters = screen === 'lead-detail'/)
})

test('Phase 1D: Leads segment shell persists, Retail/TEaaS KPIs & counts are bound, Tasks loading is single, and top header is standardized', () => {
  const nativeScreen = fs.readFileSync(path.join(root, 'src/native/NativeScreen.jsx'), 'utf8')
  assert.match(nativeScreen, /LEAD_LIST_SCREENS\.has\(name\)\s*\?\s*'leads-segment-shell'/)

  const leadHook = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  assert.match(leadHook, /segmentCacheRef/)
  assert.match(leadHook, /if\s*\(segmentChanged\)\s*\{\s*setLeads\(\[\]\)/)

  const uiHook = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(uiHook, /retailKpiMap/)
  assert.match(uiHook, /teaasKpiMap/)
  assert.match(uiHook, /2877\|3799/)
  assert.match(uiHook, /column === 'todo' \? <div className="muted">Loading tasks…<\/div> : null/)
  assert.match(uiHook, /support\.task\.loading && !support\.task\.tasks\.length \? 'Loading tasks…' : String\(taskRows\.length\)/)

  const css = fs.readFileSync(path.join(root, 'src/native/native.css'), 'utf8')
  assert.match(css, /\.native-outer \.topbar[\s\S]*height:48px/)
})
