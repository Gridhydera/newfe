function buildReportRunPayload({ period = 'all', fromDate = '', toDate = '', stateLabel = '', ownerLabel = '' } = {}) {
  const payload = {}
  const pMap = {
    all: 'all',
    today: 'today',
    yesterday: 'yesterday',
    week: 'thisweek',
    thisweek: 'thisweek',
    lastweek: 'lastweek',
    month: 'thismonth',
    thismonth: 'thismonth',
    lastmonth: 'lastmonth',
    '3': 'last3',
    last3: 'last3',
    '6': 'custom',
    '12': 'custom',
    custom: 'custom',
  }
  const normalized = pMap[String(period || 'all').toLowerCase()] || 'all'
  payload.period = normalized
  if (normalized === 'custom') {
    const end = toDate ? String(toDate).slice(0, 10) : new Date().toISOString().slice(0, 10)
    let start = fromDate ? String(fromDate).slice(0, 10) : ''
    if (!start) {
      const d = new Date(`${end}T12:00:00Z`)
      d.setUTCMonth(d.getUTCMonth() - (String(period) === '12' ? 12 : 6))
      start = d.toISOString().slice(0, 10)
    }
    payload.fromDate = start
    payload.toDate = end
  }
  const filters = {}
  if (stateLabel && stateLabel !== 'All states' && stateLabel !== 'all') filters.state = stateLabel
  if (ownerLabel && ownerLabel !== 'All engineers' && ownerLabel !== 'all') filters.owner = ownerLabel
  if (Object.keys(filters).length) payload.filters = filters
  return payload
}

function formatReportCell(val, type) {
  if (val === null || val === undefined || val === '') return '—'
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return '—'
    if (type === 'pct') return `${(val * 100).toFixed(1)}%`
    if (type === 'inr') return `₹${Math.round(val).toLocaleString('en-IN')}`
    return val.toLocaleString('en-IN', { maximumFractionDigits: 2 })
  }
  if (typeof val === 'object') return JSON.stringify(val)
  return String(val)
}

function mapReportCardKeyToId(key) {
  const m = String(key || '').match(/^reports-(\d+)$/)
  if (!m) return null
  const n = Number(m[1])
  if (n < 185 || n > 345 || (n - 185) % 10 !== 0) return null
  return String((n - 185) / 10 + 1)
}

function buildChartCsv(chart) {
  if (!chart) return ''
  const series = Array.isArray(chart.series) && chart.series[0] !== null ? chart.series.map(String) : ['Count']
  const header = [chart.dimLabel || chart.dim || 'Category', ...series].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')
  const lines = (chart.categories || []).map((c) => {
    const vals = Array.isArray(c.values) ? c.values : [0]
    return [c.category ?? '—', ...vals].map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')
  })
  return '\ufeff' + [header, ...lines].join('\r\n')
}

module.exports = { buildReportRunPayload, formatReportCell, mapReportCardKeyToId, buildChartCsv }
