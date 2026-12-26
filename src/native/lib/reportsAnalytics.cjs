function toNum(v) {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

function groupCount(rows, keyFn, labelFallback = 'Unspecified') {
  const map = new Map()
  for (const r of rows || []) {
    const k = String(keyFn(r) || '').trim() || labelFallback
    map.set(k, (map.get(k) || 0) + 1)
  }
  return Array.from(map.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
}

function monthKeyFromIso(iso) {
  if (!iso || typeof iso !== 'string') return ''
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso)
  if (!Number.isFinite(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', { month: 'short', year: '2-digit', timeZone: 'UTC' }).format(d)
}

function monthSortValue(label) {
  const parts = String(label || '').split(/[\s-]+/)
  if (parts.length < 2) return 0
  const idx = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(parts[0])
  const yr = Number(parts[1])
  if (idx < 0 || !Number.isFinite(yr)) return 0
  return (yr < 100 ? 2000 + yr : yr) * 12 + idx
}

function computeReportsAnalytics({
  leadRows = [],
  visitRows = [],
  quoteRows = [],
  priceBasisRows = [],
  vendors = [],
  itemCategories = [],
} = {}) {
  const leads = Array.isArray(leadRows) ? leadRows : []
  const visits = Array.isArray(visitRows) ? visitRows : []
  const quotes = Array.isArray(quoteRows) ? quoteRows : []
  const pbs = Array.isArray(priceBasisRows) ? priceBasisRows : []
  const vendorList = Array.isArray(vendors) ? vendors : []
  const catList = Array.isArray(itemCategories) ? itemCategories : []

  // KPI: Days to proposal
  const propDurations = leads
    .filter((l) => l.c && l.pd)
    .map((l) => (Date.parse(String(l.pd).slice(0, 10)) - Date.parse(String(l.c).slice(0, 10))) / 86400000)
    .filter((d) => Number.isFinite(d) && d >= 0)
  const avgDaysToProposal = propDurations.length
    ? `${(propDurations.reduce((s, x) => s + x, 0) / propDurations.length).toFixed(1)} d`
    : '—'

  // 1. Leads created & won by month
  const monthCreated = new Map()
  const monthWon = new Map()
  for (const l of leads) {
    const cm = monthKeyFromIso(l.c) || l.cm
    if (cm) monthCreated.set(cm, (monthCreated.get(cm) || 0) + 1)
    if (l.status === 'Won') {
      const wm = l.wm || cm
      if (wm) monthWon.set(wm, (monthWon.get(wm) || 0) + 1)
    }
  }
  const allMonths = Array.from(new Set([...monthCreated.keys(), ...monthWon.keys()])).sort(
    (a, b) => monthSortValue(a) - monthSortValue(b),
  )
  const createdVsWon = allMonths.map((m) => ({
    label: m,
    created: monthCreated.get(m) || 0,
    won: monthWon.get(m) || 0,
  }))

  // 2. Pipeline funnel by stage
  const stageCounts = groupCount(leads, (l) => l.st, 'New')
  const funnel = stageCounts.map((s, i) => ({
    label: s.label,
    value: s.value,
    pctPrev: i > 0 && stageCounts[i - 1].value > 0 ? Math.round((s.value / stageCounts[i - 1].value) * 100) : 100,
  }))

  // 3-5. Fuel, Plant type, Lead source
  const byFuel = groupCount(leads, (l) => l.fuel, 'To confirm')
  const byPlant = groupCount(leads, (l) => l.plant, 'Other plant types')
  const bySource = groupCount(leads, (l) => l.src, 'Other')

  // 6. Customer saving by stage (₹ Cr / yr)
  const stageSavingMap = new Map()
  for (const l of leads) {
    const st = String(l.st || 'New').trim() || 'New'
    stageSavingMap.set(st, (stageSavingMap.get(st) || 0) + (toNum(l.sav) * 12) / 1e7)
  }
  const savingByStage = Array.from(stageSavingMap.entries()).map(([label, value]) => ({
    label,
    value: Math.round(value * 100) / 100,
  }))

  // 7. LPG volume from won leads (MT / month or kg / month)
  const lpgWonMap = new Map()
  for (const l of leads.filter((x) => x.status === 'Won')) {
    const wm = l.wm || monthKeyFromIso(l.c) || l.cm || 'Current'
    lpgWonMap.set(wm, (lpgWonMap.get(wm) || 0) + toNum(l.kg) / 1000)
  }
  const lpgWonByMonth = Array.from(lpgWonMap.entries())
    .sort((a, b) => monthSortValue(a[0]) - monthSortValue(b[0]))
    .map(([label, value]) => ({ label, value: Math.round(value * 10) / 10 }))

  // 8. Site visits by month
  const visitMonthMap = new Map()
  for (const v of visits) {
    const m = monthKeyFromIso(v.d || v.dd) || v.wk || 'Current'
    visitMonthMap.set(m, (visitMonthMap.get(m) || 0) + 1)
  }
  const visitsByMonth = Array.from(visitMonthMap.entries())
    .sort((a, b) => monthSortValue(a[0]) - monthSortValue(b[0]))
    .map(([label, value]) => ({ label, value }))

  // 9. Visit outcomes
  const visitOutcomes = groupCount(visits, (v) => v.o, 'Completed')

  // 10. Visits per engineer + % inside radius
  const engMap = new Map()
  for (const v of visits) {
    const name = String(v.p || 'Unknown').trim() || 'Unknown'
    const cur = engMap.get(name) || { label: name, total: 0, inside: 0 }
    cur.total += 1
    if (String(v.inside || '').toLowerCase() === 'yes' || v.inside === true) cur.inside += 1
    engMap.set(name, cur)
  }
  const visitsByEngineer = Array.from(engMap.values())
    .map((e) => ({
      label: e.label,
      value: e.total,
      insidePct: e.total ? Math.round((e.inside / e.total) * 100) : 0,
    }))
    .sort((a, b) => b.value - a.value)

  // 11. Weekday x time-of-day grid
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const slots = ['8–10', '10–12', '12–2', '2–4', '4–6']
  const grid = Object.fromEntries(days.map((d) => [d, [0, 0, 0, 0, 0]]))
  for (const v of visits) {
    const ts = v.a || v.d
    if (!ts) continue
    const dt = new Date(ts)
    if (!Number.isFinite(dt.getTime())) continue
    const dayIdx = dt.getDay() // 0=Sun, 1=Mon..6=Sat
    if (dayIdx === 0) continue
    const dayName = days[dayIdx - 1]
    const hr = dt.getHours()
    const slotIdx = hr < 10 ? 0 : hr < 12 ? 1 : hr < 14 ? 2 : hr < 16 ? 3 : 4
    grid[dayName][slotIdx] += 1
  }
  const weekdayTimeGrid = { days, slots, grid }

  // 12. Vendors by category
  const vendorsByCategory = groupCount(
    vendorList.length ? vendorList : quotes,
    (r) => r.categoryName || r.cat || (Array.isArray(r.categories) ? r.categories[0] : ''),
    'General',
  )

  // 13. BOQ heads with active vendor
  const activeCatNames = new Set(
    vendorList
      .filter((v) => v.active !== false)
      .flatMap((v) => [v.categoryName, v.category, ...(Array.isArray(v.categories) ? v.categories : [])])
      .map((s) => String(s || '').trim().toLowerCase())
      .filter(Boolean),
  )
  for (const q of quotes) {
    if (q.cat) activeCatNames.add(String(q.cat).trim().toLowerCase())
  }
  const allHeads = catList.length
    ? catList.map((c) => c.name || c.code).filter(Boolean)
    : Array.from(new Set(quotes.map((q) => q.cat).filter(Boolean)))
  const coveredHeads = allHeads.filter((h) => activeCatNames.has(String(h).trim().toLowerCase()))
  const missingHeads = allHeads.filter((h) => !activeCatNames.has(String(h).trim().toLowerCase()))
  const boqCoverage = {
    covered: coveredHeads.length,
    total: allHeads.length,
    pct: allHeads.length ? Math.round((coveredHeads.length / allHeads.length) * 100) : 0,
    missing: missingHeads,
  }

  // 14. L1 vs highest quote spread
  const quoteByItem = new Map()
  for (const q of quotes) {
    const item = String(q.it || q.item || '').trim()
    if (!item || !Number.isFinite(Number(q.pr))) continue
    const list = quoteByItem.get(item) || []
    list.push(Number(q.pr))
    quoteByItem.set(item, list)
  }
  const l1Spread = Array.from(quoteByItem.entries())
    .filter(([, prices]) => prices.length >= 2)
    .map(([label, prices]) => {
      const min = Math.min(...prices)
      const max = Math.max(...prices)
      const spreadPct = min > 0 ? Math.round(((max - min) / min) * 100) : 0
      return { label, saved: Math.round(max - min), spreadPct }
    })
    .sort((a, b) => b.saved - a.saved)
    .slice(0, 8)

  return {
    avgDaysToProposal,
    createdVsWon,
    funnel,
    byFuel,
    byPlant,
    bySource,
    savingByStage,
    lpgWonByMonth,
    visitsByMonth,
    visitOutcomes,
    visitsByEngineer,
    weekdayTimeGrid,
    vendorsByCategory,
    boqCoverage,
    l1Spread,
    priceBases: pbs.slice(0, 12),
  }
}

module.exports = { computeReportsAnalytics }
