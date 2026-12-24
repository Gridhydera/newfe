import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { FOLLOW_UP_CADENCE_KEYS, buildFollowUpRuleUpdates } from '../lib/followUpHelpers'
import {
  buildCylinderPricePayload,
  buildFuelPricePayload,
  cylinderInputKey,
  findPriorityRuleBySegment,
  fuelInputKey,
  validatePriceBasisDates,
} from '../lib/priorityHelpers'

const unwrap = (r) => r?.data ?? r
const list = (r) => { const v = unwrap(r); return Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : [] }

export function usePriorityManagement(onMutate) {
  const [basis, setBasis] = useState(null)
  const basisRef = useRef(null)
  basisRef.current = basis
  const [history, setHistory] = useState([])
  const [fuels, setFuels] = useState([])
  const [cylinders, setCylinders] = useState([])
  const [rules, setRules] = useState([])
  const [leadTypes, setLeadTypes] = useState([])
  const [followUps, setFollowUps] = useState([])
  const [stages, setStages] = useState([])
  const [values, setValues] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editingHistory, setEditingHistory] = useState(false)
  const [newRecord, setNewRecord] = useState({ active: false, effectiveFrom: '', effectiveUntil: '', priceMonth: '' })

  const hydrate = useCallback(async () => {
    if (!basisRef.current) setLoading(true)
    setError('')
    try {
      const [basisResponse, fuelResponse, cylinderResponse, ruleResponse, followResponse, stageResponse, leadTypeResponse] = await Promise.all([
        apiRequest('/price-bases?page=1&pageSize=200&sortBy=effectiveFrom&sortOrder=desc'),
        apiRequest('/masters/fuels?page=1&pageSize=200'),
        apiRequest('/masters/cylinder-types?page=1&pageSize=100'),
        apiRequest('/priority-rules?page=1&pageSize=100'),
        apiRequest('/follow-up-rules?page=1&pageSize=100'),
        apiRequest('/masters/lead-stages?page=1&pageSize=100'),
        apiRequest('/masters/lead-types?page=1&pageSize=100').catch(() => []),
      ])
      const rows = list(basisResponse).sort((a, b) => String(b.effectiveFrom || '').localeCompare(String(a.effectiveFrom || '')))
      const current = rows.find((r) => r.active !== false) || rows[0] || null
      const fuelRows = list(fuelResponse).filter((row) => row.active !== false)
      const cylinderRows = list(cylinderResponse).filter((row) => row.active !== false)
      const leadTypeRows = list(leadTypeResponse)
      const next = {}
      if (current) {
        next['priority-283'] = current.lpgPricePerKg ?? ''
        next['priority-290'] = current.priceMonth ?? ''
        next['priority-295'] = current.internalNetOffPerKg ?? ''
        next['priority-304'] = current.liquidTransportPerUnit ?? ''
        next['priority-309'] = current.maintenancePercent ?? ''
        next['priority-314'] = current.standardBoqFunded ?? ''
        next['priority-862'] = current.priceMonth ?? ''
        for (const fuel of fuelRows) {
          const price = (current.fuelPrices || []).find((p) => p.fuelId === fuel.id)
          if (price) {
            next[fuelInputKey(fuel.id, 'price')] = price.benchmarkPrice ?? ''
            next[fuelInputKey(fuel.id, 'adder')] = price.adderPerUnit ?? 0
          }
        }
        for (const cylinder of cylinderRows) {
          const row = (current.cylinderPrices || []).find((p) => p.cylinderTypeId === cylinder.id)
          if (row) {
            next[cylinderInputKey(cylinder.id, 'price')] = row.sellingPrice ?? ''
            next[cylinderInputKey(cylinder.id, 'margin')] = row.marginPerCylinder ?? ''
          }
        }
      }
      const scoreRows = list(ruleResponse)
      const retailRule = findPriorityRuleBySegment(scoreRows, leadTypeRows, 'retail')
      next['priority-940'] = retailRule?.retailMarginZeroPoint ?? '10000'
      next['priority-944'] = retailRule?.retailMarginFullPoint ?? '500000'
      const followRows = list(followResponse)
      const stageRows = list(stageResponse)
      for (const [key, stageName] of Object.entries(FOLLOW_UP_CADENCE_KEYS)) {
        const stage = stageRows.find((row) => String(row.name || row.code || '').toLowerCase() === stageName.toLowerCase())
        const ruleForStage = followRows.find((row) => row.stageId === stage?.id)
        const days = ruleForStage?.intervalDays ?? stage?.followUpDays
        if (days != null) next[key] = String(days)
      }
      setBasis(current)
      setEditingHistory(false)
      setHistory(rows)
      setFuels(fuelRows)
      setCylinders(cylinderRows)
      setRules(scoreRows)
      setLeadTypes(leadTypeRows)
      setFollowUps(followRows)
      setStages(stageRows)
      setValues(next)
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load Priority parameters.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { hydrate() }, [hydrate])
  const value = useCallback((key, fallback) => values[key] ?? fallback, [values])
  const change = useCallback((key, nextValue) => { setValues((old) => ({ ...old, [key]: nextValue })); setMessage('') }, [])

  const startNewRecord = useCallback(() => {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date()).replace(' ', '-')
    setEditingHistory(false)
    setNewRecord({ active: true, effectiveFrom: today, effectiveUntil: '', priceMonth: monthLabel })
    setMessage('Choose effective dates for the new price record, then click Save parameters.')
    setError('')
  }, [])

  const cancelNewRecord = useCallback(() => {
    setNewRecord({ active: false, effectiveFrom: '', effectiveUntil: '', priceMonth: '' })
    setMessage('')
  }, [])

  const updateNewRecord = useCallback((patch) => {
    setNewRecord((old) => ({ ...old, ...patch }))
  }, [])

  const save = useCallback(async () => {
    if (!basis && !newRecord.active) { setError('No price basis is available to edit.'); return }
    const amount = (v) => Number(String(v ?? '').replaceAll(',', ''))
    const same = (a, b) => Number.isFinite(amount(a)) && Number.isFinite(amount(b)) ? amount(a) === amount(b) : String(a ?? '') === String(b ?? '')
    const fuelUnchanged = !basis || fuels.every((fuel) => {
      const old = (basis.fuelPrices || []).find((p) => p.fuelId === fuel.id)
      const pVal = values[fuelInputKey(fuel.id, 'price')]
      const aVal = values[fuelInputKey(fuel.id, 'adder')]
      if (!old) return pVal == null || pVal === ''
      return same(pVal ?? old.benchmarkPrice, old.benchmarkPrice) && same(aVal ?? old.adderPerUnit ?? 0, old.adderPerUnit ?? 0)
    })
    const cylinderUnchanged = !basis || cylinders.every((cylinder) => {
      const old = (basis.cylinderPrices || []).find((p) => p.cylinderTypeId === cylinder.id)
      const pVal = values[cylinderInputKey(cylinder.id, 'price')]
      const mVal = values[cylinderInputKey(cylinder.id, 'margin')]
      if (!old) return pVal == null || pVal === ''
      return same(pVal ?? old.sellingPrice, old.sellingPrice) && same(mVal ?? old.marginPerCylinder, old.marginPerCylinder)
    })
    const effectiveFromDefault = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    let cadenceUpdates = []
    try {
      cadenceUpdates = buildFollowUpRuleUpdates({ stages, followUps, values, effectiveFrom: effectiveFromDefault })
    } catch (cause) {
      setError(cause?.message || 'Invalid follow-up cadence value.')
      return
    }
    const retailRule = findPriorityRuleBySegment(rules, leadTypes, 'retail')
    const retailZero = Number(String(values['priority-940'] ?? retailRule?.retailMarginZeroPoint ?? 10000).replaceAll(',', ''))
    const retailFull = Number(String(values['priority-944'] ?? retailRule?.retailMarginFullPoint ?? 500000).replaceAll(',', ''))
    if (!Number.isFinite(retailZero) || retailZero < 0 || !Number.isFinite(retailFull) || retailFull <= retailZero) {
      setError('Retail score thresholds must be non-negative and Score 100 margin must exceed Score 0 margin.')
      return
    }
    const retailRuleChanged = !retailRule
      ? (values['priority-940'] != null || values['priority-944'] != null)
      : (!same(retailZero, retailRule.retailMarginZeroPoint ?? 10000) || !same(retailFull, retailRule.retailMarginFullPoint ?? 500000))

    let chosenDates = { effectiveFrom: effectiveFromDefault, effectiveUntil: undefined }
    if (newRecord.active) {
      try {
        chosenDates = validatePriceBasisDates({ effectiveFrom: newRecord.effectiveFrom, effectiveUntil: newRecord.effectiveUntil })
      } catch (cause) {
        setError(cause?.message || 'Invalid effective dates.')
        return
      }
    }

    const priceUnchanged = basis && !newRecord.active && !editingHistory &&
      same(values['priority-283'] ?? basis.lpgPricePerKg, basis.lpgPricePerKg) &&
      String(values['priority-290'] ?? basis.priceMonth) === String(basis.priceMonth) &&
      same(values['priority-295'] ?? basis.internalNetOffPerKg, basis.internalNetOffPerKg) &&
      same(values['priority-304'] ?? basis.liquidTransportPerUnit, basis.liquidTransportPerUnit) &&
      same(values['priority-309'] ?? basis.maintenancePercent, basis.maintenancePercent) &&
      same(values['priority-314'] ?? basis.standardBoqFunded, basis.standardBoqFunded) &&
      fuelUnchanged && cylinderUnchanged

    if (priceUnchanged && !cadenceUpdates.length && !retailRuleChanged) {
      setError('')
      setMessage('No changes to save.')
      return
    }

    setSaving(true); setError(''); setMessage('')
    try {
      let saved = basis
      if (!priceUnchanged) {
        const fuelPrices = buildFuelPricePayload({ fuels, basis, values })
        const cylinderPrices = buildCylinderPricePayload({ cylinders, basis, values })
        const body = {
          effectiveFrom: editingHistory ? basis.effectiveFrom : chosenDates.effectiveFrom,
          ...(editingHistory && basis.effectiveUntil ? { effectiveUntil: basis.effectiveUntil } : chosenDates.effectiveUntil ? { effectiveUntil: chosenDates.effectiveUntil } : {}),
          priceMonth: String((newRecord.active && newRecord.priceMonth) ? newRecord.priceMonth : (values['priority-290'] ?? basis?.priceMonth ?? '')),
          lpgPricePerKg: Number(values['priority-283']),
          internalNetOffPerKg: Number(values['priority-295']),
          liquidTransportPerUnit: Number(values['priority-304']),
          maintenancePercent: Number(values['priority-309']),
          standardBoqFunded: Number(String(values['priority-314'] ?? basis?.standardBoqFunded ?? 0).replaceAll(',', '')),
          fuelPrices,
          cylinderPrices,
          reason: editingHistory ? `${basis.reason || 'DEMO-PRICE'} · amended from Priority parameters` : 'Admin change · Updated in Priority parameters',
        }
        const response = editingHistory
          ? await apiRequest(`/price-bases/${encodeURIComponent(basis.id)}`, { method: 'PATCH', body: { ...body, version: basis.version } })
          : await apiRequest('/price-bases', { method: 'POST', body })
        saved = unwrap(response)
      }

      if (retailRuleChanged) {
        const retailLeadType = leadTypes.find((row) => String(row.code || '').toLowerCase() === 'retail')
        if (retailRule?.id) {
          await apiRequest(`/priority-rules/${encodeURIComponent(retailRule.id)}`, {
            method: 'PATCH',
            body: {
              retailMarginZeroPoint: retailZero,
              retailMarginFullPoint: retailFull,
              version: retailRule.version,
            },
          })
        } else if (retailLeadType?.id) {
          await apiRequest('/priority-rules', {
            method: 'POST',
            body: {
              leadTypeId: retailLeadType.id,
              effectiveFrom: effectiveFromDefault,
              highThreshold: 70,
              mediumThreshold: 45,
              retailMarginZeroPoint: retailZero,
              retailMarginFullPoint: retailFull,
            },
          })
        }
        try {
          await apiRequest('/priority-rules/recalculate', {
            method: 'POST',
            body: { ...(retailLeadType?.id ? { leadTypeId: retailLeadType.id } : {}) },
          })
        } catch { /* recalculate failure shouldn't mask saved rule */ }
      }

      for (const update of cadenceUpdates) {
        await apiRequest(`/follow-up-rules/${encodeURIComponent(update.stageId)}`, {
          method: 'PUT',
          body: {
            intervalDays: update.intervalDays,
            effectiveFrom: update.effectiveFrom,
            ...(update.version != null ? { version: update.version } : {}),
          },
        })
      }

      let recalculation = ''
      if (!priceUnchanged && saved?.id) {
        try {
          const recalculated = unwrap(await apiRequest(`/price-bases/${encodeURIComponent(saved.id)}/recalculate`, { method: 'POST', body: { scope: 'all' } }))
          const results = Array.isArray(recalculated?.results) ? recalculated.results : []
          const failed = results.filter((row) => row.ok === false).length
          recalculation = failed ? ` Re-scoring completed with ${failed} lead${failed === 1 ? '' : 's'} skipped; review their missing calculation inputs.` : ` Re-scored ${results.length} leads.`
        } catch { recalculation = ' Price saved, but lead re-scoring could not finish; retry from the price basis.' }
      }
      const cadenceNote = cadenceUpdates.length ? ` Updated ${cadenceUpdates.length} follow-up cadence rule${cadenceUpdates.length === 1 ? '' : 's'}.` : ''
      const ruleNote = retailRuleChanged ? ' Updated Retail score thresholds.' : ''
      setNewRecord({ active: false, effectiveFrom: '', effectiveUntil: '', priceMonth: '' })
      setBasis(saved)
      setMessage(`Saved.${ruleNote}${cadenceNote}${recalculation}`)
      onMutate?.(['leads'])
      if (cadenceUpdates.length) onMutate?.(['follow-up-rules'])
      if (retailRuleChanged) onMutate?.(['priority-rules'])
      await hydrate()
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not save Priority parameters.')
    } finally {
      setSaving(false)
    }
  }, [basis, cylinders, editingHistory, followUps, fuels, hydrate, leadTypes, newRecord, onMutate, rules, stages, values])

  const reset = useCallback(() => { setValues({}); setNewRecord({ active: false, effectiveFrom: '', effectiveUntil: '', priceMonth: '' }); hydrate() }, [hydrate])

  const editRecord = useCallback(async (row) => {
    try {
      const response = await apiRequest(`/price-bases/${encodeURIComponent(row.id)}`)
      const record = unwrap(response)
      const next = {
        'priority-283': record.lpgPricePerKg ?? '',
        'priority-290': record.priceMonth ?? '',
        'priority-295': record.internalNetOffPerKg ?? '',
        'priority-304': record.liquidTransportPerUnit ?? '',
        'priority-309': record.maintenancePercent ?? '',
        'priority-314': record.standardBoqFunded ?? '',
      }
      for (const fuel of fuels) {
        const p = (record.fuelPrices || []).find((x) => x.fuelId === fuel.id)
        if (p) {
          next[fuelInputKey(fuel.id, 'price')] = p.benchmarkPrice ?? ''
          next[fuelInputKey(fuel.id, 'adder')] = p.adderPerUnit ?? 0
        }
      }
      for (const cylinder of cylinders) {
        const p = (record.cylinderPrices || []).find((x) => x.cylinderTypeId === cylinder.id)
        if (p) {
          next[cylinderInputKey(cylinder.id, 'price')] = p.sellingPrice ?? ''
          next[cylinderInputKey(cylinder.id, 'margin')] = p.marginPerCylinder ?? ''
        }
      }
      setNewRecord({ active: false, effectiveFrom: '', effectiveUntil: '', priceMonth: '' })
      setBasis(record); setEditingHistory(true); setValues((old) => ({ ...old, ...next })); setError('')
      setMessage(`Editing ${record.priceMonth || record.effectiveFrom}; save will amend this versioned record.`)
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load that price record.')
    }
  }, [cylinders, fuels])

  const matchesRow = useCallback((key) => {
    const q = String(values['priority-search'] || '').trim().toLowerCase()
    if (!q) return true
    if (String(key || '').startsWith('priority-fuel-')) {
      const fuelId = String(key).replace('priority-fuel-', '').replace(/-(price|adder)$/, '')
      const fuel = fuels.find((row) => row.id === fuelId)
      return !fuel || `${fuel.name || ''} ${fuel.code || ''}`.toLowerCase().includes(q)
    }
    if (String(key || '').startsWith('priority-cyl-')) {
      const cylId = String(key).replace('priority-cyl-', '').replace(/-(price|margin)$/, '')
      const cyl = cylinders.find((row) => row.id === cylId)
      return !cyl || `${cyl.name || ''} ${cyl.capacityKg || ''} cylinder`.toLowerCase().includes(q)
    }
    return true
  }, [cylinders, fuels, values])

  const historyValue = useMemo(() => ({ history, fuels, rules, followUps }), [history, fuels, rules, followUps])
  return {
    basis, history, fuels, cylinders, rules, leadTypes, followUps, stages,
    loading, saving, error, message, values, value, change, save, reset, editRecord, matchesRow,
    newRecord, startNewRecord, cancelNewRecord, updateNewRecord,
    refresh: hydrate, ...historyValue,
  }
}
