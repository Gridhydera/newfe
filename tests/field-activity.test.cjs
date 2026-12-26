const {test}=require('node:test')
const assert=require('node:assert/strict')
const {listFromResponse,normalizeContactChannel,contactChannelCount,filterContactHistory,filterFieldEmployees,visitDurationLabel,projectFieldMapLocations}=require('../src/native/lib/fieldActivityData.cjs')

test('field activity responses accept both list and paginated API envelopes',()=>{
 const rows=[{id:'visit-1'}]
 assert.deepEqual(listFromResponse({data:rows}),rows)
 assert.deepEqual(listFromResponse({data:{data:rows,meta:{total:1}}}),rows)
 assert.deepEqual(listFromResponse(rows),rows)
 assert.deepEqual(listFromResponse({data:null}),[])
 assert.deepEqual(listFromResponse({data:{items:rows,meta:{total:1}}}),rows)
 assert.deepEqual(listFromResponse({data:{data:{items:rows}}}),rows)
})

test('contact history channel counts and filters use persisted records with normalized channel names',()=>{
 const logs=[{channel:'Call'},{channel:'whatsapp'},{channel:'Email'},{channel:'Meeting'},{channel:' WhatsApp '}]
 assert.equal(contactChannelCount(logs,'All'),5)
 assert.equal(contactChannelCount(logs,'Call'),1)
 assert.equal(contactChannelCount(logs,'WhatsApp'),2)
 assert.equal(contactChannelCount(logs,'Email'),1)
 assert.equal(contactChannelCount(logs,'Meeting'),1)
 assert.equal(normalizeContactChannel('wa'),'WhatsApp')
 assert.deepEqual(filterContactHistory(logs,'email'),[logs[2]])
})

test('field employee filters search names and apply the existing status options',()=>{
 const rows=[
  {employeeId:'e1',name:'Asha Rao',roleName:'Sales',attendance:{status:'present',checkInAt:'2026-12-15T03:00:00Z'}},
  {employeeId:'e2',name:'Bilal Khan',roleName:'Sales',attendance:{status:'absent'},missingSignal:true},
 ]
 assert.deepEqual(filterFieldEmployees(rows,{search:'asha'}).map((row)=>row.employeeId),['e1'])
 assert.deepEqual(filterFieldEmployees(rows,{status:'Checked in'}).map((row)=>row.employeeId),['e1'])
 assert.deepEqual(filterFieldEmployees(rows,{status:'Needs attention'}).map((row)=>row.employeeId),['e2'])
 assert.equal(filterFieldEmployees(rows,{employeeSelection:'Manager name',employeeSelectionMatches:false}).length,2)
})

test('visit duration is derived from persisted server timestamps',()=>{
 assert.equal(visitDurationLabel({checkInAt:'2026-12-15T04:00:00Z'}),'In progress')
 assert.equal(visitDurationLabel({checkInAt:'2026-12-15T04:00:00Z',checkOutAt:'2026-12-15T05:37:00Z'}),'1 h 37 m')
 assert.equal(visitDurationLabel({checkInAt:'2026-12-15T05:00:00Z',checkOutAt:'2026-12-15T04:00:00Z'}),'0 h 0 m')
})

test('map pins use each permitted employee latest valid GPS sample and coordinate positions',()=>{
 const projected=projectFieldMapLocations([
  {employeeId:'e1',timestamp:'2026-12-15T08:00:00Z',latitude:10,longitude:20},
  {employeeId:'e1',timestamp:'2026-12-15T09:00:00Z',latitude:11,longitude:21},
  {employeeId:'e2',timestamp:'2026-12-15T08:30:00Z',latitude:12,longitude:22},
  {employeeId:'bad',timestamp:'2026-12-15T09:30:00Z',latitude:91,longitude:22},
 ])
 assert.deepEqual(projected.map(({point})=>point.employeeId),['e1','e2'])
 assert.deepEqual(projected.map(({style})=>style),[{left:'8%',top:'92%'},{left:'92%',top:'8%'}])
 assert.equal(projectFieldMapLocations([],5).length,0)
})

