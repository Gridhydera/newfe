export function buildDashboardQueryParams({ range = '6', fromDate = '', toDate = '', officeId = '', ownerId = '', stateId = '', leadTypeId = '' } = {}) {
  const params = new URLSearchParams({ range: String(range || '6') })
  if (String(range) === 'custom') {
    if (fromDate) params.set('fromDate', String(fromDate))
    if (toDate) params.set('toDate', String(toDate))
  }
  if (officeId) params.set('officeId', String(officeId))
  if (ownerId) params.set('ownerId', String(ownerId))
  if (stateId) params.set('stateId', String(stateId))
  if (leadTypeId) params.set('leadTypeId', String(leadTypeId))
  return params
}

export function buildTodayQueryParams({ officeId = '', date = '' } = {}) {
  const params = new URLSearchParams()
  if (officeId) params.set('officeId', String(officeId))
  if (date) params.set('date', String(date))
  return params
}

export function formatDashboardTrend(trendObj, unavailableFallback = '—') {
  const pct = trendObj?.percent ?? trendObj?.changePercent
  if (pct == null || !Number.isFinite(Number(pct))) return unavailableFallback
  const n = Number(pct)
  return `${n > 0 ? '+' : ''}${n}%`
}

export function buildDashboardCsvRows(dashboard) {
  if (!dashboard) return []
  const series = Array.isArray(dashboard.leadSeries) ? dashboard.leadSeries : []
  if (series.length) {
    return series.map((item) => ({
      Period: item.label || item.key || '',
      LeadsCreated: Number(item.created || 0),
      ProposalsSent: Number(item.proposals || 0),
      Won: Number(item.won || 0),
      AnnualSaving: Number(item.saving || 0),
    }))
  }
  return [{
    Date: dashboard.date || '',
    OpenLeads: Number(dashboard.openLeadCount || 0),
    ActiveTasks: Number(dashboard.taskCount || 0),
    AnnualSaving: Number(dashboard.sales?.annualSaving?.value || 0),
  }]
}
