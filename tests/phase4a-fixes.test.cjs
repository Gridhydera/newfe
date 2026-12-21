const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8')

test('Phase 4A: Add people modal prevents Admin autofill and filters active managers/lookups', () => {
  const dialog = read('src/native/NativeDialog.jsx')
  const roleMgmt = read('src/native/RoleManagement.jsx')

  assert.match(dialog, /<form onSubmit=\{submit\} autoComplete=\{dialog\.autoComplete \|\| 'off'\}>/)
  assert.match(dialog, /field\.type === 'password' \? 'new-password' : field\.type === 'email' \? 'off' : undefined/)

  assert.match(roleMgmt, /key: 'workEmail'.*autoComplete: 'off'/)
  assert.equal(roleMgmt.includes("key: 'password'"), false)
  assert.match(roleMgmt, /!person\.employeeId \|\| person\.isUserOnly \|\| person\.employeeActive === false/)
  assert.match(roleMgmt, /data\.employeeLookups\.departments\.filter\(\(item\) => item\.active !== false\)/)
  assert.match(roleMgmt, /data\.employeeLookups\.designations\.filter\(\(item\) => item\.active !== false\)/)
  assert.match(roleMgmt, /data\.employeeLookups\.employmentTypes\.filter\(\(item\) => item\.active !== false\)/)

  // Simulate dynamic manager list when a new eligible manager is added
  const users = [
    { employeeId: 'emp-admin', fullName: 'Administrator', employeeActive: true },
    { employeeId: 'emp-gaurav', fullName: 'Gaurav Test Manager', employeeActive: true },
    { employeeId: 'emp-inactive', fullName: 'Inactive User', employeeActive: false },
    { employeeId: null, fullName: 'Unlinked Account', employeeActive: true },
  ]
  const reportsToOptions = users
    .filter((person) => person.employeeId && person.employeeActive !== false)
    .map((person) => ({ value: person.employeeId, label: person.fullName }))
  assert.deepEqual(reportsToOptions, [
    { value: 'emp-admin', label: 'Administrator' },
    { value: 'emp-gaurav', label: 'Gaurav Test Manager' },
  ])
})

test('Phase 4A: Global search modal, Users search, Masters reverse-matrix search, and /attendance cache are wired', () => {
  const globalSearch = read('src/native/GlobalSearchPanel.jsx')
  const shell = read('src/native/SharedShell.jsx')
  const screenUi = read('src/native/hooks/useScreenUI.jsx')
  const masters = read('src/native/screens/MastersScreen.jsx')
  const roleMgmt = read('src/native/RoleManagement.jsx')
  const apiCache = read('src/lib/apiCache.js')

  assert.match(globalSearch, /apiRequest\(`\/search\?q=\$\{encodeURIComponent\(trimmed\)\}&page=1&pageSize=25`\)/)
  assert.match(globalSearch, /if \(kind === 'leads'\) return `\/lead\/\$\{encodeURIComponent\(row\.id\)\}`/)
  assert.match(globalSearch, /if \(kind === 'tasks'\) return `\/task\/\$\{encodeURIComponent\(row\.id\)\}`/)
  assert.match(globalSearch, /if \(kind === 'employees'\) return `\/people\/\$\{encodeURIComponent\(row\.id\)\}`/)
  assert.match(shell, /Dialog\(\{ kind: 'search', title: 'Search CRM' \}\)/)
  assert.match(screenUi, /if \(e\.className === 'cmdk' \|\| e\.className === 'gsearch'\)/)
  assert.match(masters, /key === 'masters-4018'[\s\S]*matches\(row\)/)
  assert.match(masters, /data-native-key="masters-168"[\s\S]*ui\.activate\("masters-168", event\)/)
  assert.match(roleMgmt, /aria-label="Search users"/)
  assert.match(apiCache, /clean === '\/attendance' \|\| clean\.startsWith\('\/attendance\/'\)/)
})
