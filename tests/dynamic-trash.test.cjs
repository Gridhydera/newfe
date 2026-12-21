const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

test('DynamicTrashPanel loads all /trash record types with restore and permanent delete actions', () => {
  const panel = fs.readFileSync(path.join(__dirname, '../src/native/components/DynamicTrashPanel.jsx'), 'utf8')
  const workspace = fs.readFileSync(path.join(__dirname, '../src/native/screens/TasksWorkspace.jsx'), 'utf8')

  assert.match(panel, /\/trash\?page=/)
  assert.match(panel, /\/restore/)
  assert.match(panel, /\/permanent\?version=/)
  assert.match(panel, /method: 'DELETE'/)
  assert.match(panel, /This action is permanent and cannot be undone\./)
  assert.match(panel, /kindCounts/)
  assert.match(panel, /retentionLabel/)
  assert.match(panel, /isAdmin/)
  assert.match(workspace, /if \(name === 'tasks-trash'\) return <div className="wrap" id="view"><DynamicTrashPanel \/><\/div>/)
})