test('mergeLiveLocations deduplicates by employeeId, prefers newer timestamp, and enforces permittedEmployeeIds', () => {
  const { mergeLiveLocations } = require('../src/native/lib/fieldActivityData.cjs')
  const merged = mergeLiveLocations(
    [
      { employeeId: 'emp-1', latitude: 17.41, longitude: 78.41, capturedAt: '2026-12-20T10:05:00.000Z', status: 'live' },
      { employeeId: 'emp-3', latitude: 17.5, longitude: 78.5, capturedAt: '2026-12-20T10:05:00.000Z', status: 'live' },
    ],
    [
      { employeeId: 'emp-1', latitude: 17.4, longitude: 78.4, timestamp: '2026-12-20T10:00:00.000Z' },
      { employeeId: 'emp-2', latitude: 17.42, longitude: 78.42, timestamp: '2026-12-20T10:01:00.000Z', status: 'stationary' },
    ],
    new Set(['emp-1', 'emp-2']),
  )
  assert.equal(merged.length, 2)
  assert.equal(merged.find((r) => r.employeeId === 'emp-1').latitude, 17.41)
  assert.equal(merged.find((r) => r.employeeId === 'emp-3'), undefined)
})

test('computeFieldKpis calculates duty, active visits, travelling, unplanned stops, no signal, and distance', () => {
  const { computeFieldKpis } = require('../src/native/lib/fieldActivityData.cjs')
  const kpis = computeFieldKpis({
    summaries: [
      { employeeId: 'e1', active: true, attendance: { checkInAt: '2026-12-20T09:00:00Z' }, recordedDistanceKm: 12.5, unplannedStops: [{ minutes: 15 }] },
      { employeeId: 'e2', active: true, attendance: { checkInAt: '2026-12-20T09:10:00Z' }, recordedDistanceKm: 8.2, unplannedStops: [] },
      { employeeId: 'e3', active: true, attendance: {}, recordedDistanceKm: 0, unplannedStops: [] },
    ],
    visits: [
      { employeeId: 'e1', status: 'active' },
      { employeeId: 'e2', status: 'completed', checkOutAt: '2026-12-20T10:00:00Z' },
    ],
    locations: [
      { employeeId: 'e1', status: 'stationary' },
      { employeeId: 'e2', status: 'live' },
      { employeeId: 'e3', status: 'offline' },
    ],
  })
  assert.equal(kpis.checkedIn, 2)
  assert.equal(kpis.totalActive, 3)
  assert.equal(kpis.notCheckedIn, 1)
  assert.equal(kpis.onVisit, 1)
  assert.equal(kpis.travelling, 1)
  assert.equal(kpis.unplannedStops, 1)
  assert.equal(kpis.noSignal, 1)
  assert.equal(Number(kpis.totalDistanceKm.toFixed(1)), 20.7)
})

