function listFromResponse(response) {
  let data = response
  for (let depth = 0; depth < 3; depth += 1) {
    if (Array.isArray(data)) return data
    if (!data || typeof data !== 'object') return []
    if (Array.isArray(data.items)) return data.items
    if (data.data !== undefined) { data = data.data; continue }
    return []
  }
  return []
}

function normalizeContactChannel(channel) {
  const value = String(channel || '').trim().toLowerCase().replace(/[\s_-]+/g, '')
  if (value === 'call' || value === 'phone') return 'Call'
  if (value === 'whatsapp' || value === 'wa') return 'WhatsApp'
  if (value === 'email' || value === 'e-mail') return 'Email'
  if (value === 'meeting') return 'Meeting'
  return String(channel || '').trim()
}

function contactChannelCount(logs, channel) {
  const rows = Array.isArray(logs) ? logs : []
  if (String(channel || '').trim().toLowerCase() === 'all') return rows.length
  const expected = normalizeContactChannel(channel).toLowerCase()
  return rows.filter((log) => normalizeContactChannel(log?.channel).toLowerCase() === expected).length
}

function filterContactHistory(logs, channel) {
  const rows = Array.isArray(logs) ? logs : []
  if (String(channel || '').trim().toLowerCase() === 'all') return rows
  const expected = normalizeContactChannel(channel).toLowerCase()
  return rows.filter((log) => normalizeContactChannel(log?.channel).toLowerCase() === expected)
}

function filterFieldEmployees(rows, { search = '', status = '', employeeSelection = '', employeeSelectionMatches = false } = {}) {
  const query = String(search).trim().toLowerCase()
  const selected = String(status).trim().toLowerCase()
  return (rows || []).filter((row) => {
    const attendanceStatus = String(row.attendance?.status || '').toLowerCase()
    if (query && !`${row.name || ''} ${row.roleName || ''} ${row.officeName || ''}`.toLowerCase().includes(query)) return false
    if (employeeSelectionMatches && employeeSelection && row.name !== employeeSelection && row.employeeId !== employeeSelection) return false
    if (!selected || selected.includes('everyone') || selected === 'all') return true
    if (selected.includes('checked') || selected === 'present') return !!row.attendance?.checkInAt
    if (selected === 'late') return attendanceStatus === 'late'
    if (selected === 'leave') return attendanceStatus === 'leave'
    if (selected === 'gps') return !!row.missingSignal || Number(row.gpsGapMinutes || 0) > 0
    if (selected.includes('attention') || selected === 'flag') {
      return !!row.missingSignal || attendanceStatus === 'late' || (row.unplannedStops?.length || 0) > 0 || Number(row.followUpsMissed || 0) > 0 || Number(row.gpsGapMinutes || 0) > 0
    }
    if (selected.includes('not in') || selected === 'away') return !row.attendance?.checkInAt || ['leave', 'off', 'absent'].includes(attendanceStatus)
    return true
  })
}

function visitDurationLabel(visit) {
  if (!visit?.checkOutAt || !visit?.checkInAt) return 'In progress'
  const minutes = Math.max(0, Math.round((Date.parse(visit.checkOutAt) - Date.parse(visit.checkInAt)) / 60000))
  return `${Math.floor(minutes / 60)} h ${minutes % 60} m`
}

function projectFieldMapLocations(locations, limit = 5) {
  const latestByEmployee = new Map()
  for (const point of locations || []) {
    const latitude = Number(point.latitude), longitude = Number(point.longitude), timestamp = Date.parse(point.timestamp)
    if (!point.employeeId || point.latitude == null || point.longitude == null || !Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180 || !Number.isFinite(timestamp)) continue
    const previous = latestByEmployee.get(point.employeeId)
    if (!previous || timestamp > Date.parse(previous.timestamp)) latestByEmployee.set(point.employeeId, point)
  }
  const points = [...latestByEmployee.values()].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp)).slice(0, limit)
  if (!points.length) return []
  const latitudes = points.map((point) => Number(point.latitude)), longitudes = points.map((point) => Number(point.longitude))
  const minLat = Math.min(...latitudes), maxLat = Math.max(...latitudes), minLon = Math.min(...longitudes), maxLon = Math.max(...longitudes)
  return points.map((point) => {
    const x = maxLon === minLon ? 50 : 8 + 84 * (Number(point.longitude) - minLon) / (maxLon - minLon)
    const y = maxLat === minLat ? 50 : 92 - 84 * (Number(point.latitude) - minLat) / (maxLat - minLat)
    return { point, style: { left: `${x}%`, top: `${y}%` } }
  })
}

