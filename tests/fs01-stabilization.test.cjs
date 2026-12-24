const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

test('SignInSettingsPanel locks domain field to clearenergy.ai instead of misleading editable input', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'SignInSettingsPanel.jsx'), 'utf8')
  assert.match(src, /readOnly[\s\S]*?disabled[\s\S]*?Locked to clearenergy\.ai/)
})

test('RoleManagement includes all contract-supported Phase 1 permission modules', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'RoleManagement.jsx'), 'utf8')
  for (const mod of ['price-bases', 'follow-up-rules', 'reporting-timings', 'holidays', 'item-requests', 'purchase-orders', 'comp-off-claims', 'reminders', 'quotes']) {
    assert.ok(src.includes(`'${mod}'`), `Missing module ${mod} in RoleManagement`)
  }
})

test('MastersScreen hides masters-2157 add-equipment form for non-Admin users', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'MastersScreen.jsx'), 'utf8')
  assert.match(src, /\{isAdmin && <div className=\{ui\.className\("masters-2157", "eqnew"\)\}/)
})

test('useLeadManagement paginates follow-ups beyond 200 records', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useLeadManagement.js'), 'utf8')
  assert.match(src, /for \(let page = 1; page <= 50; page \+= 1\)/)
  assert.match(src, /\/follow-ups\?overdueOnly=false&page=\$\{page\}&pageSize=200/)
})
