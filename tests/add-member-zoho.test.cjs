const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

test('People Add Member automatically enables Zoho sign-in (canSignIn: true) with clear no-email message', () => {
  const ui = fs.readFileSync(path.join(__dirname, '../src/native/hooks/useScreenUI.jsx'), 'utf8')
  const start = ui.indexOf("if (screen === 'people-new' && (id === 'nesave'")
  const end = ui.indexOf("if (screen === 'people-detail' && key === 'people-detail-209')")
  assert.ok(start > 0 && end > start)
  const block = ui.slice(start, end)

  assert.match(block, /canSignIn:\s*true/)
  assert.match(block, /\^\[\\s@\]\+@clearenergy\\\.ai\$|\^\[\^\\s@\]\+@clearenergy\\\.ai\$/i)
  assert.match(block, /Grid access is enabled for Zoho sign-in\. No invitation email was sent\./)
  assert.doesNotMatch(block, /password\s*:/i)
})

test('Users & Permissions enables Zoho sign-in via provisionZoho for unprovisioned employees', () => {
  const api = fs.readFileSync(path.join(__dirname, '../src/lib/userRoleApi.js'), 'utf8')
  const hook = fs.readFileSync(path.join(__dirname, '../src/hooks/useUserRoleManagement.js'), 'utf8')
  const roleMgmt = fs.readFileSync(path.join(__dirname, '../src/native/RoleManagement.jsx'), 'utf8')
  const profile = fs.readFileSync(path.join(__dirname, '../src/native/screens/PeopleProfilePage.jsx'), 'utf8')

  assert.match(api, /provision-zoho/)
  assert.match(hook, /!row\.userId/)
  assert.match(hook, /userRoleApi\.provisionZoho\(row\.employeeId\)/)
  assert.match(hook, /const provisionZoho = useCallback/)
  assert.match(roleMgmt, /initialValues:\s*\{\s*canSignIn:\s*true\s*\}/)
  assert.match(roleMgmt, /canSignIn:\s*true/)
  assert.match(roleMgmt, /Enable Zoho/)
  assert.match(profile, /Enable Zoho sign-in/)
})