function mergeLiveLocations(trackingRows, fieldLiveRows, permittedIds = null) {
  const byEmployee = new Map()
  const isPermitted = (id) => !permittedIds || permittedIds.has(id)
  const deriveStatus = (ts) => {
    if (!Number.isFinite(ts)) return 'offline'
    const age = Date.now() - ts
    if (age <= 180000) return 'stationary'
    if (age <= 900000) return 'stale'
    return 'offline'
  }
  for (const row of [...(fieldLiveRows || []), ...(trackingRows || [])]) {
    if (!row?.employeeId || !isPermitted(row.employeeId)) continue
    const ts = Date.parse(row.capturedAt || row.timestamp || row.createdAt || '')
    const prev = byEmployee.get(row.employeeId)
    const prevTs = prev ? Date.parse(prev.capturedAt || prev.timestamp || prev.createdAt || '') : -1
    if (!prev || (!Number.isNaN(ts) && (Number.isNaN(prevTs) || ts >= prevTs))) {
      const merged = { ...(prev || {}), ...row }
      if (!merged.capturedAt && merged.timestamp) merged.capturedAt = merged.timestamp
      if (!merged.timestamp && merged.capturedAt) merged.timestamp = merged.capturedAt
      if (!merged.status) merged.status = deriveStatus(ts)
      byEmployee.set(row.employeeId, merged)
    }
  }
  return [...byEmployee.values()]
}

function computeFieldKpis({ summaries = [], visits = [], locations = [] } = {}) {
  const totalActive = summaries.filter((row) => row.active !== false).length
  const checkedIn = summaries.filter((row) => row.attendance?.checkInAt).length
  const notCheckedIn = Math.max(0, totalActive - checkedIn)
  const activeVisitEmployees = new Set(
    visits.filter((v) => !v.checkOutAt && v.status === 'active').map((v) => v.employeeId),
  )
  const onVisit = activeVisitEmployees.size
  const travelling = locations.filter(
    (loc) => loc.status === 'live' && !activeVisitEmployees.has(loc.employeeId),
  ).length
  const unplannedStops = summaries.reduce((sum, row) => sum + (row.unplannedStops?.length || 0), 0)
  const noSignal = locations.length
    ? locations.filter((loc) => loc.status === 'stale' || loc.status === 'offline').length
    : summaries.filter((row) => row.missingSignal).length
  const locById = new Map(locations.map((loc) => [loc.employeeId, loc]))
  const needsAttentionCount = summaries.filter((row) => {
    const locStatus = locById.get(row.employeeId)?.status
    return (row.unplannedStops?.length || 0) > 0 || !!row.missingSignal || locStatus === 'stale' || locStatus === 'offline'
  }).length
  const totalDistanceKm = summaries.reduce((sum, row) => sum + Number(row.recordedDistanceKm || 0), 0)
  const completedVisits = visits.filter((v) => v.status === 'completed' || !!v.checkOutAt).length
  const plannedVisits = Math.max(visits.length, summaries.reduce((sum, row) => sum + Number(row.plannedVisits || 0), 0))
  const late = summaries.filter((row) => row.attendance?.status === 'late').length
  const leaveCount = summaries.filter((row) => row.attendance?.status === 'leave').length
  const followUpsMissed = summaries.reduce((sum, row) => sum + Number(row.followUpsMissed || 0), 0)
  const gpsGaps = summaries.filter((row) => !!row.missingSignal || Number(row.gpsGapMinutes || 0) > 0).length
  return {
    totalActive,
    checkedIn,
    notCheckedIn,
    onVisit,
    travelling,
    unplannedStops,
    noSignal,
    needsAttentionCount,
    totalDistanceKm,
    completedVisits,
    plannedVisits,
    totalVisits: visits.length,
    late,
    leaveCount,
    followUpsMissed,
    gpsGaps,
  }
}

function formatWithinRadiusLabel(visit, siteRadiusMetres = 200) {
  if (!visit) return '—'
  const radius = Number(siteRadiusMetres || 200)
  if (visit.distanceMetres != null && Number.isFinite(Number(visit.distanceMetres))) {
    const m = Math.round(Number(visit.distanceMetres))
    const inside = m <= radius
    return inside ? `Yes (${m} m)` : `No (${m} m)`
  }
  if (visit.insideRadius === true) return 'Yes'
  if (visit.insideRadius === false) return 'No'
  return '—'
}

