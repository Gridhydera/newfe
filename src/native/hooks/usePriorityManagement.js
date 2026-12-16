import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'

const unwrap = (r) => r?.data ?? r
const list = (r) => { const v = unwrap(r); return Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : [] }
const fuelNames = ['Furnace oil (FO)','LSHS (low-sulphur heavy stock)','Light diesel oil (LDO)','HSD / diesel','SKO / kerosene','Tyre pyrolysis oil (sold as LDO)','Plastic pyrolysis oil','Used / waste lube oil','Biodiesel (B100)','Naphtha','Spent solvent (co-fired)','Indian coal (G-grade)','Imported coal','Lignite','Pet coke','Met / foundry coke','Firewood','Biomass briquettes / pellets','Rice husk','Bagasse','Saw dust / wood chips','Groundnut / coconut shell','Agro-waste (mustard husk, cotton stalk)','Charcoal','Cow-dung cake','RDF / MSW pellets','Electricity (resistance / induction heating)']
const fuelInput = (i) => `priority-${347 + i * 17}`
const adderInput = (i) => `priority-${349 + i * 17}`
const cylinderPairs = [[881,883],[891,893],[901,903],[911,913],[921,923],[931,933]]
const baseFields = ['priority-283','priority-290','priority-295','priority-304','priority-309','priority-314','priority-940','priority-944']

