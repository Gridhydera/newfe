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

function matchTeaasSupplyFuel(fuels, kind) {
  const list = Array.isArray(fuels) ? fuels : []
  if (kind === 'gas') {
    return list.find((row) => String(row.code || '').toUpperCase() === 'LPG' || String(row.code || '').toUpperCase() === 'GAS' || /\b(lpg|gas)\b/i.test(String(row.name || '')))
  }
  if (kind === 'biomass') {
    return list.find((row) => String(row.code || '').toUpperCase() === 'BIOMASS' || /biomass/i.test(String(row.code || '')) || /biomass/i.test(String(row.name || '')))
  }
  return null
}

export function resolveTeaasProposedFuelIds(fuels, { gasChecked = false, biomassChecked = false } = {}) {
  const ids = []
  if (gasChecked) {
    const gas = matchTeaasSupplyFuel(fuels, 'gas')
    if (gas?.id) ids.push(gas.id)
  }
  if (biomassChecked) {
    const bio = matchTeaasSupplyFuel(fuels, 'biomass')
    if (bio?.id && !ids.includes(bio.id)) ids.push(bio.id)
  }
  return ids
}

export function decodeTeaasProposedFuels(fuels, proposedFuelIds) {
  const ids = new Set(Array.isArray(proposedFuelIds) ? proposedFuelIds : [])
  const gas = matchTeaasSupplyFuel(fuels, 'gas')
  const bio = matchTeaasSupplyFuel(fuels, 'biomass')
  return {
    gasChecked: Boolean(gas?.id && ids.has(gas.id)),
    biomassChecked: Boolean(bio?.id && ids.has(bio.id)),
  }
}

export function teaasCalculationMetrics(lead) {
  const calc = lead?.calculation || {}
  const heatKcalPerHour = Number(calc.heatKcalPerHour ?? lead?.heatKcalPerHour ?? 0) || 0
  const equipmentSteam = Array.isArray(lead?.thermalEquipment)
    ? lead.thermalEquipment.reduce((sum, line) => sum + (Number(line?.steamKgPerHour || 0) || 0), 0)
    : 0
  const steamKgPerHour = calc.steamKgPerHour != null ? (Number(calc.steamKgPerHour) || 0) : equipmentSteam
  const monthlyBill = Number(calc.monthlyBill ?? calc.monthlyBilling ?? calc.monthlyRevenue ?? lead?.monthlyBill ?? lead?.monthlyBilling ?? 0) || 0
  const monthlySavings = Number(calc.monthlySavings ?? lead?.monthlySavings ?? 0) || 0
  const annualSavings = calc.annualSavings != null
    ? (Number(calc.annualSavings) || 0)
    : (calc.monthlySavings != null ? monthlySavings * 12 : null)
  return { heatKcalPerHour, steamKgPerHour, monthlyBill, monthlySavings, annualSavings }
}

export function buildTeaasEstimateDisplay(estimate, formatNumber) {
  if (!estimate || (estimate.heatKcalPerHour == null && estimate.monthlyBill == null && estimate.steamKgPerHour == null)) {
    return null
  }
  const fmt = typeof formatNumber === 'function' ? formatNumber : (value, digits = 0) => Number(value).toLocaleString('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits })
  return {
    'lead-form-886': estimate.monthlySavings != null ? `₹${fmt(estimate.monthlySavings)}` : '—',
    'lead-form-888': 'saving / month',
    'lead-form-892': estimate.monthlyBill != null ? `₹${fmt(estimate.monthlyBill)}` : '—',
    'lead-form-894': 'monthly bill',
    'lead-form-898': estimate.heatKcalPerHour != null ? `${fmt(estimate.heatKcalPerHour)} kcal/hr` : '—',
    'lead-form-900': 'heat load',
    'lead-form-904': estimate.steamKgPerHour != null ? `${(Number(estimate.steamKgPerHour) / 1000).toFixed(2)} TPH` : '—',
    'lead-form-906': 'steam capacity',
  }
}
