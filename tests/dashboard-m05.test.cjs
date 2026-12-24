const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

async function loadDashboardHelpers() {
  const filePath = path.join(__dirname, '..', 'src', 'native', 'lib', 'dashboardHelpers.js')
  return import(pathToFileURL(filePath).href)
}

test('buildDashboardQueryParams and buildTodayQueryParams encode all supported filters', async () => {
  const { buildDashboardQueryParams, buildTodayQueryParams } = await loadDashboardHelpers()
  const dashParams = buildDashboardQueryParams({
    range: 'custom',
    fromDate: '2026-11-01',
    toDate: '2026-12-01',
    officeId: 'off-1',
    ownerId: 'emp-1',
    stateId: 'st-1',
    leadTypeId: 'lt-1',
  })
  assert.equal(dashParams.get('range'), 'custom')
  assert.equal(dashParams.get('fromDate'), '2026-11-01')
  assert.equal(dashParams.get('toDate'), '2026-12-01')
  assert.equal(dashParams.get('officeId'), 'off-1')
  assert.equal(dashParams.get('ownerId'), 'emp-1')
  assert.equal(dashParams.get('stateId'), 'st-1')
  assert.equal(dashParams.get('leadTypeId'), 'lt-1')

  const todayParams = buildTodayQueryParams({ officeId: 'off-2', date: '2026-12-25' })
  assert.equal(todayParams.get('officeId'), 'off-2')
  assert.equal(todayParams.get('date'), '2026-12-25')
})

test('formatDashboardTrend and buildDashboardCsvRows handle valid and unavailable data', async () => {
  const { formatDashboardTrend, buildDashboardCsvRows } = await loadDashboardHelpers()
  assert.equal(formatDashboardTrend({ percent: 15 }), '+15%')
  assert.equal(formatDashboardTrend({ changePercent: -4 }), '-4%')
  assert.equal(formatDashboardTrend({ changePercent: null }), '—')

  const csvRows = buildDashboardCsvRows({
    leadSeries: [{ label: 'Dec 26', created: 5, proposals: 2, won: 1, saving: 120000 }],
  })
  assert.deepEqual(csvRows, [{ Period: 'Dec 26', LeadsCreated: 5, ProposalsSent: 2, Won: 1, AnnualSaving: 120000 }])
})

test('M05 frontend files wire filters, stale-response guards, and cross-module sync', () => {
  const todayHook = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useTodayManagement.js'), 'utf8')
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const dashScreen = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'DashboardScreen.jsx'), 'utf8')

  assert.match(todayHook, /seqRef\.current/)
  assert.match(todayHook, /useMutationEpoch\(\['\/today', '\/leads', '\/tasks', '\/visits', '\/follow-ups'\]\)/)
  assert.match(uiSrc, /dashboardRequestSeqRef/)
  assert.match(uiSrc, /buildDashboardQueryParams/)
  assert.match(uiSrc, /dashboardFilterOptions/)
  assert.match(dashScreen, /dashboard-office/)
  assert.match(dashScreen, /dashboard-owner/)
  assert.match(dashScreen, /dashboard-state/)
  assert.match(dashScreen, /dashboard-lead-type/)
})