test('buildCheckinsModel computes attendance counts, filters by office/manager/search/chip, and builds alerts', () => {
  const { buildCheckinsModel } = require('../src/native/lib/fieldActivityData.cjs')
  const model = buildCheckinsModel({
    summaries: [
      { employeeId: 'e1', name: 'Ravi Kumar', roleName: 'Sales', officeId: 'off1', managerId: 'm1', managerName: 'Boss', visits: 2, recordedDistanceKm: 14.2 },
      { employeeId: 'e2', name: 'Sneha Verma', roleName: 'Sales', officeId: 'off2', managerId: 'm2', managerName: 'Lead', visits: 0, recordedDistanceKm: 0 },
      { employeeId: 'e3', name: 'Anil', roleName: 'Inside', officeId: 'off1', managerId: 'm1', managerName: 'Boss', visits: 0, recordedDistanceKm: 0 },
    ],
    attendance: [
      { employeeId: 'e1', officeId: 'off1', checkInAt: '2026-12-20T03:30:00Z', status: 'present', insideRadius: true },
      { employeeId: 'e2', officeId: 'off2', checkInAt: '2026-12-20T04:15:00Z', status: 'late', insideRadius: false, outsideRadiusReason: 'Traffic' },
    ],
    attendanceSummary: { total: 3, late: 1, leave: 0 },
    offices: [{ id: 'off1', name: 'Hyderabad' }, { id: 'off2', name: 'Bengaluru' }],
    locations: [{ employeeId: 'e1', latitude: 17.4, longitude: 78.4, status: 'live' }],
    chipFilter: 'not_in',
  })
  assert.equal(model.counts.total, 3)
  assert.equal(model.counts.checkedIn, 2)
  assert.equal(model.counts.late, 1)
  assert.equal(model.counts.notCheckedIn, 1)
  assert.equal(model.rows.length, 1)
  assert.equal(model.rows[0].employeeId, 'e3')
  assert.ok(model.alerts.some((a) => a.employeeId === 'e2' && a.kind === 'late'))
  assert.ok(model.alerts.some((a) => a.employeeId === 'e3' && a.kind === 'missing'))
})

test('formatWithinRadiusLabel and buildDayReportFlags respect configured siteRadiusMetres and route stops', () => {
  const { formatWithinRadiusLabel, buildDayReportFlags } = require('../src/native/lib/fieldActivityData.cjs')
  assert.equal(formatWithinRadiusLabel({ distanceMetres: 150 }, 200), 'Yes (150 m)')
  assert.equal(formatWithinRadiusLabel({ distanceMetres: 150 }, 100), 'No (150 m)')
  assert.equal(formatWithinRadiusLabel({ insideRadius: true }, 200), 'Yes')

  const flags = buildDayReportFlags({
    summaries: [{ employeeId: 'e1', name: 'Ravi', missingSignal: true, signalAgeMinutes: 45, unplannedStops: [] }],
    routesByEmployee: { e1: { stops: [{ from: '2026-12-20T05:00:00Z', minutes: 18 }] } },
    visits: [{ id: 'v1', employeeId: 'e1', leadId: 'l1', distanceMetres: 260, outsideRadiusReason: 'Gate closed' }],
    leads: [{ id: 'l1', companyName: 'Alpha Dairy' }],
    siteRadiusMetres: 200,
  })
  assert.equal(flags.length, 3)
  assert.ok(flags.some((f) => f.kind === 'stop'))
  assert.ok(flags.some((f) => f.kind === 'signal'))
  assert.ok(flags.some((f) => f.kind === 'radius' && f.title.includes('200 m')))
})

test('resolvePerfDateRange handles presets and custom date ranges', () => {
  const { resolvePerfDateRange } = require('../src/native/lib/fieldActivityData.cjs')
  assert.deepEqual(resolvePerfDateRange('today', '2026-12-23'), { fromDate: '2026-12-23', toDate: '2026-12-23' })
  assert.deepEqual(resolvePerfDateRange('yday', '2026-12-23'), { fromDate: '2026-12-22', toDate: '2026-12-22' })
  assert.deepEqual(resolvePerfDateRange('7d', '2026-12-23'), { fromDate: '2026-12-17', toDate: '2026-12-23' })
  assert.deepEqual(resolvePerfDateRange('range', '2026-12-23', { fromDate: '2026-12-10', toDate: '2026-12-15' }), { fromDate: '2026-12-10', toDate: '2026-12-15' })
})

