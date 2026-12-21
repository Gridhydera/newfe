const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const peopleDelete = require('../src/native/lib/peopleDelete.cjs')

test('canDeletePerson allows Admin only and always blocks protected Admin and self', () => {
  const admin = { id: 'u-admin', employeeId: 'e-admin', roleCode: 'Admin' }
  const member = { id: 'u-member', employeeId: 'e-member', roleCode: 'Member' }
  const target = { id: 'e-target', userId: 'u-target', workEmail: 'target@clearenergy.ai' }
  const protectedRow = { id: 'e-protected', userId: 'u-protected', workEmail: 'TEST@CLEARENERGY.AI' }
  const selfRow = { id: 'e-admin', userId: 'u-admin', workEmail: 'admin2@clearenergy.ai' }

  assert.equal(peopleDelete.canDeletePerson(admin, target), true)
  assert.equal(peopleDelete.canDeletePerson(member, target), false)
  assert.equal(peopleDelete.canDeletePerson(null, target), false)
  assert.equal(peopleDelete.canDeletePerson(admin, protectedRow), false)
  assert.equal(peopleDelete.canDeletePerson(admin, selfRow), false)
})

test('formatDependencyItems returns only non-zero dependency entries with readable labels', () => {
  const items = peopleDelete.formatDependencyItems({
    tasks: 5,
    leads: 2,
    visits: 0,
    reportingManagerOfProtectedAdmin: true,
    auditEventsAsActor: 10,
  })
  assert.deepEqual(items, [
    { key: 'reportingManagerOfProtectedAdmin', label: 'Protected Admin reporting manager link', count: 1 },
    { key: 'tasks', label: 'Tasks', count: 5 },
    { key: 'leads', label: 'Leads', count: 2 },
    { key: 'auditEventsAsActor', label: 'Audit events (as actor)', count: 10 },
  ])
})

test('DeletePersonDialog and People UI wire required warning, DELETE typing, and refresh hooks', () => {
  const dialog = fs.readFileSync(path.join(__dirname, '../src/native/components/DeletePersonDialog.jsx'), 'utf8')
  const profile = fs.readFileSync(path.join(__dirname, '../src/native/screens/PeopleProfilePage.jsx'), 'utf8')
  const workspace = fs.readFileSync(path.join(__dirname, '../src/native/screens/PeopleWorkspace.jsx'), 'utf8')
  const hook = fs.readFileSync(path.join(__dirname, '../src/native/hooks/useScreenUI.jsx'), 'utf8')

  assert.match(dialog, /This action is permanent and cannot be undone\./)
  assert.match(dialog, /delete-check/)
  assert.match(dialog, /\/permanent/)
  assert.match(dialog, /confirmText === DELETE_CONFIRMATION_WORD/)
  assert.match(dialog, /canForceDelete/)
  assert.match(dialog, /force: true/)
  assert.match(dialog, /submittingRef/)
  assert.match(profile, /canDelete && <button/)
  assert.match(profile, /deleteDialog/)
  assert.match(workspace, /peopleDeleteDialog/)
  assert.match(hook, /ctx\.refreshNavCounts/)
  assert.match(hook, /canDeletePerson\(user,/)
})