function formatTravelToSiteLabel(visit, siteRadiusMetres = 200) {
  if (!visit) return '—'
  const parts = []
  if (visit.travelMinutesToSite != null && Number.isFinite(Number(visit.travelMinutesToSite))) {
    const mins = Math.max(0, Math.round(Number(visit.travelMinutesToSite)))
    parts.push(mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} m` : `${mins} min`)
  }
  if (visit.travelDistanceKmToSite != null && Number.isFinite(Number(visit.travelDistanceKmToSite))) {
    parts.push(`${Number(visit.travelDistanceKmToSite).toFixed(1)} km`)
  }
  if (parts.length) return parts.join(' · ')
  return formatWithinRadiusLabel(visit, siteRadiusMetres)
}

function buildCheckinsModel({
  summaries = [],
  attendance = [],
  attendanceSummary = null,
  visits = [],
  locations = [],
  offices = [],
  leads = [],
  search = '',
  officeId = '',
  managerId = '',
  chipFilter = 'all',
} = {}) {
  const officeById = new Map((offices || []).map((o) => [o.id, o]))
  const locById = new Map((locations || []).map((l) => [l.employeeId, l]))
  const attById = new Map((attendance || []).map((a) => [a.employeeId, a]))
  const leadsById = new Map((leads || []).map((l) => [l.id, l]))
  const activeVisitById = new Map(
    (visits || []).filter((v) => !v.checkOutAt && v.status === 'active').map((v) => [v.employeeId, v]),
  )

  const combined = (summaries || []).map((row) => {
    const att = attById.get(row.employeeId) || row.attendance || {}
    const loc = locById.get(row.employeeId)
    const activeVisit = activeVisitById.get(row.employeeId)
    const office = officeById.get(att.officeId || row.officeId)
    const status = String(att.status || '').toLowerCase()
    const checkedIn = !!att.checkInAt
    const isLate = status === 'late'
    const isLeave = status === 'leave'
    const isOff = status === 'off' || status === 'holiday'
    const markedAbsent = !!att.markedAbsent
    const isField = row.isField != null ? !!row.isField : ((row.visits || 0) > 0 || !!activeVisit || !!loc)
    return {
      employeeId: row.employeeId,
      name: row.name || 'Employee',
      roleName: row.roleName || 'Team member',
      phone: row.phone || '',
      officeId: att.officeId || row.officeId || '',
      officeName: office?.name || row.officeName || '—',
      officeRadiusMetres: Number(office?.geofenceRadiusMetres || 120),
      managerId: row.managerId || '',
      managerName: row.managerName || '—',
      checkInAt: att.checkInAt || null,
      checkOutAt: att.checkOutAt || null,
      lateMinutes: Number(att.lateMinutes || 0),
      schedule: att.schedule || null,
      attendanceStatus: att.status || (checkedIn ? 'present' : 'not_checked_in'),
      checkedIn,
      isLate,
      isLeave,
      isOff,
      markedAbsent,
      absentReason: att.absentReason || '',
      insideRadius: att.insideRadius,
      outsideRadiusReason: att.outsideRadiusReason || '',
      locationUnavailableReason: att.locationUnavailableReason || '',
      isField,
      trackingStatus: loc?.status || 'offline',
      latitude: loc?.latitude ?? att.latitude ?? null,
      longitude: loc?.longitude ?? att.longitude ?? null,
      capturedAt: loc?.capturedAt || loc?.timestamp || null,
      activeVisitCustomer: activeVisit ? (leadsById.get(activeVisit.leadId)?.companyName || activeVisit.leadId) : '',
      recordedDistanceKm: Number(row.recordedDistanceKm || 0),
      visitsCount: Number(row.visits || 0),
    }
  })

  const query = String(search || '').trim().toLowerCase()
  const filtered = combined.filter((item) => {
    if (officeId && item.officeId !== officeId) return false
    if (managerId && item.managerId !== managerId) return false
    if (query && !`${item.name} ${item.roleName} ${item.officeName} ${item.managerName}`.toLowerCase().includes(query)) return false
    if (chipFilter === 'checked') return item.checkedIn
    if (chipFilter === 'late') return item.isLate
    if (chipFilter === 'not_in') return !item.checkedIn && !item.isLeave && !item.isOff
    if (chipFilter === 'field') return item.isField
    if (chipFilter === 'office') return !item.isField
    return true
  })

  const total = attendanceSummary?.total ?? combined.length
  const checkedInCount = combined.filter((i) => i.checkedIn).length
  const lateCount = attendanceSummary?.late ?? combined.filter((i) => i.isLate).length
  const leaveCount = attendanceSummary?.leave ?? combined.filter((i) => i.isLeave).length
  const notCheckedInList = combined.filter((i) => !i.checkedIn && !i.isLeave && !i.isOff)
  const notCheckedInCount = Math.max(0, total - checkedInCount - leaveCount)
  const activeVisitsCount = activeVisitById.size

  const alerts = []
  for (const item of combined) {
    if (item.isLate) alerts.push({ employeeId: item.employeeId, kind: 'late', text: `${item.name} · checked in ${item.lateMinutes ? `${item.lateMinutes} min ` : ''}late` })
    else if (item.insideRadius === false) alerts.push({ employeeId: item.employeeId, kind: 'outside', text: `${item.name} · outside office radius${item.outsideRadiusReason ? ` (${item.outsideRadiusReason})` : ''}` })
    else if (!item.checkedIn && !item.isLeave && !item.isOff) alerts.push({ employeeId: item.employeeId, kind: 'missing', text: `${item.name} · ${item.markedAbsent ? 'marked absent' : 'not checked in yet'}` })
  }

  const officeOnly = filtered.filter((i) => !i.isField)
  return {
    rows: filtered,
    officeRows: officeOnly.length ? officeOnly : filtered,
    fieldRows: filtered.filter((i) => i.isField),
    notCheckedInRows: notCheckedInList,
    alerts: alerts.slice(0, 8),
    counts: {
      total,
      checkedIn: checkedInCount,
      late: lateCount,
      leave: leaveCount,
      notCheckedIn: notCheckedInCount,
      activeVisits: activeVisitsCount,
      fieldStaff: combined.filter((i) => i.isField).length,
      officeStaff: combined.filter((i) => !i.isField).length,
    },
  }
}

function buildDayReportFlags({ summaries = [], routesByEmployee = {}, visits = [], leads = [], siteRadiusMetres = 200 } = {}) {
  const leadsById = new Map((leads || []).map((l) => [l.id, l]))
  const empById = new Map((summaries || []).map((s) => [s.employeeId, s]))
  const flags = []
  for (const sum of summaries || []) {
    const route = routesByEmployee[sum.employeeId]
    const stops = route?.stops || sum.unplannedStops || []
    for (const stop of stops) {
      flags.push({
        id: `stop-${sum.employeeId}-${stop.from || flags.length}`,
        employeeId: sum.employeeId,
        kind: 'stop',
        title: `${sum.name} · unplanned stop (${Math.round(Number(stop.minutes || 0))} min)`,
        detail: stop.from ? `From ${new Date(stop.from).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Away from customer site',
      })
    }
    if (sum.missingSignal) {
      flags.push({
        id: `signal-${sum.employeeId}`,
        employeeId: sum.employeeId,
        kind: 'signal',
        title: `${sum.name} · no GPS signal`,
        detail: sum.signalAgeMinutes != null ? `Last signal ${Math.round(Number(sum.signalAgeMinutes))} min ago` : 'No recent GPS sample',
      })
    }
  }
  const radius = Number(siteRadiusMetres || 200)
  for (const v of visits || []) {
    const outside = v.insideRadius === false || (v.distanceMetres != null && Number(v.distanceMetres) > radius)
    if (outside) {
      const emp = empById.get(v.employeeId)
      const lead = leadsById.get(v.leadId)
      flags.push({
        id: `radius-${v.id}`,
        employeeId: v.employeeId,
        kind: 'radius',
        title: `${emp?.name || 'Member'} · outside ${radius} m at ${lead?.companyName || v.customerName || v.leadId}`,
        detail: v.outsideRadiusReason || (v.distanceMetres != null ? `${Math.round(Number(v.distanceMetres))} m from pin` : 'Outside site radius'),
      })
    }
  }
  return flags
}

