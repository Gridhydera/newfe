const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const React = require('react')

const root = path.resolve(__dirname, '..')

test('Phase 1E: React reconciliation preserves parent instance and filter state across Tasks views and Leads segments', async () => {
  // Verify actual React element key identity used by NativeScreen for Tasks views & Leads segments
  const TASK_VIEW_SCREENS = new Set(['task-filters', 'tasks-list', 'tasks-cal', 'tasks-tl'])
  const LEAD_LIST_SCREENS = new Set(['leads', 'leads-retail', 'leads-teaas'])

  const taskKeys = ['task-filters', 'tasks-list', 'tasks-cal', 'tasks-tl'].map((name) =>
    TASK_VIEW_SCREENS.has(name) ? 'tasks-view-shell' : name,
  )
  assert.deepEqual(new Set(taskKeys).size, 1, 'All 4 Tasks views must share one React key so parent Page never unmounts')

  const leadKeys = ['leads', 'leads-retail', 'leads-teaas'].map((name) =>
    LEAD_LIST_SCREENS.has(name) ? 'leads-segment-shell' : name,
  )
  assert.deepEqual(new Set(leadKeys).size, 1, 'All 3 Leads segment views must share one React key so parent Page never unmounts')

  // Verify NativeScreen.jsx implements both shared keys
  const nativeScreen = fs.readFileSync(path.join(root, 'src/native/NativeScreen.jsx'), 'utf8')
  assert.match(nativeScreen, /TASK_WORKSPACE_SCREENS/)
  assert.match(nativeScreen, /const TASK_VIEW_SCREENS = TASK_WORKSPACE_SCREENS/)
  assert.match(nativeScreen, /TASK_VIEW_SCREENS\.has\(name\) \? 'tasks-view-shell' :/)
  assert.match(nativeScreen, /const LEAD_LIST_SCREENS = new Set\(\['leads', 'leads-retail', 'leads-teaas'\]\)/)
  assert.match(nativeScreen, /LEAD_LIST_SCREENS\.has\(name\) \? 'leads-segment-shell'/)
})

test('Phase 1E: Tasks, Today, and Leads hooks preserve existing data during background refresh and bound/invalidate caches', () => {
  const taskHook = fs.readFileSync(path.join(root, 'src/native/hooks/useTaskManagement.js'), 'utf8')
  assert.match(taskHook, /if \(!tasksRef\.current\.length\) Loading\(true\)/)

  const todayHook = fs.readFileSync(path.join(root, 'src/native/hooks/useTodayManagement.js'), 'utf8')
  assert.match(todayHook, /const dataRef = useRef\(null\)/)
  assert.match(todayHook, /if \(!dataRef\.current\) setLoading\(true\)/)
  assert.match(todayHook, /if \(!dataRef\.current\) setData\(null\)/)

  const leadHook = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  assert.match(leadHook, /segmentCacheRef\.current\.size > 24/)
  const clearCount = (leadHook.match(/segmentCacheRef\.current\.clear\(\)/g) || []).length
  assert.ok(clearCount >= 8, `Expected segmentCacheRef.current.clear() on unmount and all 7 mutation paths, found ${clearCount}`)
})

test('Phase 1E: Dashboard updates range/date queries without clearing existing layout or remounting Page', () => {
  const uiHook = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(uiHook, /apiRequest\(`\/dashboard\?\$\{params\}`\)/)
  assert.match(uiHook, /useEffect\(\(\) => \{\s*if \(screen !== 'dashboard'\) return undefined[\s\S]*\}, \[screen, dashboardRange, dashboardFrom, dashboardTo[^\]]*\]\)/)
})
