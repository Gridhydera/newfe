const VALID_STATUSES = new Set(['live', 'stationary', 'stale', 'offline'])

function normalizeTrackingStatus(status, speedMetresPerSecond = 0) {
  const lower = String(status || '').trim().toLowerCase()
  if (VALID_STATUSES.has(lower)) return lower
  if (lower === 'active') return Number(speedMetresPerSecond || 0) < 0.5 ? 'stationary' : 'live'
  return Number(speedMetresPerSecond || 0) < 0.5 ? 'stationary' : 'live'
}

function applyLocation(rows, point) {
  if (!point?.employeeId) return rows
  const incomingMs = point.capturedAt ? Date.parse(point.capturedAt) : NaN
  return (rows || []).map((row) => {
    if (row.employeeId !== point.employeeId) return row
    const existingMs = row.capturedAt ? Date.parse(row.capturedAt) : NaN
    if (Number.isFinite(existingMs) && Number.isFinite(incomingMs) && incomingMs < existingMs) {
      return row
    }
    const lat = Number(point.latitude)
    const lon = Number(point.longitude)
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
      return row
    }
    return {
      ...row,
      ...point,
      latitude: lat,
      longitude: lon,
      status: normalizeTrackingStatus(point.status, point.speedMetresPerSecond),
    }
  })
}

module.exports = { applyLocation, normalizeTrackingStatus }
