const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const read = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8')

test('TSK-01: Task card bell opens task detail with expanded inline Send a reminder composer', () => {
  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /navigate\(`\/task\/\$\{encodeURIComponent\(task\.id\)\}\?remind=1`\)/)
  assert.match(ui, /wantsRemind = String\(router\.query\.remind \|\| ''\) === '1'/)
  assert.match(ui, /setReminderModal\(\(prev\) => \(prev\.open && prev\.entityType === 'tasks'/)

  const modal = read('src/native/components/SendReminderModal.jsx')
  assert.match(modal, /inline = false/)
  assert.match(modal, /if \(inline\) return composerCard/)
  assert.match(modal, /about "\$\{labelFor\(items\[0\], entityType\)\}"/)
  assert.match(modal, /SEND REMINDER/)
  assert.match(modal, /Every day until task is done/)

  const detail = read('src/native/screens/TasksDetailScreen.jsx')
  assert.match(detail, /<SendReminderModal\s+inline/)

  const ws = read('src/native/screens/TasksWorkspace.jsx')
  assert.match(ws, /<SendReminderModal/)
})

test('TSK-02: Board column headers render visible collapse/expand chevron controls without mutating tasks or filters', () => {
  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /className="colm-chev"/)
  assert.match(ui, /aria-expanded=\{!isCollapsed\}/)
  assert.match(ui, /Expand \$\{column\} column/)
  assert.match(ui, /Collapse \$\{column\} column/)
  assert.match(ui, /dispatch\(\{ type: 'fold', key: headerKey \}\)/)

  const css = read('src/native/native.css')
  assert.match(css, /\.native-shared \.colm h4 \.colm-chev/)
})
