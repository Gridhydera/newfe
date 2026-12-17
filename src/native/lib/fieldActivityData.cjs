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
    if (!selected || selected.includes('everyone')) return true
    if (selected.includes('checked')) return !!row.attendance?.checkInAt
    if (selected.includes('attention')) return !!row.missingSignal
    if (selected.includes('not in')) return !row.attendance?.checkInAt || ['leave', 'off'].includes(attendanceStatus)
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

module.exports = { listFromResponse, normalizeContactChannel, contactChannelCount, filterContactHistory, filterFieldEmployees, visitDurationLabel, projectFieldMapLocations }
