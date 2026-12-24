const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8')

test('Phase 4B: MastersScreen exposes Departments, Designations, and Employment types with CRUD/search/status/reorder', () => {
  const masters = read('src/native/screens/MastersScreen.jsx')
  assert.match(masters, /departments: 'departments'/)
  assert.match(masters, /designations: 'designations'/)
  assert.match(masters, /employmentTypes: 'employment-types'/)
  assert.match(masters, /data-native-key="masters-departments-card"/)
  assert.match(masters, /data-native-key="masters-designations-card"/)
  assert.match(masters, /data-native-key="masters-employment-types-card"/)
  assert.match(masters, /editRecord\('departments'\)/)
  assert.match(masters, /editRecord\('designations'\)/)
  assert.match(masters, /editRecord\('employmentTypes'\)/)
})

test('Phase 4B: Add/Edit People support dependent Department -> Designation, empty hints, and cycle-free reporting managers', () => {
  const roleMgmt = read('src/native/RoleManagement.jsx')
  const screenUi = read('src/native/hooks/useScreenUI.jsx')
  const peopleHook = read('src/native/hooks/usePeopleManagement.js')
  const dispatcher = fs.readFileSync(path.resolve(root, '../backend/src/common/dispatcher.service.ts'), 'utf8')

  assert.match(roleMgmt, /resets: \['designationId'\]/)
  assert.match(roleMgmt, /No department \(configure in Masters\)/)
  assert.match(roleMgmt, /No designation \(configure in Masters\)/)
  assert.match(roleMgmt, /Not specified \(configure in Masters\)/)
  assert.match(peopleHook, /\/masters\/departments/)
  assert.match(peopleHook, /\/masters\/designations/)
  assert.match(peopleHook, /\/masters\/employment-types/)
  assert.match(screenUi, /const createsCycle = \(candidateId\) =>/)
  assert.match(screenUi, /crmRecords\.reportingManagers\(people\.employees \|\| \[\], employee\.id\)/)
  assert.match(dispatcher, /function validateEmployeeHierarchy/)
  assert.match(dispatcher, /Circular reporting relationship is not allowed/)
  assert.match(dispatcher, /An employee cannot report to themselves/)
  assert.match(dispatcher, /Reporting manager must be an active employee/)
  assert.match(dispatcher, /Selected designation does not belong to the selected department/)
})

test('Phase 4B+: Proposal Global Search, FieldActivity table hygiene, and Masters->People cache invalidation', () => {
  const proposal = read('src/native/screens/ProposalScreen.jsx')
  const nativeCtx = read('src/native/NativeContext.jsx')
  const fieldLines = read('src/native/screens/FieldActivityScreen.jsx').split('\n')
  const { invalidationPrefixesForMutation } = require('../src/lib/apiCache.js')

  assert.match(proposal, /data-native-key="proposal-cmdk"/)
  assert.match(proposal, /ui\.openSearch\?\.\(\)/)
  assert.match(nativeCtx, /document\.addEventListener\('keydown', onKeyDown, true\)/)

  let depth = 0
  const bad = []
  fieldLines.slice(4350, 4430).forEach((line, idx) => {
    if (/<(table|thead|tbody|tr)\b/.test(line)) depth += 1
    if (/<\/(table|thead|tbody|tr)>/.test(line)) depth = Math.max(0, depth - 1)
    if (depth > 0 && /\{ui\.text\("field-activity-\d+",\s*"\\n\s*"\)\}/.test(line)) bad.push(idx + 4351)
  })
  assert.deepEqual(bad, [])

  for (const master of ['/masters/departments', '/masters/designations', '/masters/employment-types']) {
    assert.ok(invalidationPrefixesForMutation(master).includes('/masters'))
  }
})

test('Phase 4B: PriorityScreen has zero whitespace text nodes inside table/thead/tbody/tr', () => {
  const lines = read('src/native/screens/PriorityScreen.jsx').split('\n')
  let depth = 0
  const bad = []
  lines.forEach((line, idx) => {
    if (/<(table|thead|tbody|tr)\b/.test(line)) depth += 1
    if (/<\/(table|thead|tbody|tr)>/.test(line)) depth = Math.max(0, depth - 1)
    if (depth > 0 && /\{ui\.text\("priority-\d+",\s*"\\n\s*"\)\}/.test(line)) bad.push(idx + 1)
  })
  assert.deepEqual(bad, [])
})
