import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { apiRequest } from '../../lib/api'
import { buildApiUrl } from '../../lib/apiUrl'
import { useNative } from '../NativeContext'
import { computeV101DefaultBoq } from '../lib/proposalDefaultBoq'

const unwrap = (response) => response?.data ?? response
const asList = (value) => Array.isArray(value) ? value : Array.isArray(value?.items) ? value.items : []
const FUEL_RADIO_KEYS = {
  FO: 'proposal-246',
  LDO: 'proposal-252',
  HSD: 'proposal-258',
  TYRE: 'proposal-264',
}
const BOQ_ROW_BASES = [658, 674, 690, 706, 722, 738, 754, 770, 786, 802, 818, 834, 850, 866, 882, 898]

function deriveShortName(companyName) {
  const clean = String(companyName || '').replace(/\b(Private|Pvt\.?|Limited|Ltd\.?|LLP|Inc\.?)\b/gi, '').trim()
  const parts = clean.split(/\s+/).filter(Boolean)
  return parts.slice(0, 2).join(' ') || String(companyName || '').trim()
}

function parseGstRate(raw) {
  const n = Number(String(raw || '18').replace(/[^0-9.]/g, ''))
  return Number.isFinite(n) && n >= 0 ? n : 18
}

function normalizeFuelCode(fuel) {
  const s = `${fuel?.code || ''} ${fuel?.name || ''}`.toUpperCase()
  if (/TYRE|PYROLYSIS/.test(s)) return 'TYRE'
  if (/\bLDO\b|LIGHT.?DIESEL/.test(s)) return 'LDO'
  if (/\bHSD\b|HIGH.?SPEED.?DIESEL/.test(s)) return 'HSD'
  if (/\bFO\b|FURNACE/.test(s)) return 'FO'
  return String(fuel?.code || '').toUpperCase()
}

