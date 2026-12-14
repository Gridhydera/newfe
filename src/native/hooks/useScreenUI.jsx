import { Children, useEffect, useMemo, useState } from 'react'
import seed from '../demo-data.json'
import { useNative, routeFor } from '../NativeContext'
import { canAccessModule, canUseAction, moduleForRoute, moduleForScreen } from '../../lib/roleAccess'
import { buildLeadConsumptionFields, parseLeadConsumption, parseLeadConsumptionRange } from '../lib/leadCalculationPayload'
const baseModule = (screen) =>
  screen.startsWith('leads-')
    ? 'leads'
    : screen.startsWith('lead-')
      ? 'leads'
    : screen.startsWith('tasks') || screen === 'task-filters'
      ? 'tasks'
      : screen.startsWith('people')
        ? 'people'
        : screen.startsWith('settings') || screen === 'reporting-timings'
          ? 'settings'
          : screen.startsWith('announcements')
            ? 'announcements'
            : screen.startsWith('leave')
              ? 'leave'
              : screen.startsWith('report-')
                ? 'reports'
                : screen
                    .replace(/-(form|detail|page|new)$/, '')
                    .replace(/^lead$/, 'leads')
                    .replace(/^vendor$/, 'vendors')
const initialFilters = { search: '', role: 'All', scope: '', priority: '', segment: 'ind', facets: {} }
const EMPTY_VALUES = Object.freeze({})
export function useScreenUI(screen, metadata, support = {}) {
  const ctx = useNative(),
    { state, dispatch, field, navigate, View, Toast, Dialog, router, user } = ctx
  const [filters, Filters] = useState(initialFilters),
    [menu, Menu] = useState(null),
    [active, Active] = useState({}),
    [estimate, Estimate] = useState(null),
    [estimateMessage, EstimateMessage] = useState('Re-calculates as you type. Shown to the sales engineer only; the customer proposal is generated from the Proposal Builder.')
  const entries = metadata?.entries || {},
    fields = metadata?.fields || [],
    module = baseModule(screen),
    values = state.forms[screen] || EMPTY_VALUES
  const recordId =
    router.query.leadId || router.query.vendorId || router.query.personId || router.query.taskId
  const selected = support.lead?.detail || (support.lead ? null :
    (state.records[module] || []).find((r) => r.id === recordId) ||
    (module === 'leads' ? seed.leads : module === 'tasks' ? seed.tasks : [])?.find((r) => r.id === recordId))
  const initials = (user?.fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const leadLoadList = support.lead?.loadList
  const leadOptions = support.lead?.options
  const leadEmployees = support.lead?.employees || []
  const leadStates = support.lead?.states || []
  useEffect(() => {
    if (!support.lead || !['leads', 'leads-retail', 'leads-teaas'].includes(screen)) return
    const timer = setTimeout(() => {
      const params = {}
      if (filters.search) params.search = filters.search
      const source = leadOptions || {}
      const findId = (kind, value) => (source[kind] || []).find((row) => row.name === value || row.code === value)?.id
      if (filters.facets.leadStageId) params.stageId = findId('lead-stages', filters.facets.leadStageId)
      if (filters.facets.leadOwnerId) params.ownerId = leadEmployees.find((row) => row.id === filters.facets.leadOwnerId || row.fullName === filters.facets.leadOwnerId)?.id
      if (filters.facets.leadStateId) params.stateId = leadStates.find((row) => row.id === filters.facets.leadStateId || row.name === filters.facets.leadStateId || row.code === filters.facets.leadStateId)?.id
      if (filters.facets.leadFuelId) params.fuelId = findId('fuels', filters.facets.leadFuelId)
      if (filters.facets.leadPlantTypeId) params.plantTypeId = findId('plant-types', filters.facets.leadPlantTypeId)
      if (filters.facets.leadPriorityBand) params.priorityBand = filters.facets.leadPriorityBand
      const wanted = screen === 'leads' ? 'industrial' : screen === 'leads-retail' ? 'retail' : 'teaas'
      const leadType = (source['lead-types'] || []).find((row) => {
        const value = String(row.code || row.name || '').toLowerCase()
        return wanted === 'industrial' ? value === 'ind' || value.includes('industrial') : wanted === 'teaas' ? value.includes('teaas') || value.includes('saas') : value.includes(wanted)
      })
      if (leadType) params.leadTypeId = leadType.id
      leadLoadList(params).catch(() => {})
    }, 250)
    return () => clearTimeout(timer)
  }, [screen, filters.search, filters.facets, leadLoadList, leadOptions, leadEmployees, leadStates])
  function value(key, fallback) {
    if (screen === 'priority' && support.priority) return support.priority.value(key, fallback)
    if (values[key] !== undefined) return values[key]
    if (screen === 'lead-form' && !recordId && /\/new(?:\?|$)/.test(router.asPath || '') && key !== 'lead-form-type') return ''
    if (key === 'lead-form-type' && support.lead) {
      if (router.query.type) return router.query.type
      const detailType = support.lead.options?.['lead-types']?.find((row) => row.id === support.lead.detail?.leadTypeId)
      const code = String(detailType?.code || detailType?.name || '').toLowerCase()
      if (code.includes('retail')) return 'retail'
      if (code.includes('teaas')) return 'teaas'
      return 'ind'
    }
    const lead = screen === 'lead-form' ? support.lead?.detail : null
    if (screen === 'lead-detail' && key === 'lead-detail-709') return support.lead?.detail?.followUpDate ? String(support.lead.detail.followUpDate).slice(0, 10) : ''
    if (lead) {
      const leadFieldMap = {
        'lead-form-212': 'sourceId', 'lead-form-237': 'companyName', 'lead-form-244': 'plantTypeId', 'lead-form-372': 'otherPlantType', 'lead-form-377': 'gstin', 'lead-form-386': 'city',
        'lead-form-407': 'stateId', 'lead-form-412': 'contactName', 'lead-form-417': 'designation', 'lead-form-424': 'phone',
        'lead-form-429': 'email', 'lead-form-434': 'ownerId', 'lead-form-453': 'retailBusinessTypeId', 'lead-form-483': 'existingVendorName',
        'lead-form-527': 'biomassTypeId', 'lead-form-555': 'fuelId', 'lead-form-543': 'tenureYears',
        'lead-form-555': 'fuelId', 'lead-form-657': 'fuelId', 'lead-form-719': 'otherFuel', 'lead-form-759': 'otherEquipment',
        'lead-form-618': 'currentFuelUnitId', 'lead-form-617': 'currentFuelQuantity', 'lead-form-628': 'currentFuelPrice',
        'lead-form-632': 'steamTariff', 'lead-form-636': 'heatTariff',
        'lead-form-786': 'dailyConsumption', 'lead-form-801': 'monthlyConsumption', 'lead-form-815': 'customerFuelPrice',
        'lead-form-824': 'operatingHoursPerDay', 'lead-form-829': 'workingDaysPerMonth', 'lead-form-836': 'consumptionNotes',
        'lead-form-850': 'stageId', 'lead-form-857': 'followUpDate', 'lead-form-866': 'notes',
      }
      if (key === 'lead-form-daily-max') return lead.dailyConsumptionMax ?? ''
      if (key === 'lead-form-396') return [lead.siteLatitude, lead.siteLongitude].filter((part) => part != null).join(', ')
      if (key === 'lead-form-507') return lead.thermalEquipment?.[0]?.equipmentTypeId || ''
      if (key === 'lead-form-737') return lead.equipment?.[0]?.equipmentTypeId || ''
      if (key === 'lead-form-244' && !lead.plantTypeId && lead.otherPlantType) return 'other'
      if (['lead-form-555', 'lead-form-657'].includes(key) && !lead.fuelId && lead.otherFuel) return 'other'
      if (key === 'lead-form-543') return lead.tenureYears ? `${lead.tenureYears} years` : ''
      if (leadFieldMap[key]) return lead[leadFieldMap[key]] ?? ''
    }
    return (
      (router.asPath?.includes('/new') &&
      !fields.find((f) => f.key === key)?.options &&
      typeof fallback === 'string'
        ? ''
        : fallback)
    )
  }
  function leadConsumptionUnitChoices() {
    const selected = value('lead-form-type', router.query.type || 'ind')
    const fuelCandidate = value(selected === 'teaas' ? 'lead-form-555' : 'lead-form-657', support.lead?.detail ? '' : 'Furnace oil (FO)')
    const fuelId = leadOptionValue('fuels', fuelCandidate)
    const fuel = (leadOptions?.fuels || []).find((row) => row.id === fuelId)
    const units = leadOptions?.units || []
    const base = units.find((row) => row.id === fuel?.unitId)
    if (!base) return units.filter((row) => ['L', 'KL'].includes(String(row.code).toUpperCase()))
    const family = (row) => String(row.baseUnitCode || row.code || '').toUpperCase()
    const compatible = units.filter((row) => row.dimension === base.dimension && family(row) === family(base))
    if (base.dimension === 'volume' && family(base) === 'L') {
      const litre = compatible.find((row) => String(row.code).toUpperCase() === 'L')
      const kilolitre = compatible.find((row) => String(row.code).toUpperCase() === 'KL')
      if (litre && kilolitre) return [litre, kilolitre]
    }
    return [base, ...compatible.filter((row) => row.id !== base.id)].slice(0, 2)
  }
  function leadConsumptionUnit(period) {
    const unitKey = period === 'daily' ? 'lead-daily-unit-id' : 'lead-monthly-unit-id'
    const detailKey = period === 'daily' ? 'dailyUnitId' : 'monthlyUnitId'
    const options = leadConsumptionUnitChoices()
    const selected = values[unitKey] || support.lead?.detail?.[detailKey]
    if (selected && options.some((row) => row.id === selected)) return selected
    const fallbackCode = period === 'daily' ? 'KL' : 'L'
    return options.find((row) => String(row.code).toUpperCase() === fallbackCode)?.id || options[0]?.id || ''
  }
  function chooseLeadConsumptionUnit(period, code) {
    const option = leadConsumptionUnitChoices().find((row) => String(row.code).toUpperCase() === code)
    if (option) field(screen, period === 'daily' ? 'lead-daily-unit-id' : 'lead-monthly-unit-id', option.id)
  }
  function change(key, next, event) {
    if (screen === 'priority' && support.priority) { support.priority.change(key, next); return }
    if (screen === 'lead-form' && key === 'lead-form-737') {
      selectLeadEquipment(next)
      return
    }
    const lineMatch = /^lead-cylinder-(\d+)-(brandId|cylinderTypeId|quantityPerMonth|ourPrice|ourDiscount)$/.exec(key)
    if (lineMatch && screen === 'lead-form') {
      const index = Number(lineMatch[1]), property = lineMatch[2]
      const lines = values['lead-cylinder-lines'] || support.lead?.detail?.cylinderLines || []
      const nextLines = lines.map((line, row) => row === index ? { ...line, [property]: next } : line)
      field(screen, 'lead-cylinder-lines', nextLines)
      return
    }
    const thermalMatch = /^lead-thermal-(\d+)-(equipmentTypeId|steamKgPerHour|heatKcalPerHour|hoursPerDay|workingDaysPerMonth)$/.exec(key)
    if (thermalMatch && screen === 'lead-form') {
      const index = Number(thermalMatch[1]), property = thermalMatch[2]
      const lines = values['lead-thermal-equipment'] || support.lead?.detail?.thermalEquipment || []
      field(screen, 'lead-thermal-equipment', lines.map((line, row) => row === index ? { ...line, [property]: next } : line))
      return
    }
    field(screen, key, next)
    if (screen === 'lead-form' && key === 'lead-form-244') {
      field(screen, 'lead-equipment', selectedLeadEquipment(next))
      field(screen, 'lead-form-737', '')
    }
    const e = entries[key],
      f = fields.find((x) => x.key === key)
    if (
      e?.type === 'search' ||
      /search|filter|^tq$|^ppq$|^ldq$|^saQ$/i.test(e?.id || '') ||
      /search/i.test(f?.label || '')
    )
      Filters((old) => ({ ...old, search: String(next) }))
    if (module === 'leads' && support.lead && e?.id?.startsWith('ld')) {
      const optionsById = { ldState: 'states', ldOwner: 'employees', ldStage: 'lead-stages', ldFuel: 'fuels', ldPlant: 'plant-types' }
      const kind = optionsById[e.id]
      const selected = kind === 'employees' ? leadEmployees.find((row) => row.id === next || row.fullName === next) : kind === 'states' ? leadStates.find((row) => row.id === next || row.name === next || row.code === next) : kind ? leadOptions?.[kind]?.find((row) => row.id === next || row.name === next || row.code === next) : null
      const facetKey = { ldState: 'leadStateId', ldOwner: 'leadOwnerId', ldStage: 'leadStageId', ldFuel: 'leadFuelId', ldPlant: 'leadPlantTypeId', ldPrio: 'leadPriorityBand' }[e.id]
      if (facetKey) Filters((old) => ({ ...old, facets: { ...old.facets, [facetKey]: selected?.id || (e.id === 'ldPrio' ? next : '') } }))
    }
    if (screen === 'lead-form' && ['lead-form-244', 'lead-form-555', 'lead-form-657'].includes(key) && next !== 'other') {
      if (key === 'lead-form-244') field(screen, 'lead-form-372', '')
      if (key === 'lead-form-555' || key === 'lead-form-657') field(screen, 'lead-form-719', '')
    }
    if (
      f?.options &&
      !['leads', 'leads-retail', 'leads-teaas'].includes(screen) &&
      [
        'people',
        'people-cards',
        'vendors',
        'items',
        'system-activity',
        'inventory',
      ].includes(screen)
    ) {
      const text = f.options.find((o) => o.value === next)?.label || ''
      Filters((old) => ({
        ...old,
        facets: { ...old.facets, [key]: !next || /^all|^any|^both/i.test(text) ? '' : text },
      }))
    }
    if (e?.data?.sw) Active((old) => ({ ...old, [key]: next }))
  }
  function allValues() {
    return Object.fromEntries(
      fields.filter((f) => f.type !== 'file').map((f) => [f.label || f.id || f.key, value(f.key, f.initial)]),
    )
  }
  function leadOptionRows(kind, allLabel, includeOther = false) {
    if (!support.lead) return []
    let rows = kind === 'states' ? support.lead.states : kind === 'employees' ? support.lead.employees : support.lead.options?.[kind] || []
    if (kind === 'equipment-types' && screen === 'lead-form') {
      const plantId = leadOptionValue('plant-types', value('lead-form-244', ''))
      const mappings = support.lead.options?.['plant-equipment-mappings']?.filter((mapping) => mapping.plantTypeId === plantId) || []
      const allowed = new Set(mappings.map((mapping) => mapping.equipmentTypeId))
      rows = plantId ? rows.filter((row) => allowed.has(row.id)) : []
    }
    return <>{allLabel && <option key="all" value="">{allLabel}</option>}{rows.filter((row) => row.active !== false).map((row) => <option key={row.id} value={row.id}>{row.fullName || row.name || row.code}</option>)}{includeOther && <option value="other">Other — write the name below</option>}</>
  }
  function leadOptionValue(kind, candidate) {
    if (!support.lead || candidate == null) return candidate || ''
    if (candidate === 'other') return 'other'
    const rows = kind === 'states' ? support.lead.states : kind === 'employees' ? support.lead.employees : support.lead.options?.[kind] || []
    const row = rows.find((item) => item.id === candidate || item.name === candidate || item.code === candidate || item.fullName === candidate)
    return row?.id || ''
  }
  function allowedLeadEquipmentIds(plantCandidate = value('lead-form-244', '')) {
    const plantId = leadOptionValue('plant-types', plantCandidate)
    const mappings = support.lead?.options?.['plant-equipment-mappings'] || []
    return new Set(mappings.filter((mapping) => mapping.plantTypeId === plantId).map((mapping) => mapping.equipmentTypeId))
  }
  function selectedLeadEquipment(plantCandidate = value('lead-form-244', '')) {
    const source = values['lead-equipment'] ?? support.lead?.detail?.equipment ?? []
    const allowed = allowedLeadEquipmentIds(plantCandidate)
    return source.filter((line) => line.otherName?.trim() || (line.equipmentTypeId && allowed.has(line.equipmentTypeId)))
  }
  function selectLeadEquipment(equipmentTypeId) {
    if (!equipmentTypeId) return
    if (equipmentTypeId === 'other') return
    const plantId = leadOptionValue('plant-types', value('lead-form-244', ''))
    if (!plantId) {
      Toast('Select a plant type before choosing equipment.')
      field(screen, 'lead-form-737', '')
      return
    }
    const allowed = allowedLeadEquipmentIds()
    if (!allowed.has(equipmentTypeId)) {
      const equipmentName = support.lead?.options?.['equipment-types']?.find((row) => row.id === equipmentTypeId)?.name || 'This equipment'
      const plantName = support.lead?.options?.['plant-types']?.find((row) => row.id === plantId)?.name || 'the selected plant type'
      const mappings = support.lead?.options?.['plant-equipment-mappings'] || []
      const mappedPlants = [...new Set(mappings.filter((mapping) => mapping.equipmentTypeId === equipmentTypeId).map((mapping) => support.lead?.options?.['plant-types']?.find((row) => row.id === mapping.plantTypeId)?.name).filter(Boolean))]
      Toast(mappedPlants.length ? `${equipmentName} is mapped to ${mappedPlants.join(', ')}, not ${plantName}.` : `${equipmentName} has no active plant mapping.`)
      field(screen, 'lead-form-737', '')
      return
    }
    const lines = selectedLeadEquipment()
    if (lines.some((line) => line.equipmentTypeId === equipmentTypeId)) {
      field(screen, 'lead-form-737', '')
      return
    }
    field(screen, 'lead-equipment', [...lines, { equipmentTypeId, capacity: '', capacityUnitId: '' }])
    field(screen, 'lead-form-737', '')
  }
  function removeLeadEquipment(index) {
    field(screen, 'lead-equipment', selectedLeadEquipment().filter((_, row) => row !== index))
  }
  function addOtherLeadEquipment(event) {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    const otherName = String(value('lead-form-759', '')).trim()
    if (!otherName) {
      Toast('Enter the equipment name first.')
      return
    }
    const lines = selectedLeadEquipment()
    if (lines.some((line) => !line.equipmentTypeId && line.otherName?.toLowerCase() === otherName.toLowerCase())) {
      Toast('That equipment is already selected.')
      return
    }
    field(screen, 'lead-equipment', [...lines, { otherName, capacity: '', capacityUnitId: '' }])
    field(screen, 'lead-form-759', '')
  }
  function leadEquipmentChips() {
    const lines = selectedLeadEquipment()
    const names = new Map((support.lead?.options?.['equipment-types'] || []).map((row) => [row.id, row.name || row.code]))
    if (!lines.length) return <span className="muted">No equipment selected for this plant type.</span>
    return lines.map((line, index) => <span className="chip on" key={line.id || line.equipmentTypeId || line.otherName || index}>
      <span>✓ {names.get(line.equipmentTypeId) || line.otherName || 'Equipment'} </span>
      <input className="cap" placeholder="capacity" value={line.capacity ?? ''} onChange={(event) => {
        const next = selectedLeadEquipment().map((item, row) => row === index ? { ...item, capacity: event.target.value } : item)
        field(screen, 'lead-equipment', next)
      }} />
      <button type="button" className="x" title="Remove equipment" aria-label={`Remove ${names.get(line.equipmentTypeId) || 'equipment'}`} onClick={() => removeLeadEquipment(index)}>✕</button>
    </span>)
  }
  function removeCylinderLine(index) {
    const lines = values['lead-cylinder-lines'] || support.lead?.detail?.cylinderLines || []
    field(screen, 'lead-cylinder-lines', lines.filter((_, row) => row !== index))
  }
  function removeThermalLine(index) {
    const lines = values['lead-thermal-equipment'] || support.lead?.detail?.thermalEquipment || []
    field(screen, 'lead-thermal-equipment', lines.filter((_, row) => row !== index))
  }
  function thermalEquipmentRows() {
    if (screen !== 'lead-form' || !support.lead) return null
    const lines = values['lead-thermal-equipment'] || support.lead.detail?.thermalEquipment || []
    const equipment = (support.lead.options?.['equipment-types'] || []).filter((row) => row.active !== false)
    return lines.map((line, index) => <div className="grid3" key={line.id || index} style={{ marginTop: 8, alignItems: 'end' }}>
      <label className="field">Equipment<select className="select" value={line.equipmentTypeId || ''} onChange={(event) => change(`lead-thermal-${index}-equipmentTypeId`, event.target.value, event)}><option value="">Select equipment</option>{equipment.map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
      <label className="field">Steam kg / hour<input className="input" type="number" min="0" value={line.steamKgPerHour ?? ''} onChange={(event) => change(`lead-thermal-${index}-steamKgPerHour`, event.target.value, event)} /></label>
      <label className="field">Heat kcal / hour<input className="input" type="number" min="0" value={line.heatKcalPerHour ?? ''} onChange={(event) => change(`lead-thermal-${index}-heatKcalPerHour`, event.target.value, event)} /></label>
      <label className="field">Hours / day<input className="input" type="number" min="0" max="24" value={line.hoursPerDay ?? ''} onChange={(event) => change(`lead-thermal-${index}-hoursPerDay`, event.target.value, event)} /></label>
      <label className="field">Working days / month<input className="input" type="number" min="0" max="31" value={line.workingDaysPerMonth ?? ''} onChange={(event) => change(`lead-thermal-${index}-workingDaysPerMonth`, event.target.value, event)} /></label>
      <button type="button" className="btn sm" onClick={() => removeThermalLine(index)}>Remove equipment</button>
    </div>)
  }
  useEffect(() => {
    if (screen !== 'lead-form' || !support.lead?.previewEstimate) return
    const companyName = value('lead-form-237', '').trim()
    const sourceId = leadOptionValue('lead-sources', value('lead-form-212', ''))
    const selected = value('lead-form-type', router.query.type || 'ind')
    const typeCode = ({ ind: 'industrial', retail: 'retail', teaas: 'teaas' })[selected] || selected
    const leadType = (leadOptions?.['lead-types'] || []).find((row) => {
      const code = String(row.code || row.name || '').toLowerCase()
      return typeCode === 'industrial' ? code === 'ind' || code.includes('industrial') : typeCode === 'teaas' ? code.includes('teaas') || code.includes('saas') : code.includes(typeCode)
    })
    if (!companyName || !sourceId || !leadType) {
      Estimate(null)
      EstimateMessage('Complete the company name and lead source to calculate an estimate.')
      return
    }
    const fuelKey = selected === 'teaas' ? 'lead-form-555' : 'lead-form-657'
    const fuelCandidate = value(fuelKey, support.lead?.detail ? '' : 'Furnace oil (FO)')
    const fuelId = leadOptionValue('fuels', fuelCandidate)
    // An industrial preview needs a currently valid fuel master ID. In edit mode,
    // a legacy or removed ID resolves to an empty value; do not send that partial
    // form to the calculator, which would otherwise fail its fuel lookup.
    if (typeCode === 'industrial' && !fuelId) {
      Estimate(null)
      EstimateMessage(fuelCandidate === 'other' ? (String(value('lead-form-719', '')).trim() ? 'Add this fuel to Masters with an effective benchmark price and conversion factor before estimating.' : 'Enter the fuel name, then configure its effective benchmark price and conversion factor in Masters.') : fuelCandidate ? 'The saved fuel is no longer available in Masters. Choose a current fuel to calculate prices.' : 'Select a current fuel to calculate prices.')
      return
    }
    if (typeCode === 'industrial' && !support.lead?.priceBasis) {
      Estimate(null)
      EstimateMessage(support.lead?.priceBasisError || 'Loading effective prices…')
      return
    }
    const hasConfiguredFuelPrice = support.lead?.priceBasis?.fuelPrices?.some((price) => price.fuelId === fuelId)
    const customerFuelPrice = Number(value('lead-form-815', ''))
    if (typeCode === 'industrial' && !hasConfiguredFuelPrice && !(customerFuelPrice > 0)) {
      const fuelName = (leadOptions?.fuels || []).find((fuel) => fuel.id === fuelId)?.name || 'This fuel'
      const basisName = support.lead.priceBasis.priceMonth || support.lead.priceBasis.effectiveFrom
      Estimate(null)
      EstimateMessage(`${fuelName} has no price in ${basisName}. Enter the customer fuel price or configure its price in the effective price basis.`)
      return
    }
    EstimateMessage('Calculating from the effective price basis…')
    const dailyRange = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
    const monthlyRange = parseLeadConsumption(value('lead-form-801', ''))
    if (typeCode === 'industrial' && (!dailyRange || dailyRange.minimum <= 0 || dailyRange.maximum < dailyRange.minimum)) {
      Estimate(null)
      EstimateMessage('Enter daily consumption as a positive value or an ordered range.')
      return
    }
    if (typeCode === 'industrial' && value('lead-form-801', '') && (!monthlyRange || monthlyRange.minimum <= 0)) {
      Estimate(null)
      EstimateMessage('Enter monthly consumption as a positive number.')
      return
    }
    const timer = setTimeout(() => {
      support.lead.previewEstimate({
        companyName, sourceId, leadTypeId: leadType.id,
        plantTypeId: leadOptionValue('plant-types', value('lead-form-244', '')) || undefined,
        fuelId: fuelId || undefined,
        ...(typeCode === 'industrial' ? buildLeadConsumptionFields({ daily: dailyRange, monthly: monthlyRange, dailyUnitId: leadConsumptionUnit('daily'), monthlyUnitId: leadConsumptionUnit('monthly') }) : {}),
        currentFuelQuantity: value('lead-form-617', '') || undefined,
        currentFuelUnitId: leadOptionValue('units', value('lead-form-618', '')) || undefined,
        currentFuelPrice: value('lead-form-628', '') || undefined,
        customerFuelPrice: value('lead-form-815', '') || undefined,
        operatingHoursPerDay: value('lead-form-824', '') || undefined,
        workingDaysPerMonth: value('lead-form-829', '') || undefined,
        steamTariff: value('lead-form-632', '') || undefined,
        heatTariff: value('lead-form-636', '') || undefined,
        retailBusinessTypeId: leadOptionValue('retail-business-types', value('lead-form-453', '')) || undefined,
        cylinderLines: selected === 'retail' ? values['lead-cylinder-lines'] || support.lead.detail?.cylinderLines || [] : undefined,
        thermalEquipment: selected === 'teaas' ? values['lead-thermal-equipment'] || support.lead.detail?.thermalEquipment || [] : undefined,
      }).then((result) => {
        Estimate(result?.calculation || result)
        EstimateMessage('Estimate calculated from the effective price basis.')
      }).catch((cause) => {
        Estimate(null)
        EstimateMessage(cause?.payload?.error?.message || cause?.message || 'Estimate could not be calculated.')
      })
    }, 450)
    return () => clearTimeout(timer)
  }, [screen, values, leadOptions, support.lead?.previewEstimate, support.lead?.priceBasis, support.lead?.priceBasisError, router.query.type])
  function checkLeadDuplicate() {
    if (screen !== 'lead-form' || !support.lead) return
    const companyName = value('lead-form-237', '').trim()
    if (companyName.length < 2) return
    support.lead.getDuplicate(companyName, support.lead.detail?.id).then((result) => {
      if (result?.duplicate) Toast(`A lead for ${result.lead?.companyName || companyName} already exists.`)
    }).catch((cause) => Toast(cause?.payload?.error?.message || 'Could not check for a duplicate lead.'))
  }
  function saveFollowUpDate() {
    const lead = support.lead?.detail
    const nextDate = value('lead-detail-709', '')
    if (!lead?.id || !nextDate || nextDate === String(lead.followUpDate || '').slice(0, 10)) return
    support.lead.changeFollowUp(lead.id, { followUpDate: nextDate, version: lead.version })
      .then(() => Toast('Follow-up date saved'))
      .catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save the follow-up date.'))
  }
  function leadStageSteps() {
    const stages = (leadOptions?.['lead-stages'] || [])
      .filter((stage) => stage.active !== false)
      .slice()
    const hasConfiguredOrder = stages.some((stage) => stage.sortOrder != null && Number.isFinite(Number(stage.sortOrder)))
    const defaultOrder = ['new', 'contacted', 'qualified', 'site survey', 'proposal sent', 'negotiation', 'on hold', 'won', 'lost']
    stages.sort((a, b) => {
      if (hasConfiguredOrder) return Number(a.sortOrder ?? 999) - Number(b.sortOrder ?? 999)
      const aName = String(a.code || a.name || '').toLowerCase()
      const bName = String(b.code || b.name || '').toLowerCase()
      const aIndex = defaultOrder.indexOf(aName)
      const bIndex = defaultOrder.indexOf(bName)
      if (aIndex >= 0 || bIndex >= 0) return (aIndex < 0 ? 999 : aIndex) - (bIndex < 0 ? 999 : bIndex)
      return aName.localeCompare(bName)
    })
    const currentIndex = stages.findIndex((stage) => stage.id === support.lead?.detail?.stageId)
    return stages.map((stage, index) => ({
      ...stage,
      state: index === currentIndex ? 'cur' : currentIndex >= 0 && index < currentIndex ? 'done' : '',
      marker: index === currentIndex ? 'now' : currentIndex >= 0 && index < currentIndex ? '✓' : '—',
    }))
  }
  async function changeLeadStage(stageId) {
    const lead = support.lead?.detail
    if (!lead?.id || !stageId || stageId === lead.stageId) return
    if (!canUseAction(user, moduleForScreen(screen), 'write')) {
      Toast('Your role does not allow this action.')
      return
    }
    try {
      await support.lead.changeStage(lead.id, stageId, lead.version)
      Toast('Lead stage updated')
    } catch (cause) {
      Toast(cause?.payload?.error?.message || cause?.message || 'Could not update the lead stage.')
    }
  }
  function save(title) {
    if (!canUseAction(user, moduleForScreen(screen), 'write')) {
      Toast('Your role does not allow changes here.')
      return false
    }
    const inputs = allValues(),
      selectedSegment = screen === 'lead-form' ? value('lead-form-type', router.query.type || 'ind') : '',
      required = fields.filter((f) => {
        if (!f.label.includes('*') || f.type === 'checkbox' || f.type === 'radio') return false
        if (screen !== 'lead-form') return true
        if (/business type/i.test(f.label)) return selectedSegment === 'retail'
        if (/add equipment/i.test(f.label)) return selectedSegment === 'teaas'
        if (/current fuel/i.test(f.label)) return selectedSegment === 'ind'
        return true
      })
    const missing = required.find((f) => !String(value(f.key, f.initial) || '').trim())
    if (missing) {
      Toast('Please complete ' + missing.label.replace('*', '').trim())
      return false
    }
    if (module === 'leads' && support.lead) {
      const read = (fieldId, labelPattern) => {
        const fieldInfo = (fieldId ? fields.find((f) => f.id === fieldId) : null) || fields.find((f) => labelPattern?.test(f.label || ''))
        return fieldInfo ? value(fieldInfo.key, fieldInfo.initial) : ''
      }
      const optionId = (kind, valueText) => (support.lead.options?.[kind] || []).find((row) => row.id === valueText || row.name === valueText || row.code === valueText)?.id
      const segmentSelection = screen === 'lead-form' ? selectedSegment : screen.replace('leads-', '')
      const segment = ({ ind: 'industrial', retail: 'retail', teaas: 'teaas' })[segmentSelection] || segmentSelection
      const dailyMinimum = value('lead-form-786', '')
      const dailyMaximum = value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || '')
      const dailyValues = parseLeadConsumptionRange(dailyMinimum, dailyMaximum)
      const monthlyValue = read('', /^monthly consumption$/i)
      const monthlyValues = monthlyValue ? parseLeadConsumption(monthlyValue) : null
      if (segment === 'industrial' && (!dailyValues || dailyValues.minimum <= 0 || dailyValues.maximum < dailyValues.minimum)) {
        Toast('Enter daily consumption as a positive value or an ordered range.')
        return false
      }
      if (segment === 'industrial' && monthlyValue && (!monthlyValues || monthlyValues.minimum <= 0)) {
        Toast('Enter monthly consumption as a positive number.')
        return false
      }
      const leadType = (support.lead.options?.['lead-types'] || []).find((row) => {
        const typeValue = String(row.code || row.name || '').toLowerCase()
        return segment === 'industrial' ? typeValue === 'ind' || typeValue.includes('industrial') : segment === 'teaas' ? typeValue.includes('teaas') || typeValue.includes('saas') : typeValue.includes(segment)
      })
      const location = String(read('siteLL', /site location/i) || '').split(',').map((part) => part.trim())
      const body = {
        companyName: read('', /company \*/i),
        leadTypeId: leadType?.id,
        sourceId: optionId('lead-sources', read('v12src', /lead source/i)),
        gstin: read('', /gstin/i) || undefined,
        pan: read('', /^pan$/i) || undefined,
        cin: read('', /^cin$/i) || undefined,
        udyam: read('', /udyam/i) || undefined,
        plantTypeId: optionId('plant-types', read('plantSel', /plant type/i)) || undefined,
        otherPlantType: read('', /other.*plant type/i) || undefined,
        city: read('', /city \/ location/i) || undefined,
        stateId: support.lead.states.find((row) => row.id === read('', /^state$/i) || row.name === read('', /^state$/i) || row.code === read('', /^state$/i))?.id,
        contactName: read('', /contact person/i) || undefined,
        designation: read('', /designation/i) || undefined,
        phone: read('', /phone \/ mobile/i) || undefined,
        email: read('', /^email$/i) || undefined,
        ownerId: support.lead.employees.find((row) => row.id === read('', /owner \(sales engineer\)/i) || row.fullName === read('', /owner \(sales engineer\)/i))?.id,
        siteLatitude: location.length === 2 ? location[0] : undefined,
        siteLongitude: location.length === 2 ? location[1] : undefined,
        fuelId: optionId('fuels', read('fuelSel', /current fuel/i)) || optionId('fuels', read('v12cfuel', /current fuel/i)) || undefined,
        ...(segment === 'industrial' ? buildLeadConsumptionFields({ daily: dailyValues, monthly: monthlyValues, dailyUnitId: leadConsumptionUnit('daily'), monthlyUnitId: leadConsumptionUnit('monthly') }) : {}),
        customerFuelPrice: read('v12cpr', /their price/i) || read('', /their fuel price/i) || undefined,
        operatingHoursPerDay: read('', /operating hours \/ day/i) || undefined,
        workingDaysPerMonth: read('', /working days \/ month/i) || undefined,
        consumptionNotes: read('', /notes.*fuel.*consumption/i) || undefined,
        notes: read('', /notes \/ remarks/i) || undefined,
        retailBusinessTypeId: optionId('retail-business-types', read('v12biz', /business type/i)) || undefined,
        biomassTypeId: optionId('biomass-types', read('v12biot', /biomass type/i)) || undefined,
        otherFuel: read('', /other.*name of the fuel/i) || undefined,
        tenureYears: String(read('v12ten', /contract tenure/i) || '').match(/\d+/)?.[0] || undefined,
        steamTariff: read('v12tst', /tariff.*tonne/i) || undefined,
        heatTariff: read('v12tkc', /tariff.*kcal/i) || undefined,
        equipment: segmentSelection === 'ind' ? selectedLeadEquipment().map((line) => ({ ...line, capacity: line.capacity || undefined, capacityUnitId: line.capacityUnitId || undefined })) : undefined,
        thermalEquipment: segmentSelection === 'teaas' ? (values['lead-thermal-equipment'] || support.lead.detail?.thermalEquipment || (() => { const id = optionId('equipment-types', read('v12eqsel', /add equipment/i)); return id ? [{ equipmentTypeId: id }] : [] })()).map((line) => ({ ...line, steamKgPerHour: line.steamKgPerHour === '' ? undefined : Number(line.steamKgPerHour || 0), heatKcalPerHour: line.heatKcalPerHour === '' ? undefined : Number(line.heatKcalPerHour || 0), hoursPerDay: Number(line.hoursPerDay || 0), workingDaysPerMonth: Number(line.workingDaysPerMonth || 0) })) : undefined,
        cylinderLines: segmentSelection === 'retail' ? (values['lead-cylinder-lines'] || support.lead.detail?.cylinderLines || []).filter((line) => line.cylinderTypeId && line.quantityPerMonth !== '').map((line) => ({ ...line, quantityPerMonth: Number(line.quantityPerMonth), ourPrice: line.ourPrice === '' ? undefined : Number(line.ourPrice), ourDiscount: line.ourDiscount === '' ? undefined : Number(line.ourDiscount) })) : undefined,
        currentFuelQuantity: read('v12cqty', /^monthly quantity$/i) || undefined,
        currentFuelUnitId: optionId('units', read('v12cunit', /^monthly quantity$/i)) || undefined,
        currentFuelPrice: read('v12cpr', /their price/i) || undefined,
      }
      if (!body.companyName || !body.leadTypeId || !body.sourceId) {
        Toast('Choose a lead source and enter a company name before saving.')
        return false
      }
      if (segment === 'industrial' && read('plantSel', /plant type/i) === 'other' && !body.otherPlantType?.trim()) {
        Toast('Enter the plant type name.')
        return false
      }
      if (segment === 'industrial' && (read('fuelSel', /current fuel/i) === 'other' || read('v12cfuel', /current fuel/i) === 'other') && !body.otherFuel?.trim()) {
        Toast('Enter the fuel name.')
        return false
      }
      const requestedStageId = optionId('lead-stages', read('', /^stage$/i))
      const requestedFollowUp = read('', /follow-up date/i)
      support.lead.save(body, recordId).then(async (saved) => {
        let current = saved
        if (requestedStageId && requestedStageId !== current.stageId) current = await support.lead.changeStage(current.id, requestedStageId, current.version)
        if (requestedFollowUp && requestedFollowUp !== current.followUpDate) await support.lead.changeFollowUp(current.id, { followUpDate: requestedFollowUp, version: current.version })
        Toast('Lead saved'); navigate('/lead')
      }).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not save the lead.'))
      return true
    }
    const name =
      Object.entries(inputs).find(([key]) => /company|title|full name|e\.g\.|person.*name/i.test(key))?.[1] ||
      Object.values(inputs).find((v) => typeof v === 'string' && v.trim()) ||
      title
    const record = {
      id:
        router.query.leadId ||
        router.query.vendorId ||
        router.query.personId ||
        router.query.taskId ||
        'react-' + Date.now(),
      name: String(name),
      values: inputs,
      createdAt: new Date().toISOString(),
      status: /draft/i.test(title) ? 'Draft' : 'Active',
    }
    dispatch({ type: 'record', module, record })
    Toast(title + ' saved.')
    View(null)
    if (
      ['lead-form', 'vendor-form', 'tasks-new', 'people-new', 'announcements-new', 'leave-new'].includes(
        screen,
      )
    )
      navigate(
        {
          leads: '/lead',
          vendors: '/vendor',
          tasks: '/task',
          people: '/people',
          announcements: '/announcements',
          leave: '/leave',
        }[module] || '/',
      )
    return true
  }
  function download() {
    const rows = Object.values(entries)
      .filter((e) => e.tag === 'tr' && e.text)
      .map((e) => [e.text])
    const csv =
      '\ufeff' +
      [['Grid · ' + module], ...rows]
        .map((row) => row.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(','))
        .join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    Dialog({ kind: 'download', title: 'Download ' + module, url, filename: 'Grid-' + module + '.csv' })
  }
  function openGeneric(title, kind = 'form', extra = {}) {
    Dialog({ kind, title, ...extra })
  }
  function activate(key, event) {
    const e = entries[key]
    if (!e) return
    const d = e.data || {},
      text = e.text || '',
      id = e.id || ''
    if (event) {
      event.preventDefault()
      event.stopPropagation()
    }
    if (screen === 'priority' && support.priority) {
      if (key === 'priority-844') { support.priority.save(); return }
      if (key === 'priority-846') { support.priority.reset(); return }
      if (/^priority-\d+$/.test(key) && (key === 'priority-1053' || key === 'priority-1092' || key === 'priority-1128' || key === 'priority-1164' || key === 'priority-1200' || key === 'priority-1236' || key === 'priority-1272')) {
        Toast('Historical price records load from the API. Edit a record from its details after opening it.'); return
      }
    }
    if (e.className === 'brand-logo') {
      navigate('/')
      return
    }
    if (screen === 'lead-form' && key === 'lead-form-760') {
      addOtherLeadEquipment(event)
      return
    }
    const requiredAction = /export|download/i.test(`${text} ${id}`)
      ? 'export'
      : /delete|remove|purge/i.test(`${text} ${id}`)
        ? 'delete'
        : /approve|reject/i.test(`${text} ${id}`)
          ? 'approve'
          : /save|send|create|add|edit|update|submit|invite|assign|publish|restore|import/i.test(`${text} ${id}`)
            ? 'write'
            : null
    if (requiredAction && !canUseAction(user, moduleForScreen(screen), requiredAction)) {
      Toast('Your role does not allow this action.')
      return
    }
    if (module === 'leads' && support.lead) {
      const lead = support.lead.detail
      const leadId = lead?.id || recordId
      if (screen === 'lead-form' && key === 'lead-form-489') {
        const lines = values['lead-cylinder-lines'] || lead?.cylinderLines || []
        field(screen, 'lead-cylinder-lines', [...lines, {
          brandId: support.lead.options?.brands?.find((row) => row.active !== false)?.id || '',
          cylinderTypeId: support.lead.options?.['cylinder-types']?.find((row) => row.active !== false)?.id || '',
          quantityPerMonth: '', ourPrice: '', ourDiscount: '',
        }])
        return
      }
      if (screen === 'lead-form' && key === 'lead-form-508') {
        const selectedId = leadOptionValue('equipment-types', value('lead-form-507', ''))
        if (!selectedId) { Toast('Select equipment before adding it.'); return }
        const lines = values['lead-thermal-equipment'] || lead?.thermalEquipment || []
        if (lines.some((line) => line.equipmentTypeId === selectedId)) { Toast('This equipment is already on the lead.'); return }
        field(screen, 'lead-thermal-equipment', [...lines, { equipmentTypeId: selectedId, hoursPerDay: 0, workingDaysPerMonth: 0 }])
        return
      }
      if (/move to trash|delete lead|remove lead/i.test(`${text} ${id}`) && leadId && leadId !== 'example') {
        Dialog({ kind: 'confirm', title: 'Move lead to trash?', message: `Move ${lead?.companyName || 'this lead'} to Trash?`, onConfirm: async () => { await support.lead.remove(leadId, lead?.version); Toast('Lead moved to Trash'); navigate('/lead') } })
        return
      }
      if (/log contact|record a call|record contact/i.test(text) && leadId && leadId !== 'example') {
        Dialog({ kind: 'form', title: 'Log contact', fields: [
          { name: 'Channel', type: 'select', required: true, options: ['Call', 'WhatsApp', 'Email', 'Meeting'].map((label) => ({ value: label, label })) },
          { name: 'Outcome', type: 'text' },
          { name: 'Contacted at', key: 'contactedAt', type: 'datetime-local' },
          { name: 'Duration seconds', key: 'durationSeconds', type: 'number' },
          { name: 'Notes', type: 'textarea' },
        ], onSave: async (input) => { await support.lead.logContact(leadId, { channel: input.Channel, outcome: input.Outcome || undefined, contactedAt: input.contactedAt || undefined, durationSeconds: input.durationSeconds ? Number(input.durationSeconds) : undefined, notes: input.Notes || undefined }); Toast('Contact logged') } })
        return
      }
      if (key === 'lead-detail-168' && leadId && leadId !== 'example') {
        if (!canUseAction(user, moduleForScreen(screen), 'write')) { Toast('Your role does not allow this action.'); return }
        Dialog({ kind: 'form', title: 'Change lead stage', fields: [{ name: 'Stage', key: 'stageId', type: 'select', required: true, options: (support.lead.options?.['lead-stages'] || []).filter((stage) => stage.active !== false).map((stage) => ({ value: stage.id, label: stage.name })) }], onSave: async (input) => { await support.lead.changeStage(leadId, input.stageId, lead?.version); Toast('Lead stage updated') } })
        return
      }
      if (/log follow-up done|save follow-up|complete follow-up/i.test(text) && leadId && leadId !== 'example') {
        const outcomeText = value('lead-detail-556', '')
        const nextText = value('lead-detail-586', '')
        const outcome = (support.lead.options?.['visit-outcomes'] || []).find((row) => row.id === outcomeText || row.name === outcomeText || row.code === outcomeText)
        const next = (support.lead.options?.['next-step-types'] || []).find((row) => row.id === nextText || row.name === nextText || row.code === nextText)
        if (!outcome) { Toast('Choose a valid visit outcome before logging this follow-up.'); return }
        support.lead.logFollowUp(leadId, { outcomeId: outcome.id, ...(next ? { nextStepTypeId: next.id } : {}), notes: value('lead-detail-623', '') || undefined, followUpDate: value('lead-detail-612', '') || undefined, attachmentIds: [] }).then(() => Toast('Follow-up logged')).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not log follow-up.'))
        return
      }
      if (/assign owner|change owner|reassign/i.test(text) && leadId && leadId !== 'example') {
        Dialog({ kind: 'form', title: 'Assign lead owner', fields: [{ name: 'Owner', type: 'select', required: true, options: support.lead.employees.filter((employee) => employee.active !== false).map((employee) => ({ value: employee.id, label: employee.fullName })) }], onSave: async (input) => { await support.lead.changeOwner(leadId, input.Owner || null, lead?.version); Toast('Lead owner updated') } })
        return
      }
      const stageMatch = lead && (support.lead.options?.['lead-stages'] || []).find((stage) => text.toLowerCase().includes(String(stage.name || stage.code).toLowerCase()))
      if (stageMatch && /stage|move|mark|won|lost|qualif|negotiat|proposal/i.test(text) && leadId && leadId !== 'example') {
        support.lead.changeStage(leadId, stageMatch.id, lead.version).then(() => Toast('Lead stage updated')).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not update the lead stage.'))
        return
      }
      if (/export/i.test(text)) {
        support.lead.exportLeads({ format: 'csv', filters: { search: filters.search }, sortBy: state.sort.leads?.column, sortOrder: state.sort.leads?.order === -1 ? 'desc' : 'asc' }).then((result) => {
          const fileId = result?.resultFileId || result?.file?.id
          if (fileId) Dialog({ kind: 'download', title: 'Download leads', url: `/api/v1/files/${encodeURIComponent(fileId)}/download`, filename: 'leads.csv' })
          else Toast(result?.message || 'Lead export submitted.')
        }).catch((cause) => Toast(cause?.payload?.error?.message || cause?.message || 'Could not export leads.'))
        return
      }
      if (/^import\b/i.test(text.trim())) {
        Dialog({ kind: 'form', title: 'Import leads', fields: [
          { name: 'Download CSV template', type: 'link', href: `/api/v1/leads/import/template?format=csv&leadTypeId=${encodeURIComponent((support.lead.options?.['lead-types'] || []).find((row) => { const code = String(row.code || row.name || '').toLowerCase(); return screen === 'leads' ? code === 'ind' || code.includes('industrial') : screen === 'leads-retail' ? code.includes('retail') : code.includes('teaas') || code.includes('saas') })?.id || '')}` },
          { name: 'CSV or XLSX file', key: 'file', type: 'file', required: true },
          { name: 'Default lead type', key: 'defaultLeadTypeId', type: 'select', required: true, options: (support.lead.options?.['lead-types'] || []).map((row) => ({ value: row.id, label: row.name })) },
          { name: 'Duplicate handling', key: 'duplicateStrategy', type: 'select', required: true, options: [{ value: 'skip', label: 'Skip existing companies' }, { value: 'error', label: 'Stop on first duplicate' }] },
        ], onSave: async (input) => {
          if (!(input.file instanceof File)) throw new Error('Choose a CSV or XLSX file.')
          const uploaded = await support.lead.uploadImportFile(input.file)
          const preview = await support.lead.importPreview({ fileId: uploaded.id, defaultLeadTypeId: input.defaultLeadTypeId })
          const errors = preview.errors || []
          if (errors.length) throw new Error(`${errors.length} row${errors.length === 1 ? '' : 's'} need correction. First issue: ${errors[0].error}`)
          const committed = await support.lead.importCommit({ previewId: preview.id, duplicateStrategy: input.duplicateStrategy })
          await support.lead.refresh()
          Toast(committed?.message || `Imported ${preview.rows?.length ?? 0} lead rows.`)
        } })
        return
      }
    }
    const route = d.v4 || d.v4tab || d.v101go || d.pfopen || d.go
    if (route) {
      if (!canAccessModule(user, moduleForRoute(route), 'read')) {
        Toast('Your role does not allow access to that page.')
        return
      }
      navigate(route)
      return
    }
    if (module === 'reports' && /^\d{2}/.test(text)) {
      View('report-' + Number(text.slice(0, 2)))
      return
    }
    if (d.st) {
      navigate('reporting-timings:' + d.st)
      return
    }
    if (d.back || d.lv || /cancel|back to|discard/i.test(text) || /cancel$/.test(id)) {
      dispatch({ type: 'reset', screen })
      View(null)
      Dialog(null)
      if (screen === 'settings-roles' && support.discard) support.discard()
      else if (/-new$|-detail$/.test(screen))
        navigate(
          { tasks: '/task', people: '/people', announcements: '/announcements', leave: '/leave' }[module] ||
            '/',
        )
      return
    }
    if (id === 'v4save' && support.save) {
      if (!canUseAction(user, moduleForScreen(screen), 'write')) {
        Toast('Your role does not allow changes here.')
        return
      }
      support.save()
      return
    }
    if (id === 'v8radd') {
      support.newRole?.()
      return
    }
    if (d.v && ['board', 'list', 'cal', 'tl'].includes(d.v)) {
      View(d.v === 'board' ? 'task-filters' : 'tasks-' + d.v)
      return
    }
    if (d.ppview) {
      View(d.ppview === 'cards' ? 'people-cards' : 'people')
      return
    }
    if (d.v101tab) {
      View(d.v101tab === 'stock' ? 'inventory' : 'inventory-' + d.v101tab)
      return
    }
    if (d.view && ['live', 'checkins', 'report', 'perf'].includes(d.view)) {
      View(d.view === 'live' ? 'field-activity' : 'field-activity-' + d.view)
      return
    }
    if (d.tab && module === 'proposal') {
      View(d.tab === 'new' ? 'proposal' : 'proposal-' + d.tab)
      return
    }
    if (d.pprole || d.srf) {
      Filters((v) => ({ ...v, role: d.pprole || d.srf }))
      Active((v) => ({ ...v, [key]: true }))
      return
    }
    if (d.pri) {
      Filters((v) => ({ ...v, priority: d.pri }))
      return
    }
    if (d.seg) {
      Filters((v) => ({ ...v, segment: d.seg }))
      View(d.seg === 'ind' ? 'leads' : 'leads-' + d.seg)
      return
    }
    if (screen === 'lead-form' && d.m) {
      field(screen, 'lead-form-type', d.m)
      Active((old) => ({ ...old, leadType: d.m }))
      return
    }
    if (d.cf || d.act === 'filt') {
      Filters((v) => ({ ...v, scope: d.cf || d.f }))
      return
    }
    if (d.ord || e.tag === 'th') {
      dispatch({ type: 'sort', key: module, column: text })
      return
    }
    if (d.t && /^TSK-/.test(d.t)) {
      navigate('/task/' + encodeURIComponent(d.t))
      return
    }
    if (d.pp || d.person || d.pname) {
      navigate('/people/' + encodeURIComponent(d.pp || d.person || d.pname))
      return
    }
    if (d.v6task || d.task || d.tid) {
      navigate('/task/' + encodeURIComponent(d.v6task || d.task || d.tid))
      return
    }
    if ((d.lid || d.id) && e.tag === 'tr') {
      navigate('/lead/' + encodeURIComponent(d.lid || d.id))
      return
    }
    if (e.tag === 'tr' && module === 'leads') {
      navigate('/lead/' + encodeURIComponent(e.record || key))
      return
    }
    if (e.tag === 'tr' && module === 'vendors') {
      navigate('/vendor/' + encodeURIComponent(e.record || key))
      return
    }
    if (/new retail/i.test(text)) {
      navigate('/lead/new?type=retail')
      return
    }
    if (/new teaa/i.test(text)) {
      navigate('/lead/new?type=teaas')
      return
    }
    if (/new lead|add lead/i.test(text) || (d.a === 'new' && module === 'leads')) {
      navigate('/lead/new?type=' + (screen === 'leads-retail' ? 'retail' : screen === 'leads-teaas' ? 'teaas' : 'ind'))
      return
    }
    if (/add vendor|new vendor/i.test(text)) {
      navigate('/vendor/new')
      return
    }
    if (id === 'tnew' || /new task/i.test(text)) {
      View('tasks-new')
      return
    }
    if (id === 'ppadd' || /add member/i.test(text)) {
      View('people-new')
      return
    }
    if (id === 'annnew' || /new announcement/i.test(text)) {
      View('announcements-new')
      return
    }
    if (/apply leave|request leave/i.test(text)) {
      View('leave-new')
      return
    }
    if (id === 'ttrash' || (/trash/.test(text.toLowerCase()) && module === 'tasks')) {
      View('tasks-trash')
      return
    }
    if (id === 'genZip' || (/\.zip|word|pdf|excel/i.test(text) && !/csv/i.test(text))) {
      Dialog({
        kind: 'unported',
        title: 'Document export',
        message: 'This advanced document export has not been migrated yet. No file has been generated.',
      })
      return
    }
    if (/^(download|export)/i.test(text) || d.act === 'csv') {
      download()
      return
    }
    if (/print/i.test(text)) {
      Dialog({ kind: 'print', title: 'Print this view' })
      return
    }
    if (
      /save|create task|send for approval|send now|publish/i.test(text) ||
      ['ntsave', 'nesave', 'nlsend', 'adsend', 'addraft'].includes(id)
    ) {
      save(text.replace(/\s+/g, ' ').trim() || 'Record')
      return
    }
    if (/complete|mark.*done/i.test(text) || d.v6 === 'done') {
      Toast('Task marked complete')
      dispatch({
        type: 'record',
        module: 'tasks',
        record: { id: router.query.taskId || key, name: text, status: 'Done', values: { Status: 'Done' } },
      })
      return
    }
    if (/delete|remove|reject|cancel request/i.test(text) || d.del || d.rm || d.rmeq) {
      const confirmTitle =
        d.offdel !== undefined || /office/i.test(text)
          ? 'Remove office?'
          : text.length > 60
            ? 'Confirm action'
            : text || 'Remove record'
      openGeneric(confirmTitle, 'confirm', {
        ...(d.offdel !== undefined || /office/i.test(text) ? { message: text } : {}),
        onConfirm: () => {
          dispatch({ type: 'remove', key: e.record || key })
          Toast('Record removed')
        },
      })
      return
    }
    if (/restore/i.test(text)) {
      dispatch({ type: 'recover', key: e.record || key })
      Toast('Record restored')
      return
    }
    if (/edit/i.test(text)) {
      if (module === 'leads') {
        navigate('/lead/' + (router.query.leadId || 'example') + '/edit')
        return
      }
      if (module === 'vendors') {
        navigate('/vendor/' + (router.query.vendorId || 'example') + '/edit')
        return
      }
      openGeneric('Edit ' + (d.ted || module))
      return
    }
    if (e.tag === 'a' && e.href) {
      if (/^https?:|^mailto:|^tel:/.test(e.href)) {
        Dialog({ kind: 'external', title: 'Open link', url: e.href })
        return
      }
      const target = e.href.replace(/^#/, '')
      if (target) {
        navigate(target)
        return
      }
    }
    if (/add note|log contact|send$|reply/i.test(text) || d.act === 'send') {
      openGeneric(/contact/i.test(text) ? 'Log contact' : 'Add comment', 'note')
      return
    }
    if (d.v101new) {
      openGeneric(
        { issue: 'Request material', grn: 'Receive goods', xfer: 'Transfer stock', adj: 'Adjust stock' }[
          d.v101new
        ] || 'Inventory movement',
        'inventory',
      )
      return
    }
    if (/new custom role/i.test(text)) {
      support.newRole?.()
      return
    }
    if (/new|add|attach|invite|remind|check.in|check.out|approve|assign|schedule/i.test(text)) {
      openGeneric(text.replace(/^[+＋]\s*/, ''))
      return
    }
    if (d.pptab && ['att', 'org', 'leave'].includes(d.pptab)) {
      View('people-' + d.pptab)
      return
    }
    if (d.pptab === 'dir') {
      View('people')
      return
    }
    if (d.pptab || d.ppgo || d.pft) {
      Active((v) => ({ ...v, [module + 'Tab']: d.pptab || d.ppgo || d.pft }))
      Toast(text + ' selected')
      return
    }
    if (d.sw) {
      Active((v) => ({ ...v, [key]: !v[key] }))
      return
    }
    if (d.open || d.id || d.kpi || d.filter) {
      Active((v) => ({ ...v, [key]: !v[key] }))
      if (d.filter) Filters((v) => ({ ...v, scope: d.filter }))
      else if (d.id) openGeneric(text.slice(0, 90) || 'Details', 'details', { entry: e })
      return
    }
    if (e.tag === 'button' && !text) {
      openGeneric('Record actions', 'menu', { entry: e })
      return
    }
    Active((v) => ({ ...v, [key]: !v[key] }))
  }
  function visible(key) {
    if (state.deleted[key]) return false
    const e = entries[key]
    if (!e || !e.text) return true
    if (filters.search && !e.text.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.role !== 'All' && module === 'people' && !e.text.includes(filters.role)) return false
    if (filters.priority && !e.text.includes(filters.priority) && module === 'tasks') return false
    if (
      Object.values(filters.facets).some(
        (value) => value && !e.text.toLowerCase().includes(value.toLowerCase()),
      )
    )
      return false
    return true
  }
  function rows(key, fragment) {
    if (screen === 'priority' && key === 'priority-1048' && support.priority) {
      const history = support.priority.history || []
      const findFuel = (record, test) => {
        const fuel = support.priority.fuels?.find((row) => test(`${row.code || ''} ${row.name || ''}`))
        return record.fuelPrices?.find((price) => price.fuelId === fuel?.id)?.benchmarkPrice ?? '—'
      }
      const formatDate = (date) => date ? new Date(`${String(date).slice(0,10)}T00:00:00`).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : 'until changed'
      const dayBefore = (date) => { if(!date)return null;const day=new Date(`${String(date).slice(0,10)}T00:00:00Z`);day.setUTCDate(day.getUTCDate()-1);return day.toISOString().slice(0,10) }
      return history.map((record,index) => {
        const data = record.data || record
        const current = record.id === support.priority.basis?.id
        const newer = index>0 ? (history[index-1].data||history[index-1]) : null
        const intervalEnd = data.effectiveUntil || (newer ? dayBefore(newer.effectiveFrom) : null)
        const code = record.code || record.id?.slice(0,8) || '—'
        return <tr key={record.id} className={current?'on':''}>
          <td className="sno">{index+1}</td>
          <td className="nowrap"><button type="button" className="btn sm" onClick={()=>support.priority.editRecord(record)}>Edit</button></td>
          <td className="nowrap"><b>{formatDate(data.effectiveFrom)}</b> → <span className="muted">{formatDate(intervalEnd)}</span>{current&&<span className="pill active">in force</span>}<small className="muted" style={{display:'block'}}>{code}</small></td>
          <td className="nowrap">{data.priceMonth||'—'}</td>
          <td className="r mono">{data.lpgPricePerKg??'—'}</td>
          <td className="r mono">{findFuel(data,(v)=>/light diesel oil|\bLDO\b/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/furnace oil|\bFO\b/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/HSD|diesel/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/tyre pyrolysis/i.test(v))}</td>
          <td className="r mono">{findFuel(data,(v)=>/Indian coal/i.test(v))}</td>
          <td className="r mono">{data.liquidTransportPerUnit??'—'}</td>
          <td className="v7pbwhy">{data.reason||'—'}</td>
          <td className="nowrap">{record.createdBy||'—'}<small className="muted" style={{display:'block'}}>{record.createdAt?new Date(record.createdAt).toLocaleString():''}</small></td>
        </tr>
      })
    }
    if (module === 'leads' && support.lead) {
      const leadOptions = support.lead.options || {}
      const label = (kind, id) => (leadOptions[kind] || []).find((row) => row.id === id)?.name || id || '—'
      const stageFor = (lead) => label('lead-stages', lead.stageId)
      const ownerFor = (lead) => support.lead.employees.find((row) => row.id === lead.ownerId)?.fullName || lead.ownerName || 'Unassigned'
      const dateFor = (value) => value ? String(value).slice(0, 10) : '—'
      if (screen === 'lead-form' && key === 'lead-form-487') {
        const lines = values['lead-cylinder-lines'] || support.lead.detail?.cylinderLines || []
        const brands = (leadOptions.brands || []).filter((row) => row.active !== false)
        const cylinderTypes = (leadOptions['cylinder-types'] || []).filter((row) => row.active !== false)
        if (!lines.length) return <tr><td colSpan="5">Add a cylinder line to record this lead’s monthly volume.</td></tr>
        return lines.map((line, index) => <tr key={line.id || index}>
          <td><select className="select" value={line.brandId || ''} onChange={(event) => change(`lead-cylinder-${index}-brandId`, event.target.value, event)}><option value="">Select brand</option>{brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></td>
          <td><select className="select" value={line.cylinderTypeId || ''} onChange={(event) => change(`lead-cylinder-${index}-cylinderTypeId`, event.target.value, event)}><option value="">Select type</option>{cylinderTypes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></td>
          <td><input className="input" type="number" min="0" value={line.quantityPerMonth ?? ''} onChange={(event) => change(`lead-cylinder-${index}-quantityPerMonth`, event.target.value, event)} /></td>
          <td><input className="input" type="number" min="0" step="0.01" value={line.ourPrice ?? ''} onChange={(event) => change(`lead-cylinder-${index}-ourPrice`, event.target.value, event)} /></td>
          <td><button type="button" className="btn sm" onClick={() => removeCylinderLine(index)}>Remove</button></td>
        </tr>)
      }
      if (screen === 'lead-detail' && key === 'lead-detail-664') {
        const visits = support.lead.related?.visits || []
        if (support.lead.loading) return <tr><td colSpan="10">Loading visits…</td></tr>
        if (!visits.length) return <tr><td colSpan="10">No site visits recorded.</td></tr>
        return visits.map((visit) => {
          const minutes = visit.checkOutAt ? Math.max(0, Math.round((Date.parse(visit.checkOutAt) - Date.parse(visit.checkInAt)) / 60000)) : null
          const hours = minutes == null ? 'In progress' : `${Math.floor(minutes / 60)} h ${minutes % 60} m`
          return <tr key={visit.id}><td>{dateFor(visit.checkInAt)}</td><td>{visit.checkInAt ? new Date(visit.checkInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</td><td>{visit.checkOutAt ? new Date(visit.checkOutAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</td><td>{hours}</td><td>{visit.insideRadius ? 'On site' : visit.distanceMetres == null ? '—' : `${Math.round(visit.distanceMetres)} m from pin`}</td><td>{visit.outcomeName || label('visit-outcomes', visit.outcomeId)}</td><td>{visit.employeeName || support.lead.employees.find((employee) => employee.id === visit.employeeId)?.fullName || '—'}</td><td>{visit.checkInLatitude != null ? `${visit.checkInLatitude}, ${visit.checkInLongitude}` : '—'}</td><td>{visit.checkOutLatitude != null ? `${visit.checkOutLatitude}, ${visit.checkOutLongitude}` : '—'}</td><td>{visit.outsideRadiusReason || visit.objective || '—'}</td></tr>
        })
      }
      if (screen === 'lead-followups' && key === 'lead-followups-281') {
        const taskRows = support.lead.followUpTasks.filter((task) => {
          const linked = support.lead.leads.find((lead) => lead.id === task.leadId)
          if (!linked) return false
          if (filters.search && !`${linked.companyName} ${linked.city || ''} ${linked.code || ''}`.toLowerCase().includes(filters.search.toLowerCase())) return false
          if (filters.facets.leadOwnerId && task.ownerId !== filters.facets.leadOwnerId) return false
          if (filters.facets.leadStageId && linked.stageId !== filters.facets.leadStageId) return false
          return true
        })
        if (support.lead.loading) return <tr><td colSpan="10">Loading follow-ups…</td></tr>
        if (!taskRows.length) return <tr><td colSpan="10">No follow-ups match these filters.</td></tr>
        return taskRows.map((task, index) => {
          const lead = support.lead.leads.find((row) => row.id === task.leadId)
          return <tr key={task.id} className="rw" onClick={() => navigate(`/lead/${encodeURIComponent(lead.id)}`)}><td>{index + 1}</td><td><b>{lead.companyName}</b><span className="sub">{lead.code || lead.id} · {lead.city || '—'}</span></td><td>{ownerFor(lead)}</td><td>{stageFor(lead)}</td><td>{label('fuels', lead.fuelId)} · {lead.monthlyConsumption || '—'}</td><td>{dateFor(task.dueDate || lead.followUpDate)}</td><td>{dateFor(task.updatedAt || task.createdAt)}</td><td></td><td></td><td><button className="btn sm" onClick={(event) => { event.stopPropagation(); navigate(`/lead/${encodeURIComponent(lead.id)}`) }}>Remind</button></td></tr>
        })
      }
      const records = support.lead.leads.filter((lead) => {
        const type = (leadOptions['lead-types'] || []).find((row) => row.id === lead.leadTypeId)
        const expected = screen === 'leads' ? 'industrial' : screen === 'leads-retail' ? 'retail' : screen === 'leads-teaas' ? 'teaas' : ''
        const typeValue = String(type?.code || type?.name || '').toLowerCase()
        if (expected && !(expected === 'industrial' ? typeValue === 'ind' || typeValue.includes('industrial') : expected === 'teaas' ? typeValue.includes('teaas') || typeValue.includes('saas') : typeValue.includes(expected))) return false
        if (filters.search && !JSON.stringify(lead).toLowerCase().includes(filters.search.toLowerCase())) return false
        if (filters.facets.leadStageId && lead.stageId !== filters.facets.leadStageId) return false
        if (filters.facets.leadOwnerId && lead.ownerId !== filters.facets.leadOwnerId) return false
        if (filters.facets.leadStateId && lead.stateId !== filters.facets.leadStateId) return false
        if (filters.facets.leadFuelId && lead.fuelId !== filters.facets.leadFuelId) return false
        if (filters.facets.leadPlantTypeId && lead.plantTypeId !== filters.facets.leadPlantTypeId) return false
        if (filters.facets.leadPriorityBand && lead.priorityBand !== filters.facets.leadPriorityBand) return false
        return true
      })
      const tableKey = screen === 'leads' ? 'leads-621' : screen === 'leads-retail' ? 'leads-retail-2931' : 'leads-teaas-3861'
      if (key === tableKey) {
        if (support.lead.loading) return <tr><td colSpan={metadata?.tables?.[0]?.columns || 14}>Loading leads…</td></tr>
        if (!records.length) return <tr><td colSpan={metadata?.tables?.[0]?.columns || 14}>No leads match these filters.</td></tr>
        if (screen === 'leads-retail') return records.map((lead, index) => <tr key={lead.id} data-lid={lead.id} onClick={() => navigate(`/lead/${encodeURIComponent(lead.id)}`)}><td className="sno">{index + 1}</td><td><b className="co">{lead.companyName}</b><span className="sub mono">{lead.code || lead.id}</span></td><td>{lead.city || '—'}<span className="sub">{label('states', lead.stateId)}</span></td><td>{label('retail-business-types', lead.retailBusinessTypeId)}</td><td>{(lead.cylinderLines || []).map((line) => `${line.quantityPerMonth || line.quantity || ''} ${label('cylinder-types', line.cylinderTypeId)}`).filter(Boolean).join(' · ') || '—'}</td><td>{(lead.cylinderLines || []).map((line) => line.brandId ? label('brands', line.brandId) : line.supplierName).filter(Boolean).join(' · ') || '—'}</td><td className="r num">{lead.calculation?.annualRevenue != null ? `₹${lead.calculation.annualRevenue}` : '—'}</td><td className="r num">{lead.score ?? '—'}<span className="sub">{lead.priorityBand || ''}</span></td><td><span className="pill stage">{stageFor(lead)}</span></td><td>{dateFor(lead.followUpDate)}</td><td>{ownerFor(lead)}</td></tr>)
        if (screen === 'leads-teaas') return records.map((lead, index) => <tr key={lead.id} data-lid={lead.id} onClick={() => navigate(`/lead/${encodeURIComponent(lead.id)}`)}><td className="sno">{index + 1}</td><td><b className="co">{lead.companyName}</b><span className="sub mono">{lead.code || lead.id}</span></td><td>{lead.city || '—'}<span className="sub">{label('states', lead.stateId)}</span></td><td>{label('plant-types', lead.plantTypeId)}</td><td>{(lead.thermalEquipment || []).map((item) => label('equipment-types', item.equipmentTypeId)).join(' · ') || '—'}</td><td className="r num">{lead.calculation?.heatKcalPerHour ?? '—'}</td><td>{label('fuels', lead.fuelId)}</td><td>{lead.steamTariff || lead.heatTariff || '—'}</td><td className="r num">{lead.calculation?.monthlySavings ?? '—'}</td><td className="r num">{lead.score ?? '—'} {lead.priorityBand || ''}</td><td>{stageFor(lead)}</td><td>{dateFor(lead.followUpDate)}</td><td>{ownerFor(lead)}</td><td></td></tr>)
        return records.map((lead, index) => <tr key={lead.id} data-lid={lead.id} onClick={() => navigate(`/lead/${encodeURIComponent(lead.id)}`)}><td className="sno">{index + 1}</td><td><b className="co">{lead.companyName}</b><span className="sub mono">{lead.code || lead.id}</span></td><td>{lead.city || '—'}<span className="sub">{label('states', lead.stateId)}</span></td><td>{label('plant-types', lead.plantTypeId)}</td><td>{lead.contactName || '—'}<span className="sub">{lead.designation || ''}</span></td><td>{label('fuels', lead.fuelId)}</td><td className="r num">{lead.monthlyConsumption || '—'}</td><td className="r num">{lead.operatingHoursPerDay || '—'}</td><td className="r num">{lead.calculation?.lpgKgPerMonth ?? '—'}</td><td className="r num">{lead.calculation?.monthlySavings ?? '—'}</td><td className="r num">{lead.score ?? '—'}<span className="sub">{lead.priorityBand || ''}</span></td><td>{stageFor(lead)}</td><td>{dateFor(lead.followUpDate)}</td><td>{ownerFor(lead)}</td><td></td></tr>)
      }
    }
    let children = Children.toArray(fragment.props.children)
    const sorting = state.sort[module]
    if (sorting) {
      const normalize = (text) =>
        String(text)
          .replace(/[▾▴↕↑↓]/g, '')
          .trim()
          .toLowerCase()
      const table = metadata?.tables.find((t) => t.bodyKey === key)
      const column = table?.headers.findIndex((h) => normalize(h) === normalize(sorting.column)) ?? -1
      const text = (node) =>
        node == null || typeof node === 'boolean'
          ? ''
          : typeof node === 'string' || typeof node === 'number'
            ? String(node)
            : Array.isArray(node)
              ? node.map(text).join(' ')
              : text(node.props?.children)
      if (column >= 0)
        children = children.slice().sort((a, b) => {
          const x = text(Children.toArray(a.props?.children)[column]),
            y = text(Children.toArray(b.props?.children)[column])
          const nx = Number(x.replace(/[₹,%\s]/g, '')),
            ny = Number(y.replace(/[₹,%\s]/g, ''))
          return (
            (Number.isFinite(nx) && Number.isFinite(ny)
              ? nx - ny
              : x.localeCompare(y, 'en', { numeric: true, sensitivity: 'base' })) * sorting.order
          )
        })
    }
    const table = metadata?.tables?.[0],
      added = state.records[module] || []
    if (!added.length || !table || table.bodyKey !== key) return children
    return [
      ...children,
      ...added.map((record) => (
        <tr className="native-custom-row" key={record.id}>
          <td>
            <button
              onClick={() =>
                navigate(
                  '/' +
                    ({ leads: 'lead', vendors: 'vendor', tasks: 'task', people: 'people' }[module] ||
                      module) +
                    '/' +
                    record.id,
                )
              }
            >
              {record.name}
            </button>
          </td>
          {Array.from({ length: Math.max(0, (table.columns || 4) - 1) }, (_, index) => (
            <td key={index}>
              {index === 0 ? record.status : Object.values(record.values || {})[index] || '—'}
            </td>
          ))}
        </tr>
      )),
    ]
  }
  function boardColumn(key, title, fragment) {
    const added = state.records.tasks || []
    if (!title.startsWith('To-Do')) return fragment
    return (
      <>
        {fragment}
        {added.map((r) => (
          <div className="tc" key={r.id} role="button" tabIndex={0} onClick={() => navigate('/task/' + r.id)}>
            <div className="tt">{r.name}</div>
            <div className="mod">Modified: {new Date(r.createdAt).toLocaleDateString('en-GB')}</div>
            <div className="mt">
              <span className="pr Medium">{r.values.Priority || 'Medium'}</span>
            </div>
            <div className="ft">{r.status}</div>
          </div>
        ))}
      </>
    )
  }
  return {
    boardColumn,
    heading: (key, text) => screen === 'lead-form'
      ? (support.lead?.detail ? 'Edit lead' : 'New lead')
      : selected?.companyName || selected?.name || selected?.n || selected?.t || text,
    hidden: (key, original) => {
      if (screen === 'lead-form' && key === 'lead-form-441') return value('lead-form-type', router.query.type || 'ind') !== 'retail'
      if (screen === 'lead-form' && key === 'lead-form-493') return value('lead-form-type', router.query.type || 'ind') !== 'teaas'
      return original
    },
    hasLiveLead: Boolean(support.lead?.detail),
    timeline: () => {
      const events = support.lead?.related?.timeline || []
      if (!events.length) return <div className="note">No activity recorded for this lead.</div>
      return events.map((event) => <div className="tl" key={event.id || `${event.type}-${event.createdAt}`}>
        <div className={`dot ${String(event.type || event.eventType || '').toLowerCase().includes('task') ? 'task' : String(event.type || '').toLowerCase().includes('note') ? 'note' : ''}`} />
        <div><div className="t"><b>{event.title || event.summary || event.label || event.type || 'Lead activity'}</b>{event.description || event.message ? ` — ${event.description || event.message}` : ''}</div>
          <div className="m">{event.createdAt ? new Date(event.createdAt).toLocaleString() : ''}{event.actorName || event.employeeName ? ` · ${event.actorName || event.employeeName}` : ''}</div>
        </div>
      </div>)
    },
    value,
    checkLeadDuplicate,
    saveFollowUpDate,
    leadOptions: leadOptionRows,
    leadStageSteps,
    changeLeadStage,
    leadOptionValue,
    leadEquipmentChips,
    removeCylinderLine,
    thermalEquipmentRows,
    change,
    activate,
    visible,
    rows,
    disabled: (key, original) => {
      if (screen === 'lead-form' && ['lead-form-372', 'lead-form-719', 'lead-form-759'].includes(key)) {
        const selected = key === 'lead-form-372' ? value('lead-form-244', '') : key === 'lead-form-719' ? value(value('lead-form-type', 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657', '') : 'other'
        return !canUseAction(user, moduleForScreen(screen), 'write') || selected !== 'other'
      }
      const entry = entries[key]
      const text = `${entry?.text || ''} ${entry?.id || ''}`
      const action = /export|download/i.test(text)
        ? 'export'
        : /delete|remove|purge/i.test(text)
          ? 'delete'
          : /approve|reject/i.test(text)
            ? 'approve'
            : /save|send|create|add|edit|update|submit|invite|assign|publish|restore|import/i.test(text)
              ? 'write'
              : null
      if (action && !canUseAction(user, moduleForScreen(screen), action)) return true
      if (['v4save', 'v4disc'].includes(entry?.id) && support.save) return !support.dirty
      if (original && Object.keys(values).length && /save|send|create/i.test(entry?.text || '')) return false
      return original
    },
    checked: (key, defaultValue) => values[key] ?? !!defaultValue,
    consumptionUnit: leadConsumptionUnit,
    consumptionUnitChoices: leadConsumptionUnitChoices,
    leadFuelBenchmark: () => {
      const fuelKey = value('lead-form-type', router.query.type || 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657'
      const fuelId = leadOptionValue('fuels', value(fuelKey, ''))
      const row = support.lead?.priceBasis?.fuelPrices?.find((item) => item.fuelId === fuelId)
      return row ? `benchmark ₹${Number(row.benchmarkPrice).toLocaleString('en-IN')} · ${support.lead.priceBasis.priceMonth || 'effective price basis'}` : 'Benchmark from effective price basis'
    },
    chooseConsumptionUnit: chooseLeadConsumptionUnit,
    submit: (key, event) => {
      event.preventDefault()
      save('Record')
    },
    file: async (key, files) => {
      if (!files?.[0]) return
      field(screen, key, files[0].name)
      Toast('Selected ' + files[0].name)
    },
    fold: (key, event) => {
      if (event.target.closest('a,button,input,select,textarea')) return
      dispatch({ type: 'fold', key })
    },
    className: (key, name) => {
      const entry = entries[key]
      const data = entry?.data || {}
      if (screen === 'lead-form' && data.m) {
        const selectedType = value('lead-form-type', router.query.type || 'ind')
        const isSelected = selectedType === data.m
        const withoutSelectedClass = name.split(/\s+/).filter((part) => part !== 'on').join(' ')
        name = isSelected ? `${withoutSelectedClass} on`.trim() : withoutSelectedClass
      }
      const route = data.v4 || data.v4tab || data.v101go || data.pfopen || data.go
      const hidden = entry?.tag === 'a' && route && !canAccessModule(user, moduleForRoute(route), 'read')
      return (
        name +
        (state.folded[key] ? ' native-folded' : '') +
        (active[key] ? ' native-selected' : '') +
        (hidden ? ' native-access-hidden' : '')
      )
    },
    text: (key, text) => {
      if (screen === 'priority' && support.priority) {
        if (key === 'priority-849') return support.priority.saving ? 'Saving parameters…' : support.priority.message || (support.priority.loading ? 'Loading saved parameters…' : support.priority.basis ? `Price basis: ${support.priority.basis.priceMonth || support.priority.basis.effectiveFrom} · version ${support.priority.basis.version}` : 'No saved price basis')
        if (key === 'priority-862') return support.priority.basis?.priceMonth || text
        const rule = support.priority.rules?.[0]
        const high = Number(rule?.highThreshold ?? 70), medium = Number(rule?.mediumThreshold ?? 45)
        if (key === 'priority-176') return `High · score ≥ ${high}`
        if (key === 'priority-183') return `Medium · ${medium}–${high - 1}`
        if (key === 'priority-188') return `Low · < ${medium}`
        const cadenceKeys = {'priority-816':'New','priority-820':'Contacted','priority-824':'Qualified','priority-828':'Site Survey','priority-832':'Proposal Sent','priority-836':'Negotiation','priority-840':'On Hold'}
        const stageName = cadenceKeys[key]
        if (stageName) {
          const stage = support.priority.stages?.find((row)=>String(row.name||row.code).toLowerCase()===stageName.toLowerCase())
          const ruleForStage = support.priority.followUps?.find((row)=>row.stageId===stage?.id)
          if (ruleForStage) return ` +${ruleForStage.intervalDays} d`
        }
      }
      if (screen === 'proposal' && Number.isInteger(support.proposalCalculation?.historicalPeriodsAvailable)) {
        const count = support.proposalCalculation.historicalPeriodsAvailable
        const periodLabel = `${count} historical period${count === 1 ? '' : 's'}`
        if (key === 'proposal-998') return `saved a month, average over ${periodLabel}`
        if (key === 'proposal-1003') return `saved across ${periodLabel}`
        if (key === 'proposal-1018') return `vs selected fuel across ${periodLabel} (Annexure II)`
      }
      if (screen === 'proposal') {
        const result = support.proposalCalculation
        const money = (value) => value == null || !Number.isFinite(Number(value)) ? '—' : `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
        const metric = (value, suffix = '') => value == null || !Number.isFinite(Number(value)) ? '—' : `${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 1 })}${suffix}`
        const savings = result?.savingsComparison
        if (key === 'proposal-987') return result ? 'Calculation ready' : 'Enter proposal inputs'
        if (key === 'proposal-991') return result ? `${support.proposalFuel?.name || 'Selected fuel'} → LPG · effective price basis` : 'Enter a company, fuel and consumption to calculate this proposal.'
        if (['proposal-996', 'proposal-1001', 'proposal-1006', 'proposal-1011', 'proposal-1016', 'proposal-1021', 'proposal-1026', 'proposal-1031', 'proposal-1036'].includes(key)) {
          if (!result) return '—'
          if (key === 'proposal-996') return money(savings?.avg)
          if (key === 'proposal-1001') return money(savings?.total)
          if (key === 'proposal-1006') return money(savings?.annual)
          if (key === 'proposal-1011') return metric(result.co2AvoidedTonnesPerYear, ' t')
          if (key === 'proposal-1016') return money(savings?.total)
          if (key === 'proposal-1021') return money(result.boq?.total)
          if (key === 'proposal-1026') return metric(result.sizing?.kgph, ' kg/hr')
          if (key === 'proposal-1031') return `${metric(result.manifolds)} × 2`
          if (key === 'proposal-1036') return result.sizing?.L && result.sizing?.W ? `${metric(result.sizing.L)} m × ${metric(result.sizing.W)} m` : '—'
        }
        if (key === 'proposal-1033' && result) return `${metric(result.manifolds)} manifolds · ${metric(result.cylinders)} cylinders · ${metric(result.vaporisers)} vaporisers`
        if (key === 'proposal-1023' && result) {
          if (support.proposalModel !== 'epc') return 'Clear Energy funded · zero capex model'
          return result.paybackMonths == null ? 'Payback unavailable until BOQ prices are entered' : `${metric(result.paybackMonths, ' months')} EPC payback`
        }
        if (key === 'proposal-1028' && result) return `LPG draw vs ${metric(result.vapCap, ' kg/hr')} vaporiser capacity`
        if (key === 'proposal-1063') return result?.savingsComparison?.start || '—'
        if (key === 'proposal-1065') return result?.savingsComparison?.end || '—'
      }
      if (screen === 'lead-form' && key === 'lead-form-164') return support.lead?.detail?.companyName || 'New lead'
      if (screen === 'lead-form' && key === 'lead-form-767') return `(${selectedLeadEquipment().length} selected)`
      if (screen === 'lead-form' && key === 'lead-form-793') {
        const range = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
        const unit = leadConsumptionUnitChoices().find((row) => row.id === leadConsumptionUnit('daily'))?.code || ''
        if (!range) return 'Enter a daily amount or range'
        const mid = (range.minimum + range.maximum) / 2
        return range.minimum === range.maximum ? `Estimate uses ${mid.toLocaleString('en-IN')} ${unit}` : `Range kept as ${range.minimum.toLocaleString('en-IN')}–${range.maximum.toLocaleString('en-IN')} ${unit} · estimate uses ${mid.toLocaleString('en-IN')} ${unit}`
      }
      if (screen === 'lead-form' && key === 'lead-form-808') {
        if (value('lead-form-801', '')) return 'Entered monthly consumption is used'
        const range = parseLeadConsumptionRange(value('lead-form-786', ''), value('lead-form-daily-max', support.lead?.detail?.dailyConsumptionMax || ''))
        const days = Number(value('lead-form-829', '30'))
        const units = leadOptions?.units || []
        const dailyUnit = units.find((row) => row.id === leadConsumptionUnit('daily'))
        const monthlyUnit = units.find((row) => row.id === leadConsumptionUnit('monthly'))
        const conversion = dailyUnit && monthlyUnit && dailyUnit.dimension === monthlyUnit.dimension ? Number(dailyUnit.conversionMultiplier || 1) / Number(monthlyUnit.conversionMultiplier || 1) : 1
        const unit = monthlyUnit?.code || dailyUnit?.code || ''
        return range && Number.isFinite(days) && days > 0 ? `Blank → daily average × ${days} days = ${((((range.minimum + range.maximum) / 2) * days * conversion)).toLocaleString('en-IN')} ${unit}` : 'Blank → daily average × working days'
      }
      if (screen === 'lead-form' && key === 'lead-form-814') {
        const fuelKey = value('lead-form-type', router.query.type || 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657'
        const fuelId = leadOptionValue('fuels', value(fuelKey, ''))
        const fuel = leadOptions?.fuels?.find((row) => row.id === fuelId)
        const unitCode = leadOptions?.units?.find((row) => row.id === fuel?.unitId)?.code || 'unit'
        return `Their fuel price (₹/${unitCode} before GST)`
      }
      if (screen === 'lead-form' && key === 'lead-form-817') {
        const fuelId = leadOptionValue('fuels', value(value('lead-form-type', 'ind') === 'teaas' ? 'lead-form-555' : 'lead-form-657', ''))
        const row = support.lead?.priceBasis?.fuelPrices?.find((item) => item.fuelId === fuelId)
        return row ? `Blank → ${support.lead.priceBasis.priceMonth || 'effective basis'} benchmark ₹${Number(row.benchmarkPrice).toLocaleString('en-IN')}` : 'Blank → benchmark from effective price basis'
      }
      if (screen === 'lead-form' && key === 'lead-form-948') return support.lead?.priceBasisError || estimateMessage
      if (screen === 'lead-form' && key === 'lead-form-877') {
        const basis = support.lead?.priceBasis
        return basis ? `${basis.priceMonth || basis.effectiveFrom || 'Effective'} prices` : (support.lead?.priceBasisError ? 'Prices unavailable' : 'Loading prices…')
      }
      if (screen === 'lead-form' && key === 'lead-form-879') return String(support.lead?.priceBasis?.fuelPrices?.length ?? '—')
      if (screen === 'lead-detail' && support.lead?.detail) {
        const lead = support.lead.detail
        if (key === 'lead-detail-164') return lead.code || lead.id || text
        if (key === 'lead-detail-169') return `${(leadOptions?.['lead-stages'] || []).find((row) => row.id === lead.stageId)?.name || 'New'} ▾`
        if (key === 'lead-detail-171') return `${lead.priorityBand || '—'}${lead.score == null ? '' : ` · ${lead.score}`}`
      }
      if (screen === 'lead-form' && estimate) {
        const number = (value) => Number.isFinite(Number(value)) ? Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 }) : value
        const precise = (value) => value == null || value === '' ? '—' : Number.isFinite(Number(value)) ? Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'
        const rupees = (value) => Number.isFinite(Number(value)) ? `₹${precise(value)}${estimate.fuelUnitCode ? ` /${estimate.fuelUnitCode}` : ''}` : '—'
        if (key === 'lead-form-917' && estimate.lpgConversionFactor != null) return `LPG at ${precise(estimate.lpgConversionFactor)} kg/${estimate.fuelUnitCode}`
        if (key === 'lead-form-927') return `${estimate.fuelName || 'Fuel'} all-in cost`
        if (key === 'lead-form-932') return `LPG per ${estimate.fuelUnitCode || 'unit'} displaced`
        if (key === 'lead-form-937') return `Saving per ${estimate.fuelUnitCode || 'unit'}`
        if (key === 'lead-form-886' && estimate.monthlySavings != null) return `₹${number(estimate.monthlySavings)}`
        if (key === 'lead-form-892' && estimate.annualSavings != null) return `₹${number(estimate.annualSavings)}`
        if (key === 'lead-form-898' && estimate.hourlySavings != null) return `₹${number(estimate.hourlySavings)}`
        if (key === 'lead-form-904' && estimate.lpgKgPerMonth != null) return `${number(estimate.lpgKgPerMonth)} kg`
        if (key === 'lead-form-914' && estimate.liquidFuelPerDay != null) return `${precise(estimate.liquidFuelPerHour)} ${estimate.fuelUnitCode}/hr · ${precise(estimate.liquidFuelPerDay)} ${estimate.fuelUnitCode}/day`
        if (key === 'lead-form-918' && estimate.lpgKgPerDay != null) return `${precise(estimate.lpgKgPerHour)} kg/hr · ${precise(estimate.lpgKgPerDay)} kg/day`
        if (key === 'lead-form-924' && estimate.cylindersPerDay != null) return precise(estimate.cylindersPerDay)
        if (key === 'lead-form-929' && estimate.fuelAllInCostPerUnit != null) return rupees(estimate.fuelAllInCostPerUnit)
        if (key === 'lead-form-934' && estimate.lpgEquivalentCostPerUnit != null) return rupees(estimate.lpgEquivalentCostPerUnit)
        if (key === 'lead-form-939' && estimate.savingPerUnit != null) return `${rupees(estimate.savingPerUnit)} · ${precise(estimate.savingPercent)}%`
        if (key === 'lead-form-944' && estimate.co2AvoidedKg != null) return `${number(estimate.co2AvoidedKg)} kg/mo · ${precise(Number(estimate.co2AvoidedKg) * 12 / 1000)} t/yr`
        if (key === 'lead-form-958' && estimate.score != null) return String(estimate.score)
        if (key === 'lead-form-960' && estimate.priorityBand) return `${estimate.priorityBand} priority`
      }
      if (screen === 'lead-form' && ['lead-form-886', 'lead-form-892', 'lead-form-898', 'lead-form-904', 'lead-form-914', 'lead-form-918', 'lead-form-924', 'lead-form-929', 'lead-form-934', 'lead-form-939', 'lead-form-944', 'lead-form-958', 'lead-form-960', 'lead-form-970', 'lead-form-976'].includes(key)) return '—'
      return text === 'All changes saved' && support.dirty ? 'Unsaved changes' : text
    },
    identity: (kind) =>
      kind === 'name'
        ? user?.fullName || ''
        : kind === 'role'
          ? user?.roleCode || ''
          : kind === 'meta'
            ? (user?.roleCode || '') + ' · Clear Energy'
            : initials,
    account: () => ctx.Account((v) => !v),
    newRolePanel: () => support.rolePanel || null,
    permissionsMatrix: () => support.matrix || null,
    usersTable: () => support.users || null,
    permissionHistory: () => support.history || <div className="note">No changes recorded yet.</div>,
    proposalCalculation: support.proposalCalculation || null,
    proposalRows: () => support.proposalCalculation?.savingsComparison?.rows || [],
  }
}
