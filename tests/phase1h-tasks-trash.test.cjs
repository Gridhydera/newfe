const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')

test('Phase 1H: Tasks Trash opens inside Tasks (/task?tab=trash) without hijacking global Trash (/task/trash)', () => {
  const routing = fs.readFileSync(path.join(root, 'src/native/screenRouting.js'), 'utf8')
  assert.match(routing, /\/\\\/task\\\/trash\(\?:\\\?\|\$\)\/\.test\(path\)/)

  const taskHook = fs.readFileSync(path.join(root, 'src/native/hooks/useTaskManagement.js'), 'utf8')
  assert.match(taskHook, /loadAll\('\/trash\?kind=tasks'\)/)
  assert.match(taskHook, /restoreTask\s*=/)

  const ui = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(ui, /router\.push\('\/task\?tab=trash'/)
  assert.match(ui, /renderTaskTrash/)
  assert.match(ui, /Deleted tasks stay in Trash for 30 days/)

  const board = fs.readFileSync(path.join(root, 'src/native/screens/TaskFiltersScreen.jsx'), 'utf8')
  assert.match(board, /ui\.taskTrashOpen \? ui\.renderTaskTrash\(\)/)
})

test('Phase 1H: Tasks List displays human-readable status labels and business task codes', () => {
  const ui = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(ui, /todo: 'To-Do', week: 'This Week', prog: 'In Progress', progress: 'In Progress', done: 'Done'/)
  assert.match(ui, /const displayCode = task\.code \|\| lead\?\.code \|\| \(task\.followUpOf \? 'Follow-up' : 'Task'\)/)
})
