export const MASTER_TYPE_CATALOG = [
  { type: 'lead-types', label: 'Lead types', group: 'Lead & Sales' },
  { type: 'lead-sources', label: 'Lead sources', group: 'Lead & Sales' },
  { type: 'lead-stages', label: 'Lead stages', group: 'Lead & Sales' },
  { type: 'states', label: 'States', group: 'Lead & Sales' },
  { type: 'industries', label: 'Industries', group: 'Lead & Sales' },
  { type: 'plant-types', label: 'Plant types', group: 'Lead & Sales' },
  { type: 'equipment-types', label: 'Equipment types', group: 'Lead & Sales' },
  { type: 'plant-equipment-mappings', label: 'Plant–equipment mappings', group: 'Lead & Sales' },
  { type: 'fuels', label: 'Fuels', group: 'Fuels & Pricing' },
  { type: 'fuel-groups', label: 'Fuel groups', group: 'Fuels & Pricing' },
  { type: 'units', label: 'Units', group: 'Fuels & Pricing' },
  { type: 'cylinder-types', label: 'Cylinder types', group: 'Fuels & Pricing' },
  { type: 'brands', label: 'Brands', group: 'Fuels & Pricing' },
  { type: 'retail-business-types', label: 'Retail business types', group: 'Fuels & Pricing' },
  { type: 'biomass-types', label: 'Biomass types', group: 'Fuels & Pricing' },
  { type: 'loss-reasons', label: 'Loss reasons', group: 'Lead & Sales' },
  { type: 'visit-outcomes', label: 'Visit outcomes', group: 'Lead & Sales' },
  { type: 'next-step-types', label: 'Next step types', group: 'Lead & Sales' },
  { type: 'vendor-types', label: 'Vendor types', group: 'Operations & Inventory' },
  { type: 'vendor-categories', label: 'Vendor categories', group: 'Operations & Inventory' },
  { type: 'payment-terms', label: 'Payment terms', group: 'Finance & Documents' },
  { type: 'document-types', label: 'Document types', group: 'Finance & Documents' },
  { type: 'item-categories', label: 'Item categories', group: 'Operations & Inventory' },
  { type: 'item-subcategories', label: 'Item subcategories', group: 'Operations & Inventory' },
  { type: 'tax-rates', label: 'Tax rates', group: 'Finance & Documents' },
  { type: 'task-types', label: 'Task types', group: 'Operations & Inventory' },
  { type: 'task-statuses', label: 'Task statuses', group: 'Operations & Inventory' },
  { type: 'task-priorities', label: 'Task priorities', group: 'Operations & Inventory' },
  { type: 'departments', label: 'Departments', group: 'HR & People' },
  { type: 'designations', label: 'Designations', group: 'HR & People' },
  { type: 'employment-types', label: 'Employment types', group: 'HR & People' },
  { type: 'leave-types', label: 'Leave types', group: 'HR & People' },
  { type: 'movement-reasons', label: 'Movement reasons', group: 'Operations & Inventory' },
  { type: 'warehouse-locations', label: 'Warehouse locations', group: 'Operations & Inventory' },
  { type: 'currencies', label: 'Currencies', group: 'Finance & Documents' },
  { type: 'warranty-terms', label: 'Warranty terms', group: 'Finance & Documents' },
  { type: 'contract-terms', label: 'Contract terms', group: 'Finance & Documents' },
]

const BOOLEAN_FIELDS = new Set([
  'active', 'otherAllowed', 'closesLead', 'objectiveResultRequired',
  'requiresExpiry', 'mandatory', 'completesTask', 'paid', 'balanceTracked',
])

const NUMBER_FIELDS = new Set([
  'sortOrder', 'density', 'netCalorificValue', 'efficiencyPercent',
  'lpgConversionFactor', 'co2Factor', 'conversionMultiplier', 'capacityKg',
  'defaultFollowUpDays', 'days', 'percent', 'rank', 'decimalPlaces', 'tenureYears',
])

const ARRAY_FIELDS = new Set(['allowedNextStageCodes', 'allowedMovementTypes'])
const DATE_FIELDS = new Set(['effectiveFrom', 'effectiveUntil'])

export function parseMasterSchema(schemaString = '') {
  return String(schemaString || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const required = part.endsWith('*')
      const raw = part.replace(/\*$/, '')
      const isArray = raw.endsWith('[]')
      const name = raw.replace(/\[\]$/, '')
      const kind = BOOLEAN_FIELDS.has(name)
        ? 'boolean'
        : NUMBER_FIELDS.has(name)
          ? 'number'
          : DATE_FIELDS.has(name)
            ? 'date'
            : (isArray || ARRAY_FIELDS.has(name))
              ? 'array'
              : name === 'specificationFields'
                ? 'json'
                : name.endsWith('Id')
                  ? 'relation'
                  : 'text'
      return { name, required, kind }
    })
}

export function resolveFuelBenchmarkColumns(fuel, priceBasis) {
  const row = (priceBasis?.fuelPrices || []).find((item) => item.fuelId === fuel?.id)
  if (!row) {
    return {
      benchmarkPrice: null,
      adderPerUnit: null,
      basisLabel: priceBasis?.priceMonth || priceBasis?.effectiveFrom || null,
    }
  }
  return {
    benchmarkPrice: row.benchmarkPrice ?? null,
    adderPerUnit: row.adderPerUnit ?? 0,
    basisLabel: priceBasis?.priceMonth || priceBasis?.effectiveFrom || 'Effective basis',
  }
}

export function buildMasterSaveBody({ fields = [], required = [], form = {} }) {
  const body = {}
  for (const field of fields) {
    const raw = form[field]
    if (raw === undefined || raw === '') {
      if (required.includes(field)) throw new Error(`${field} is required.`)
      continue
    }
    if (BOOLEAN_FIELDS.has(field)) {
      body[field] = raw !== false && raw !== 'false'
    } else if (NUMBER_FIELDS.has(field)) {
      const num = Number(raw)
      if (!Number.isFinite(num)) throw new Error(`${field} must be a valid number.`)
      body[field] = num
    } else if (ARRAY_FIELDS.has(field)) {
      body[field] = Array.isArray(raw)
        ? raw
        : String(raw).split(',').map((s) => s.trim()).filter(Boolean)
    } else if (field === 'specificationFields' && typeof raw === 'string') {
      try {
        body[field] = JSON.parse(raw)
      } catch {
        throw new Error('Specification fields must be valid JSON.')
      }
    } else if (typeof raw === 'string') {
      body[field] = raw.trim()
    } else {
      body[field] = raw
    }
  }
  return body
}