export function usePriorityManagement(onMutate) {
  const [basis, setBasis] = useState(null)
  const basisRef = useRef(null)
  basisRef.current = basis
  const [history, setHistory] = useState([])
  const [fuels, setFuels] = useState([])
  const [cylinders, setCylinders] = useState([])
  const [rules, setRules] = useState([])
  const [followUps, setFollowUps] = useState([])
  const [stages, setStages] = useState([])
  const [values, setValues] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editingHistory, setEditingHistory] = useState(false)

  const hydrate = useCallback(async () => {
    if (!basisRef.current) setLoading(true)
    setError('')
    try {
      const [basisResponse, fuelResponse, cylinderResponse, ruleResponse, followResponse, stageResponse] = await Promise.all([
        apiRequest('/price-bases?page=1&pageSize=200&sortBy=effectiveFrom&sortOrder=desc'),
        apiRequest('/masters/fuels?page=1&pageSize=200'),
        apiRequest('/masters/cylinder-types?page=1&pageSize=100'),
        apiRequest('/priority-rules?page=1&pageSize=100'),
        apiRequest('/follow-up-rules?page=1&pageSize=100'),
        apiRequest('/masters/lead-stages?page=1&pageSize=100'),
      ])
      const rows = list(basisResponse).sort((a,b)=>String(b.effectiveFrom||'').localeCompare(String(a.effectiveFrom||'')))
      const current = rows.find((r) => r.active !== false) || rows[0] || null
      const fuelRows = list(fuelResponse), cylinderRows = list(cylinderResponse)
      const byFuelName = new Map(fuelRows.map((row) => [String(row.name||'').trim().toLowerCase(), row]))
      const next = {}
      if (current) {
        next['priority-283'] = current.lpgPricePerKg ?? ''
        next['priority-290'] = current.priceMonth ?? ''
        next['priority-295'] = current.internalNetOffPerKg ?? ''
        next['priority-304'] = current.liquidTransportPerUnit ?? ''
        next['priority-309'] = current.maintenancePercent ?? ''
        next['priority-314'] = current.standardBoqFunded ?? ''
        next['priority-862'] = current.priceMonth ?? ''
        for (const [i,name] of fuelNames.entries()) {
          const fuel = byFuelName.get(name.toLowerCase())
          const price = (current.fuelPrices||[]).find((p)=>p.fuelId===fuel?.id)
          if (price) { next[fuelInput(i)] = price.benchmarkPrice ?? ''; next[adderInput(i)] = price.adderPerUnit ?? 0 }
        }
        for (const [i,[priceKey,marginKey]] of cylinderPairs.entries()) {
          const row = (current.cylinderPrices||[]).find((p)=>p.cylinderTypeId===cylinderRows.find((c)=>Number(c.capacityKg)===Number([17,19,21,33,35,47.5][i]))?.id)
          if (row) { next[`priority-${priceKey}`]=row.sellingPrice??''; next[`priority-${marginKey}`]=row.marginPerCylinder??'' }
        }
      }
      const scoreRows = list(ruleResponse)
      const indRule = scoreRows.find((r)=>String(r.leadTypeCode||r.leadType?.code||'').toLowerCase()==='ind') || scoreRows[0]
      next['priority-940'] = indRule?.retailMarginZeroPoint ?? '10000'
      next['priority-944'] = indRule?.retailMarginFullPoint ?? '500000'
      setBasis(current); setEditingHistory(false); setHistory(rows); setFuels(fuelRows); setCylinders(cylinderRows); setRules(scoreRows); setFollowUps(list(followResponse)); setStages(list(stageResponse)); setValues(next)
    } catch (cause) { setError(cause?.payload?.error?.message || cause?.message || 'Could not load Priority parameters.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { hydrate() }, [hydrate])
  const value = useCallback((key, fallback) => values[key] ?? fallback, [values])
  const change = useCallback((key, value) => { setValues((old)=>({...old,[key]:value})); setMessage('') }, [])
  const save = useCallback(async () => {
    if (!basis) { setError('No price basis is available to edit.'); return }
    const amount = (v) => Number(String(v ?? '').replaceAll(',',''))
    const same = (a,b) => Number.isFinite(amount(a))&&Number.isFinite(amount(b))?amount(a)===amount(b):String(a??'')===String(b??'')
    const fuelByName = new Map(fuels.map((f)=>[String(f.name||'').trim().toLowerCase(),f]))
    const fuelUnchanged = fuelNames.every((name,i)=>{const fuel=fuelByName.get(name.toLowerCase());const old=(basis.fuelPrices||[]).find((p)=>p.fuelId===fuel?.id);return !old||(same(values[fuelInput(i)]??old.benchmarkPrice,old.benchmarkPrice)&&same(values[adderInput(i)]??old.adderPerUnit??0,old.adderPerUnit??0))})
    const cylinderUnchanged = [17,19,21,33,35,47.5].every((capacity,i)=>{const c=cylinders.find((row)=>Number(row.capacityKg)===capacity);const old=(basis.cylinderPrices||[]).find((p)=>p.cylinderTypeId===c?.id);return !old||(same(values[`priority-${cylinderPairs[i][0]}`]??old.sellingPrice,old.sellingPrice)&&same(values[`priority-${cylinderPairs[i][1]}`]??old.marginPerCylinder,old.marginPerCylinder))})
    const unchanged = same(values['priority-283']??basis.lpgPricePerKg,basis.lpgPricePerKg)&&String(values['priority-290']??basis.priceMonth)===String(basis.priceMonth)&&same(values['priority-295']??basis.internalNetOffPerKg,basis.internalNetOffPerKg)&&same(values['priority-304']??basis.liquidTransportPerUnit,basis.liquidTransportPerUnit)&&same(values['priority-309']??basis.maintenancePercent,basis.maintenancePercent)&&same(values['priority-314']??basis.standardBoqFunded,basis.standardBoqFunded)&&fuelUnchanged&&cylinderUnchanged
    if(unchanged&&!editingHistory){setError('');setMessage('No changes to save.');return}
    setSaving(true); setError(''); setMessage('')
    try {
      const fuelPrices = fuelNames.flatMap((name,i)=>{ const fuel=fuelByName.get(name.toLowerCase()); const old=(basis.fuelPrices||[]).find((p)=>p.fuelId===fuel?.id); if(!fuel||(!old&&values[fuelInput(i)]==null))return []; return [{...(old||{}),fuelId:fuel.id,benchmarkPrice:Number(values[fuelInput(i)]??old?.benchmarkPrice),adderPerUnit:Number(values[adderInput(i)]??old?.adderPerUnit??0)}] })
      const cylinderPrices = [17,19,21,33,35,47.5].flatMap((capacity,i)=>{ const cylinder=cylinders.find((c)=>Number(c.capacityKg)===capacity); const old=(basis.cylinderPrices||[]).find((p)=>p.cylinderTypeId===cylinder?.id); if(!cylinder||!old)return []; return [{...old,cylinderTypeId:cylinder.id,sellingPrice:Number(values[`priority-${cylinderPairs[i][0]}`]??old.sellingPrice),marginPerCylinder:Number(values[`priority-${cylinderPairs[i][1]}`]??old.marginPerCylinder)}] })
      const effectiveFrom = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
      const body = { effectiveFrom:editingHistory?basis.effectiveFrom:effectiveFrom, ...(editingHistory&&basis.effectiveUntil?{effectiveUntil:basis.effectiveUntil}:{}), priceMonth:String(values['priority-290']??basis.priceMonth), lpgPricePerKg:Number(values['priority-283']), internalNetOffPerKg:Number(values['priority-295']), liquidTransportPerUnit:Number(values['priority-304']), maintenancePercent:Number(values['priority-309']), standardBoqFunded:Number(String(values['priority-314']??basis.standardBoqFunded).replaceAll(',','')), fuelPrices, cylinderPrices, reason:editingHistory?`${basis.reason||'DEMO-PRICE'} · amended from Priority parameters`:'Admin change · Updated in Priority parameters' }
      const response = editingHistory
        ? await apiRequest(`/price-bases/${encodeURIComponent(basis.id)}`,{method:'PATCH',body:{...body,version:basis.version}})
        : await apiRequest('/price-bases',{method:'POST',body})
      const saved = unwrap(response)
      let recalculation = ''
      try {
        const recalculated = unwrap(await apiRequest(`/price-bases/${encodeURIComponent(saved.id)}/recalculate`,{method:'POST',body:{scope:'all'}}))
        const results = Array.isArray(recalculated?.results) ? recalculated.results : []
        const failed = results.filter((row)=>row.ok===false).length
        recalculation = failed ? ` Re-scoring completed with ${failed} lead${failed===1?'':'s'} skipped; review their missing calculation inputs.` : ` Re-scored ${results.length} leads.`
      } catch { recalculation = ' Price saved, but lead re-scoring could not finish; retry from the price basis.' }
      setBasis(saved); setMessage(`Saved. Price basis and history updated.${recalculation}`); onMutate?.(['leads']); await hydrate()
    } catch (cause) { setError(cause?.payload?.error?.message || cause?.message || 'Could not save Priority parameters.') }
    finally { setSaving(false) }
  }, [basis,cylinders,fuels,hydrate,values])
  const reset = useCallback(()=>{ setValues({}); hydrate() },[hydrate])
  const editRecord = useCallback(async (row) => {
    try {
      const response = await apiRequest(`/price-bases/${encodeURIComponent(row.id)}`)
      const record = unwrap(response)
      const fuelByName = new Map(fuels.map((f)=>[String(f.name||'').trim().toLowerCase(),f]))
      const next = {'priority-283':record.lpgPricePerKg??'','priority-290':record.priceMonth??'','priority-295':record.internalNetOffPerKg??'','priority-304':record.liquidTransportPerUnit??'','priority-309':record.maintenancePercent??'','priority-314':record.standardBoqFunded??''}
      fuelNames.forEach((name,i)=>{const fuel=fuelByName.get(name.toLowerCase());const p=(record.fuelPrices||[]).find((x)=>x.fuelId===fuel?.id);if(p){next[fuelInput(i)]=p.benchmarkPrice??'';next[adderInput(i)]=p.adderPerUnit??0}})
      cylinderPairs.forEach(([priceKey,marginKey],i)=>{const c=cylinders.find((x)=>Number(x.capacityKg)===[17,19,21,33,35,47.5][i]);const p=(record.cylinderPrices||[]).find((x)=>x.cylinderTypeId===c?.id);if(p){next[`priority-${priceKey}`]=p.sellingPrice??'';next[`priority-${marginKey}`]=p.marginPerCylinder??''}})
      setBasis(record);setEditingHistory(true);setValues((old)=>({...old,...next}));setError('');setMessage(`Editing ${record.priceMonth||record.effectiveFrom}; save will amend this versioned record.`)
    } catch (cause) { setError(cause?.payload?.error?.message||cause?.message||'Could not load that price record.') }
  },[cylinders,fuels])
  const matchesRow = useCallback((key) => {
    const q = String(values['priority-search'] || '').trim().toLowerCase()
    if (!q) return true
    const num = Number(String(key || '').replace('priority-', ''))
    if (num >= 335 && num <= 335 + (fuelNames.length - 1) * 17 && (num - 335) % 17 === 0) {
      const idx = (num - 335) / 17
      return String(fuelNames[idx] || '').toLowerCase().includes(q)
    }
    const cylMap = { 876: '17 kg', 886: '19 kg', 896: '21 kg', 906: '33 kg', 916: '35 kg', 926: '47.5 kg' }
    if (cylMap[num]) return cylMap[num].toLowerCase().includes(q) || 'cylinder'.includes(q)
    return true
  }, [values])
  const historyValue = useMemo(()=>({history,fuels,rules,followUps}),[history,fuels,rules,followUps])
  return {basis,history,fuels,cylinders,rules,followUps,stages,loading,saving,error,message,values,value,change,save,reset,editRecord,matchesRow,refresh:hydrate, ...historyValue}
}
