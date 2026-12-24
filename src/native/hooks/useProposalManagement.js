import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { apiRequest } from '../../lib/api'
import { useNative } from '../NativeContext'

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
  const [error, setError] = useState('')
  const [savedProposals, setSavedProposals] = useState([])
  const [lead, setLead] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveNotice, setSaveNotice] = useState('')
  const [logoDataUrl, setLogoDataUrl] = useState('')
  const [lastSavedProposalId, setLastSavedProposalId] = useState('')
  const [lastSavedVersion, setLastSavedVersion] = useState(1)
  const values = state.forms.proposal || {}
  const selectedCode = String(values['proposal-selected-fuel-code'] || '').toUpperCase()
  const selectedFuel = lookups.fuels.find((row) => normalizeFuelCode(row) === selectedCode) || null

  const boqItems = useMemo(() => {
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
  }, [values])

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
    discount: values['proposal-506'],
    epc: values['proposal-485'],
    boq: boqItems,
  }), [values, boqItems])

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
      leadId ? apiRequest(`/leads/${encodeURIComponent(leadId)}`).catch(() => null) : Promise.resolve(null),
    ]).then(([fuelResponse, unitResponse, templateResponse, stateResponse, plantTypeResponse, equipmentTypeResponse, proposalsResponse, leadResponse]) => {
      if (!current) return
      const loadedFuels = asList(unwrap(fuelResponse))
      const loadedUnits = asList(unwrap(unitResponse))
      const loadedStates = stateResponse ? asList(unwrap(stateResponse)) : []
      const loadedPlantTypes = plantTypeResponse ? asList(unwrap(plantTypeResponse)) : []
      const loadedEquipmentTypes = equipmentTypeResponse ? asList(unwrap(equipmentTypeResponse)) : []
      setLookups({
        fuels: loadedFuels,
        units: loadedUnits,
        templates: asList(unwrap(templateResponse)),
        states: loadedStates,
        plantTypes: loadedPlantTypes,
        equipmentTypes: loadedEquipmentTypes,
      })
      if (proposalsResponse) setSavedProposals(asList(unwrap(proposalsResponse)))
      if (leadResponse) {
        const l = unwrap(leadResponse)
        setLead(l)
        if (l && typeof dispatch === 'function') {
          dispatch({ type: 'reset', screen: 'proposal' })
          const put = (key, value) => dispatch({ type: 'field', screen: 'proposal', key, value })
          const company = l.companyName || l.customerName || l.name || ''
          if (company) {
            put('proposal-110', String(company))
            put('proposal-115', deriveShortName(company))
          }
          const attention = [l.contactName, l.designation].filter(Boolean).join(', ')
          if (attention) put('proposal-122', attention)

          const stateRow = loadedStates.find((s) => String(s.id) === String(l.stateId))
          const stateName = l.state || stateRow?.name || ''
          const address = [l.address, l.city, stateName].filter(Boolean).join(', ')
          if (address) put('proposal-127', address)

          const plantTypeRow = loadedPlantTypes.find((pt) => String(pt.id) === String(l.plantTypeId))
          if (plantTypeRow?.name) {
            put('proposal-170', String(plantTypeRow.name))
          }

          const firstEqId = Array.isArray(l.equipment) && l.equipment[0]?.equipmentTypeId
          const eqRow = firstEqId ? loadedEquipmentTypes.find((eq) => String(eq.id) === String(firstEqId)) : null
          if (eqRow?.name) {
            put('proposal-300', 'Other equipment (type it)')
            put('proposal-383', String(eqRow.name))
            put('proposal-385', '1')
          }

          // Consumption conversion: prefer authoritative base-unit litres from lead.calculation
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
            }
          }
          if (dailyLitres != null && Number.isFinite(Number(dailyLitres)) && Number(dailyLitres) > 0) {
            put('proposal-445', String(Math.round(Number(dailyLitres) * 100) / 100))
          }

          let monthlyLitres = l.calculation?.monthlyConsumptionBase
          if (monthlyLitres == null || !Number.isFinite(Number(monthlyLitres))) {
            const wDays = Number(l.workingDaysPerMonth) || 26
            if (dailyLitres != null && Number.isFinite(Number(dailyLitres)) && Number(dailyLitres) > 0) {
              monthlyLitres = Number(dailyLitres) * wDays
            } else if (l.monthlyConsumption != null && l.monthlyConsumption !== '') {
              monthlyLitres = Number(l.monthlyConsumption)
            }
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
  }, [screen, leadId])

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
      if (daily) body.dailyConsumption = daily
      if (monthly) body.monthlyConsumption = monthly
      if (daily && monthly && Number(daily) > 0) {
        const wDays = Math.round(Number(monthly) / Number(daily))
        if (wDays >= 1 && wDays <= 31) body.workingDaysPerMonth = String(wDays)
      }
      if (values['proposal-440']) body.operatingHoursPerDay = String(values['proposal-440'])
      if (values['proposal-499'] !== undefined && values['proposal-499'] !== '') body.customerFuelPrice = String(values['proposal-499'])
      if (values['proposal-506'] !== undefined && values['proposal-506'] !== '') body.discount = String(values['proposal-506'])
      if (boqItems.length > 0) body.boq = boqItems
      setError('')
      apiRequest('/proposals/calculation-preview', { method: 'POST', body })
        .then((response) => { if (current) setCalculation(unwrap(response)) })
        .catch((cause) => {
          if (!current) return
          setCalculation(null)
          setError(cause?.payload?.error?.message || cause?.message || 'Proposal calculation is unavailable.')
        })
    }, 300)
    return () => { current = false; clearTimeout(timer) }
  }, [screen, fingerprint, lookups, lead])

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
      const body = {
        templateId: template.id,
        companyName,
        ...(leadId ? { leadId } : {}),
        ...(lead?.plantTypeId ? { plantTypeId: lead.plantTypeId } : {}),
        ...(values['proposal-122'] ? { attention: String(values['proposal-122']).trim() } : {}),
        ...(values['proposal-127'] ? { address: String(values['proposal-127']).trim() } : {}),
        ...(selectedFuel?.id ? { fuelId: selectedFuel.id } : {}),
        ...(values['proposal-445'] ? { dailyConsumption: String(values['proposal-445']).trim() } : {}),
        ...(values['proposal-450'] ? { monthlyConsumption: String(values['proposal-450']).trim() } : {}),
        ...(values['proposal-440'] ? { operatingHoursPerDay: String(values['proposal-440']) } : {}),
        ...(values['proposal-499'] !== undefined && values['proposal-499'] !== '' ? { customerFuelPrice: String(values['proposal-499']) } : {}),
        ...(values['proposal-506'] !== undefined && values['proposal-506'] !== '' ? { discount: String(values['proposal-506']) } : {}),
        ...(values['proposal-511'] ? { installDays: String(values['proposal-511']) } : {}),
        ...(values['proposal-948'] ? { referenceNumber: String(values['proposal-948']).trim() } : {}),
        ...(values['proposal-953'] ? { proposalDate: String(values['proposal-953']).trim() } : {}),
        ...(values['proposal-960'] ? { siteNote: String(values['proposal-960']).trim() } : {}),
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
  }, [lookups, values, lead, leadId, selectedFuel, boqItems])

  const uploadLogo = useCallback((file) => {
    if (!file || typeof FileReader === 'undefined') return
    const reader = new FileReader()
    reader.onload = () => setLogoDataUrl(String(reader.result || ''))
    reader.readAsDataURL(file)
  }, [])

  const removeLogo = useCallback(() => setLogoDataUrl(''), [])

  const applySizing = useCallback(() => {
    const s = calculation?.sizing
    if (!s || typeof dispatch !== 'function') return false
    dispatch({ type: 'field', screen: 'proposal', key: 'proposal-558', value: String(s.cylinders ?? '') })
    dispatch({ type: 'field', screen: 'proposal', key: 'proposal-565', value: String(s.vaporisers ?? '') })
    dispatch({ type: 'field', screen: 'proposal', key: 'proposal-572', value: String(s.areaText ?? '') })
    return true
  }, [calculation, dispatch])

  const resetBoqStandard = useCallback(() => {
    if (typeof dispatch !== 'function') return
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
      const dlRes = await fetch(`/api/v1/files/${encodeURIComponent(fileId)}/download`, {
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
  }, [lastSavedProposalId, saveProposal])

  const downloadProposalPdf = useCallback((proposalId) => {
    if (proposalId) {
      return apiRequest(`/proposals/${encodeURIComponent(proposalId)}/documents`, {
        method: 'POST',
        body: { format: 'pdf' },
      }).then((res) => {
        const job = unwrap(res)
        const fileId = job?.resultFileId || job?.fileId
        if (fileId && typeof window !== 'undefined') {
          window.open(`/api/v1/files/${encodeURIComponent(fileId)}`, '_blank', 'noopener,noreferrer')
        }
        return job
      })
    }
    return downloadProposalDoc('pdf')
  }, [downloadProposalDoc])

  return {
    calculation,
    error,
    selectedFuel,
    model: values['proposal-485'] ? 'epc' : 'teaas',
    lookups,
    lead,
    leadId,
    boqSummary,
    logoDataUrl,
    savedProposals,
    saving,
    saveNotice,
    saveProposal,
    uploadLogo,
    removeLogo,
    applySizing,
    resetBoqStandard,
    addBoqItem,
    startBlank,
    loadExample,
    downloadProposalDoc,
    downloadProposalPdf,
  }
}
