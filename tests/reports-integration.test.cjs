const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const helpers = require('../src/native/lib/reportsHelpers.cjs')

const root = path.resolve(__dirname, '..')

test('reportsHelpers maps period, filters, card keys, cell formatting, and chart CSV', () => {
  assert.equal(helpers.mapReportCardKeyToId('reports-185'), '1')
  assert.equal(helpers.mapReportCardKeyToId('reports-295'), '12')
  assert.equal(helpers.mapReportCardKeyToId('reports-345'), '17')
  assert.equal(helpers.mapReportCardKeyToId('reports-999'), null)

  const payload = helpers.buildReportRunPayload({ period: '3', stateLabel: 'Telangana', ownerLabel: 'Sneha Verma' })
  assert.equal(payload.period, 'last3')
  assert.deepEqual(payload.filters, { state: 'Telangana', owner: 'Sneha Verma' })
  assert.equal(helpers.buildReportRunPayload({ period: 'all' }).period, 'all')

  assert.equal(helpers.formatReportCell(0.425, 'pct'), '42.5%')
  assert.equal(helpers.formatReportCell(125000, 'inr'), '₹1,25,000')
  assert.equal(helpers.formatReportCell(null, 'text'), '—')

  const csv = helpers.buildChartCsv({ title: 'Leads by stage', dim: 'st', series: ['Count'], categories: [{ category: 'New', values: [5] }] })
  assert.match(csv, /"st","Count"/)
  assert.match(csv, /"New","5"/)
})

test('Reports.jsx, ContentRpt.jsx and useScreenUI.jsx wire ReportViewerModal, ReportKpiDrawer, live KPIs, and Excel/PDF exports', () => {
  const rpt = fs.readFileSync(path.join(root, 'src/native/screens/reports/Reports.jsx'), 'utf8')
  const contentRpt = fs.readFileSync(path.join(root, 'src/native/screens/reports/ContentRpt.jsx'), 'utf8')
  const ui = fs.readFileSync(path.join(root, 'src/native/hooks/useScreenUI.jsx'), 'utf8')
  assert.match(rpt, /ReportKpiDrawer/)
  assert.match(contentRpt, /ReportViewerModal/)
  assert.match(ui, /\/reports\/\$\{encodeURIComponent\(id\)\}\/run/)
  assert.match(ui, /\/reports\/\$\{encodeURIComponent\(id\)\}\/export/)
  assert.match(ui, /reports-430[\s\S]*?'xlsx'/)
  assert.match(ui, /reports-434[\s\S]*?'pdf'/)
  assert.match(ui, /reports-161[\s\S]*?Live data/)
})
