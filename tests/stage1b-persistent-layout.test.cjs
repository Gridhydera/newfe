const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')

test('App wraps authenticated pages with persistent AppShell and SharedShell', () => {
  const app = fs.readFileSync(path.join(root, 'src/pages/_app.jsx'), 'utf8')
  assert.match(app, /<AppShell>\s*<Component\s+\{\.\.\.pageProps\}\s*\/>\s*<\/AppShell>/)

  const nativeScreen = fs.readFileSync(path.join(root, 'src/native/NativeScreen.jsx'), 'utf8')
  assert.match(nativeScreen, /export function AppShell/)
  assert.match(nativeScreen, /SHARED_SHELL_SCREENS\.has\(name\)/)
  assert.match(nativeScreen, /<SharedShell name=\{name\}>\{children\}<\/SharedShell>/)
})

test('Priority 1 native-shared screens support shell content-only mode', () => {
  const screens = [
    'TodayScreen.jsx',
    'DashboardScreen.jsx',
    'TaskFiltersScreen.jsx',
    'TasksListScreen.jsx',
    'TasksCalScreen.jsx',
    'TasksTlScreen.jsx',
    'TasksNewScreen.jsx',
    'TasksDetailScreen.jsx',
    'TasksTrashScreen.jsx',
  ]
  for (const file of screens) {
    const src = fs.readFileSync(path.join(root, 'src/native/screens', file), 'utf8')
    assert.match(src, /shell\s*=\s*false/, `${file} should accept shell prop`)
    assert.match(src, /if\s*\(shell\)\s*return\s*<\w+Content\s+ui=\{ui\}\s*\/>/, `${file} should return content-only when shell=true`)
  }
})

test('useTaskManagement retains data across Tasks views and clears state when leaving Tasks', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useTaskManagement.js'), 'utf8')
  assert.match(src, /loadedCoreRef\s*=\s*useRef\(''\)/)
  assert.match(src, /loadedTasksRef\s*=\s*useRef\(''\)/)
  assert.match(src, /loadedEngagementRef\s*=\s*useRef\(''\)/)
  assert.match(src, /if\s*\(!enabled\)\s*\{[\s\S]*loadedCoreRef\.current\s*=\s*''[\s\S]*Tasks\(\[\]\)/)
})

test('useLeadManagement retains options across Lead views and clears state when leaving Leads', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useLeadManagement.js'), 'utf8')
  assert.match(src, /optionsLoadedRef\s*=\s*useRef\(''\)/)
  assert.match(src, /if\s*\(!screen\)\s*\{[\s\S]*optionsLoadedRef\.current\s*=\s*''[\s\S]*setLeads\(\[\]\)/)
  assert.match(src, /activeSessionRef\.current\.startsWith\(`\$\{startedActor\}\|`\)/)
})

test('useTaskManagement guards in-flight detail and markRead against module exit or user switch', () => {
  const src = fs.readFileSync(path.join(root, 'src/native/hooks/useTaskManagement.js'), 'utf8')
  const matches = src.match(/if\s*\(seq\s*!==\s*reqSeqRef\.current\)\s*return\s*null/g) || []
  assert.ok(matches.length >= 2, 'expected loadDetail and markRead to guard with reqSeqRef')
})
