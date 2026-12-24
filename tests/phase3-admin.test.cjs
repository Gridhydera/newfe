const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const root = path.resolve(__dirname, '..')

test('Phase 3: Priority parameters preserve basis during refresh, invalidate leads/priority caches, and notify leadsEpoch', async () => {
  const hook = fs.readFileSync(path.join(root, 'src/native/hooks/usePriorityManagement.js'), 'utf8')
  assert.match(hook, /if \(!basisRef\.current\) setLoading\(true\)/)
  assert.match(hook, /onMutate\?\.\(\['leads'\]\)/)

  const mod = await import(pathToFileURL(path.join(root, 'src/lib/apiCache.js')).href)
  const prefixes = mod.invalidationPrefixesForMutation('/price-bases/pb1/recalculate')
  assert.ok(prefixes.includes('/leads'))
  assert.ok(prefixes.includes('/leads/form-options'))
  assert.ok(prefixes.includes('/today'))
  assert.ok(prefixes.includes('/dashboard'))
})

test('Phase 3: Masters reloads only mutated master type instead of all 8 endpoints', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/screens/MastersScreen.jsx'), 'utf8')
  assert.match(src, /const reloadMasterType = useCallback/)
  assert.match(src, /await reloadMasterType\(type\)/)
  assert.match(src, /await reloadMasterType\(editor\.key\)/)
})

test('Phase 3: Users & Permissions reuses role.permissions from /roles and Offices loads employees in parallel', () => {
  const rolesHook = fs.readFileSync(path.join(root, 'src/hooks/useUserRoleManagement.js'), 'utf8')
  assert.match(rolesHook, /Array\.isArray\(role\.permissions\) \? role\.permissions : await userRoleApi\.rolePermissions\(role\.id\)/)
  assert.match(rolesHook, /if \(!hasLoadedRef\.current\) setLoading\(true\)/)

  const officesApi = fs.readFileSync(path.join(root, 'src/lib/officesApi.js'), 'utf8')
  assert.match(officesApi, /listEmployees\(\)/)

  const officesScreen = fs.readFileSync(path.join(root, 'src/native/screens/SettingsOfficesScreen.jsx'), 'utf8')
  assert.match(officesScreen, /officesApi\.listEmployees\(\)/)
  assert.match(officesScreen, /data-v4="reporting-timings:offices"/)
})