test('buildPerformanceRows computes On-site / 200m, Leads / Follow-ups, and filters by search and status', () => {
  const { buildPerformanceRows } = require('../src/native/lib/fieldActivityData.cjs')
  const rows = buildPerformanceRows({
    summaries: [
      { employeeId: 'e1', name: 'Ravi Kumar', attendance: { checkInAt: '2026-12-20T09:00:00Z' }, visits: 3, completedVisits: 2, insideRadius: 2, recordedDistanceKm: 18.4, minutesAtCustomers: 95 },
      { employeeId: 'e2', name: 'Anil', attendance: {}, visits: 0, completedVisits: 0, insideRadius: 0, recordedDistanceKm: 0, minutesAtCustomers: 0 },
    ],
    visits: [
      { employeeId: 'e1', leadId: 'l1', followUpDate: '2026-12-22' },
      { employeeId: 'e1', leadId: 'l1' },
      { employeeId: 'e1', leadId: 'l2', followUpDate: '2026-12-24' },
    ],
    siteRadiusMetres: 200,
    search: 'ravi',
    status: 'Checked in',
  })
  assert.equal(rows.length, 1)
  assert.equal(rows[0].onSiteRadiusLabel, '2 of 3 in 200 m')
  assert.equal(rows[0].leadsFollowUpsLabel, '2 leads · 2 follow-ups')
})

test('buildFieldExportPayload builds Check-ins, Day Report, and Performance payloads and rejects invalid ranges/formats', () => {
  const { buildFieldExportPayload } = require('../src/native/lib/fieldActivityData.cjs')
  const perfCsv = buildFieldExportPayload({ screen: 'field-activity-perf', text: 'Export CSV', fromDate: '2026-12-15', toDate: '2026-12-20', officeId: 'off-1' })
  assert.equal(perfCsv.payload.reportType, 'performance')
  assert.equal(perfCsv.payload.format, 'csv')
  assert.equal(perfCsv.payload.officeId, 'off-1')

  const repExcel = buildFieldExportPayload({ screen: 'field-activity-report', text: 'Download Excel', fromDate: '2026-12-20', toDate: '2026-12-20' })
  assert.equal(repExcel.payload.reportType, 'day-report')
  assert.equal(repExcel.payload.format, 'xlsx')

  const ciPdf = buildFieldExportPayload({ screen: 'field-activity-checkins', text: 'Download PDF', fromDate: '2026-12-20', toDate: '2026-12-20' })
  assert.equal(ciPdf.payload.reportType, 'check-ins')
  assert.equal(ciPdf.payload.format, 'pdf')

  const badRange = buildFieldExportPayload({ screen: 'field-activity-perf', text: 'Export CSV', fromDate: '2026-12-25', toDate: '2026-12-20' })
  assert.ok(badRange.error)

  const badFormat = buildFieldExportPayload({ screen: 'field-activity-perf', format: 'txt', fromDate: '2026-12-20', toDate: '2026-12-20' })
  assert.ok(badFormat.error)
})

test('resolveVisitCheckoutFields falls back to saved visit outcome/nextStep and preserves user edits', () => {
  const { resolveVisitCheckoutFields } = require('../src/native/lib/fieldActivityData.cjs')
  const savedVisit = {
    id: 'v1',
    outcomeId: 'out-saved',
    objectiveResult: 'Met',
    nextStepTypeId: 'ns-saved',
    nextStepText: 'Send proposal',
    notes: 'Discussed pricing',
    followUpDate: '2026-12-30',
  }
  const withEmptyForm = resolveVisitCheckoutFields(savedVisit, {}, '2026-12-28', '2026-12-29')
  assert.equal(withEmptyForm.outcomeId, 'out-saved')
  assert.equal(withEmptyForm.nextStepTypeId, 'ns-saved')
  assert.equal(withEmptyForm.nextStepText, 'Send proposal')
  assert.equal(withEmptyForm.achievement, 'Met')
  assert.equal(withEmptyForm.followUpDate, '2026-12-30')

  const withUserEdits = resolveVisitCheckoutFields(savedVisit, {
    'lead-detail-live-visit-outcome': 'out-edited',
    'lead-detail-live-visit-next': 'ns-edited',
    'lead-detail-live-visit-notes': 'Updated notes',
  })
  assert.equal(withUserEdits.outcomeId, 'out-edited')
  assert.equal(withUserEdits.nextStepTypeId, 'ns-edited')
  assert.equal(withUserEdits.notes, 'Updated notes')
})

