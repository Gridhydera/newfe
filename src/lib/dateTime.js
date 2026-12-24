const DEFAULT_TZ = 'Asia/Kolkata'

function pad2(n) {
  return String(n).padStart(2, '0')
}

export function getOrgTimeZone() {
  if (typeof window !== 'undefined' && window.__GRID_ORG_TZ) {
    return window.__GRID_ORG_TZ
  }
  return DEFAULT_TZ
}

/**
 * Formats any ISO timestamp, Date, or YYYY-MM-DDTHH:mm string as `DD-MM-YYYY hh:mm A`
 * in the configured organization timezone.
 */
export function formatDateTime(value, timeZone = getOrgTimeZone()) {
  if (value === null || value === undefined || value === '') return ''
  const raw = String(value).trim()
  if (!raw) return ''

  // Direct local YYYY-MM-DDTHH:mm(optional :ss) without timezone offset
  const localMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/)
  if (localMatch && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(raw)) {
    const [, y, m, d, hhStr, mm] = localMatch
    const hh24 = Number(hhStr)
    const meridiem = hh24 >= 12 ? 'PM' : 'AM'
    const hh12 = hh24 % 12 || 12
    return `${d}-${m}-${y} ${pad2(hh12)}:${mm} ${meridiem}`
  }

  // Pure date YYYY-MM-DD (no time) -> default to 12:00 AM if explicitly formatted as date-time
  const dateOnly = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (dateOnly) {
    const [, y, m, d] = dateOnly
    return `${d}-${m}-${y} 12:00 AM`
  }

  const dt = value instanceof Date ? value : new Date(raw)
  if (Number.isNaN(dt.getTime())) return raw

  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).formatToParts(dt)
    const get = (type) => parts.find((p) => p.type === type)?.value || ''
    const day = get('day')
    const month = get('month')
    const year = get('year')
    const hour = pad2(get('hour'))
    const minute = pad2(get('minute'))
    const dayPeriod = (get('dayPeriod') || 'AM').toUpperCase()
    return `${day}-${month}-${year} ${hour}:${minute} ${dayPeriod}`
  } catch {
    const y = dt.getFullYear()
    const m = pad2(dt.getMonth() + 1)
    const d = pad2(dt.getDate())
    const hh24 = dt.getHours()
    const mm = pad2(dt.getMinutes())
    const meridiem = hh24 >= 12 ? 'PM' : 'AM'
    const hh12 = pad2(hh24 % 12 || 12)
    return `${d}-${m}-${y} ${hh12}:${mm} ${meridiem}`
  }
}

export function formatDateOnly(value) {
  if (!value) return ''
  const raw = String(value).trim()
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (m) return `${m[3]}-${m[2]}-${m[1]}`
  return raw
}

export function parseDateTimeParts(value, defaultTime = '00:00') {
  const raw = String(value || '').trim()
  const [defH, defM] = String(defaultTime || '00:00').split(':').map(Number)
  let date = ''
  let hh24 = Number.isFinite(defH) ? defH : 0
  let mm = Number.isFinite(defM) ? defM : 0

  const mFull = raw.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})/)
  if (mFull) {
    date = mFull[1]
    hh24 = Number(mFull[2])
    mm = Number(mFull[3])
  } else {
    const mDate = raw.match(/^(\d{4}-\d{2}-\d{2})$/)
    if (mDate) date = mDate[1]
  }

  const meridiem = hh24 >= 12 ? 'PM' : 'AM'
  const hour12 = pad2(hh24 % 12 || 12)
  return { date, hour12, minute: pad2(mm), meridiem }
}

export function composeDateTimeValue(date, hour12, minute, meridiem) {
  if (!date) return ''
  let h = Number(hour12) || 12
  if (meridiem === 'PM' && h < 12) h += 12
  if (meridiem === 'AM' && h === 12) h = 0
  const m = Math.max(0, Math.min(59, Number(minute) || 0))
  return `${date}T${pad2(h)}:${pad2(m)}`
}
