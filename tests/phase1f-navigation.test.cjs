const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')

test('Phase 1F: Dashboard data-dbopen and Download handlers navigate cleanly without # append', () => {
  const ui = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(ui, /d\.dbopen/)
  assert.match(ui, /d\.tdopen/)
  assert.match(ui, /d\.tdqa\?\.startsWith\('tdopen:'\)/)
  assert.match(ui, /d\.tdpeople === 'att' \? 'people:att'/)
  assert.match(ui, /d\.dblv \|\| d\.tdlv \? 'leave-appeals'/)
  assert.match(ui, /if \(d\.tdjump\)/)
  assert.match(ui, /if \(screen === 'dashboard' && key === 'dashboard-197'\)/)
  assert.match(ui, /if \(navRoute\) \{\s*event\?\.preventDefault\?\.\(\)/)
})

test('Phase 1F: SharedShell global search and notification bell wire to search and reminders', () => {
  const shell = fs.readFileSync(path.join(root, 'src/native/SharedShell.jsx'), 'utf8')
  assert.match(shell, /openGlobalSearch/)
  assert.match(shell, /openNotifications/)
  assert.match(shell, /navigate\('reminders-comments'\)/)
})
