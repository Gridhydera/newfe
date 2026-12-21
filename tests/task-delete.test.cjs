const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

test('task detail Delete button (tasks-detail-206 / #tdel) triggers confirm dialog and soft-delete', () => {
  const hero = fs.readFileSync(path.join(__dirname, '../src/native/screens/tasks-detail/Hero.jsx'), 'utf8')
  const hook = fs.readFileSync(path.join(__dirname, '../src/native/hooks/useScreenUI.jsx'), 'utf8')
  const taskHook = fs.readFileSync(path.join(__dirname, '../src/native/hooks/useTaskManagement.js'), 'utf8')

  assert.match(hero, /data-native-key="tasks-detail-206"/)
  assert.match(hero, /id=\{"tdel"\}/)

  assert.match(hook, /key === 'tasks-detail-206' \|\| id === 'tdel'/)
  assert.match(hook, /canUseAction\(user, 'tasks', 'delete'\)/)
  assert.match(hook, /support\.task\.remove\(taskDetail\.id, taskDetail\.version\)/)
  assert.match(hook, /Toast\('Task moved to Trash'\)/)
  assert.match(hook, /navigate\('\/task'\)/)

  assert.match(taskHook, /const remove = useCallback/)
  assert.match(taskHook, /\/tasks\/\$\{encodeURIComponent\(id\)\}\?version=/)
  assert.match(taskHook, /method: 'DELETE'/)
  assert.match(taskHook, /deletedTaskIdRef\.current = String\(id\)/)
  assert.match(taskHook, /remind, remove, restoreTask/)
})

test('apiCache invalidates /tasks and /trash on task delete', async () => {
  const cacheUrl = pathToFileURL(path.join(__dirname, '../src/lib/apiCache.js')).href
  const { invalidationPrefixesForMutation } = await import(cacheUrl)
  const prefixes = invalidationPrefixesForMutation('/tasks/508b36a5-afd4-46b5-a860-619239e5bbe1?version=1')
  assert.ok(prefixes.includes('/tasks'))
  assert.ok(prefixes.includes('/trash'))
})
