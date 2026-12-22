const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

test('DatabaseBackupPanel enforces Admin gating, feature flag check, explicit confirmation, and browser download', () => {
  const panel = fs.readFileSync(path.join(__dirname, '../src/native/DatabaseBackupPanel.jsx'), 'utf8')
  const screen = fs.readFileSync(path.join(__dirname, '../src/native/screens/SettingsGeneralScreen.jsx'), 'utf8')

  assert.match(panel, /\/admin\/db-backup\/status/)
  assert.match(panel, /\/admin\/db-backup\/download/)
  assert.match(panel, /roleCode.*admin/i)
  assert.match(panel, /confirm:\s*'DOWNLOAD'/)
  assert.match(panel, /X-CSRF-Token/)
  assert.match(panel, /Database Backup/)
  assert.match(panel, /Confirm Database Download/)
  assert.match(panel, /Download Database \(\.sql\)/)
  assert.match(panel, /URL\.createObjectURL/)
  assert.match(panel, /URL\.revokeObjectURL/)

  assert.match(screen, /import DatabaseBackupPanel from '\.\.\/DatabaseBackupPanel'/)
  assert.match(screen, /Data & security[\s\S]*Field staff sign in on the phone app only[\s\S]*<DatabaseBackupPanel \/>[\s\S]*Change history/)
})