function buildPersonTimeline({ summary = null, routeData = null, visits = [], leads = [], replayTimestampMs = null } = {}) {
  const leadsById = new Map((leads || []).map((l) => [l.id, l]))
  const fmtClock = (iso) => (iso ? new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—')
  const fmtMins = (mins) => {
    const m = Math.max(0, Math.round(Number(mins || 0)))
    return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} m` : `${m} min`
  }
  const events = []
  if (summary?.attendance?.checkInAt) {
    const ts = Date.parse(summary.attendance.checkInAt)
    events.push({
      id: `checkin-${summary.employeeId}`,
      kind: 'checkin',
      startMs: ts,
      endMs: ts + 60000,
      timeLabel: fmtClock(summary.attendance.checkInAt),
      title: 'Checked in',
      subtitle: summary.attendance.officeName
        ? `Office · ${summary.attendance.officeName}${summary.attendance.insideRadius === true ? ' (inside office radius)' : summary.attendance.insideRadius === false ? ' (outside office radius)' : ''}`
        : 'Checked in for duty',
      chip: summary.attendance.status === 'late' ? `${summary.attendance.lateMinutes || ''} min late`.trim() : '',
    })
  }

  const routeVisits = (routeData?.visits?.length ? routeData.visits : visits || [])
    .slice()
    .sort((a, b) => Date.parse(a.checkInAt || '') - Date.parse(b.checkInAt || ''))

  routeVisits.forEach((v, idx) => {
    const startMs = Date.parse(v.checkInAt || '')
    const endMs = v.checkOutAt ? Date.parse(v.checkOutAt) : (Number.isFinite(startMs) ? Date.now() : NaN)
    const lead = leadsById.get(v.leadId)
    const name = v.customerName || lead?.companyName || v.leadId || 'Customer visit'
    const city = v.customerCity || lead?.city || ''
    const isLive = !v.checkOutAt && v.status === 'active'
    const durMins = Number.isFinite(startMs) && Number.isFinite(endMs) ? Math.max(0, Math.round((endMs - startMs) / 60000)) : 0
    const arrStr = `Arrived ${fmtClock(v.checkInAt)}`
    const leftStr = v.checkOutAt ? `left ${fmtClock(v.checkOutAt)}` : 'still on site'
    const outcomeStr = v.outcomeName || v.outcome || v.objective || ''
    events.push({
      id: `visit-${v.id || idx}`,
      kind: 'visit',
      startMs: Number.isFinite(startMs) ? startMs : idx,
      endMs: Number.isFinite(endMs) ? endMs : startMs,
      timeLabel: fmtClock(v.checkInAt),
      badge: String(idx + 1),
      title: city ? `${name} · ${city}` : name,
      chip: isLive ? `${fmtMins(durMins)} · live` : `${fmtMins(durMins)} on site`,
      live: isLive,
      subtitle: [arrStr, leftStr, outcomeStr].filter(Boolean).join(' · '),
    })
  })

  for (const [idx, seg] of (routeData?.travel || []).entries()) {
    const startMs = Date.parse(seg.from || '')
    const endMs = Date.parse(seg.to || '')
    if (!Number.isFinite(startMs)) continue
    events.push({
      id: `travel-${idx}-${seg.from}`,
      kind: 'travel',
      startMs,
      endMs: Number.isFinite(endMs) ? endMs : startMs,
      timeLabel: fmtClock(seg.from),
      title: 'Travel',
      chip: fmtMins(seg.minutes),
      subtitle: `${Number(seg.distanceKm || 0).toFixed(1)} km · ${fmtClock(seg.from)} – ${fmtClock(seg.to)}`,
    })
  }

  for (const [idx, stop] of (routeData?.stops || summary?.unplannedStops || []).entries()) {
    const startMs = Date.parse(stop.from || '')
    const endMs = Date.parse(stop.to || '')
    if (!Number.isFinite(startMs)) continue
    events.push({
      id: `stop-${idx}-${stop.from}`,
      kind: 'stop',
      startMs,
      endMs: Number.isFinite(endMs) ? endMs : startMs,
      timeLabel: fmtClock(stop.from),
      badge: '!',
      title: 'Unplanned stop',
      chip: fmtMins(stop.minutes),
      subtitle: `No customer within radius · ${fmtClock(stop.from)}${stop.to ? ` – ${fmtClock(stop.to)}` : ''}`,
    })
  }

  events.sort((a, b) => (a.startMs || 0) - (b.startMs || 0))

  if (Number.isFinite(replayTimestampMs) && events.length) {
    let activeIdx = -1
    for (let i = 0; i < events.length; i += 1) {
      if (events[i].startMs <= replayTimestampMs && replayTimestampMs <= (events[i].endMs || events[i].startMs)) {
        activeIdx = i
        break
      }
      if (events[i].startMs <= replayTimestampMs) activeIdx = i
    }
    if (activeIdx >= 0) events[activeIdx] = { ...events[activeIdx], active: true }
  }

  return events
}

function resolvePerfDateRange(preset, todayStr, custom = {}) {
  const base = /^\d{4}-\d{2}-\d{2}$/.test(String(todayStr || '')) ? todayStr : new Date().toISOString().slice(0, 10)
  const addDays = (dateStr, delta) => {
    const d = new Date(`${dateStr}T12:00:00Z`)
    d.setUTCDate(d.getUTCDate() + delta)
    return d.toISOString().slice(0, 10)
  }
  if (preset === 'yday') {
    const y = addDays(base, -1)
    return { fromDate: y, toDate: y }
  }
  if (preset === 'week') {
    const d = new Date(`${base}T12:00:00Z`)
    const offset = (d.getUTCDay() + 6) % 7
    return { fromDate: addDays(base, -offset), toDate: base }
  }
  if (preset === '7d') {
    return { fromDate: addDays(base, -6), toDate: base }
  }
  if (preset === 'date') {
    const picked = /^\d{4}-\d{2}-\d{2}$/.test(String(custom.date || '')) ? custom.date : base
    return { fromDate: picked, toDate: picked }
  }
  if (preset === 'range') {
    const fromDate = /^\d{4}-\d{2}-\d{2}$/.test(String(custom.fromDate || '')) ? custom.fromDate : base
    const toDate = /^\d{4}-\d{2}-\d{2}$/.test(String(custom.toDate || '')) ? custom.toDate : fromDate
    return { fromDate, toDate }
  }
  return { fromDate: base, toDate: base }
}

function buildPerformanceRows({
  summaries = [],
  visits = [],
  leads = [],
  siteRadiusMetres = 200,
  search = '',
  status = '',
  stripFilter = '',
  employeeSelection = '',
  employeeSelectionMatches = false,
} = {}) {
  const radius = Number(siteRadiusMetres || 200)
  const leadsById = new Map((leads || []).map((l) => [l.id, l]))
  const effectiveStatus = stripFilter && stripFilter !== 'all' ? stripFilter : status
  const matching = filterFieldEmployees(summaries, {
    search,
    status: effectiveStatus,
    employeeSelection,
    employeeSelectionMatches,
  })
  return matching.map((row) => {
    const empVisits = (row.visitRecords?.length ? row.visitRecords : (visits || []).filter((v) => v.employeeId === row.employeeId))
    const uniqueLeads = new Set(empVisits.map((v) => v.leadId).filter(Boolean)).size
    const followUps = empVisits.filter((v) => !!v.followUpDate).length
    const insideCount = row.insideRadius != null
      ? Number(row.insideRadius)
      : empVisits.filter((v) => v.insideRadius === true || (v.distanceMetres != null && Number(v.distanceMetres) <= radius)).length
    const totalVisits = Number(row.visits ?? empVisits.length ?? 0)
    const plannedVisits = Math.max(totalVisits, Number(row.plannedVisits || 0))
    const completedVisits = Number(row.completedVisits ?? empVisits.filter((v) => v.status === 'completed' || !!v.checkOutAt).length ?? 0)
    const visitChips = empVisits.map((v) => {
      const lead = leadsById.get(v.leadId)
      const isLive = !v.checkOutAt && v.status === 'active'
      const outside = v.insideRadius === false || (v.distanceMetres != null && Number(v.distanceMetres) > radius)
      return {
        id: v.id || `${v.leadId}-${v.checkInAt}`,
        customerName: v.customerName || lead?.companyName || v.leadId || 'Customer',
        duration: visitDurationLabel(v),
        outcome: v.outcomeName || v.outcome || (isLive ? 'On site now' : ''),
        isLive,
        outside,
      }
    })
    const leadsNew = Number(row.leadsNew || 0)
    const leadsMoved = Number(row.leadsMoved || 0)
    const proposalsSent = Number(row.proposalsSent || 0)
    const followUpsDone = Number(row.followUpsDone || 0)
    const followUpsDue = Number(row.followUpsDue || 0)
    const followUpsMissed = Number(row.followUpsMissed || 0)
    const tasksDone = Number(row.tasksDone || 0)
    const tasksOverdue = Number(row.tasksOverdue || 0)
    const unplannedStopsCount = Array.isArray(row.unplannedStops) ? row.unplannedStops.length : 0
    const flagCount = unplannedStopsCount
      + (row.missingSignal ? 1 : 0)
      + (row.attendance?.status === 'late' ? 1 : 0)
      + (followUpsMissed > 0 ? 1 : 0)
      + visitChips.filter((c) => c.outside).length
    return {
      ...row,
      totalVisits,
      plannedVisits,
      completedVisits,
      insideCount,
      visitChips,
      onSiteRadiusLabel: `${insideCount} of ${totalVisits} in ${radius} m`,
      leadsFollowUpsLabel: `${uniqueLeads} leads · ${followUps} follow-ups`,
      leadsNew,
      leadsMoved,
      proposalsSent,
      followUpsDone,
      followUpsDue,
      followUpsMissed,
      tasksDone,
      tasksOverdue,
      distanceKm: Number(row.recordedDistanceKm || 0),
      travelMinutes: Math.round(Number(row.travelMinutes || 0)),
      minutesAtCustomers: Math.round(Number(row.minutesAtCustomers || 0)),
      gpsGapMinutes: Math.round(Number(row.gpsGapMinutes || 0)),
      unplannedStopsCount,
      flagCount,
    }
  })
}

function buildFieldExportPayload({
  screen = 'field-activity-report',
  text = '',
  format = '',
  fromDate = '',
  toDate = '',
  employeeId = '',
  officeId = '',
  managerId = '',
} = {}) {
  const rawFormat = String(format || '').toLowerCase()
  const detected = rawFormat || (/pdf/i.test(text) ? 'pdf' : /excel|xlsx/i.test(text) ? 'xlsx' : 'csv')
  if (!['csv', 'xlsx', 'pdf', 'docx', 'zip'].includes(detected)) {
    return { error: `Unsupported export format: ${detected}` }
  }
  if (!fromDate || !toDate || fromDate > toDate) {
    return { error: 'Select a valid date range (From date must be on or before To date).' }
  }
  const reportType = screen === 'field-activity-checkins'
    ? 'check-ins'
    : screen === 'field-activity-perf'
      ? 'performance'
      : 'day-report'
  const payload = {
    format: detected,
    reportType,
    fromDate,
    toDate,
  }
  if (employeeId) payload.employeeId = employeeId
  if (officeId) payload.officeId = officeId
  if (managerId) payload.managerId = managerId
  const filename = `Grid-${reportType}-${fromDate === toDate ? fromDate : `${fromDate}_to_${toDate}`}.${detected}`
  return { payload, filename }
}

function findActiveVisit(visits = []) {
  return (visits || []).find(
    (visit) => !visit?.checkOutAt && !['completed', 'checked_out', 'closed'].includes(String(visit?.status || '').toLowerCase()),
  ) || null
}

function resolveVisitCheckoutFields(visit = {}, formValues = {}, leadFollowUpDate = '', suggestedFollowUp = '') {
  const pick = (key, fallback) => {
    const v = formValues[key]
    return v !== undefined && v !== null && String(v).trim() !== '' ? String(v) : String(fallback || '')
  }
  const outcomeId = pick('lead-detail-live-visit-outcome', visit.outcomeId || '')
  const achievement = pick('lead-detail-live-visit-achievement', visit.objectiveResult || '')
  const nextStepTypeId = pick('lead-detail-live-visit-next', visit.nextStepTypeId || '')
  const nextStepText = pick('lead-detail-live-visit-next-text', visit.nextStepText || '').trim()
  const notes = pick('lead-detail-live-visit-notes', visit.notes || '').trim()
  const followUpDate = pick(
    'lead-detail-live-visit-follow-up',
    visit.followUpDate || leadFollowUpDate || suggestedFollowUp || '',
  ).trim()
  return { outcomeId, achievement, nextStepTypeId, nextStepText, notes, followUpDate }
}

module.exports = { listFromResponse, normalizeContactChannel, contactChannelCount, filterContactHistory, filterFieldEmployees, visitDurationLabel, projectFieldMapLocations, mergeLiveLocations, computeFieldKpis, formatWithinRadiusLabel, formatTravelToSiteLabel, buildCheckinsModel, buildDayReportFlags, buildPersonTimeline, resolvePerfDateRange, buildPerformanceRows, buildFieldExportPayload, findActiveVisit, resolveVisitCheckoutFields }
