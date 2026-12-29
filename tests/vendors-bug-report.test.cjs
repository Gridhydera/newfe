const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const read = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8')

test('VND-01: + Category / item renders 3-option dropdown menu and clean modal grid spacing', () => {
  const toolbar = read('src/native/screens/vendors/Toolbar.jsx')
  assert.match(toolbar, /vendors-cat-new/)
  assert.match(toolbar, /vendors-subcat-new/)
  assert.match(toolbar, /vendors-item-new/)
  assert.match(toolbar, /New category/)
  assert.match(toolbar, /New sub-category/)
  assert.match(toolbar, /New item/)

  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /openAddCategoryDialog/)
  assert.match(ui, /openAddSubcategoryDialog/)
  assert.match(ui, /key === 'vendors-cat-new'/)
  assert.match(ui, /key === 'vendors-subcat-new'/)
  assert.match(ui, /key === 'vendors-item-new'/)

  const css = read('src/native/native.css')
  assert.match(css, /\.native-modal-grid\{[^}]*gap:16px 18px/)
  assert.match(css, /\.native-modal label\{[^}]*display:flex;flex-direction:column;gap:6px/)
})

test('VND-02: Add quote uses AddQuoteModal with file upload, searchable/custom item, and descriptive lead time', () => {
  const modal = read('src/components/AddQuoteModal.jsx')
  assert.match(modal, /type="file"/)
  assert.match(modal, /purpose', 'quotation'/)
  assert.match(modal, /Search item name, SKU, HSN/)
  assert.match(modal, /Will be saved as custom quoted item/)
  assert.match(modal, /e\.g\. ex-stock, 5 days, 2–3 weeks/)
  assert.match(modal, /leadTime: leadTimeText/)

  const dialog = read('src/native/NativeDialog.jsx')
  assert.match(dialog, /dialog\.kind === 'add-quote'/)
})

test('VND-03: Upload Vendor Document includes real file chooser and uploads selected file', () => {
  const ui = read('src/native/hooks/useScreenUI.jsx')
  const start = ui.indexOf('const openUploadVendorDocDialog =')
  assert.ok(start > 0, 'openUploadVendorDocDialog should exist')
  const slice = ui.slice(start, start + 1800)
  assert.match(slice, /type: 'file'/)
  assert.match(slice, /accept: '\.pdf,image\/\*/)
  assert.match(slice, /fd\.append\('file', picked\)/)
  assert.doesNotMatch(slice, /vendor-doc-record\.pdf/)
})

test('VND-04: PurchaseOrderModal preselects vendor, loads eligible quotes, supports multiple lines & GST totals', () => {
  const modal = read('src/components/PurchaseOrderModal.jsx')
  assert.match(modal, /presetVendorId/)
  assert.match(modal, /presetVendorQuotes/)
  assert.match(modal, /\/vendors\/\$\{encodeURIComponent\(vendorId\)\}\/quotes/)
  assert.match(modal, /buildLinesFromQuotes/)
  assert.match(modal, /\+ Add line/)
  assert.match(modal, /Remove line/)
  assert.match(modal, /on hold/)
  assert.match(modal, /Grand Total \(incl\. GST\)/)
})

test('VND-05: Vendor detail Put on hold opens dedicated hold dialog with reason and team note', () => {
  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /Put \$\{vendorObj\?\.name \|\| 'vendor'\} on hold/)
  assert.match(ui, /On hold vendors stay visible but cannot be picked for a PO until resumed\./)
  assert.match(ui, /NOTE FOR THE TEAM/)
  assert.match(ui, /statusId: 'On Hold'/)
  assert.match(ui, /Resume vendor/)
})

test('VND-06: Edit vendor route sets heading, resets stale form state, and matches exact vendorId', () => {
  const ctx = read('src/native/NativeContext.jsx')
  assert.match(ctx, /workspace\.dispatch\(\{ type: 'reset', screen: 'vendor-form' \}\)/)

  const hook = read('src/native/hooks/useVendorManagement.js')
  assert.match(hook, /setDetail\(null\)/)

  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /screen === 'vendor-form'\s*\?\s*\(\(router\.query\.vendorId \|\|[\s\S]*?'Edit vendor' : 'New vendor'\)/)
  assert.match(ui, /String\(support\.vendor\.detail\.id\) === editVendorId/)
  assert.match(ui, /Still loading this vendor — please wait a moment and try again\./)
})

test('VND-07: Distinct vendor comparison counts and full 13-head BOQ coverage', () => {
  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /const uniqueVendorCount = new Set\(grp\.map\(\(r\) => r\.vendorId \|\| r\.vendorName\)\.filter\(Boolean\)\)\.size/)
  assert.match(ui, /quote revision/)
  assert.match(ui, /1 vendor/)

  const hook = read('src/native/hooks/useVendorManagement.js')
  assert.match(hook, /CANONICAL_BOQ_HEADS/)
  assert.match(hook, /PESO \/ consultant/)
  assert.match(hook, /Burner/)
  assert.doesNotMatch(hook, /const vid = q\.vendorId \|\| q\.vendor\?\.id \|\| q\.id/)
})

test('VND-08: CSV export uses direct blob anchor download without showSaveFilePicker', () => {
  const hook = read('src/native/hooks/useVendorManagement.js')
  assert.match(hook, /a\.download = filename/)
  assert.match(hook, /a\.click\(\)/)
  assert.doesNotMatch(hook, /showSaveFilePicker/)
})

test('VND-09: Vendor detail shows readable code, GSTIN number with single verified badge, and crisp WhatsApp SVG styling', () => {
  const ui = read('src/native/hooks/useScreenUI.jsx')
  assert.match(ui, /if \(key === 'vendor-page-163'\) return readableCode/)
  assert.match(ui, /if \(key === 'vendor-page-302'\) return v\.gstin \|\| '—'/)
  assert.match(ui, /if \(key === 'vendor-page-303'\) return v\.gstin \? ' ✓ verified' : ''/)
  assert.doesNotMatch(ui, /if \(key === 'vendor-page-301'\) return v\.gstin/)
  assert.doesNotMatch(ui, /title=\{`WhatsApp \$\{c\.phone\}`\}>💬<\/a>/)

  const css = read('src/native/native.css')
  assert.match(css, /\.native-shared \.native-outer a\.ico\.wa/)
})
