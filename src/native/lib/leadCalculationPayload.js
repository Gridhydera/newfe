export function parseLeadConsumption(raw, allowRange = false) {
  if (raw == null || String(raw).trim() === '') return null
  const normalized = String(raw).replace(/,/g, '').replace(/[\u2010-\u2015\u2212\uFE63\uFF0D]/g, '-').trim()
  const match = normalized.match(allowRange
    ? /^\s*(\d+(?:\.\d+)?)\s*(?:-|–|—|to)\s*(\d+(?:\.\d+)?)\s*$/i
    : /^\s*(\d+(?:\.\d+)?)\s*$/)
  if (match) {
    const minimum = Number(match[1])
    const maximum = allowRange && match[2] !== undefined ? Number(match[2]) : minimum
    if (!Number.isFinite(minimum) || !Number.isFinite(maximum)) return null
    return { minimum, maximum }
  }
  if (!allowRange) {
    const value = Number(normalized)
    return Number.isFinite(value) ? { minimum: value, maximum: value } : null
  }
  return null
}

export function parseLeadConsumptionRange(minimumRaw, maximumRaw) {
  const minimum = parseLeadConsumption(minimumRaw)
  const maximum = String(maximumRaw ?? '').trim() ? parseLeadConsumption(maximumRaw) : minimum
  if (!minimum || !maximum) return null
  return { minimum: minimum.minimum, maximum: maximum.maximum }
}

export function buildLeadConsumptionFields({ daily, monthly, dailyUnitId, monthlyUnitId }) {
  if (!daily || daily.minimum <= 0 || daily.maximum < daily.minimum) {
    throw new Error('Enter daily consumption as a positive value or an ordered range.')
  }
  if (monthly && (monthly.minimum <= 0 || monthly.maximum < monthly.minimum)) {
    throw new Error('Enter monthly consumption as a positive number.')
  }
  return {
    dailyConsumption: String(daily.minimum),
    dailyConsumptionMax: String(daily.maximum),
    dailyUnitId: dailyUnitId || undefined,
    monthlyConsumption: monthly ? String(monthly.minimum) : undefined,
    monthlyUnitId: monthlyUnitId || undefined,
  }
}
