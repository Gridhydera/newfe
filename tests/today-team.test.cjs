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

test('Attendance Remind button transitions to disabled REMINDED state and guards against duplicates', () => {
  const v4inSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'today', 'V4in.jsx'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')

  assert.match(v4inSrc, /disabled=\{Boolean\(ui\.absentRemindState\?\.disabled\)\}/)
  assert.match(v4inSrc, /ui\.absentRemindState\?\.label \|\| ui\.text\("today-333", "Remind"\)/)
  assert.match(uiSrc, /absentRemindBusyId/)
  assert.match(uiSrc, /absentRemindedMap/)
  assert.match(uiSrc, /label:\s*busy \? 'Sending…' : reminded \? 'REMINDED' : 'Remind'/)
  assert.match(uiSrc, /absence\?\.reminded/)
  assert.match(uiSrc, /status === 409/)
})

test('Today absent card renders marked-absent actor, timestamp, Undo action, and invalidates synced caches', () => {
  const v4inSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'today', 'V4in.jsx'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')

  assert.match(v4inSrc, /ui\.absentCardState/)
  assert.match(v4inSrc, /isMarkedAbsent \? \(card\.busy \? "Undoing…" : "Undo"\)/)
  assert.match(v4inSrc, /!isMarkedAbsent && \(/)
  assert.match(uiSrc, /\/attendance\/unmark-absent/)
  assert.match(uiSrc, /invalidateApiCache\(\['\/today', '\/attendance', '\/field', '\/reports', '\/dashboard'\]\)/)
  assert.match(uiSrc, /marked absent by/)
  assert.match(uiSrc, /counts as absent in attendance and reports\./)
})

test('Item request review hides Review from Managers, fixes GST/markup/submitter metadata, and pins modal footer', () => {
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const hookSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useItemApprovalManagement.js'), 'utf8')
  const dialogSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'NativeDialog.jsx'), 'utf8')
  const cssSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'native.css'), 'utf8')
  const { makeTodayValues } = require('../src/native/lib/todayModuleData.cjs')

  assert.match(uiSrc, /\(key === 'today-350' \|\| key === 'today-366'\) && user\?\.roleCode !== 'Admin'/)
  assert.match(uiSrc, /user\?\.roleCode === 'Admin' \? <button[\s\S]*?>Review<\/button> : <span className="sub">Admin only<\/span>/)
  assert.match(hookSrc, /loadRequestBundle/)
  assert.match(hookSrc, /todayData\.taxRates/)
  assert.match(dialogSrc, /native-modal-scroll/)
  assert.match(dialogSrc, /dialog\.renderSummary/)
  assert.match(dialogSrc, /dialog\.onReject/)
  assert.match(cssSrc, /\.native-modal\{[^}]*display:flex;flex-direction:column/)
  assert.match(cssSrc, /\.native-modal-scroll\{[^}]*overflow-y:auto/)

  const values = makeTodayValues({
    date: '2026-12-28',
    employees: [{ id: 'emp-1', fullName: 'Ravi Kumar' }],
    categories: [{ id: 'cat-1', name: 'Cylinders & LPG' }],
    subcategories: [{ id: 'sub-1', name: 'Hoses, adaptors & pipes' }],
    pendingItemRequests: [{
      id: 'ir-1',
      ownerId: 'emp-1',
      name: 'LPG rubber hose',
      categoryId: 'cat-1',
      subcategoryId: 'sub-1',
      purchaseCost: 410,
      sellingPrice: 520,
    }],
  }, { fullName: 'Admin' }, false, '')
  assert.equal(values['today-345'], 'Ravi Kumar')
  assert.match(values['today-348'], /markup 26\.8%/)
})

test('Today Office calendar link navigates directly to People -> Office calendar with from=today', () => {
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const routingSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screenRouting.js'), 'utf8')

  assert.match(uiSrc, /if \(d\.tdpeople === 'cal'\) \{ router\.push\('\/people\?tab=cal&from=today'\); return \}/)
  assert.match(uiSrc, /if \(d\.tdcal\) \{ router\.push\('\/people\?tab=cal&from=today'\); return \}/)
  assert.match(uiSrc, /d\.tdcal \? 'people:cal' : ''/)
  assert.match(routingSrc, /if \(tab === 'cal'\) return 'people-cal'/)
})

test('Overdue task Remind button shows REMINDED, locks while submitting, sorts consistently, and guards duplicates', () => {
  const rowsSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'today', 'rows.jsx'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const dataSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'lib', 'todayModuleData.cjs'), 'utf8')
  const taskMgmtSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useTaskManagement.js'), 'utf8')

  assert.match(rowsSrc, /ui\.todayTaskRemindState/)
  assert.match(rowsSrc, /disabled=\{Boolean\(remindState\?\.disabled\)\}/)
  assert.match(uiSrc, /taskRemindBusyMap/)
  assert.match(uiSrc, /taskRemindedMap/)
  assert.match(uiSrc, /label:\s*busy \? 'Sending…' : reminded \? 'REMINDED' : 'Remind'/)
  assert.match(uiSrc, /invalidateApiCache\(\['\/today', '\/tasks', '\/reminders'\]\)/)
  assert.match(dataSrc, /dueTasks\.filter\(\(task\) => task\.dueDate < data\.date\)\.slice\(\)\.sort/)
  assert.match(taskMgmtSrc, /invalidateApiCache\(\['\/today', '\/tasks', '\/reminders'\]\)/)
})
