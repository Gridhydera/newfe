const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

test('TD-12 Team today renders all employees dynamically with expandable preview and accurate absent count', () => {
  const cardSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'today', 'V4card2.jsx'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const { makeTodayValues } = require('../src/native/lib/todayModuleData.cjs')

  // No hardcoded mockup people remain in V4card2
  for (const stale of ['Amit Patil', 'Naveen Kumar S', 'Rajender Reddy', 'Dhiraj', 'Swapnil Rawal']) {
    assert.ok(!cardSrc.includes(stale), `stale mockup name ${stale} should not remain in V4card2.jsx`)
  }
  assert.match(cardSrc, /PREVIEW_LIMIT\s*=\s*8/)
  assert.match(cardSrc, /Show less/)
  assert.match(cardSrc, /\+\$\{hiddenCount\} more/)
  assert.match(uiSrc, /todayData:\s*support\.today\?\.data \|\| null/)
  assert.match(uiSrc, /openPersonProfile:/)

  const values = makeTodayValues({
    date: '2026-12-28',
    attendance: [],
    absences: [
      { employee: { id: 'e-1', fullName: 'Raj' }, result: { schedule: { startTime: '09:30' } } },
      { employee: { id: 'e-2', fullName: 'Asha' }, result: {} },
      { employee: { id: 'e-3', fullName: 'Vikram' }, result: {} },
      { employee: { id: 'e-4', fullName: 'Meena' }, result: {} },
    ],
    lateAttendance: [],
    pendingLeaves: [],
    appeals: [],
    pendingItemRequests: [],
    inventoryApprovals: [],
  }, { fullName: 'QA' }, false, '')

  assert.match(values['today-242'], /4 not checked in/)
  assert.equal(values['today-321'], 'Raj')
  assert.match(values['today-324'], /\+3 more not checked in/)
})
