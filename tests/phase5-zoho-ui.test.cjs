const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8')

test('Phase 5: Login page implements V102 Zoho-only OAuth UI and refusal messages', () => {
  const login = read('src/pages/login.jsx')
  const authCss = read('src/styles/auth.css')
  const authGate = read('src/components/AuthGate.jsx')
  const api = read('src/lib/api.js')

  assert.match(login, /Sign in with Zoho/)
  assert.equal(login.includes('type="password"'), false)
  assert.equal(login.includes('or use workspace credentials'), false)
  assert.match(login, /case 'not_added':/)
  assert.match(login, /case 'wrong_domain':/)
  assert.match(login, /case 'turned_off':/)
  assert.match(login, /case 'unverified':/)
  assert.match(login, /case 'idle':/)
  assert.match(authCss, /@media\(max-width:860px\)/)
  assert.match(authCss, /@media\(max-width:480px\)/)
  assert.match(authGate, /bootstrapCsrf/)
  assert.equal(authGate.includes('authApi.login'), false)
  assert.match(api, /\/auth\/zoho\?/)
  assert.match(api, /\/auth\/config/)
})

test('Phase 5: Admin Sign-in settings panel, Zoho-only Add people modal, and user-only Admin visibility work together', () => {
  const panel = read('src/native/SignInSettingsPanel.jsx')
  const settings = read('src/native/screens/SettingsGeneralScreen.jsx')
  const roleMgmt = read('src/native/RoleManagement.jsx')
  const profile = read('src/native/screens/PeopleProfilePage.jsx')
  const peopleData = require('../src/native/lib/peopleData.cjs')
  const crmRecords = require('../src/native/lib/crmRecords.cjs')

  assert.match(panel, /\/settings\/signin/)
  assert.match(panel, /Allowed email domains/)
  assert.match(panel, /Web inactivity timeout \(minutes\)/)
  assert.match(panel, /clearenergy\.ai/)
  assert.match(settings, /<SignInSettingsPanel \/>/)
  assert.match(roleMgmt, /Zoho email · used to sign in/)
  assert.equal(roleMgmt.includes('Initial password'), false)
  assert.match(profile, /isUserOnly/)

  const adminUserOnly = {
    id: 'u-admin',
    userId: 'u-admin',
    employeeId: null,
    isUserOnly: true,
    hasEmployeeRecord: false,
    fullName: 'Grid Administrator',
    workEmail: 'test@clearenergy.ai',
    roleCode: 'Admin',
    roleId: 'r-admin',
    active: true,
  }
  const entries = peopleData.enrichEmployees({
    employees: [adminUserOnly],
    roles: [{ id: 'r-admin', code: 'Admin', name: 'Admin' }],
  })
  assert.equal(entries.length, 1)
  assert.equal(entries[0].role.name, 'Admin')
  assert.equal(entries[0].contact.email, 'test@clearenergy.ai')
  assert.equal(entries[0].attendance.label, 'Active')
  assert.equal(entries[0].attendance.subLabel, 'Account only')
  assert.equal(peopleData.filterAndSortEmployees(entries, { search: 'test@clearenergy.ai', role: 'Admin' }).length, 1)
  assert.equal(crmRecords.reportingManagers([adminUserOnly]).length, 0)

  // People table/card/profile/users UI must surface email text to distinguish Admin rows
  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /entry\.designation \|\| entry\.contact\.email/)
  assert.match(profile, /contacts\.email/)
  assert.match(roleMgmt, /row\.email/)

  // Paired employee with only `email` populated (stale/empty `workEmail`) still matches email search
  const emailOnlyEntry = peopleData.enrichEmployees({
    employees: [{ id: 'e-1', fullName: 'Administrator', workEmail: '', email: 'test@clearenergy.ai', roleId: 'r-admin', active: true }],
    roles: [{ id: 'r-admin', code: 'Admin', name: 'Admin' }],
  })
  assert.equal(emailOnlyEntry[0].contact.email, 'test@clearenergy.ai')
  assert.equal(peopleData.filterAndSortEmployees(emailOnlyEntry, { search: 'test@clearenergy.ai' }).length, 1)
})
