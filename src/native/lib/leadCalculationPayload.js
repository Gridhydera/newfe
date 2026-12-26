const GST_STATE_NAMES = {
  '01': 'Jammu & Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh', '05': 'Uttarakhand',
  '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan', '09': 'Uttar Pradesh', '10': 'Bihar',
  '11': 'Sikkim', '12': 'Arunachal Pradesh', '13': 'Nagaland', '14': 'Manipur', '15': 'Mizoram',
  '16': 'Tripura', '17': 'Meghalaya', '18': 'Assam', '19': 'West Bengal', '20': 'Jharkhand',
  '21': 'Odisha', '22': 'Chhattisgarh', '23': 'Madhya Pradesh', '24': 'Gujarat', '25': 'Daman & Diu',
  '26': 'Dadra & Nagar Haveli', '27': 'Maharashtra', '28': 'Andhra Pradesh', '29': 'Karnataka', '30': 'Goa',
  '31': 'Lakshadweep', '32': 'Kerala', '33': 'Tamil Nadu', '34': 'Puducherry', '35': 'Andaman & Nicobar',
  '36': 'Telangana', '37': 'Andhra Pradesh', '38': 'Ladakh', '97': 'Other Territory', '99': 'Centre Jurisdiction',
}
const GST_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function validateGstin(raw) {
  const value = String(raw || '').trim().toUpperCase()
  if (!value) return { empty: true, valid: true, message: '' }
  if (value.length !== 15) return { empty: false, valid: false, message: `GSTIN must be 15 characters (${value.length}/15)` }
  const stateCode = value.slice(0, 2)
  if (!GST_STATE_NAMES[stateCode]) return { empty: false, valid: false, message: `Invalid GST state code "${stateCode}"` }
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value)) {
    return { empty: false, valid: false, message: 'Invalid GSTIN structure (expected 2-digit state + PAN + entity + Z + check digit)' }
  }
  let sum = 0
  for (let i = 0; i < 14; i += 1) {
    const code = GST_ALPHABET.indexOf(value[i])
    const factor = i % 2 === 0 ? 1 : 2
    const product = code * factor
    sum += Math.floor(product / 36) + (product % 36)
  }
  const expected = GST_ALPHABET[(36 - (sum % 36)) % 36]
  if (value[14] !== expected) {
    return { empty: false, valid: false, message: `Invalid check digit (expected "${expected}", got "${value[14]}")` }
  }
  return { empty: false, valid: true, stateCode, stateName: GST_STATE_NAMES[stateCode], message: `✓ Valid 15-char GSTIN · ${GST_STATE_NAMES[stateCode]} (${stateCode})` }
}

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
  const minText = String(minimumRaw ?? '').trim()
  const maxText = String(maximumRaw ?? '').trim()
  if (minText && !maxText) {
    const rangeParsed = parseLeadConsumption(minText, true)
    if (rangeParsed) return rangeParsed
  }
  const minimum = parseLeadConsumption(minText)
  const maximum = maxText ? parseLeadConsumption(maxText) : minimum
  if (!minimum || !maximum) return null
  return { minimum: minimum.minimum, maximum: maximum.maximum }
}

export function computeDerivedConsumption({ dailyRange = null, monthlyRange = null, workingDays = 26, hoursPerDay = null, dailyMultiplier = 1, monthlyMultiplier = 1 } = {}) {
  const days = Number(workingDays)
  const hours = Number(hoursPerDay)
  const dMult = Number(dailyMultiplier) > 0 ? Number(dailyMultiplier) : 1
  const mMult = Number(monthlyMultiplier) > 0 ? Number(monthlyMultiplier) : 1
  const dailyMid = dailyRange && dailyRange.minimum > 0 && dailyRange.maximum >= dailyRange.minimum
    ? (dailyRange.minimum + dailyRange.maximum) / 2
    : null
  const monthlyVal = monthlyRange && monthlyRange.minimum > 0 ? monthlyRange.minimum : null
  const derivedMonthly = dailyMid != null && Number.isFinite(days) && days > 0 ? (dailyMid * dMult * days) / mMult : null
  const derivedDaily = monthlyVal != null && Number.isFinite(days) && days > 0 ? (monthlyVal * mMult / days) / dMult : null
  const effectiveDailyBase = dailyMid != null ? dailyMid * dMult : (derivedDaily != null ? derivedDaily * dMult : null)
  const perHourBase = effectiveDailyBase != null && Number.isFinite(hours) && hours > 0 ? effectiveDailyBase / hours : null
  return { dailyMid, derivedMonthly, derivedDaily, effectiveDailyBase, perHourBase }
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
