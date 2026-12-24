const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

async function loadOrgHelpers() {
  const filePath = path.join(__dirname, '..', 'src', 'native', 'lib', 'orgChartHelpers.js')
  return import(pathToFileURL(filePath).href)
}

test('validateOfficeDraft validates required name/address and IANA timezone', async () => {
  const { validateOfficeDraft } = await loadOrgHelpers()
  assert.equal(validateOfficeDraft({ name: 'HQ', address: '1 Main St', timezone: 'Asia/Kolkata' }), true)
  assert.throws(() => validateOfficeDraft({ name: '', address: '1 Main St' }), /Enter an office name/)
  assert.throws(() => validateOfficeDraft({ name: 'HQ', address: '1 Main St', timezone: 'Invalid/Zone' }), /Invalid timezone/)
})

test('buildOrgTree constructs nested manager hierarchy, handles missing managers, and breaks cycles', async () => {
  const { buildOrgTree, summarizeOrgChart } = await loadOrgHelpers()
  const nodes = [
    { id: 'e1', name: 'Director', reportingManagerId: null, officeId: 'o1' },
    { id: 'e2', name: 'Manager', reportingManagerId: 'e1', officeId: 'o1' },
    { id: 'e3', name: 'Rep', reportingManagerId: 'e2', officeId: 'o2' },
    { id: 'e4', name: 'Orphan', reportingManagerId: 'hidden-mgr', officeId: 'o2' },
  ]
  const tree = buildOrgTree(nodes)
  assert.equal(tree.length, 2)
  assert.equal(tree[0].id, 'e1')
  assert.equal(tree[0].children[0].id, 'e2')
  assert.equal(tree[0].children[0].children[0].id, 'e3')
  assert.equal(tree[1].id, 'e4')

  const stats = summarizeOrgChart(nodes)
  assert.deepEqual(stats, { peopleCount: 4, officeCount: 2, managerCount: 3 })
})

test('SettingsOfficesScreen and useScreenUI wire M03 office fields and /organisation/chart', () => {
  const offSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'SettingsOfficesScreen.jsx'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')

  assert.match(offSrc, /Office state/)
  assert.match(offSrc, /Office timezone/)
  assert.match(offSrc, /Office active status/)
  assert.match(offSrc, /\/masters\/states/)
  assert.match(offSrc, /validateOfficeDraft/)
  assert.match(uiSrc, /\/organisation\/chart/)
  assert.match(uiSrc, /people-org-250/)
  assert.match(uiSrc, /buildOrgTree\(orgChart\)/)
})
