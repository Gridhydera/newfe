const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const backNav = require('../src/native/lib/backNav.cjs')

const root = path.resolve(__dirname, '..')

test('Phase 1G: resolveBackTarget respects origin context and module defaults', () => {
  assert.deepEqual(backNav.resolveBackTarget('announcements-new', 'announcements', { from: 'today' }), { route: '/today', label: 'Back to Today' })
  assert.deepEqual(backNav.resolveBackTarget('announcements-new', 'announcements', {}), { route: '/announcements', label: 'Back to Announcements' })
  assert.deepEqual(backNav.resolveBackTarget('people-new', 'people', { from: 'today' }), { route: '/today', label: 'Back to Today' })
  assert.deepEqual(backNav.resolveBackTarget('people-new', 'people', {}), { route: '/people', label: 'Back to People' })
  assert.deepEqual(backNav.resolveBackTarget('tasks-edit', 'tasks', { taskId: 't-1' }), { route: '/task/t-1', label: 'Back to Task' })
  assert.deepEqual(backNav.resolveBackTarget('leave-new', 'leave', {}), { route: '/leave', label: 'Back to Leave Management' })
})

test('Phase 1G: formatBackLabel avoids duplicate arrow icons', () => {
  assert.equal(backNav.formatBackLabel('← Back to Today', true), 'Back to Today')
  assert.equal(backNav.formatBackLabel('Back to Today', false), '← Back to Today')
  assert.equal(backNav.formatBackLabel('← ← Back to Announcements', false), '← Back to Announcements')
})

test('Phase 1G: Today shortcuts pass ?from=today, People summary is dynamic, and Tasks hides Back to Today without origin', () => {
  const ui = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(ui, /\/task\/new\?from=today/)
  assert.match(ui, /\/announcements\?new=1&from=today/)
  assert.match(ui, /\/people\?new=1&from=today/)
  assert.match(ui, /task-filters-169.*router\.query\?\.from !== 'today'/)
  assert.match(ui, /people-att-252/)

  const shell = fs.readFileSync(path.join(root, 'src/native/SharedShell.jsx'), 'utf8')
  assert.match(shell, /fromToday/)
  assert.match(shell, /← Back to Today/)
})