export function useProposalManagement(screen) {
  const router = useRouter()
  const leadId = router?.query?.leadId ? String(router.query.leadId) : ''
  const { state, dispatch } = useNative()
  const [lookups, setLookups] = useState({ fuels: [], units: [], templates: [], states: [], plantTypes: [], equipmentTypes: [] })
  const [calculation, setCalculation] = useState(null)
  const [physicalSizing, setPhysicalSizing] = useState(null)
  const [error, setError] = useState('')
  const [savedProposals, setSavedProposals] = useState([])
  const [lead, setLead] = useState(null)
  const [saving, setSaving] = useState(false)
  const [downloadingFormat, setDownloadingFormat] = useState('')
  const [saveNotice, setSaveNotice] = useState('')
  const [logoDataUrl, setLogoDataUrl] = useState('')
  const [logoFileId, setLogoFileId] = useState('')
  const [logoDirty, setLogoDirty] = useState(false)
  const [settingsDraft, setSettingsDraft] = useState(null)
  const [lastSavedProposalId, setLastSavedProposalId] = useState('')
  const [lastSavedVersion, setLastSavedVersion] = useState(1)
  const [leadsList, setLeadsList] = useState([])
  const [activeLeadId, setActiveLeadId] = useState(leadId)
  const [ineligibleReason, setIneligibleReason] = useState('')
  const [equipmentRows, setEquipmentRows] = useState([
    { id: 'eq-0', eq: '', other: '', qty: '1', capacity: '', unit: '', make: '', fuelPerDay: '' },
  ])
  const [boqRows, setBoqRows] = useState(() => computeV101DefaultBoq({ industry: 'Asphalt / hot mix plant', installDays: 45 }))
  const [boqDirty, setBoqDirty] = useState(false)
  const [activeTab, setActiveTab] = useState('new')
  const [priceBases, setPriceBases] = useState([])
  const [selectedPriceBasisId, setSelectedPriceBasisId] = useState('')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerQuery, setPickerQuery] = useState('')
  const [catalogItems, setCatalogItems] = useState([])
  const [catalogTotal, setCatalogTotal] = useState(0)
  const quotesCacheRef = useRef({ loaded: false, byItem: new Map(), vMap: new Map() })
  const calcSeqRef = useRef(0)
  const sizingSeqRef = useRef(0)
  useEffect(() => { setActiveLeadId(leadId) }, [leadId])
  const values = state.forms.proposal || {}
  useEffect(() => {
    if (boqDirty) return
    if (ineligibleReason) {
      setBoqRows([])
      return
    }
    if (Array.isArray(calculation?.defaultBoq) && calculation.defaultBoq.length > 0) {
      setBoqRows(calculation.defaultBoq.map((r, i) => ({
        id: `boq-std-${i}`,
        item: r.item || '',
        qty: r.qty || '1 No.',
        amount: Number(r.amount) || 0,
        gst: Number(r.gst) === 5 ? 5 : 18,
      })))
      return
    }
    const sz = calculation?.sizing || physicalSizing
    const cyl = values['proposal-558'] || sz?.cylinders
    const vap = values['proposal-565'] || sz?.vaporisers
    const days = values['proposal-511'] || 45
    const ind = values['proposal-170'] || lead?.plantTypeName || lead?.industry || ''
    setBoqRows(computeV101DefaultBoq({ industry: ind, equipmentRows, cylinders: cyl, vaporisers: vap, installDays: days }))
  }, [calculation?.defaultBoq, calculation?.sizing, physicalSizing, boqDirty, values['proposal-170'], values['proposal-558'], values['proposal-565'], values['proposal-511'], equipmentRows, lead])
  const selectedCode = String(values['proposal-selected-fuel-code'] || '').toUpperCase()
  const selectedFuel = lookups.fuels.find((row) => normalizeFuelCode(row) === selectedCode) || null

  const boqItems = useMemo(() => {
    if (boqRows.length > 0) {
      return boqRows
        .filter((r) => String(r.item || '').trim() || Number(r.amount) > 0)
        .map((r) => ({
          item: String(r.item || '').trim() || 'Equipment line',
          qty: String(r.qty || '1 No.').trim(),
          amount: Number(r.amount) || 0,
          gst: parseGstRate(r.gst),
          ...(r.vendor ? { vendor: r.vendor, sku: r.sku || '', quotes: r.quotes || '' } : {}),
        }))
    }
    const items = []
    for (const base of BOQ_ROW_BASES) {
      const item = String(values[`proposal-${base + 2}`] || '').trim()
      const qtyRaw = String(values[`proposal-${base + 4}`] || '').trim()
      const amountRaw = values[`proposal-${base + 6}`]
      const amount = amountRaw !== undefined && amountRaw !== '' ? Number(amountRaw) : NaN
      const gst = parseGstRate(values[`proposal-${base + 8}`])
      if (item || Number.isFinite(amount)) {
        items.push({
          item: item || 'Equipment line',
          qty: qtyRaw || '1',
          amount: Number.isFinite(amount) ? amount : 0,
          gst,
        })
      }
    }
    return items
  }, [boqRows, values])

  const boqSummary = useMemo(() => {
    let subTotal = 0
    let gstTotal = 0
    for (const row of boqItems) {
      const amt = Number(row.amount) || 0
      const gst = Number(row.gst) || 0
      subTotal += amt
      gstTotal += (amt * gst) / 100
    }
    return {
      count: boqItems.length,
      subTotal,
      gstTotal,
      total: subTotal + gstTotal,
    }
  }, [boqItems])

  const fingerprint = useMemo(() => JSON.stringify({
    companyName: values['proposal-110'],
    industry: values['proposal-170'],
    fuelCode: values['proposal-selected-fuel-code'],
    daily: values['proposal-445'],
    monthly: values['proposal-450'],
    hours: values['proposal-440'],
    price: values['proposal-499'],
    priceBasisId: selectedPriceBasisId,
    discount: values['proposal-506'],
    epc: values['proposal-485'],
    boq: boqItems,
  }), [values, boqItems, selectedPriceBasisId])

  useEffect(() => {
    if (screen !== 'proposal' && screen !== 'proposal-saved') return
    let current = true
    Promise.all([
      apiRequest('/masters/fuels?page=1&pageSize=200'),
      apiRequest('/masters/units?page=1&pageSize=200'),
      apiRequest('/proposal-templates?page=1&pageSize=200&active=true'),
      apiRequest('/masters/states?page=1&pageSize=100').catch(() => null),
      apiRequest('/masters/plant-types?page=1&pageSize=100').catch(() => null),
      apiRequest('/masters/equipment-types?page=1&pageSize=200').catch(() => null),
      apiRequest('/proposals?page=1&pageSize=100').catch(() => null),
      apiRequest('/leads?page=1&pageSize=200').catch(() => null),
      apiRequest('/price-bases?page=1&pageSize=100').catch(() => null),
      activeLeadId ? apiRequest(`/leads/${encodeURIComponent(activeLeadId)}`).catch(() => null) : Promise.resolve(null),
      apiRequest('/masters/lead-types?page=1&pageSize=100').catch(() => null),
    ]).then(([fuelResponse, unitResponse, templateResponse, stateResponse, plantTypeResponse, equipmentTypeResponse, proposalsResponse, leadsListResponse, priceBasesResponse, leadResponse, leadTypesResponse]) => {
      if (!current) return
      const loadedFuels = asList(unwrap(fuelResponse))
      const loadedUnits = asList(unwrap(unitResponse))
      const loadedStates = stateResponse ? asList(unwrap(stateResponse)) : []
      const loadedPlantTypes = plantTypeResponse ? asList(unwrap(plantTypeResponse)) : []
      const loadedEquipmentTypes = equipmentTypeResponse ? asList(unwrap(equipmentTypeResponse)) : []
      const loadedLeadTypes = leadTypesResponse ? asList(unwrap(leadTypesResponse)) : []
      const leadSegmentOf = (row) => {
        if (!row) return 'ind'
        const lt = loadedLeadTypes.find((t) => String(t.id) === String(row.leadTypeId))
        const raw = String(lt?.code || lt?.name || row.segment || '').toLowerCase()
        if (raw.includes('teaas') || raw.includes('saas')) return 'teaas'
        if (raw.includes('retail')) return 'retail'
        if (Array.isArray(row.thermalEquipment) && row.thermalEquipment.length > 0 && !row.dailyConsumption) return 'teaas'
        if (Array.isArray(row.cylinderLines) && row.cylinderLines.length > 0) return 'retail'
        return 'ind'
      }
      setLookups({
        fuels: loadedFuels,
        units: loadedUnits,
        templates: asList(unwrap(templateResponse)),
        states: loadedStates,
        plantTypes: loadedPlantTypes,
        equipmentTypes: loadedEquipmentTypes,
      })
      if (proposalsResponse) setSavedProposals(asList(unwrap(proposalsResponse)))
      if (leadsListResponse) {
        const allLeads = asList(unwrap(leadsListResponse))
        setLeadsList(allLeads.filter((item) => leadSegmentOf(item) === 'ind'))
      }
      if (priceBasesResponse) {
        const pbs = asList(unwrap(priceBasesResponse)).slice().sort((a, b) => String(b.effectiveFrom || '').localeCompare(String(a.effectiveFrom || '')))
        setPriceBases(pbs)
      }
      if (leadResponse) {
        const l = unwrap(leadResponse)
        setLead(l)
        const seg = leadSegmentOf(l)
        if (seg !== 'ind') {
          const segLabel = seg === 'teaas' ? 'SAAS / TEaaS' : 'Retail Business'
          const company = l.companyName || l.customerName || l.code || activeLeadId
          setIneligibleReason(`Proposal Builder currently supports Industrial LPG conversion leads only. ${company}${l.code ? ` (${l.code})` : ''} is a ${segLabel} lead and cannot be generated using the industrial LPG conversion template.`)
          setCalculation(null)
          setBoqRows([])
          setEquipmentRows([])
          if (typeof dispatch === 'function') dispatch({ type: 'reset', screen: 'proposal' })
          setError('')
          return
        }
        setIneligibleReason('')
        if (l && typeof dispatch === 'function') {
          dispatch({ type: 'reset', screen: 'proposal' })
          setLastSavedProposalId('')
          const put = (key, value) => dispatch({ type: 'field', screen: 'proposal', key, value })
          const company = l.companyName || l.customerName || l.name || ''
          if (company) {
            put('proposal-110', String(company))
            put('proposal-115', deriveShortName(company))
          }
          const attention = [l.contactName, l.designation].filter(Boolean).join(', ')
          if (attention) put('proposal-122', attention)

          const stateRow = loadedStates.find((s) => String(s.id) === String(l.stateId))
          const stateName = l.state || l.stateName || stateRow?.name || ''
          const address = l.address && String(l.address).includes(',')
            ? String(l.address)
            : [l.address, l.city, stateName].filter((v, idx, arr) => v && arr.indexOf(v) === idx).join(', ')
          if (address) put('proposal-127', address)

          const plantTypeRow = loadedPlantTypes.find((pt) => String(pt.id) === String(l.plantTypeId))
          const rawInd = String(plantTypeRow?.name || l.plantTypeName || l.industry || '').trim()
          if (rawInd) {
            const mappedInd = /pharma|bulk\s*drug/i.test(rawInd)
              ? 'Pharmaceuticals & bulk drugs'
              : /asphalt|hot\s*mix/i.test(rawInd)
                ? 'Asphalt / hot mix plant'
                : /agro|rice|food/i.test(rawInd)
                  ? 'Agro processing'
                  : rawInd
            put('proposal-170', mappedInd)
          }
          // Commercial & document defaults (matching V101 reference)
          put('proposal-506', '12')
          put('proposal-511', '45')
          put('proposal-953', new Date().toISOString().slice(0, 10))

          if (Array.isArray(l.equipment) && l.equipment.length > 0) {
            const STANDARD_NAMES = [
              'Hot mix asphalt drum',
              'Steam boiler (fire-tube)',
              'Parboiling boiler',
              'Steam boiler',
              'Thermic fluid heater',
              'Melting furnace',
              'Reheating furnace',
              'Hot water generator',
              'Hot-air generator',
              'Rotary kiln / dryer',
            ]
            const mappedEq = l.equipment.map((item, idx) => {
              const eqRow = item?.equipmentTypeId
                ? loadedEquipmentTypes.find((eq) => String(eq.id) === String(item.equipmentTypeId))
                : null
              const eqName = String(eqRow?.name || item?.equipmentTypeName || item?.otherName || item?.name || '').trim()
              const isSteamBoiler = /^steam\s*boiler$/i.test(eqName)
              const isAsphaltDrum = /dryer\s*drum|asphalt\s*drum/i.test(eqName)
              const matchedStd = STANDARD_NAMES.find((n) => n.toLowerCase() === eqName.toLowerCase())
              const resolvedEq = isAsphaltDrum
                ? 'Hot mix asphalt drum'
                : isSteamBoiler
                  ? 'Steam boiler (fire-tube)'
                  : matchedStd || (eqRow?.name ? eqRow.name : (eqName ? 'Other equipment (type it)' : ''))
              return {
                id: `eq-${idx}-${Date.now()}`,
                eq: resolvedEq,
                other: (resolvedEq && resolvedEq !== 'Other equipment (type it)') ? '' : eqName,
                qty: String(item?.qty ?? item?.quantity ?? 1),
                capacity: String(item?.capacity ?? ''),
                unit: String(item?.unit ?? (isSteamBoiler || isAsphaltDrum ? 'TPH' : 'unit')),
                make: String(item?.make ?? ''),
                fuelPerDay: String(item?.fuelPerDay ?? ''),
              }
            })
            setEquipmentRows(mappedEq)
            if (mappedEq[0]?.other) {
              put('proposal-300', 'Other equipment (type it)')
              put('proposal-383', mappedEq[0].other)
              put('proposal-385', mappedEq[0].qty)
            }
          } else {
            setEquipmentRows([{ id: 'eq-0', eq: '', other: '', qty: '1', capacity: '', unit: '', make: '', fuelPerDay: '' }])
          }

          // Consumption conversion: preserve explicit lead monthlyConsumption BEFORE deriving from daily * workingDays
          let monthlyLitres = l.calculation?.monthlyConsumptionBase
          if (monthlyLitres == null || !Number.isFinite(Number(monthlyLitres))) {
            const rawMonthly = Number(l.monthlyConsumption)
            if (Number.isFinite(rawMonthly) && rawMonthly > 0) {
              const monthlyUnit = loadedUnits.find((u) => String(u.id) === String(l.monthlyUnitId))
              const mult = Number(monthlyUnit?.conversionMultiplier || 1)
              monthlyLitres = rawMonthly * (Number.isFinite(mult) && mult > 0 ? mult : 1)
            }
          }

          let dailyLitres = l.calculation?.dailyConsumptionBase
          if (dailyLitres == null || !Number.isFinite(Number(dailyLitres))) {
            const minD = Number(l.dailyConsumption)
            const maxD = Number(l.dailyConsumptionMax)
            const rawDaily = Number.isFinite(minD) && Number.isFinite(maxD) && maxD > 0
              ? (minD + maxD) / 2
              : Number.isFinite(minD) ? minD : NaN
            if (Number.isFinite(rawDaily) && rawDaily > 0) {
              const dailyUnit = loadedUnits.find((u) => String(u.id) === String(l.dailyUnitId))
              const mult = Number(dailyUnit?.conversionMultiplier || 1)
              dailyLitres = rawDaily * (Number.isFinite(mult) && mult > 0 ? mult : 1)
            } else if (monthlyLitres != null && Number.isFinite(Number(monthlyLitres)) && Number(monthlyLitres) > 0) {
              const wDays = Number(l.workingDaysPerMonth) || 30
              dailyLitres = Number(monthlyLitres) / wDays
            }
          }
          if (monthlyLitres == null || !Number.isFinite(Number(monthlyLitres))) {
            const wDays = Number(l.workingDaysPerMonth) || 30
            if (dailyLitres != null && Number.isFinite(Number(dailyLitres)) && Number(dailyLitres) > 0) {
              monthlyLitres = Number(dailyLitres) * wDays
            }
          }
          if (dailyLitres != null && Number.isFinite(Number(dailyLitres)) && Number(dailyLitres) > 0) {
            put('proposal-445', String(Math.round(Number(dailyLitres) * 100) / 100))
          }
          if (monthlyLitres != null && Number.isFinite(Number(monthlyLitres)) && Number(monthlyLitres) > 0) {
            put('proposal-450', String(Math.round(Number(monthlyLitres) * 100) / 100))
          }

          if (l.operatingHoursPerDay != null && l.operatingHoursPerDay !== '') {
            put('proposal-440', String(l.operatingHoursPerDay))
          }
          if (l.customerFuelPrice != null && l.customerFuelPrice !== '') {
            put('proposal-499', String(l.customerFuelPrice))
          }

          const matchedFuel = loadedFuels.find((f) => String(f.id) === String(l.fuelId || l.currentFuelId))
          if (matchedFuel) {
            const code = normalizeFuelCode(matchedFuel)
            put('proposal-selected-fuel-code', code)
            for (const [fCode, rKey] of Object.entries(FUEL_RADIO_KEYS)) {
              put(rKey, fCode === code)
            }
          }
        }
      }
      setError('')
    }).catch((cause) => {
      if (current) setError(cause?.payload?.error?.message || cause?.message || 'Could not load proposal calculation inputs.')
    })
    return () => { current = false }
  }, [screen, activeLeadId])

  useEffect(() => {
    if (screen !== 'proposal') return
    const daily = String(values['proposal-445'] || '').trim()
    const hours = String(values['proposal-440'] || '').trim()
    const hasCapacity = equipmentRows.some((r) => Number(r.capacity) > 0)
    if (!((daily && Number(daily) > 0 && hours && Number(hours) > 0) || hasCapacity)) {
      setPhysicalSizing(null)
      return
    }
    let current = true
    const seq = ++sizingSeqRef.current
    const timer = setTimeout(() => {
      apiRequest('/proposals/sizing-preview', {
        method: 'POST',
        body: {
          ...(daily && Number(daily) > 0 ? { dailyConsumption: daily } : {}),
          ...(hours && Number(hours) > 0 ? { operatingHoursPerDay: hours } : {}),
          ...(selectedFuel?.id ? { fuelId: selectedFuel.id } : {}),
          ...(selectedPriceBasisId ? { priceBasisId: selectedPriceBasisId } : {}),
          fuelCode: selectedFuel ? normalizeFuelCode(selectedFuel) : 'FO',
          ...(values['proposal-170'] ? { industry: /asphalt|hot\s*mix/i.test(String(values['proposal-170'])) ? 'asphalt' : 'other' } : {}),
          equipment: equipmentRows
            .filter((r) => r.eq || r.other || Number(r.capacity) > 0)
            .map((r) => ({
              otherName: String(r.eq === 'Other equipment (type it)' ? (r.other || r.eq) : (r.eq || r.other || 'Equipment')).trim(),
              ...(Number(r.capacity) > 0 ? { capacity: Number(r.capacity) } : {}),
              unit: String(r.unit || 'TPH'),
              qty: Number(r.qty || 1),
            })),
        },
      })
        .then((res) => { if (current && seq === sizingSeqRef.current) setPhysicalSizing(unwrap(res)) })
        .catch(() => { if (current && seq === sizingSeqRef.current) setPhysicalSizing(null) })
    }, 200)
    return () => { current = false; clearTimeout(timer) }
  }, [screen, values['proposal-445'], values['proposal-440'], values['proposal-170'], selectedFuel, selectedPriceBasisId, equipmentRows])

  useEffect(() => {
    if (screen !== 'proposal') return
    const fuel = selectedFuel
    const template = lookups.templates.find((row) => row.active !== false) || lookups.templates[0]
    const daily = String(values['proposal-445'] || '').trim()
    const monthly = String(values['proposal-450'] || '').trim()
    const companyName = String(values['proposal-110'] || '').trim()
    if (!fuel || !companyName || (!daily && !monthly)) {
      setCalculation(null)
      setError('')
      return
    }
    if (!template) {
      setCalculation(null)
      setError('No active proposal template is configured for calculation.')
      return
    }
    if ([daily, monthly].filter(Boolean).some((value) => !Number.isFinite(Number(value)) || Number(value) <= 0)) {
      setCalculation(null)
      setError('Enter positive daily or monthly consumption to calculate the proposal.')
      return
    }
    let current = true
    const timer = setTimeout(() => {
      const body = {
        templateId: template.id,
        companyName,
        fuelId: fuel.id,
        model: values['proposal-485'] ? 'epc' : 'teaas',
      }
      if (lead?.plantTypeId) body.plantTypeId = lead.plantTypeId
      if (values['proposal-170']) body.industry = String(values['proposal-170'])
      if (selectedPriceBasisId) body.priceBasisId = selectedPriceBasisId
      if (daily) body.dailyConsumption = daily
      if (monthly) body.monthlyConsumption = monthly
      if (daily && monthly && Number(daily) > 0) {
        const wDays = Math.round(Number(monthly) / Number(daily))
        if (wDays >= 1 && wDays <= 31) body.workingDaysPerMonth = String(wDays)
      }
      if (values['proposal-440']) body.operatingHoursPerDay = String(values['proposal-440'])
      if (values['proposal-499'] !== undefined && values['proposal-499'] !== '') body.customerFuelPrice = String(values['proposal-499'])
      if (values['proposal-506'] !== undefined && values['proposal-506'] !== '') body.discount = String(values['proposal-506'])
      if (equipmentRows.some((r) => r.eq || r.other)) {
        body.equipment = equipmentRows
          .filter((r) => r.eq || r.other)
          .map((r) => ({
            otherName: String(r.eq === 'Other equipment (type it)' ? (r.other || r.eq) : (r.eq || r.other)).trim(),
            ...(r.capacity ? { capacity: String(r.capacity).trim() } : {}),
            ...(r.make ? { make: String(r.make).trim() } : {}),
            specifications: {
              ...(r.qty ? { qty: String(r.qty) } : {}),
              ...(r.unit ? { unit: String(r.unit) } : {}),
            },
          }))
      }
      if (boqItems.length > 0) body.boq = boqItems
      setError('')
      const seq = ++calcSeqRef.current
      apiRequest('/proposals/calculation-preview', { method: 'POST', body })
        .then((response) => {
          if (current && seq === calcSeqRef.current) {
            const calc = unwrap(response)
            setCalculation(calc)
            if (calc?.sizing) setPhysicalSizing(calc.sizing)
          }
        })
        .catch((cause) => {
          if (!current || seq !== calcSeqRef.current) return
          setCalculation(null)
          const errPayload = cause?.payload?.error
          const detail = Array.isArray(errPayload?.fields) && errPayload.fields.length
            ? errPayload.fields.join(' ')
            : (errPayload?.message || cause?.message || 'Proposal calculation is unavailable.')
          setError(detail)
        })
    }, 300)
    return () => { current = false; clearTimeout(timer) }
  }, [screen, fingerprint, lookups, lead, selectedPriceBasisId, equipmentRows])

  const saveProposal = useCallback(async (overrides = {}) => {
    const template = lookups.templates.find((row) => row.active !== false) || lookups.templates[0]
    const litreUnit = lookups.units.find((row) => String(row.code || '').toUpperCase() === 'L')
    const companyName = String(overrides.companyName ?? values['proposal-110'] ?? lead?.companyName ?? lead?.customerName ?? '').trim()
    if (!template) throw new Error('No active proposal template is configured.')
    if (!companyName) throw new Error('Company name is required.')
    setSaving(true)
    setError('')
    setSaveNotice('')
    try {
      const effectiveLeadId = activeLeadId || lead?.id || ''
      const body = {
        templateId: template.id,
        companyName,
        ...(effectiveLeadId ? { leadId: effectiveLeadId } : {}),
        ...(lead?.plantTypeId ? { plantTypeId: lead.plantTypeId } : {}),
        ...(values['proposal-115'] ? { shortName: String(values['proposal-115']).trim() } : {}),
        ...(values['proposal-122'] ? { attention: String(values['proposal-122']).trim() } : {}),
        ...(values['proposal-127'] ? { address: String(values['proposal-127']).trim() } : {}),
        ...(selectedFuel?.id ? { fuelId: selectedFuel.id } : {}),
        ...(selectedPriceBasisId ? { priceBasisId: selectedPriceBasisId } : {}),
        ...(logoFileId ? { logoFileId } : (lastSavedProposalId && logoDirty ? { logoFileId: null } : {})),
        ...(values['proposal-445'] ? { dailyConsumption: String(values['proposal-445']).trim() } : {}),
        ...(values['proposal-450'] ? { monthlyConsumption: String(values['proposal-450']).trim() } : {}),
        ...(values['proposal-440'] ? { operatingHoursPerDay: String(values['proposal-440']) } : {}),
        ...(values['proposal-499'] !== undefined && values['proposal-499'] !== '' ? { customerFuelPrice: String(values['proposal-499']) } : {}),
        ...(values['proposal-506'] !== undefined && values['proposal-506'] !== '' ? { discount: String(values['proposal-506']) } : {}),
        ...(values['proposal-511'] ? { installDays: String(values['proposal-511']) } : {}),
        ...(values['proposal-558'] !== undefined && values['proposal-558'] !== '' ? { cylinderCountOverride: String(values['proposal-558']) } : {}),
        ...(values['proposal-565'] !== undefined && values['proposal-565'] !== '' ? { vaporiserCountOverride: String(values['proposal-565']) } : {}),
        ...(values['proposal-572'] ? { area: String(values['proposal-572']).trim() } : {}),
        ...(values['proposal-948'] ? { referenceNumber: String(values['proposal-948']).trim() } : {}),
        ...(values['proposal-953'] ? { proposalDate: String(values['proposal-953']).trim() } : {}),
        ...(values['proposal-960'] ? { siteNote: String(values['proposal-960']).trim() } : {}),
        ...(equipmentRows.some((r) => r.eq || r.other)
          ? {
              equipment: equipmentRows
                .filter((r) => r.eq || r.other)
                .map((r) => ({
                  otherName: String(r.eq === 'Other equipment (type it)' ? (r.other || r.eq) : (r.eq || r.other)).trim(),
                  ...(r.capacity ? { capacity: String(r.capacity).trim() } : {}),
                  ...(r.make ? { make: String(r.make).trim() } : {}),
                  specifications: {
                    ...(r.qty ? { qty: String(r.qty) } : {}),
                    ...(r.unit ? { unit: String(r.unit) } : {}),
                    ...(r.fuelPerDay ? { fuelPerDay: String(r.fuelPerDay) } : {}),
                  },
                })),
            }
          : {}),
        ...(boqItems.length > 0 ? { boq: boqItems } : {}),
        model: values['proposal-485'] ? 'epc' : 'teaas',
        ...overrides,
      }
      const res = lastSavedProposalId
        ? await apiRequest(`/proposals/${encodeURIComponent(lastSavedProposalId)}`, {
            method: 'PATCH',
            body: { ...body, version: lastSavedVersion },
          })
        : await apiRequest('/proposals', { method: 'POST', body })
      const created = unwrap(res)
      if (created?.id) {
        setLastSavedProposalId(created.id)
        setLastSavedVersion(Number(created.version) || 1)
        setLogoDirty(false)
      }
      const listRes = await apiRequest('/proposals?page=1&pageSize=100').catch(() => null)
      if (listRes) setSavedProposals(asList(unwrap(listRes)))
      setSaveNotice('Proposal saved.')
      return created
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not save proposal.')
      throw cause
    } finally {
      setSaving(false)
    }
  }, [lookups, values, lead, activeLeadId, selectedFuel, selectedPriceBasisId, logoFileId, logoDirty, boqItems, equipmentRows, lastSavedProposalId, lastSavedVersion])

  const uploadLogo = useCallback((file) => {
    if (!file || typeof FileReader === 'undefined') return
    const reader = new FileReader()
    reader.onload = () => setLogoDataUrl(String(reader.result || ''))
    reader.readAsDataURL(file)
    setLogoDirty(true)
    if (typeof FormData !== 'undefined') {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('purpose', 'proposal_logo')
      apiRequest('/files', { method: 'POST', body: formData })
        .then((res) => {
          const uploaded = unwrap(res)
          if (uploaded?.id) setLogoFileId(String(uploaded.id))
          else setError('Logo uploaded, but file reference was missing. Try uploading again.')
        })
        .catch((cause) => {
          setError(cause?.payload?.error?.message || cause?.message || 'Could not upload customer logo.')
        })
    }
  }, [])

  const removeLogo = useCallback(() => {
    setLogoDataUrl('')
    setLogoFileId('')
    setLogoDirty(true)
  }, [])

  const applySizing = useCallback(() => {
    const s = calculation?.sizing || physicalSizing
    if (!s || typeof dispatch !== 'function') return false
    dispatch({ type: 'field', screen: 'proposal', key: 'proposal-558', value: String(s.cylinders ?? '') })
    dispatch({ type: 'field', screen: 'proposal', key: 'proposal-565', value: String(s.vaporisers ?? '') })
    dispatch({ type: 'field', screen: 'proposal', key: 'proposal-572', value: String(s.areaText ?? '') })
    return true
  }, [calculation, physicalSizing, dispatch])

  const _legacyResetBoqStandard = useCallback(() => {
    const s = calculation?.sizing
    const cyl = s?.cylinders ?? 6
    const man = s?.manifolds ?? 3
    const vap = s?.vaporisers ?? 2
    const rows = [
      { item: `425 kg LPG cylinder manifold bank (${man} manifolds × 2)`, qty: `${cyl} nos`, amount: '', gst: '18%' },
      { item: 'LPG vaporiser (250 kg/hr capacity, electric)', qty: `${vap} nos`, amount: '', gst: '18%' },
      { item: 'Pressure regulating station (1st & 2nd stage PRV + safety relief)', qty: '1 set', amount: '', gst: '18%' },
      { item: 'Seamless MS/SS gas pipeline, isolation valves & pressure gauges', qty: '1 lot', amount: '', gst: '18%' },
      { item: 'Industrial LPG burner conversion kit & safety interlocks', qty: '1 set', amount: '', gst: '18%' },
      { item: 'Installation, testing, purging & commissioning', qty: '1 job', amount: '', gst: '18%' },
    ]
    BOQ_ROW_BASES.forEach((base, idx) => {
      const r = rows[idx]
      dispatch({ type: 'field', screen: 'proposal', key: `proposal-${base + 2}`, value: r ? r.item : '' })
      dispatch({ type: 'field', screen: 'proposal', key: `proposal-${base + 4}`, value: r ? r.qty : '' })
      dispatch({ type: 'field', screen: 'proposal', key: `proposal-${base + 6}`, value: r ? r.amount : '' })
      dispatch({ type: 'field', screen: 'proposal', key: `proposal-${base + 8}`, value: r ? r.gst : '18%' })
    })
  }, [calculation, dispatch])

  const addBoqItem = useCallback((itemName, qty = '1', amount = '', gst = '18%') => {
    if (typeof dispatch !== 'function') return false
    const emptyBase = BOQ_ROW_BASES.find((base) => !String(values[`proposal-${base + 2}`] || '').trim())
    if (!emptyBase) return false
    dispatch({ type: 'field', screen: 'proposal', key: `proposal-${emptyBase + 2}`, value: String(itemName || '') })
    dispatch({ type: 'field', screen: 'proposal', key: `proposal-${emptyBase + 4}`, value: String(qty || '1') })
    dispatch({ type: 'field', screen: 'proposal', key: `proposal-${emptyBase + 6}`, value: amount !== '' && amount != null ? String(amount) : '' })
    dispatch({ type: 'field', screen: 'proposal', key: `proposal-${emptyBase + 8}`, value: String(gst || '18%') })
    return true
  }, [values, dispatch])

  const startBlank = useCallback(() => {
    if (typeof dispatch !== 'function') return
    dispatch({ type: 'reset', screen: 'proposal' })
    setLogoDataUrl('')
    setCalculation(null)
    setError('')
  }, [dispatch])

  const loadExample = useCallback((choice) => {
    if (typeof dispatch !== 'function') return
    const put = (key, value) => dispatch({ type: 'field', screen: 'proposal', key, value })
    dispatch({ type: 'reset', screen: 'proposal' })
    setActiveLeadId('')
    setLead(null)
    setLastSavedProposalId('')
    if (/KNR/i.test(choice)) {
      put('proposal-110', 'KNR Constructions Limited')
      put('proposal-115', 'KNR')
      put('proposal-122', 'Mr. A. Sridhar Reddy, DGM – Mechanical')
      put('proposal-127', 'Plot No. 114, Phase I, Kavuri Hills, Hyderabad 500033, Telangana')
      put('proposal-170', 'Asphalt / hot mix plant')
      put('proposal-252', true); put('proposal-246', false); put('proposal-258', false); put('proposal-264', false)
      put('proposal-selected-fuel-code', 'LDO')
      put('proposal-440', '10'); put('proposal-445', '7000'); put('proposal-450', '210000')
      put('proposal-479', true); put('proposal-485', false)
    } else if (/SLMI/i.test(choice)) {
      put('proposal-110', 'SLMI Infra Projects Pvt. Ltd.')
      put('proposal-115', 'SLMI Infra')
      put('proposal-122', 'Plant Head – Operations')
      put('proposal-127', 'Industrial Area, Hyderabad, Telangana')
      put('proposal-170', 'Asphalt / hot mix plant')
      put('proposal-264', true); put('proposal-246', false); put('proposal-252', false); put('proposal-258', false)
      put('proposal-selected-fuel-code', 'TYRE')
      put('proposal-440', '10'); put('proposal-445', '4000'); put('proposal-450', '104000')
      put('proposal-479', true); put('proposal-485', false)
    }
  }, [dispatch])

  const downloadProposalDoc = useCallback(async (format = 'pdf') => {
    if (downloadingFormat) return null
    setDownloadingFormat(format)
    try {
      let pid = lastSavedProposalId
      if (!pid) {
        const created = await saveProposal()
        pid = created?.id
      }
      if (!pid) throw new Error('Save the proposal before generating documents.')
      const res = await apiRequest(`/proposals/${encodeURIComponent(pid)}/documents`, {
        method: 'POST',
        body: { format },
      })
      const job = unwrap(res)
      const fileId = job?.resultFileId || job?.fileId
      if (fileId && typeof window !== 'undefined') {
        const dlRes = await fetch(buildApiUrl(`/files/${encodeURIComponent(fileId)}/download`), {
          method: 'GET',
          credentials: 'include',
        })
        if (!dlRes.ok) {
          throw new Error(`Could not download ${format.toUpperCase()} file (HTTP ${dlRes.status}).`)
        }
        const blob = await dlRes.blob()
        const disp = dlRes.headers.get('content-disposition') || ''
        const utf8Match = disp.match(/filename\*=UTF-8''([^;]+)/i)
        const asciiMatch = disp.match(/filename="?([^";]+)"?/i)
        const filename = utf8Match
          ? decodeURIComponent(utf8Match[1])
          : asciiMatch
            ? asciiMatch[1]
            : `Clear_Energy_Proposal.${format}`
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = filename
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(url), 5000)
      }
      return job
    } finally {
      setDownloadingFormat('')
    }
  }, [downloadingFormat, lastSavedProposalId, saveProposal])

  const downloadProposalPdf = useCallback((proposalId) => {
    if (proposalId) {
      return apiRequest(`/proposals/${encodeURIComponent(proposalId)}/documents`, {
        method: 'POST',
        body: { format: 'pdf' },
      }).then((res) => {
        const job = unwrap(res)
        const fileId = job?.resultFileId || job?.fileId
        if (fileId && typeof window !== 'undefined') {
          window.open(buildApiUrl(`/files/${encodeURIComponent(fileId)}/download`), '_blank', 'noopener,noreferrer')
        }
        return job
      })
    }
    return downloadProposalDoc('pdf')
  }, [downloadProposalDoc])

  const addEquipmentRow = useCallback(() => {
    const ind = String(values['proposal-167'] || lead?.industry || '').toLowerCase()
    const defaultEq = /agro|rice|food|dairy|pharma/.test(ind)
      ? 'Parboiling boiler'
      : /asphalt|road|hot\s*mix/.test(ind)
        ? 'Hot mix asphalt drum'
        : /foundry|metal|steel|alu|forge/.test(ind)
          ? 'Melting furnace'
          : /chem|textile|dye|paper/.test(ind)
            ? 'Thermic fluid heater'
            : 'Steam boiler'
    setEquipmentRows((prev) => [
      ...prev,
      { id: `eq-${prev.length}-${Date.now()}`, eq: defaultEq, other: '', qty: '1', capacity: '', unit: '', make: '', fuelPerDay: '' },
    ])
  }, [values, lead])

  const updateEquipmentRow = useCallback((idx, field, val) => {
    setEquipmentRows((prev) => prev.map((row, i) => (i === idx ? { ...row, [field]: val } : row)))
  }, [])

  const removeEquipmentRow = useCallback((idx) => {
    setEquipmentRows((prev) => (prev.length <= 1 ? [{ id: 'eq-0', eq: '', other: '', qty: '1', capacity: '', unit: '', make: '', fuelPerDay: '' }] : prev.filter((_, i) => i !== idx)))
  }, [])

  const selectLead = useCallback((nextId) => {
    setIneligibleReason('')
    setBoqDirty(false)
    if (!nextId) {
      setActiveLeadId('')
      setLead(null)
      return
    }
    if (values['proposal-110'] && nextId !== activeLeadId && typeof window !== 'undefined') {
      if (!window.confirm('Switch lead? Unsaved changes in this proposal will be replaced.')) return
    }
    setActiveLeadId(String(nextId))
  }, [values, activeLeadId])

  const addBoqLine = useCallback(() => {
    setBoqDirty(true)
    setBoqRows((prev) => [...prev, { id: `boq-${prev.length}-${Date.now()}`, item: '', qty: '1 No.', amount: 0, gst: 18 }])
  }, [])

  const updateBoqRow = useCallback((idx, field, val) => {
    setBoqDirty(true)
    setBoqRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: field === 'gst' ? parseGstRate(val) : val } : r)))
  }, [])

  const removeBoqRow = useCallback((idx) => {
    setBoqDirty(true)
    setBoqRows((prev) => prev.filter((_, i) => i !== idx))
  }, [])

  const resetBoqStandard = useCallback(() => {
    setBoqDirty(false)
    if (Array.isArray(calculation?.defaultBoq) && calculation.defaultBoq.length > 0) {
      setBoqRows(calculation.defaultBoq.map((r, i) => ({
        id: `boq-std-${i}`,
        item: r.item || '',
        qty: r.qty || '1 No.',
        amount: Number(r.amount) || 0,
        gst: Number(r.gst) === 5 ? 5 : 18,
      })))
      return
    }
    const sz = calculation?.sizing || physicalSizing
    const cyl = values['proposal-558'] || sz?.cylinders
    const vap = values['proposal-565'] || sz?.vaporisers
    const days = values['proposal-511'] || 45
    const ind = values['proposal-170'] || lead?.plantTypeName || lead?.industry || ''
    setBoqRows(computeV101DefaultBoq({ industry: ind, equipmentRows, cylinders: cyl, vaporisers: vap, installDays: days }))
  }, [calculation, physicalSizing, values, lead, equipmentRows])

  const loadCatalogPage = useCallback(async (searchText = '') => {
    try {
      if (!quotesCacheRef.current.loaded) {
        const allQuotes = []
        let qPage = 1
        let qTotal = 0
        let quotesOk = true
        do {
          const quotesRes = await apiRequest(`/quotes?page=${qPage}&pageSize=200`).catch(() => { quotesOk = false; return null })
          if (!quotesRes) break
          const pageRows = asList(unwrap(quotesRes))
          allQuotes.push(...pageRows)
          qTotal = Number(quotesRes?.meta?.total ?? quotesRes?.data?.meta?.total ?? allQuotes.length)
          qPage += 1
          if (!pageRows.length) break
        } while (allQuotes.length < qTotal && qPage <= 20)
        const vendorsRes = await apiRequest('/vendors?page=1&pageSize=200').catch(() => null)
        const vendors = asList(unwrap(vendorsRes))
        const vMap = new Map(vendors.map((v) => [String(v.id), v.name || v.companyName || 'Vendor']))
        const byItem = new Map()
        for (const q of allQuotes) {
          if (q.superseded) continue
          const k = String(q.itemId || '')
          if (!k) continue
          if (!byItem.has(k)) byItem.set(k, [])
          byItem.get(k).push(q)
        }
        quotesCacheRef.current = { loaded: quotesOk && Boolean(vendorsRes), byItem, vMap }
      }
      const qParam = searchText.trim() ? `&search=${encodeURIComponent(searchText.trim())}` : ''
      const itemsRes = await apiRequest(`/items?page=1&pageSize=100${qParam}`).catch(() => null)
      const items = asList(unwrap(itemsRes))
      const total = Number(itemsRes?.meta?.total ?? itemsRes?.data?.meta?.total ?? items.length)
      if (!searchText.trim()) setCatalogTotal(total)
      const { byItem, vMap } = quotesCacheRef.current
      const enriched = items.map((it) => {
        const qs = (byItem.get(String(it.id)) || []).slice().sort((a, b) => Number(a.unitPrice || 0) - Number(b.unitPrice || 0))
        const l1 = qs[0]
        return {
          id: it.id,
          name: it.name || it.itemName || 'Item',
          sku: it.sku || it.code || '',
          category: it.categoryName || it.category || '',
          sub: it.subCategoryName || it.subCategory || '',
          unit: it.unitCode || it.unit || 'No.',
          rate: Number(it.purchaseCost ?? it.standardCost ?? it.rate ?? 0) || 0,
          l1: l1 ? Number(l1.unitPrice || 0) : 0,
          vendor: l1 ? (vMap.get(String(l1.vendorId)) || l1.vendorName || '') : '',
          quotes: qs.length,
        }
      })
      setCatalogItems(enriched)
    } catch {
      // keep existing
    }
  }, [])

  const openPicker = useCallback(async () => {
    setPickerOpen(true)
    setPickerQuery('')
    await loadCatalogPage('')
  }, [loadCatalogPage])

  useEffect(() => {
    if (!pickerOpen) return
    const t = setTimeout(() => { loadCatalogPage(pickerQuery) }, 180)
    return () => clearTimeout(t)
  }, [pickerOpen, pickerQuery, loadCatalogPage])

  const closePicker = useCallback(() => setPickerOpen(false), [])

  const pickCatalogItem = useCallback((it) => {
    const price = it.l1 || it.rate || 0
    setBoqDirty(true)
    setBoqRows((prev) => [
      ...prev,
      {
        id: `boq-pick-${Date.now()}`,
        item: it.name,
        qty: `1 ${it.unit || 'No.'}`,
        amount: price,
        gst: 18,
        vendor: it.vendor || '',
        sku: it.sku || '',
        quotes: it.quotes ? `${it.quotes} quote${it.quotes > 1 ? 's' : ''}` : '',
      },
    ])
    setPickerOpen(false)
  }, [])

  const openSavedProposal = useCallback((p, asCopy = false) => {
    if (!p) return
    const setField = (key, val) => dispatch({ type: 'field', screen: 'proposal', key, value: val ?? '' })
    setField('proposal-110', p.companyName || '')
    setField('proposal-115', p.shortName || deriveShortName(p.companyName))
    setField('proposal-122', p.attention || '')
    setField('proposal-127', p.address || '')
    if (p.industry) setField('proposal-170', p.industry)
    setField('proposal-440', p.operatingHoursPerDay ?? '')
    setField('proposal-445', p.dailyConsumption ?? '')
    setField('proposal-450', p.monthlyConsumption ?? '')
    setField('proposal-499', p.customerFuelPrice ?? '')
    setField('proposal-506', p.discount !== undefined && p.discount !== null ? String(p.discount) : '')
    setField('proposal-511', p.installDays ?? p.installationDays ?? '')
    setField('proposal-521', p.paymentTerms || '')
    setField('proposal-528', p.warranty || '')
    setField('proposal-535', p.validity || '')
    setField('proposal-558', p.cylinderCountOverride ?? '')
    setField('proposal-565', p.vaporiserCountOverride ?? '')
    setField('proposal-572', p.area || '')
    setField('proposal-948', asCopy ? '' : (p.referenceNumber || ''))
    setField('proposal-953', p.proposalDate || '')
    setField('proposal-960', p.siteNote || '')
    setField('proposal-485', p.model === 'epc')
    setField('proposal-479', p.model !== 'epc')
    setSelectedPriceBasisId(p.priceBasisId ? String(p.priceBasisId) : '')
    const savedLogoId = p.logoFileId ? String(p.logoFileId) : ''
    setLogoFileId(savedLogoId)
    setLogoDataUrl(savedLogoId ? buildApiUrl(`/files/${encodeURIComponent(savedLogoId)}/preview`) : '')
    setLogoDirty(false)
    if (!asCopy && p.leadId) setActiveLeadId(String(p.leadId))
    const fuelMatch = lookups.fuels.find((f) => String(f.id) === String(p.fuelId))
    if (fuelMatch) {
      const code = normalizeFuelCode(fuelMatch)
      setField('proposal-selected-fuel-code', code)
      Object.entries(FUEL_RADIO_KEYS).forEach(([k, rk]) => setField(rk, k === code))
    }
    if (Array.isArray(p.equipment) && p.equipment.length > 0) {
      setEquipmentRows(p.equipment.map((eq, idx) => ({
        id: `eq-saved-${idx}`,
        eq: eq.otherName || '',
        other: '',
        qty: String(eq.specifications?.qty || '1'),
        capacity: eq.capacity || '',
        unit: eq.specifications?.unit || '',
        make: eq.make || '',
        fuelPerDay: eq.specifications?.fuelPerDay || '',
      })))
    }
    if (Array.isArray(p.boq) && p.boq.length > 0) {
      setBoqDirty(true)
      setBoqRows(p.boq.map((r, i) => ({
        id: `boq-saved-${i}`,
        item: r.item || '',
        qty: r.qty || '1 No.',
        amount: Number(r.amount) || 0,
        gst: parseGstRate(r.gst),
        vendor: r.vendor || '',
        sku: r.sku || '',
        quotes: r.quotes || '',
      })))
    } else {
      setBoqDirty(false)
    }
    setLastSavedProposalId(asCopy ? '' : (p.id || ''))
    setLastSavedVersion(asCopy ? 1 : (Number(p.version) || 1))
    setActiveTab('new')
  }, [dispatch, lookups.fuels])

  const copySavedProposal = useCallback((p) => openSavedProposal(p, true), [openSavedProposal])

  const deleteSavedProposal = useCallback(async (p) => {
    if (!p?.id) return
    await apiRequest(`/proposals/${encodeURIComponent(p.id)}`, { method: 'DELETE', body: { version: Number(p.version) || 1 } }).catch(() => null)
    const listRes = await apiRequest('/proposals?page=1&pageSize=100').catch(() => null)
    if (listRes) setSavedProposals(asList(unwrap(listRes)))
  }, [])

  const validationErrors = useMemo(() => {
    const errs = []
    if (ineligibleReason) {
      errs.push(ineligibleReason)
      return errs
    }
    if (!selectedFuel) errs.push('Choose the fuel the plant runs on.')
    const hrs = Number(values['proposal-440'])
    if (!Number.isFinite(hrs) || hrs < 1 || hrs > 24) errs.push('Operating hours per day must be between 1 and 24.')
    const dl = Number(values['proposal-445'])
    if (!Number.isFinite(dl) || dl <= 0) errs.push('Daily consumption must be more than zero.')
    const ml = Number(values['proposal-450'])
    if (!Number.isFinite(ml) || ml <= 0) errs.push('Monthly consumption must be more than zero.')
    return errs
  }, [ineligibleReason, selectedFuel, values])

  const effectiveSettings = useMemo(() => {
    const activeBasis = (selectedPriceBasisId && priceBases.find((pb) => String(pb.id) === String(selectedPriceBasisId))) || priceBases[0] || null
    const base = calculation?.effectiveSettings || physicalSizing?.effectiveSettings || {}
    const factor = { ...(base.factor || {}) }
    const preheat = { ...(base.preheat || {}) }
    for (const f of lookups.fuels || []) {
      const code = normalizeFuelCode(f)
      if (!['FO', 'LDO', 'HSD', 'TYRE'].includes(code)) continue
      if (factor[code] == null && Number(f.lpgConversionFactor) > 0) factor[code] = Number(f.lpgConversionFactor)
    }
    if (activeBasis?.fuelPrices) {
      for (const fp of activeBasis.fuelPrices) {
        const f = (lookups.fuels || []).find((x) => String(x.id) === String(fp.fuelId))
        if (!f) continue
        const code = normalizeFuelCode(f)
        if (!['FO', 'LDO', 'HSD', 'TYRE'].includes(code)) continue
        if (fp.conversionFactorOverride != null && Number(fp.conversionFactorOverride) > 0) factor[code] = Number(fp.conversionFactorOverride)
        if (fp.adderPerUnit != null && Number.isFinite(Number(fp.adderPerUnit))) preheat[code] = Number(fp.adderPerUnit)
      }
    }
    return {
      factor,
      preheat,
      transport: base.transport ?? (activeBasis?.liquidTransportPerUnit != null ? Number(activeBasis.liquidTransportPerUnit) : ''),
      maintPct: base.maintPct ?? (activeBasis?.maintenancePercent != null ? Number(activeBasis.maintenancePercent) : ''),
      months: base.months ?? (priceBases.length || ''),
      customerPriceMonths: base.customerPriceMonths ?? (priceBases.length || ''),
      discount: base.discount ?? (activeBasis?.internalNetOffPerKg != null ? Number(activeBasis.internalNetOffPerKg) : ''),
      installDays: base.installDays ?? '',
      cylKg: base.cylKg ?? '',
      vaporiserUnit: base.vaporiserUnit ?? '',
      storeDays: base.storeDays ?? '',
    }
  }, [calculation?.effectiveSettings, physicalSizing?.effectiveSettings, selectedPriceBasisId, priceBases, lookups.fuels])

  return {
    calculation,
    physicalSizing,
    effectiveSettings,
    settingsDraft,
    setSettingsDraft,
    validationErrors,
    ineligibleReason,
    error,
    selectedFuel,
    model: values['proposal-485'] ? 'epc' : 'teaas',
    lookups,
    lead,
    leadId: activeLeadId,
    leadsList,
    equipmentRows,
    boqRows,
    boqDirty,
    boqSummary,
    activeTab,
    setActiveTab,
    priceBases,
    selectedPriceBasisId,
    setSelectedPriceBasisId,
    pickerOpen,
    pickerQuery,
    setPickerQuery,
    catalogItems,
    catalogTotal,
    openPicker,
    closePicker,
    pickCatalogItem,
    logoDataUrl,
    savedProposals,
    saving,
    downloadingFormat,
    saveNotice,
    saveProposal,
    openSavedProposal,
    copySavedProposal,
    deleteSavedProposal,
    uploadLogo,
    removeLogo,
    applySizing,
    addBoqLine,
    updateBoqRow,
    removeBoqRow,
    resetBoqStandard,
    addBoqItem,
    addEquipmentRow,
    updateEquipmentRow,
    removeEquipmentRow,
    selectLead,
    startBlank,
    loadExample,
    downloadProposalDoc,
    downloadProposalPdf,
  }
}