test('findActiveVisit restores open visit after refresh and ignores completed visits', () => {
  const { findActiveVisit } = require('../src/native/lib/fieldActivityData.cjs')
  assert.equal(findActiveVisit([{ id: 'v1', status: 'completed', checkOutAt: '2026-12-20T10:00:00Z' }]), null)
  const active = findActiveVisit([
    { id: 'v1', status: 'completed', checkOutAt: '2026-12-20T10:00:00Z' },
    { id: 'v2', status: 'active', checkInAt: '2026-12-20T11:00:00Z' },
  ])
  assert.equal(active?.id, 'v2')
})

test('useLeadManagement notifies field and visits mutation subscribers on visit and site-pin mutations', () => {
  const fs = require('node:fs')
  const path = require('node:path')
  const src = fs.readFileSync(path.resolve(__dirname, '../src/native/hooks/useLeadManagement.js'), 'utf8')
  for (const fn of ['changeSiteLocation', 'checkIn', 'checkOut', 'saveVisitOutcome']) {
    const line = src.split('\n').find((l) => l.includes(`const ${fn} =`))
    assert.ok(line && line.includes("onMutate?.(['leads', 'field', 'visits'])"), `Expected ${fn} to notify field/visits subscribers`)
  }
})

test('buildPersonTimeline combines check-in, drives, numbered visits, unplanned stops, and highlights active replay item', () => {
  const { buildPersonTimeline, formatTravelToSiteLabel } = require('../src/native/lib/fieldActivityData.cjs')
  const timeline = buildPersonTimeline({
    summary: {
      employeeId: 'e1',
      attendance: { checkInAt: '2026-12-20T03:30:00.000Z', officeName: 'Mansoorabad', insideRadius: true },
    },
    routeData: {
      travel: [{ from: '2026-12-20T03:45:00.000Z', to: '2026-12-20T04:10:00.000Z', minutes: 25, distanceKm: 6.2 }],
      visits: [{ id: 'v1', leadId: 'l1', customerName: 'Alpha Dairy', checkInAt: '2026-12-20T04:10:00.000Z', checkOutAt: '2026-12-20T04:50:00.000Z', travelMinutesToSite: 25, travelDistanceKmToSite: 6.2 }],
      stops: [{ from: '2026-12-20T05:00:00.000Z', to: '2026-12-20T05:20:00.000Z', minutes: 20 }],
    },
    replayTimestampMs: Date.parse('2026-12-20T04:30:00.000Z'),
  })
  assert.deepEqual(timeline.map((t) => t.kind), ['checkin', 'travel', 'visit', 'stop'])
  assert.equal(timeline[2].badge, '1')
  assert.equal(timeline[2].active, true)
  assert.equal(formatTravelToSiteLabel({ travelMinutesToSite: 25, travelDistanceKmToSite: 6.2 }), '25 min · 6.2 km')
})

test('Field Activity runtime handles presets (d.pre), downloads before unported guard, KPI tiles, and preserves view shell', () => {
  const fs = require('node:fs')
  const path = require('node:path')
  const hookSrc = fs.readFileSync(path.resolve(__dirname, '../src/native/hooks/useScreenUI.jsx'), 'utf8')
  const screenSrc = fs.readFileSync(path.resolve(__dirname, '../src/native/NativeScreen.jsx'), 'utf8')
  assert.match(hookSrc, /const preset = d\.pre \|\| d\.p/)
  assert.match(hookSrc, /if \(d\.kpi\) \{[\s\S]*?View\('field-activity-checkins'\)/)
  const pdfIdx = hookSrc.indexOf("screen.startsWith('field-activity') && (d.act === 'pdf'")
  const unportedIdx = hookSrc.indexOf("kind: 'unported'")
  assert.ok(pdfIdx > 0 && unportedIdx > pdfIdx, 'Field Activity Excel/PDF export must run before the generic unported export dialog')
  assert.match(screenSrc, /FIELD_VIEW_SCREENS\.has\(name\) \? 'field-activity-view-shell'/)
})
