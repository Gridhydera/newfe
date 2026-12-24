export function findPriorityRuleBySegment(rules = [], leadTypes = [], segmentCode = 'ind') {
  const code = String(segmentCode || '').toLowerCase()
  const leadType = (leadTypes || []).find((row) => String(row.code || row.name || '').toLowerCase() === code)
  return (rules || []).find((rule) => {
    if (leadType?.id && rule.leadTypeId === leadType.id) return true
    const ruleCode = String(rule.leadTypeCode || rule.leadType?.code || '').toLowerCase()
    return ruleCode === code
  }) || null
}

export function fuelInputKey(fuelId, kind = 'price') {
  return `priority-fuel-${fuelId}-${kind}`
}

export function cylinderInputKey(cylinderId, kind = 'price') {
  return `priority-cyl-${cylinderId}-${kind}`
}

export function buildFuelPricePayload({ fuels = [], basis = null, values = {} }) {
  return (fuels || [])
    .filter((fuel) => fuel && fuel.active !== false)
    .flatMap((fuel) => {
      const existing = (basis?.fuelPrices || []).find((item) => item.fuelId === fuel.id)
      const priceVal = values[fuelInputKey(fuel.id, 'price')]
      const adderVal = values[fuelInputKey(fuel.id, 'adder')]
      if (!existing && (priceVal == null || priceVal === '')) return []
      return [{
        ...(existing || {}),
        fuelId: fuel.id,
        benchmarkPrice: Number(priceVal ?? existing?.benchmarkPrice ?? 0),
        adderPerUnit: Number(adderVal ?? existing?.adderPerUnit ?? 0),
      }]
    })
}

export function buildCylinderPricePayload({ cylinders = [], basis = null, values = {} }) {
  return (cylinders || [])
    .filter((cylinder) => cylinder && cylinder.active !== false)
    .flatMap((cylinder) => {
      const existing = (basis?.cylinderPrices || []).find((item) => item.cylinderTypeId === cylinder.id)
      const priceVal = values[cylinderInputKey(cylinder.id, 'price')]
      const marginVal = values[cylinderInputKey(cylinder.id, 'margin')]
      if (!existing && (priceVal == null || priceVal === '')) return []
      return [{
        ...(existing || {}),
        cylinderTypeId: cylinder.id,
        sellingPrice: Number(priceVal ?? existing?.sellingPrice ?? 0),
        marginPerCylinder: Number(marginVal ?? existing?.marginPerCylinder ?? 0),
      }]
    })
}

export function validatePriceBasisDates({ effectiveFrom, effectiveUntil }) {
  const from = String(effectiveFrom || '').trim()
  const until = String(effectiveUntil || '').trim()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from)) {
    throw new Error('Effective from date must be in YYYY-MM-DD format.')
  }
  if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) {
    throw new Error('Effective until date must be in YYYY-MM-DD format.')
  }
  if (until && until < from) {
    throw new Error('Effective until date cannot be before Effective from date.')
  }
  return { effectiveFrom: from, effectiveUntil: until || undefined }
}

const FACTOR_LABELS = {
  heatLoad: 'Heat load',
  volume: 'Consumption volume',
  savings: 'Monthly savings',
  fuelFit: 'Current fuel fit',
  contact: 'Contact completeness',
  stage: 'Pipeline stage',
}

export function formatPriorityRubricRows(rule) {
  const items = Array.isArray(rule?.rules) ? rule.rules : []
  if (!items.length) return []
  return items.map((item) => {
    let summary = 'Configured rule'
    if (item.conditionType === 'bands' && Array.isArray(item.bands) && item.bands.length) {
      summary = item.bands
        .map((band) => `${band.comparison || '>='} ${band.threshold} = ${band.points}`)
        .join(' · ')
    } else if (item.conditionType === 'mapping') {
      summary = 'Master mapping points'
    } else if (item.conditionType === 'fixed') {
      summary = `Fixed ${item.parameters?.points ?? item.maximumPoints ?? 0} pts`
    }
    return {
      factorCode: item.factorCode,
      factorLabel: FACTOR_LABELS[item.factorCode] || item.factorCode,
      maxPoints: item.maximumPoints ?? '—',
      ruleSummary: summary,
    }
  })
}
