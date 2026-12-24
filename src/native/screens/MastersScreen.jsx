// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
import { useCallback, useEffect, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { useNative } from '../NativeContext'
import { MASTER_TYPE_CATALOG, buildMasterSaveBody, parseMasterSchema, resolveFuelBenchmarkColumns } from '../lib/mastersHelpers'

export default function MastersScreen({ ui }) {
  const { user, Toast } = useNative()
  const isAdmin = String(user?.roleCode || '').toLowerCase() === 'admin'
  const [masters, setMasters] = useState({ plants: [], mappings: [], equipment: [], fuels: [], industries: [], fuelGroups: [], units: [], departments: [], designations: [], employmentTypes: [] })
  const [priceBasis, setPriceBasis] = useState(null)
  const [schemas, setSchemas] = useState({})
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [editor, setEditor] = useState(null)
  const [form, setForm] = useState({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [working, setWorking] = useState(false)
  const [directoryType, setDirectoryType] = useState('lead-types')
  const [directoryRows, setDirectoryRows] = useState([])
  const [directoryPage, setDirectoryPage] = useState(1)
  const [directoryTotal, setDirectoryTotal] = useState(0)
  const [directoryStatus, setDirectoryStatus] = useState('all')
  const [directoryLoading, setDirectoryLoading] = useState(false)
  const [inspector, setInspector] = useState(null)
  const [relationOptions, setRelationOptions] = useState({})
  const [equipmentDraft, setEquipmentDraft] = useState({ group: 'Steam, hot water & thermal fluid', name: '', fuel: '', change: '' })
  const hasLoadedRef = useRef(false)
  const fetchMasterType = useCallback(async (type) => {
    const params = new URLSearchParams({ page: '1', pageSize: '200', sortBy: 'sortOrder', sortOrder: 'asc' })
    const first = await apiRequest(`/masters/${type}?${params}`)
    const rows = Array.isArray(first?.data) ? [...first.data] : []
    const total = Number(first?.meta?.total || rows.length)
    for (let page = 2; rows.length < total; page += 1) {
      params.set('page', String(page))
      const result = await apiRequest(`/masters/${type}?${params}`)
      const nextRows = Array.isArray(result?.data) ? result.data : []
      if (!nextRows.length) break
      rows.push(...nextRows)
    }
    return rows
  }, [])
  const loadDirectory = useCallback(async (type = directoryType, page = directoryPage, qText = query, statusFilter = directoryStatus) => {
    setDirectoryLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), pageSize: '20' })
      const defs = parseMasterSchema(schemas[type] || '')
      if (defs.some((d) => d.name === 'sortOrder')) { params.set('sortBy', 'sortOrder'); params.set('sortOrder', 'asc') }
      if (qText) params.set('search', qText)
      if (statusFilter === 'active') params.set('active', 'true')
      if (statusFilter === 'inactive') params.set('active', 'false')
      const res = await apiRequest(`/masters/${encodeURIComponent(type)}?${params}`)
      setDirectoryRows(Array.isArray(res?.data) ? res.data : [])
      setDirectoryTotal(Number(res?.meta?.total ?? (Array.isArray(res?.data) ? res.data.length : 0)))
    } catch (error) {
      setLoadError(error?.payload?.error?.message || error?.message || `Could not load ${type}.`)
    } finally {
      setDirectoryLoading(false)
    }
  }, [directoryPage, directoryStatus, directoryType, query, schemas])
  const reloadMasterType = useCallback(async (type) => {
    const typeToKey = { 'plant-types': 'plants', 'plant-equipment-mappings': 'mappings', 'equipment-types': 'equipment', fuels: 'fuels', industries: 'industries', 'fuel-groups': 'fuelGroups', units: 'units', departments: 'departments', designations: 'designations', 'employment-types': 'employmentTypes' }
    const key = typeToKey[type]
    if (key) {
      const rows = await fetchMasterType(type)
      setMasters((prev) => ({ ...prev, [key]: rows }))
    }
    if (type === directoryType) await loadDirectory(type, directoryPage, query, directoryStatus)
  }, [directoryPage, directoryStatus, directoryType, fetchMasterType, loadDirectory, query])
  const loadMasters = useCallback(async () => {
    if (!hasLoadedRef.current) setLoading(true)
    setLoadError('')
    const types = { plants: 'plant-types', mappings: 'plant-equipment-mappings', equipment: 'equipment-types', fuels: 'fuels', industries: 'industries', fuelGroups: 'fuel-groups', units: 'units', departments: 'departments', designations: 'designations', employmentTypes: 'employment-types' }
    try {
      const [schemaResult, basisResult, ...results] = await Promise.all([
        apiRequest('/masters/types'),
        apiRequest('/price-bases/effective').catch(() => null),
        ...Object.values(types).map(fetchMasterType),
      ])
      hasLoadedRef.current = true
      setSchemas(schemaResult?.data || {})
      setPriceBasis(basisResult?.data ?? basisResult ?? null)
      setMasters(Object.fromEntries(Object.keys(types).map((key, index) => [key, results[index]])))
    } catch (error) { setLoadError(error?.payload?.error?.message || error?.message || 'Could not load master data.') }
    finally { setLoading(false) }
  }, [fetchMasterType])
  useEffect(() => { const timer = window.setTimeout(() => setQuery(search.trim()), 250); return () => window.clearTimeout(timer) }, [search])
  useEffect(() => { loadMasters() }, [loadMasters])
  useEffect(() => { if (Object.keys(schemas).length) loadDirectory(directoryType, directoryPage, query, directoryStatus) }, [directoryType, directoryPage, query, directoryStatus, schemas, loadDirectory])
  const byId = (kind, id) => masters[kind]?.find((row) => row.id === id)
  const matches = (row) => !query || `${row.name || ''} ${row.code || ''} ${JSON.stringify(row.specificationFields || {})}`.toLowerCase().includes(query.toLowerCase())
  const activePlants = masters.plants.filter((row) => row.active !== false && matches(row)), inactivePlants = masters.plants.filter((row) => row.active === false && matches(row))
  const mappingsFor = (plantId) => masters.mappings.filter((row) => row.active !== false && row.plantTypeId === plantId)
  async function setStatus(type, record, active) {
    if (!isAdmin || working) return
    setWorking(true); setLoadError('')
    try { await apiRequest(`/masters/${type}/${encodeURIComponent(record.id)}/status`, { method: 'PATCH', body: { active, version: record.version } }); await reloadMasterType(type) }
    catch (error) { setLoadError(error?.payload?.error?.message || error?.message || 'Could not update this master.') }
    finally { setWorking(false) }
  }
  async function reorder(type, rows, index, direction) {
    if (!isAdmin || query || working) return
    const next = index + direction; if (next < 0 || next >= rows.length) return
    const ordered = [...rows]; [ordered[index], ordered[next]] = [ordered[next], ordered[index]]
    setWorking(true); setLoadError('')
    try { await apiRequest(`/masters/${type}/order`, { method: 'PUT', body: { orderedIds: ordered.map((row) => row.id) } }); await reloadMasterType(type) }
    catch (error) { setLoadError(error?.payload?.error?.message || error?.message || 'Could not reorder masters.') }
    finally { setWorking(false) }
  }
  async function inspectRecord(type, record) {
    if (!record?.id) return
    setInspector({ type, record, loading: true, usage: null, history: [], error: '' })
    try {
      const [usageRes, historyRes] = await Promise.all([
        apiRequest(`/masters/${encodeURIComponent(type)}/${encodeURIComponent(record.id)}/usage`),
        apiRequest(`/masters/${encodeURIComponent(type)}/${encodeURIComponent(record.id)}/history`),
      ])
      setInspector({
        type,
        record,
        loading: false,
        usage: usageRes?.data ?? usageRes ?? { count: 0, references: [] },
        history: (historyRes?.data ?? historyRes)?.history || [],
        error: '',
      })
    } catch (error) {
      setInspector((old) => ({ ...old, loading: false, error: error?.payload?.error?.message || error?.message || 'Could not load usage or history.' }))
    }
  }
  async function editRecord(kindOrType, record = null) {
    const keyMap = { plants: 'plant-types', equipment: 'equipment-types', fuels: 'fuels', departments: 'departments', designations: 'designations', employmentTypes: 'employment-types' }
    const key = keyMap[kindOrType] || kindOrType
    const definitions = parseMasterSchema(schemas[key] || '')
    const fields = record ? Object.keys(record).filter((field) => !['id','kind','organizationId','createdBy','updatedBy','createdAt','updatedAt','deletedAt','parentId','ownerId','version'].includes(field)) : definitions.map((field) => field.name)
    const initial = record
      ? Object.fromEntries(fields.map((field) => [field, field === 'specificationFields' ? JSON.stringify(record[field] || {}, null, 2) : Array.isArray(record[field]) ? record[field].join(', ') : record[field]]))
      : Object.fromEntries(fields.map((field) => [field, field === 'active' ? true : field === 'sortOrder' ? (masters[kindOrType]?.length ?? directoryRows.length) : field === 'specificationFields' ? '{}' : '']))
    setEditor({ kind: kindOrType, key, id: record?.id || '', version: record?.version || 0, fields, definitions, required: definitions.filter((field) => field.required).map((field) => field.name) }); setForm(initial); setFormError('')
    const relMap = { categoryId: '/masters/item-categories?page=1&pageSize=200', warehouseId: '/warehouses?page=1&pageSize=200', plantTypeId: '/masters/plant-types?page=1&pageSize=200', equipmentTypeId: '/masters/equipment-types?page=1&pageSize=200', leadTypeId: '/masters/lead-types?page=1&pageSize=200', defaultCapacityUnitId: '/masters/units?page=1&pageSize=200' }
    for (const f of fields) {
      if (relMap[f] && !relationOptions[f]) {
        apiRequest(relMap[f]).then((res) => setRelationOptions((old) => ({ ...old, [f]: Array.isArray(res?.data) ? res.data : [] }))).catch(() => {})
      }
    }
  }
  async function saveRecord(event) {
    event.preventDefault(); if (!editor || saving) return
    setSaving(true); setFormError('')
    try {
      const body = buildMasterSaveBody({ fields: editor.fields, required: editor.required, form })
      await apiRequest(`/masters/${editor.key}${editor.id ? `/${encodeURIComponent(editor.id)}` : ''}`, { method: editor.id ? 'PATCH' : 'POST', body: editor.id ? { ...body, version: editor.version } : body })
      setEditor(null); await reloadMasterType(editor.key); Toast?.(editor.id ? 'Master updated' : 'Master added')
    } catch (error) { setFormError(error?.payload?.error?.message || error?.message || 'Could not save this master.') }
    finally { setSaving(false) }
  }
  async function addMapping(plant, formElement) {
    const equipmentName = formElement.elements.equipmentName.value.trim()
    if (!isAdmin || !equipmentName) return
    const equipment = masters.equipment.find((row) => row.active !== false && row.name.trim().toLowerCase() === equipmentName.toLowerCase())
    if (!equipment) { setLoadError('Choose an equipment name from the suggestions.'); return }
    const equipmentTypeId = equipment.id
    if (mappingsFor(plant.id).some((row) => row.equipmentTypeId === equipmentTypeId)) { setLoadError('That equipment is already mapped to this plant type.'); return }
    setWorking(true); setLoadError('')
    try { await apiRequest('/masters/plant-equipment-mappings', { method: 'POST', body: { plantTypeId: plant.id, equipmentTypeId, active: true, sortOrder: mappingsFor(plant.id).length } }); await reloadMasterType('plant-equipment-mappings'); formElement.reset() }
    catch (error) { setLoadError(error?.payload?.error?.message || error?.message || 'Could not add mapping.') }
    finally { setWorking(false) }
  }
  async function addEquipment(event) {
    event.preventDefault(); const name = equipmentDraft.name.trim(); if (!name || !isAdmin) return
    setWorking(true); setLoadError('')
    try { await apiRequest('/masters/equipment-types', { method: 'POST', body: { code: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), name, active: true, sortOrder: masters.equipment.length, specificationFields: { group: equipmentDraft.group, typicalFuel: equipmentDraft.fuel.trim(), gasSideChange: equipmentDraft.change.trim() } } }); setEquipmentDraft((value) => ({ ...value, name: '', fuel: '', change: '' })); await reloadMasterType('equipment-types') }
    catch (error) { setLoadError(error?.payload?.error?.message || error?.message || 'Could not add equipment.') }
    finally { setWorking(false) }
  }
  function renderMasterRows(key) {
    if (loading) return <tr><td colSpan={['masters-312','masters-1083','masters-4018'].includes(key) ? 2 : key === 'masters-2185' ? 4 : 11} className="muted">Loading masters…</td></tr>
    if (key === 'masters-312' || key === 'masters-1083') {
      const plants = key === 'masters-312' ? activePlants : inactivePlants
      if (!plants.length) return <tr><td colSpan="2" className="muted">{query ? 'No plant types match your search.' : 'No plant types are available.'}</td></tr>
      return plants.map((plant) => {
        const mappings = mappingsFor(plant.id).map((mapping) => ({ mapping, equipment: byId('equipment', mapping.equipmentTypeId) })).filter((entry) => entry.equipment)
        const options = masters.equipment.filter((row) => row.active !== false && !mappings.some((entry) => entry.equipment.id === row.id))
        return <tr className="prow" key={plant.id} data-plant={plant.name}><td><b>{plant.name}</b>{isAdmin && <span className="native-master-actions"><button className="btn sm" onClick={() => editRecord('plants', plant)}>Edit</button><button className="btn sm" onClick={() => setStatus('plant-types', plant, plant.active === false)}>{plant.active === false ? 'Enable' : 'Disable'}</button><button className="btn sm" disabled={!!query} onClick={() => reorder('plant-types', masters.plants, masters.plants.findIndex((row) => row.id === plant.id), -1)}>↑</button><button className="btn sm" disabled={!!query} onClick={() => reorder('plant-types', masters.plants, masters.plants.findIndex((row) => row.id === plant.id), 1)}>↓</button></span>}</td><td><div className="mchips pc">{mappings.map(({ mapping, equipment }) => <span className="chip on mchip" key={mapping.id}>{equipment.name}{isAdmin && <button type="button" className="x" title="Remove from this plant type" onClick={() => setStatus('plant-equipment-mappings', mapping, false)}>×</button>}</span>)}{isAdmin && <form className="addeq" onSubmit={(event) => { event.preventDefault(); addMapping(plant, event.currentTarget) }}><input className="input" name="equipmentName" list={`equipment-options-${plant.id}`} aria-label={`Add equipment to ${plant.name}`} placeholder={`Add equipment to ${plant.name}`} autoComplete="off" /><datalist id={`equipment-options-${plant.id}`}>{options.map((row) => <option key={row.id} value={row.name} />)}</datalist><button className="btn sm" disabled={working}>+ Add</button></form>}</div></td></tr>
      })
    }
    if (key === 'masters-2185') return ['Steam, hot water & thermal fluid','Dryers & ovens','Furnaces & melting','Process heat & utilities'].flatMap((group) => {
      const records = masters.equipment.filter((row) => row.active !== false && matches(row) && (row.specificationFields?.group || 'Process heat & utilities') === group)
      return [<tr className="egrp" key={`${group}-group`}><td colSpan="4">{group}</td></tr>, ...records.map((record) => <tr key={record.id}><td><b>{record.name}</b></td><td>{record.specificationFields?.typicalFuel || '—'}</td><td>{record.specificationFields?.gasSideChange || '—'}</td><td className="r">{isAdmin && <span className="native-master-actions"><button className="btn sm" onClick={() => editRecord('equipment', record)}>Edit</button><button className="btn sm" disabled={!!query} onClick={() => reorder('equipment-types', masters.equipment, masters.equipment.findIndex((row) => row.id === record.id), -1)}>↑</button><button className="btn sm" disabled={!!query} onClick={() => reorder('equipment-types', masters.equipment, masters.equipment.findIndex((row) => row.id === record.id), 1)}>↓</button><button className="rmx" title="Deactivate this equipment" onClick={() => setStatus('equipment-types', record, false)}>×</button></span>}</td></tr>)]
    })
    if (key === 'masters-2675') { const fuels = masters.fuels.filter((row) => row.active !== false && matches(row)); if (!fuels.length) return <tr><td colSpan="11" className="muted">{query ? 'No fuels match your search.' : 'No fuels are configured.'}</td></tr>; return fuels.map((fuel) => { const index = masters.fuels.findIndex((row) => row.id === fuel.id), group = byId('fuelGroups', fuel.fuelGroupId), unit = byId('units', fuel.unitId), pricing = resolveFuelBenchmarkColumns(fuel, priceBasis); return <tr key={fuel.id}><td><span className={`pill ${group?.code === 'solid' ? 'cold' : 'active'}`}>{group?.name || '—'}</span></td><td><b>{fuel.name}</b></td><td>{unit?.code || unit?.name || '—'}</td><td className="r mono">{fuel.netCalorificValue ?? '—'}</td><td className="r mono">{fuel.density ?? '—'}</td><td className="r mono">{fuel.efficiencyPercent != null ? `${fuel.efficiencyPercent} %` : '—'}</td><td className="r mono">{fuel.lpgConversionFactor ?? '—'}</td><td className="r mono">{pricing.benchmarkPrice ?? '—'}</td><td className="r mono">{pricing.adderPerUnit ?? '—'}</td><td className="r mono">{fuel.co2Factor ?? '—'}</td><td className="native-master-actions">{pricing.basisLabel || '—'} {isAdmin && <><button className="btn sm" onClick={() => editRecord('fuels', fuel)}>Edit</button><button className="btn sm" onClick={() => inspectRecord('fuels', fuel)}>Usage</button><button className="btn sm" disabled={!!query} onClick={() => reorder('fuels', masters.fuels, index, -1)}>↑</button><button className="btn sm" disabled={!!query} onClick={() => reorder('fuels', masters.fuels, index, 1)}>↓</button><button className="btn sm" onClick={() => setStatus('fuels', fuel, false)}>Disable</button></>}</td></tr> }) }
    if (key === 'masters-4018') { const equipmentRows = masters.equipment.filter((row) => row.active !== false && matches(row)); if (!equipmentRows.length) return <tr><td colSpan="2" className="muted">{query ? 'No equipment matches your search.' : 'No equipment is configured.'}</td></tr>; return equipmentRows.map((equipment) => { const names = masters.mappings.filter((mapping) => mapping.active !== false && mapping.equipmentTypeId === equipment.id).map((mapping) => byId('plants', mapping.plantTypeId)?.name).filter(Boolean); return <tr key={equipment.id}><td><span className="chip on">{equipment.name}</span></td><td>{names.join(' · ') || '—'}</td></tr> }) }
    if (key === 'masters-departments') {
      const rows = masters.departments.filter((row) => matches(row))
      if (!rows.length) return <tr><td colSpan="4" className="muted">{query ? 'No departments match your search.' : 'No departments are configured yet.'}</td></tr>
      return rows.map((row) => {
        const index = masters.departments.findIndex((item) => item.id === row.id)
        return <tr key={row.id}><td className="mono">{row.code || '—'}</td><td><b>{row.name}</b></td><td><span className={`pill ${row.active === false ? 'cold' : 'active'}`}>{row.active === false ? 'Inactive' : 'Active'}</span></td><td className="r">{isAdmin && <span className="native-master-actions"><button className="btn sm" onClick={() => editRecord('departments', row)}>Edit</button><button className="btn sm" disabled={!!query} onClick={() => reorder('departments', masters.departments, index, -1)}>↑</button><button className="btn sm" disabled={!!query} onClick={() => reorder('departments', masters.departments, index, 1)}>↓</button><button className="btn sm" onClick={() => setStatus('departments', row, row.active === false)}>{row.active === false ? 'Enable' : 'Disable'}</button></span>}</td></tr>
      })
    }
    if (key === 'masters-designations') {
      const rows = masters.designations.filter((row) => matches(row))
      if (!rows.length) return <tr><td colSpan="5" className="muted">{query ? 'No designations match your search.' : 'No designations are configured yet.'}</td></tr>
      return rows.map((row) => {
        const index = masters.designations.findIndex((item) => item.id === row.id)
        const dept = byId('departments', row.departmentId)
        return <tr key={row.id}><td className="mono">{row.code || '—'}</td><td><b>{row.name}</b></td><td>{dept?.name || 'All / Unassigned'}</td><td><span className={`pill ${row.active === false ? 'cold' : 'active'}`}>{row.active === false ? 'Inactive' : 'Active'}</span></td><td className="r">{isAdmin && <span className="native-master-actions"><button className="btn sm" onClick={() => editRecord('designations', row)}>Edit</button><button className="btn sm" disabled={!!query} onClick={() => reorder('designations', masters.designations, index, -1)}>↑</button><button className="btn sm" disabled={!!query} onClick={() => reorder('designations', masters.designations, index, 1)}>↓</button><button className="btn sm" onClick={() => setStatus('designations', row, row.active === false)}>{row.active === false ? 'Enable' : 'Disable'}</button></span>}</td></tr>
      })
    }
    if (key === 'masters-employment-types') {
      const rows = masters.employmentTypes.filter((row) => matches(row))
      if (!rows.length) return <tr><td colSpan="4" className="muted">{query ? 'No employment types match your search.' : 'No employment types are configured yet.'}</td></tr>
      return rows.map((row) => {
        const index = masters.employmentTypes.findIndex((item) => item.id === row.id)
        return <tr key={row.id}><td className="mono">{row.code || '—'}</td><td><b>{row.name}</b></td><td><span className={`pill ${row.active === false ? 'cold' : 'active'}`}>{row.active === false ? 'Inactive' : 'Active'}</span></td><td className="r">{isAdmin && <span className="native-master-actions"><button className="btn sm" onClick={() => editRecord('employmentTypes', row)}>Edit</button><button className="btn sm" disabled={!!query} onClick={() => reorder('employment-types', masters.employmentTypes, index, -1)}>↑</button><button className="btn sm" disabled={!!query} onClick={() => reorder('employment-types', masters.employmentTypes, index, 1)}>↓</button><button className="btn sm" onClick={() => setStatus('employment-types', row, row.active === false)}>{row.active === false ? 'Enable' : 'Disable'}</button></span>}</td></tr>
      })
    }
    return null
  }
  return (
    <div className="native-document native-outer" data-native-screen="masters">
      <section
        className={ui.className("masters-1", "mockup-section active")}
        id={"masters"}
        data-native-key="masters-1"
      >
        <div className={ui.className("masters-2", "app-shell")} data-native-key="masters-2">
          <aside className={ui.className("masters-3", "app-side")} data-native-key="masters-3">
            {ui.text("masters-4", "\n  ")}
            <a
              className={ui.className("masters-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="masters-5"
              onClick={(event) => ui.activate("masters-5", event)}
            >
              <span
                className={ui.className("masters-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="masters-6"
                onClick={(event) => ui.activate("masters-6", event)}
              ></span>
            </a>
            {ui.text("masters-7", "\n  ")}
            <nav className={ui.className("masters-8", "app-nav")} data-native-key="masters-8">
              {ui.text("masters-9", "\n    ")}
              <div className={ui.className("masters-10", "nav-group")} data-native-key="masters-10">
                <a
                  className={ui.className("masters-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="masters-11"
                  onClick={(event) => ui.activate("masters-11", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="masters-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="masters-14"></path>
                  </svg>
                  {ui.text("masters-15", "Today ")}
                  <span
                    className={ui.className("masters-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-16"
                  >
                    {ui.text("masters-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="masters-18"
                  onClick={(event) => ui.activate("masters-18", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="masters-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="masters-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="masters-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="masters-23"></rect>
                  </svg>
                  {ui.text("masters-24", "Dashboard ")}
                  <span
                    className={ui.className("masters-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-25"
                  >
                    {ui.text("masters-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="masters-27"
                  onClick={(event) => ui.activate("masters-27", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="masters-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="masters-30"></path>
                  </svg>
                  {ui.text("masters-31", "Tasks")}
                  <span
                    className={ui.className("masters-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="masters-32"
                    onClick={(event) => ui.activate("masters-32", event)}
                  >
                    {ui.text("masters-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="masters-34"
                  onClick={(event) => ui.activate("masters-34", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="masters-36"></path>
                  </svg>
                  {ui.text("masters-37", "Leads")}
                  <span
                    className={ui.className("masters-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="masters-38"
                    onClick={(event) => ui.activate("masters-38", event)}
                  >
                    {ui.text("masters-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="masters-40"
                  onClick={(event) => ui.activate("masters-40", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="masters-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="masters-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="masters-44"></circle>
                  </svg>
                  {ui.text("masters-45", "Vendors")}
                  <span
                    className={ui.className("masters-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="masters-46"
                    onClick={(event) => ui.activate("masters-46", event)}
                  >
                    {ui.text("masters-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="masters-48"
                  onClick={(event) => ui.activate("masters-48", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="masters-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="masters-51"></path>
                  </svg>
                  {ui.text("masters-52", "Inventory ")}
                  <span
                    className={ui.className("masters-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-53"
                  >
                    {ui.text("masters-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="masters-55"
                  onClick={(event) => ui.activate("masters-55", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="masters-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="masters-58"></path>
                  </svg>
                  {ui.text("masters-59", "People ")}
                  <span
                    className={ui.className("masters-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-60"
                  >
                    {ui.text("masters-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="masters-62"
                  onClick={(event) => ui.activate("masters-62", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="masters-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="masters-65"></path>
                  </svg>
                  {ui.text("masters-66", "Leave ")}
                  <span
                    className={ui.className("masters-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-67"
                  >
                    {ui.text("masters-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="masters-69"
                  onClick={(event) => ui.activate("masters-69", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="masters-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="masters-72"
                    ></path>
                  </svg>
                  {ui.text("masters-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("masters-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="masters-74"
                  onClick={(event) => ui.activate("masters-74", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="masters-76"
                    ></path>
                  </svg>
                  {ui.text("masters-77", "Announcements ")}
                  <span
                    className={ui.className("masters-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-78"
                  >
                    {ui.text("masters-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="masters-80"
                  onClick={(event) => ui.activate("masters-80", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="masters-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="masters-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="masters-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="masters-85"></rect>
                  </svg>
                  {ui.text("masters-86", "Reports")}
                </a>
              </div>
              {ui.text("masters-87", "\n    ")}
              <div className={ui.className("masters-88", "nav-group")} data-native-key="masters-88">
                <h6 data-native-key="masters-89">{ui.text("masters-90", "Admin")}</h6>
                <a
                  className={ui.className("masters-91", "nav-item active")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="masters-91"
                  onClick={(event) => ui.activate("masters-91", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="masters-93"
                    ></path>
                  </svg>
                  {ui.text("masters-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("masters-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="masters-95"
                  onClick={(event) => ui.activate("masters-95", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="masters-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="masters-98"
                    ></path>
                  </svg>
                  {ui.text("masters-99", "Masters")}
                  <span
                    className={ui.className("masters-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="masters-100"
                  >
                    {ui.text("masters-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="masters-102"
                  onClick={(event) => ui.activate("masters-102", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="masters-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="masters-105"></path>
                  </svg>
                  {ui.text("masters-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("masters-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="masters-107"
                  onClick={(event) => ui.activate("masters-107", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="masters-109"
                    ></path>
                  </svg>
                  {ui.text("masters-110", "Offices")}
                </a>
                <a
                  className={ui.className("masters-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="masters-111"
                  onClick={(event) => ui.activate("masters-111", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="masters-113"></path>
                  </svg>
                  {ui.text("masters-114", "System activity ")}
                  <span
                    className={ui.className("masters-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-115"
                  >
                    {ui.text("masters-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="masters-117"
                  onClick={(event) => ui.activate("masters-117", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="masters-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="masters-120"></path>
                  </svg>
                  {ui.text("masters-121", "Reporting timings ")}
                  <span
                    className={ui.className("masters-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-122"
                  >
                    {ui.text("masters-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("masters-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="masters-124"
                  onClick={(event) => ui.activate("masters-124", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="masters-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="masters-127"
                    ></path>
                  </svg>
                  {ui.text("masters-128", "Settings")}
                </a>
                <a
                  className={ui.className("masters-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="masters-129"
                  onClick={(event) => ui.activate("masters-129", event)}
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    aria-hidden={"true"}
                    data-native-key="masters-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="masters-131"
                    ></path>
                  </svg>
                  {ui.text("masters-132", "Trash ")}
                  <span
                    className={ui.className("masters-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="masters-133"
                  >
                    {ui.text("masters-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("masters-135", "\n  ")}
            </nav>
            {ui.text("masters-136", "\n  ")}
            <div
              className={ui.className("masters-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="masters-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("masters-138", "avatar")} data-native-key="masters-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="masters-140">
                <div className={ui.className("masters-141", "ws-name")} data-native-key="masters-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("masters-143", "ws-meta")} data-native-key="masters-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("masters-145", "\n")}
          </aside>
          <div className={ui.className("masters-146", "app-main")} data-native-key="masters-146">
            <div className={ui.className("masters-147", "topbar")} data-native-key="masters-147">
              <div data-native-key="masters-148">
                <div className={ui.className("masters-149", "crumb")} data-native-key="masters-149">
                  <a
                    href={"#priority"}
                    className={ui.className("masters-150", "v7cl")}
                    data-native-key="masters-150"
                    onClick={(event) => ui.activate("masters-150", event)}
                  >
                    {ui.text("masters-151", "Admin")}
                  </a>
                  {ui.text("masters-152", " ")}
                  <i className={ui.className("masters-153", "v7cs")} data-native-key="masters-153">
                    {ui.text("masters-154", "›")}
                  </i>
                  {ui.text("masters-155", " ")}
                  <a
                    href={"#masters"}
                    className={ui.className("masters-156", "v7cl")}
                    data-native-key="masters-156"
                    onClick={(event) => ui.activate("masters-156", event)}
                  >
                    {ui.text("masters-157", "Masters")}
                  </a>
                  {ui.text("masters-158", " ")}
                  <i className={ui.className("masters-159", "v7cs")} data-native-key="masters-159">
                    {ui.text("masters-160", "›")}
                  </i>
                  {ui.text("masters-161", " ")}
                  <b data-native-key="masters-162">
                    {ui.text("masters-163", "Plant types · Equipment · Fuels")}
                  </b>
                </div>
                <h1 data-native-key="masters-164">{ui.heading("masters-165", "Masters")}</h1>
              </div>
              <span
                className={ui.className("masters-166", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="masters-166"
              >
                {ui.text("masters-167", "Seed data")}
              </span>
              <div
                className={ui.className("masters-168", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="masters-168"
                onClick={(event) => ui.activate("masters-168", event)}
              >
                <svg
                  width={"16"}
                  height={"16"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="masters-169"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="masters-170"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="masters-171"></path>
                </svg>
                <input className="native-master-search" aria-label="Search masters" placeholder="Search plant types, equipment, fuels…" value={search} onChange={(event) => setSearch(event.target.value)} />
                <kbd data-native-key="masters-173">{ui.text("masters-174", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("masters-175", "\n")}
            <div className={ui.className("masters-176", "content")} data-native-key="masters-176">
              {loadError && <div className="native-error" role="alert">{loadError}<button className="btn sm" onClick={loadMasters}>Retry</button></div>}
              <div
                className={ui.className("masters-177", "card v10q-card v11box")}
                id={"v10approvals"}
                data-native-key="masters-177"
              >
                <h3
                  className={ui.className("masters-178", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-178"
                  onClick={(event) => ui.fold("masters-178", event)}
                >
                  {ui.text("masters-179", "New item approvals ")}
                  <small data-native-key="masters-180">
                    {ui.text("masters-181", "2 waiting · reviewing as Rajender Reddy · Admin")}
                  </small>
                  <span className={ui.className("masters-182", "v10h-r")} data-native-key="masters-182">
                    <button
                      type={"button"}
                      className={ui.className("masters-183", "btn sm v10admnew")}
                      data-native-key="masters-183"
                      onClick={(event) => ui.activate("masters-183", event)}
                    >
                      {ui.text("masters-184", "+ Create item (goes live now)")}
                    </button>
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-185", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-185"
                    onClick={(event) => ui.activate("masters-185", event)}
                  ></button>
                </h3>
                <p className={ui.className("masters-186", "muted v10lead")} data-native-key="masters-186">
                  {ui.text(
                    "masters-187",
                    "Items submitted from Items & Services or while creating a quotation. Review, edit if needed, then approve — the item joins the master for everyone — or reject with a reason the submitter sees.",
                  )}
                </p>
                <div
                  className={ui.className("masters-188", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-188"
                >
                  <table className={ui.className("masters-189", "v10t")} data-native-key="masters-189">
                    <thead data-native-key="masters-190">
                      <tr
                        data-native-key="masters-191"
                        onClick={(event) => ui.activate("masters-191", event)}
                      >
                        <th
                          className={ui.className("masters-192", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Item"}
                          aria-sort={"none"}
                          data-native-key="masters-192"
                          onClick={(event) => ui.activate("masters-192", event)}
                        >
                          {ui.text("masters-193", "Item")}
                        </th>
                        <th
                          className={ui.className("masters-194", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Category › sub-category"}
                          aria-sort={"none"}
                          data-native-key="masters-194"
                          onClick={(event) => ui.activate("masters-194", event)}
                        >
                          {ui.text("masters-195", "Category › sub-category")}
                        </th>
                        <th
                          className={ui.className("masters-196", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Cost"}
                          aria-sort={"none"}
                          data-native-key="masters-196"
                          onClick={(event) => ui.activate("masters-196", event)}
                        >
                          {ui.text("masters-197", "Cost")}
                        </th>
                        <th
                          className={ui.className("masters-198", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Selling"}
                          aria-sort={"none"}
                          data-native-key="masters-198"
                          onClick={(event) => ui.activate("masters-198", event)}
                        >
                          {ui.text("masters-199", "Selling")}
                        </th>
                        <th
                          className={ui.className("masters-200", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Tax · unit"}
                          aria-sort={"none"}
                          data-native-key="masters-200"
                          onClick={(event) => ui.activate("masters-200", event)}
                        >
                          {ui.text("masters-201", "Tax · unit")}
                        </th>
                        <th
                          className={ui.className("masters-202", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Submitted"}
                          aria-sort={"none"}
                          data-native-key="masters-202"
                          onClick={(event) => ui.activate("masters-202", event)}
                        >
                          {ui.text("masters-203", "Submitted")}
                        </th>
                        <th
                          className={ui.className("masters-204", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Used in quotes"}
                          aria-sort={"none"}
                          data-native-key="masters-204"
                          onClick={(event) => ui.activate("masters-204", event)}
                        >
                          {ui.text("masters-205", "Used in quotes")}
                        </th>
                        <th
                          data-native-key="masters-206"
                          onClick={(event) => ui.activate("masters-206", event)}
                        ></th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-207">
                      {ui.rows(
                        "masters-207",
                        <>
                          {ui.visible("masters-208") && (
                            <tr
                              data-v10id={"NI-0007"}
                              data-native-key="masters-208"
                              onClick={(event) => ui.activate("masters-208", event)}
                            >
                              <td data-native-key="masters-209">
                                <b data-native-key="masters-210">
                                  {ui.text(
                                    "masters-211",
                                    "LPG rubber hose 8 mm ID, 1.5 m with clamps (IS 9573)",
                                  )}
                                </b>
                                <span
                                  className={ui.className("masters-212", "sub mono")}
                                  data-native-key="masters-212"
                                >
                                  {ui.text("masters-213", "NI-0007 · 📎 1")}
                                </span>
                              </td>
                              <td data-native-key="masters-214">
                                {ui.text("masters-215", "Cylinders & LPG")}
                                <span
                                  className={ui.className("masters-216", "sub")}
                                  data-native-key="masters-216"
                                >
                                  {ui.text("masters-217", "Hoses, adaptors & pipes")}
                                </span>
                              </td>
                              <td
                                className={ui.className("masters-218", "r mono")}
                                data-native-key="masters-218"
                              >
                                {ui.text("masters-219", "₹410.00")}
                              </td>
                              <td
                                className={ui.className("masters-220", "r mono")}
                                data-native-key="masters-220"
                              >
                                {ui.text("masters-221", "₹520.00")}
                              </td>
                              <td data-native-key="masters-222">
                                {ui.text("masters-223", "HSN ")}
                                <span
                                  className={ui.className("masters-224", "mono")}
                                  data-native-key="masters-224"
                                >
                                  {ui.text("masters-225", "40093100")}
                                </span>
                                <span
                                  className={ui.className("masters-226", "sub")}
                                  data-native-key="masters-226"
                                >
                                  {ui.text("masters-227", "GST 18 % · No. · 10 per pack")}
                                </span>
                              </td>
                              <td data-native-key="masters-228">
                                {ui.text("masters-229", "Ravi Kumar")}
                                <span
                                  className={ui.className("masters-230", "sub")}
                                  data-native-key="masters-230"
                                >
                                  {ui.text("masters-231", "02 Dec, 16:40")}
                                </span>
                              </td>
                              <td data-native-key="masters-232">
                                <span
                                  className={ui.className("masters-233", "muted")}
                                  data-native-key="masters-233"
                                >
                                  {ui.text("masters-234", "—")}
                                </span>
                              </td>
                              <td
                                className={ui.className("masters-235", "nowrap")}
                                data-native-key="masters-235"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-236", "btn sm primary")}
                                  data-v10rev={"NI-0007"}
                                  data-native-key="masters-236"
                                  onClick={(event) => ui.activate("masters-236", event)}
                                >
                                  {ui.text("masters-237", "Review")}
                                </button>
                              </td>
                            </tr>
                          )}
                          {ui.visible("masters-238") && (
                            <tr
                              data-v10id={"NI-0008"}
                              data-native-key="masters-238"
                              onClick={(event) => ui.activate("masters-238", event)}
                            >
                              <td data-native-key="masters-239">
                                <b data-native-key="masters-240">
                                  {ui.text("masters-241", "Gas filter Madas FM25 (DN25, 6 bar, 50 µ)")}
                                </b>
                                <span
                                  className={ui.className("masters-242", "sub mono")}
                                  data-native-key="masters-242"
                                >
                                  {ui.text("masters-243", "NI-0008 · 📎 1")}
                                </span>
                              </td>
                              <td data-native-key="masters-244">
                                {ui.text("masters-245", "Filters & strainers")}
                                <span
                                  className={ui.className("masters-246", "sub")}
                                  data-native-key="masters-246"
                                >
                                  {ui.text("masters-247", "Gas filters & filter elements")}
                                </span>
                              </td>
                              <td
                                className={ui.className("masters-248", "r mono")}
                                data-native-key="masters-248"
                              >
                                {ui.text("masters-249", "₹4,150.00")}
                              </td>
                              <td
                                className={ui.className("masters-250", "r mono")}
                                data-native-key="masters-250"
                              >
                                {ui.text("masters-251", "₹4,980.00")}
                              </td>
                              <td data-native-key="masters-252">
                                {ui.text("masters-253", "HSN ")}
                                <span
                                  className={ui.className("masters-254", "mono")}
                                  data-native-key="masters-254"
                                >
                                  {ui.text("masters-255", "84213990")}
                                </span>
                                <span
                                  className={ui.className("masters-256", "sub")}
                                  data-native-key="masters-256"
                                >
                                  {ui.text("masters-257", "GST 18 % · No.")}
                                </span>
                              </td>
                              <td data-native-key="masters-258">
                                {ui.text("masters-259", "Sneha Verma")}
                                <span
                                  className={ui.className("masters-260", "sub")}
                                  data-native-key="masters-260"
                                >
                                  {ui.text("masters-261", "03 Dec, 11:15 · from a quotation")}
                                </span>
                              </td>
                              <td data-native-key="masters-262">
                                {ui.text("masters-263", "Gas-train dealer – Madas (Mumbai) · ₹4,150.00")}
                              </td>
                              <td
                                className={ui.className("masters-264", "nowrap")}
                                data-native-key="masters-264"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("masters-265", "btn sm primary")}
                                  data-v10rev={"NI-0008"}
                                  data-native-key="masters-265"
                                  onClick={(event) => ui.activate("masters-265", event)}
                                >
                                  {ui.text("masters-266", "Review")}
                                </button>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                <details className={ui.className("masters-267", "v10hist")} data-native-key="masters-267">
                  <summary data-native-key="masters-268">{ui.text("masters-269", "Decided · 2")}</summary>
                  {ui.itemApprovalHistoryRows()}
                </details>
              </div>
              {ui.text("masters-292", "\n  ")}
              <div className={ui.className("masters-293", "card v11box")} data-native-key="masters-293">
                <h3
                  className={ui.className("masters-294", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-294"
                  onClick={(event) => ui.fold("masters-294", event)}
                >
                  {ui.text("masters-295", "Plant type → main equipment ")}
                  <small data-native-key="masters-296">
                    {activePlants.length} plant types + Other
                  </small>
                  {isAdmin && <button type="button" className="btn sm" onClick={(event) => { event.stopPropagation(); editRecord('plants') }}>+ Add plant type</button>}
                  <span className={ui.className("masters-298", "mk")} data-native-key="masters-298">
                    {ui.text("masters-299", "1")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-300", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-300"
                    onClick={(event) => ui.activate("masters-300", event)}
                  ></button>
                </h3>
                {ui.text("masters-301", "\n    ")}
                <div
                  className={ui.className("masters-302", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-302"
                >
                  <table style={{ minWidth: "0", fontSize: "12.5px" }} data-native-key="masters-303">
                    <thead data-native-key="masters-304">
                      <tr
                        data-native-key="masters-305"
                        onClick={(event) => ui.activate("masters-305", event)}
                      >
                        <th
                          style={{ width: "30%" }}
                          className={ui.className("masters-306", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Plant type (industry)"}
                          aria-sort={"none"}
                          data-native-key="masters-306"
                          onClick={(event) => ui.activate("masters-306", event)}
                        >
                          {ui.text("masters-307", "Plant type (industry)")}
                        </th>
                        <th
                          className={ui.className("masters-308", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Main equipment to change for LPG2"}
                          aria-sort={"none"}
                          data-native-key="masters-308"
                          onClick={(event) => ui.activate("masters-308", event)}
                        >
                          {ui.text("masters-309", "Main equipment to change for LPG")}
                          <span className={ui.className("masters-310", "mk")} data-native-key="masters-310">
                            {ui.text("masters-311", "2")}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-312">
                      {renderMasterRows("masters-312")}
                    </tbody>
                  </table>
                </div>
                {ui.text("masters-1064", "\n  ")}
              </div>
              {ui.text("masters-1065", "\n  ")}
              <div className={ui.className("masters-1066", "card v11box")} data-native-key="masters-1066">
                <h3
                  className={ui.className("masters-1067", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-1067"
                  onClick={(event) => ui.fold("masters-1067", event)}
                >
                  {ui.text("masters-1068", "More plant types ")}
                  <small data-native-key="masters-1069">
                    {inactivePlants.length} extended — Admin can enable
                  </small>
                  <span className={ui.className("masters-1071", "mk")} data-native-key="masters-1071">
                    {ui.text("masters-1072", "3")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-1073", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-1073"
                    onClick={(event) => ui.activate("masters-1073", event)}
                  ></button>
                </h3>
                {ui.text("masters-1074", "\n    ")}
                <div
                  className={ui.className("masters-1075", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-1075"
                >
                  <table style={{ minWidth: "0", fontSize: "12px" }} data-native-key="masters-1076">
                    <thead data-native-key="masters-1077">
                      <tr
                        data-native-key="masters-1078"
                        onClick={(event) => ui.activate("masters-1078", event)}
                      >
                        <th
                          style={{ width: "30%" }}
                          className={ui.className("masters-1079", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Plant type"}
                          aria-sort={"none"}
                          data-native-key="masters-1079"
                          onClick={(event) => ui.activate("masters-1079", event)}
                        >
                          {ui.text("masters-1080", "Plant type")}
                        </th>
                        <th
                          className={ui.className("masters-1081", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Main equipment to change for LPG"}
                          aria-sort={"none"}
                          data-native-key="masters-1081"
                          onClick={(event) => ui.activate("masters-1081", event)}
                        >
                          {ui.text("masters-1082", "Main equipment to change for LPG")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-1083">
                      {renderMasterRows("masters-1083")}
                    </tbody>
                  </table>
                </div>
                {ui.text("masters-2146", "\n  ")}
              </div>
              {ui.text("masters-2147", "\n  ")}
              <div className={ui.className("masters-2148", "card v11box")} data-native-key="masters-2148">
                <h3
                  className={ui.className("masters-2149", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-2149"
                  onClick={(event) => ui.fold("masters-2149", event)}
                >
                  {ui.text(
                    "masters-2150",
                    "Equipment master — liquid-fuel-fired equipment converted to gas ",
                  )}
                  <small data-native-key="masters-2151">{masters.equipment.filter((row) => row.active !== false).length} items + Other</small>
                  <span className={ui.className("masters-2153", "mk")} data-native-key="masters-2153">
                    {ui.text("masters-2154", "4")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-2155", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-2155"
                    onClick={(event) => ui.activate("masters-2155", event)}
                  ></button>
                </h3>
                {ui.text("masters-2156", "\n    ")}
                {isAdmin && <div className={ui.className("masters-2157", "eqnew")} data-native-key="masters-2157">
                  <b data-native-key="masters-2158">{ui.text("masters-2159", "Add equipment")}</b>
                  <select
                    className={ui.className("masters-2160", "select")}
                    id={"mGrp"}
                    data-native-key="masters-2160"
                    value={equipmentDraft.group}
                    onChange={(event) => setEquipmentDraft((current) => ({ ...current, group: event.target.value }))}
                  >
                    <option data-native-key="masters-2161">
                      {ui.text("masters-2162", "Steam, hot water & thermal fluid")}
                    </option>
                    <option data-native-key="masters-2163">
                      {ui.text("masters-2164", "Dryers & ovens")}
                    </option>
                    <option data-native-key="masters-2165">
                      {ui.text("masters-2166", "Furnaces & melting")}
                    </option>
                    <option data-native-key="masters-2167">
                      {ui.text("masters-2168", "Process heat & utilities")}
                    </option>
                  </select>
                  <input
                    className={ui.className("masters-2169", "input")}
                    id={"mName"}
                    placeholder={"Equipment name, e.g. Rotary calciner"}
                    data-native-key="masters-2169"
                    value={equipmentDraft.name}
                    onChange={(event) => setEquipmentDraft((current) => ({ ...current, name: event.target.value }))}
                  />
                  <input
                    className={ui.className("masters-2170", "input")}
                    id={"mFuel"}
                    placeholder={"Today's fuel, e.g. FO · LDO"}
                    data-native-key="masters-2170"
                    value={equipmentDraft.fuel}
                    onChange={(event) => setEquipmentDraft((current) => ({ ...current, fuel: event.target.value }))}
                  />
                  <input
                    className={ui.className("masters-2171", "input")}
                    id={"mChg"}
                    placeholder={"Gas-side change, e.g. Gas burner + gas train"}
                    data-native-key="masters-2171"
                    value={equipmentDraft.change}
                    onChange={(event) => setEquipmentDraft((current) => ({ ...current, change: event.target.value }))}
                  />
                  <button
                    type={"submit"}
                    className={ui.className("masters-2172", "btn primary sm")}
                    id={"mAddEq"}
                    data-native-key="masters-2172"
                    onClick={addEquipment}
                  >
                    {ui.text("masters-2173", "+ Add equipment")}
                  </button>
                </div>}
                <div
                  className={ui.className("masters-2174", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-2174"
                >
                  <table style={{ minWidth: "900px", fontSize: "12px" }} data-native-key="masters-2175">
                    <thead data-native-key="masters-2176">
                      <tr
                        data-native-key="masters-2177"
                        onClick={(event) => ui.activate("masters-2177", event)}
                      >
                        <th
                          style={{ width: "34%" }}
                          className={ui.className("masters-2178", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Equipment"}
                          aria-sort={"none"}
                          data-native-key="masters-2178"
                          onClick={(event) => ui.activate("masters-2178", event)}
                        >
                          {ui.text("masters-2179", "Equipment")}
                        </th>
                        <th
                          className={ui.className("masters-2180", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Today's fuel (typical)"}
                          aria-sort={"none"}
                          data-native-key="masters-2180"
                          onClick={(event) => ui.activate("masters-2180", event)}
                        >
                          {ui.text("masters-2181", "Today's fuel (typical)")}
                        </th>
                        <th
                          className={ui.className("masters-2182", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Gas-side change Clear Energy installs"}
                          aria-sort={"none"}
                          data-native-key="masters-2182"
                          onClick={(event) => ui.activate("masters-2182", event)}
                        >
                          {ui.text("masters-2183", "Gas-side change Clear Energy installs")}
                        </th>
                        <th
                          style={{ width: "40px" }}
                          data-native-key="masters-2184"
                          onClick={(event) => ui.activate("masters-2184", event)}
                        ></th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-2185">
                      {renderMasterRows("masters-2185")}
                    </tbody>
                  </table>
                </div>
                {masters.equipment.some((record) => record.active === false) && <details className="v10hist"><summary>Inactive equipment · {masters.equipment.filter((record) => record.active === false).length}</summary>{masters.equipment.filter((record) => record.active === false).map((record) => <div className="v10row" key={record.id}><b>{record.name}</b>{isAdmin && <button className="btn sm" onClick={() => setStatus('equipment-types', record, true)}>Enable</button>}</div>)}</details>}
                {ui.text("masters-2638", "\n  ")}
              </div>
              {ui.text("masters-2639", "\n  ")}
              <div className={ui.className("masters-2640", "card v11box")} data-native-key="masters-2640">
                <h3
                  className={ui.className("masters-2641", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-2641"
                  onClick={(event) => ui.fold("masters-2641", event)}
                >
                  {ui.text("masters-2642", "Fuel master ")}
                  <small data-native-key="masters-2643">
                    {masters.fuels.filter((fuel) => fuel.active !== false).length} fuels · {masters.fuels.filter((fuel) => fuel.active !== false && fuel.netCalorificValue != null).length} with an estimate
                  </small>
                  {isAdmin && <button type="button" className="btn sm" onClick={(event) => { event.stopPropagation(); editRecord('fuels') }}>+ Add fuel</button>}
                  <span className={ui.className("masters-2645", "mk")} data-native-key="masters-2645">
                    {ui.text("masters-2646", "5")}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("masters-2647", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-2647"
                    onClick={(event) => ui.activate("masters-2647", event)}
                  ></button>
                </h3>
                {ui.text("masters-2648", "\n    ")}
                <div
                  className={ui.className("masters-2649", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-2649"
                >
                  <table style={{ minWidth: "1100px", fontSize: "12px" }} data-native-key="masters-2650">
                    <thead data-native-key="masters-2651">
                      <tr
                        data-native-key="masters-2652"
                        onClick={(event) => ui.activate("masters-2652", event)}
                      >
                        <th
                          className={ui.className("masters-2653", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Group"}
                          aria-sort={"none"}
                          data-native-key="masters-2653"
                          onClick={(event) => ui.activate("masters-2653", event)}
                        >
                          {ui.text("masters-2654", "Group")}
                        </th>
                        <th
                          className={ui.className("masters-2655", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Fuel"}
                          aria-sort={"none"}
                          data-native-key="masters-2655"
                          onClick={(event) => ui.activate("masters-2655", event)}
                        >
                          {ui.text("masters-2656", "Fuel")}
                        </th>
                        <th
                          className={ui.className("masters-2657", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2657"
                          onClick={(event) => ui.activate("masters-2657", event)}
                        >
                          {ui.text("masters-2658", "Unit")}
                        </th>
                        <th
                          className={ui.className("masters-2659", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by NCV kcal/kg"}
                          aria-sort={"none"}
                          data-native-key="masters-2659"
                          onClick={(event) => ui.activate("masters-2659", event)}
                        >
                          {ui.text("masters-2660", "NCV kcal/kg")}
                        </th>
                        <th
                          className={ui.className("masters-2661", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Density"}
                          aria-sort={"none"}
                          data-native-key="masters-2661"
                          onClick={(event) => ui.activate("masters-2661", event)}
                        >
                          {ui.text("masters-2662", "Density")}
                        </th>
                        <th
                          className={ui.className("masters-2663", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Comb. eff."}
                          aria-sort={"none"}
                          data-native-key="masters-2663"
                          onClick={(event) => ui.activate("masters-2663", event)}
                        >
                          {ui.text("masters-2664", "Comb. eff.")}
                        </th>
                        <th
                          className={ui.className("masters-2665", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by kg LPG / unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2665"
                          onClick={(event) => ui.activate("masters-2665", event)}
                        >
                          {ui.text("masters-2666", "kg LPG / unit")}
                        </th>
                        <th
                          className={ui.className("masters-2667", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Benchmark ₹/unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2667"
                          onClick={(event) => ui.activate("masters-2667", event)}
                        >
                          {ui.text("masters-2668", "Benchmark ₹/unit")}
                        </th>
                        <th
                          className={ui.className("masters-2669", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Adder ₹/unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2669"
                          onClick={(event) => ui.activate("masters-2669", event)}
                        >
                          {ui.text("masters-2670", "Adder ₹/unit")}
                        </th>
                        <th
                          className={ui.className("masters-2671", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by CO₂ kg/unit"}
                          aria-sort={"none"}
                          data-native-key="masters-2671"
                          onClick={(event) => ui.activate("masters-2671", event)}
                        >
                          {ui.text("masters-2672", "CO₂ kg/unit")}
                        </th>
                        <th
                          className={ui.className("masters-2673", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Basis"}
                          aria-sort={"none"}
                          data-native-key="masters-2673"
                          onClick={(event) => ui.activate("masters-2673", event)}
                        >
                          {ui.text("masters-2674", "Basis")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-2675">
                      {renderMasterRows("masters-2675")}
                    </tbody>
                  </table>
                </div>
                {masters.fuels.some((fuel) => fuel.active === false) && <details className="v10hist"><summary>Inactive fuels · {masters.fuels.filter((fuel) => fuel.active === false).length}</summary>{masters.fuels.filter((fuel) => fuel.active === false).map((fuel) => <div className="v10row" key={fuel.id}><b>{fuel.name}</b>{isAdmin && <button className="btn sm" onClick={() => setStatus('fuels', fuel, true)}>Enable</button>}</div>)}</details>}
                {ui.text("masters-3999", "\n    ")}
                <div
                  className={ui.className("masters-4000", "note")}
                  style={{ marginTop: "8px" }}
                  data-native-key="masters-4000"
                >
                  {ui.text(
                    "masters-4001",
                    "Benchmark price, price adder and basis are not part of the current fuels API, so those fields are shown as blank. The API provides the persisted fuel and conversion values shown above.",
                  )}
                </div>
                {ui.text("masters-4002", "\n  ")}
              </div>
              {ui.text("masters-4003", "\n")}
              <div
                className={ui.className("masters-4004", "card v11box")}
                style={{ marginTop: "16px" }}
                data-native-key="masters-4004"
              >
                <h3
                  className={ui.className("masters-4005", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="masters-4005"
                  onClick={(event) => ui.fold("masters-4005", event)}
                >
                  {ui.text("masters-4006", "SAAS / TEaaS — industry → equipment ")}
                  <small data-native-key="masters-4007">
                    {masters.industries.length} industries · {masters.equipment.filter((row) => row.active !== false).length} equipment types
                  </small>
                  <button
                    type={"button"}
                    className={ui.className("masters-4009", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="masters-4009"
                    onClick={(event) => ui.activate("masters-4009", event)}
                  ></button>
                </h3>
                <div
                  className={ui.className("masters-4010", "tablewrap")}
                  style={{ border: "0" }}
                  data-native-key="masters-4010"
                >
                  <table
                    className={ui.className("masters-4011", "v12grpt")}
                    style={{ minWidth: "0", fontSize: "12.5px" }}
                    data-native-key="masters-4011"
                  >
                    <thead data-native-key="masters-4012">
                      <tr
                        data-native-key="masters-4013"
                        onClick={(event) => ui.activate("masters-4013", event)}
                      >
                        <th
                          style={{ width: "34%" }}
                          className={ui.className("masters-4014", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Equipment offered on a TEaaS lead"}
                          aria-sort={"none"}
                          data-native-key="masters-4014"
                          onClick={(event) => ui.activate("masters-4014", event)}
                        >
                          {ui.text("masters-4015", "Equipment offered on a TEaaS lead")}
                        </th>
                        <th
                          className={ui.className("masters-4016", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Industries"}
                          aria-sort={"none"}
                          data-native-key="masters-4016"
                          onClick={(event) => ui.activate("masters-4016", event)}
                        >
                          {ui.text("masters-4017", "Industries")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="masters-4018">
                      {renderMasterRows("masters-4018")}
                    </tbody>
                  </table>
                </div>
                <div
                  className={ui.className("masters-4113", "note")}
                  style={{ marginTop: "8px" }}
                  data-native-key="masters-4113"
                >
                  {ui.text(
                    "masters-4114",
                    "The TEaaS lead form offers only the equipment for the lead’s industry, plus ",
                  )}
                  <b data-native-key="masters-4115">{ui.text("masters-4116", "Others")}</b>
                  {ui.text("masters-4117", " (write the name). Direct-fired industries show ")}
                  <b data-native-key="masters-4118">{ui.text("masters-4119", "Others")}</b>
                  {ui.text(
                    "masters-4120",
                    " only. Specs collected — boiler: steam kg/hr, peak, pressure, feed-water temp, condensate return; thermic fluid heater: kcal/hr, max and return oil temp; hot water / hot air generator: kcal/hr (air temp for HAG); all: hours/day, days/month, days/year.",
                  )}
                </div>
              </div>
              <div className="card v11box" style={{ marginTop: "16px" }} data-native-key="masters-departments-card">
                <h3 className="v11h" aria-expanded="true" tabIndex="0">
                  Departments <small>{masters.departments.length} configured</small>
                  {isAdmin && <button type="button" className="btn sm" style={{ marginLeft: "auto" }} onClick={() => editRecord('departments')}>+ Add department</button>}
                </h3>
                <div className="tablewrap" style={{ border: "0" }}>
                  <table className="v12grpt" style={{ minWidth: "0", fontSize: "12.5px" }}>
                    <thead>
                      <tr>
                        <th style={{ width: "20%" }}>Code</th>
                        <th>Name</th>
                        <th style={{ width: "16%" }}>Status</th>
                        <th className="r" style={{ width: "28%" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>{renderMasterRows("masters-departments")}</tbody>
                  </table>
                </div>
              </div>
              <div className="card v11box" style={{ marginTop: "16px" }} data-native-key="masters-designations-card">
                <h3 className="v11h" aria-expanded="true" tabIndex="0">
                  Designations <small>{masters.designations.length} configured</small>
                  {isAdmin && <button type="button" className="btn sm" style={{ marginLeft: "auto" }} onClick={() => editRecord('designations')}>+ Add designation</button>}
                </h3>
                <div className="tablewrap" style={{ border: "0" }}>
                  <table className="v12grpt" style={{ minWidth: "0", fontSize: "12.5px" }}>
                    <thead>
                      <tr>
                        <th style={{ width: "18%" }}>Code</th>
                        <th>Name</th>
                        <th style={{ width: "24%" }}>Department</th>
                        <th style={{ width: "14%" }}>Status</th>
                        <th className="r" style={{ width: "28%" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>{renderMasterRows("masters-designations")}</tbody>
                  </table>
                </div>
              </div>
              <div className="card v11box" style={{ marginTop: "16px" }} data-native-key="masters-employment-types-card">
                <h3 className="v11h" aria-expanded="true" tabIndex="0">
                  Employment types <small>{masters.employmentTypes.length} configured</small>
                  {isAdmin && <button type="button" className="btn sm" style={{ marginLeft: "auto" }} onClick={() => editRecord('employmentTypes')}>+ Add employment type</button>}
                </h3>
                <div className="tablewrap" style={{ border: "0" }}>
                  <table className="v12grpt" style={{ minWidth: "0", fontSize: "12.5px" }}>
                    <thead>
                      <tr>
                        <th style={{ width: "20%" }}>Code</th>
                        <th>Name</th>
                        <th style={{ width: "16%" }}>Status</th>
                        <th className="r" style={{ width: "28%" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>{renderMasterRows("masters-employment-types")}</tbody>
                  </table>
                </div>
              </div>
              <div className="card v11box" style={{ marginTop: "16px" }} data-native-key="masters-directory-card">
                <h3 className="v11h" aria-expanded="true" tabIndex="0">
                  Master Directory (All 37 Types) <small>{directoryTotal} records</small>
                  <select className="select" style={{ marginLeft: "auto", width: "220px" }} aria-label="Select master type" value={directoryType} onChange={(e) => { setDirectoryType(e.target.value); setDirectoryPage(1) }}>
                    {MASTER_TYPE_CATALOG.map((item) => <option key={item.type} value={item.type}>{item.group} · {item.label}</option>)}
                  </select>
                  <select className="select" style={{ width: "120px" }} aria-label="Filter master status" value={directoryStatus} onChange={(e) => { setDirectoryStatus(e.target.value); setDirectoryPage(1) }}>
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  {isAdmin && <button type="button" className="btn sm" onClick={() => editRecord(directoryType)}>+ Add record</button>}
                </h3>
                <div className="tablewrap" style={{ border: "0" }}>
                  <table className="v12grpt" style={{ minWidth: "0", fontSize: "12.5px" }}>
                    <thead>
                      <tr>
                        <th style={{ width: "18%" }}>Code</th>
                        <th>Name / Details</th>
                        <th style={{ width: "14%" }}>Status</th>
                        <th className="r" style={{ width: "34%" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {directoryLoading ? <tr><td colSpan="4" className="muted">Loading {directoryType}…</td></tr> : !directoryRows.length ? <tr><td colSpan="4" className="muted">No records found for {directoryType}.</td></tr> : directoryRows.map((row, idx) => (
                        <tr key={row.id}>
                          <td className="mono">{row.code || '—'}</td>
                          <td><b>{row.name || row.text || row.id}</b></td>
                          <td><span className={`pill ${row.active === false ? 'cold' : 'active'}`}>{row.active === false ? 'Inactive' : 'Active'}</span></td>
                          <td className="r">
                            <span className="native-master-actions">
                              <button type="button" className="btn sm" onClick={() => inspectRecord(directoryType, row)}>Usage & History</button>
                              {isAdmin && <>
                                <button type="button" className="btn sm" onClick={() => editRecord(directoryType, row)}>Edit</button>
                                {parseMasterSchema(schemas[directoryType] || '').some((d) => d.name === 'sortOrder') && <>
                                  <button type="button" className="btn sm" disabled={!!query || directoryPage > 1} onClick={() => reorder(directoryType, directoryRows, idx, -1)}>↑</button>
                                  <button type="button" className="btn sm" disabled={!!query || directoryPage > 1} onClick={() => reorder(directoryType, directoryRows, idx, 1)}>↓</button>
                                </>}
                                <button type="button" className="btn sm" onClick={() => setStatus(directoryType, row, row.active === false)}>{row.active === false ? 'Enable' : 'Disable'}</button>
                              </>}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {directoryTotal > 20 && (
                  <div className="toolbar" style={{ marginTop: "8px", justifyContent: "space-between" }}>
                    <span className="muted">Page {directoryPage} of {Math.max(1, Math.ceil(directoryTotal / 20))}</span>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button type="button" className="btn sm" disabled={directoryPage <= 1 || directoryLoading} onClick={() => setDirectoryPage((p) => Math.max(1, p - 1))}>Previous</button>
                      <button type="button" className="btn sm" disabled={directoryPage * 20 >= directoryTotal || directoryLoading} onClick={() => setDirectoryPage((p) => p + 1)}>Next</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {ui.text("masters-4122", "\n")}
      </section>
      {editor && <div className="native-master-modal-shade" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setEditor(null) }}><section className="native-master-modal" role="dialog" aria-modal="true" aria-labelledby="masters-editor-title"><header><h2 id="masters-editor-title">{editor.id ? `Edit ${form.name || editor.key}` : `Add ${MASTER_TYPE_CATALOG.find((m) => m.type === editor.key)?.label || editor.key}`}</h2><button type="button" className="btn" disabled={saving} onClick={() => setEditor(null)}>×</button></header><form onSubmit={saveRecord}><div className="native-master-form-grid">{editor.fields.map((field) => { const def = parseMasterSchema(schemas[editor.key] || '').find((d) => d.name === field); return <label key={field}><span>{field.replace(/([a-z])([A-Z])/g, '$1 $2')}{editor.required.includes(field) && <b> *</b>}</span>{def?.kind === 'boolean' ? <input type="checkbox" checked={form[field] === true} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.checked }))}/> : def?.kind === 'json' ? <textarea className="input" value={form[field] || '{}'} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}/> : def?.kind === 'number' ? <input className="input" type="number" step="any" value={form[field] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value === '' ? '' : event.target.value }))}/> : def?.kind === 'date' ? <input className="input" type="date" value={form[field] ? String(form[field]).slice(0, 10) : ''} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}/> : ['industryId','fuelGroupId','unitId','departmentId','categoryId','warehouseId','plantTypeId','equipmentTypeId','leadTypeId','defaultCapacityUnitId'].includes(field) ? <select className="select" value={form[field] || ''} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}><option value="">{field === 'departmentId' || field === 'leadTypeId' || field === 'defaultCapacityUnitId' ? 'All / Optional' : `Choose ${field.replace(/Id$/, '')}`}</option>{(field === 'industryId' ? masters.industries : field === 'fuelGroupId' ? masters.fuelGroups : field === 'departmentId' ? masters.departments.filter((row) => row.active !== false || row.id === form[field]) : field === 'unitId' ? masters.units : (relationOptions[field] || [])).map((row) => <option key={row.id} value={row.id}>{row.name || row.code}</option>)}</select> : <input className="input" required={editor.required.includes(field)} placeholder={def?.kind === 'array' ? 'Comma-separated codes' : ''} value={form[field] ?? ''} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}/>}</label>})}</div>{formError && <div className="native-error" role="alert">{formError}</div>}<footer><button type="button" className="btn" disabled={saving} onClick={() => setEditor(null)}>Cancel</button><button type="button" hidden /> <button className="btn primary" disabled={saving}>{saving ? 'Saving…' : editor.id ? 'Save changes' : 'Create'}</button></footer></form></section></div>}
      {inspector && <div className="native-master-modal-shade" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setInspector(null) }}><section className="native-master-modal" role="dialog" aria-modal="true"><header><h2>Usage & History · {inspector.record?.name || inspector.record?.code || inspector.type}</h2><button type="button" className="btn" onClick={() => setInspector(null)}>×</button></header>{inspector.loading ? <div className="muted" style={{ padding: "12px" }}>Loading usage & history…</div> : inspector.error ? <div className="native-error">{inspector.error}</div> : <div style={{ padding: "12px", display: "grid", gap: "12px" }}><div><b>Referenced by ({inspector.usage?.count ?? inspector.usage?.references?.length ?? 0} records):</b>{!(inspector.usage?.references?.length) ? <div className="muted">No active references found.</div> : <ul>{inspector.usage.references.slice(0, 15).map((r) => <li key={`${r.kind}-${r.id}`}>{r.kind}: {r.label || r.id}</li>)}</ul>}</div><div><b>Audit history ({inspector.history?.length || 0}):</b>{!(inspector.history?.length) ? <div className="muted">No audit history recorded yet.</div> : <ul>{inspector.history.slice(0, 15).map((h) => <li key={h.id}>{h.actionCode} {h.actorName ? `by ${h.actorName}` : ''} {h.createdAt ? `(${String(h.createdAt).slice(0, 19)})` : ''}</li>)}</ul>}</div></div>}<footer><button type="button" className="btn" onClick={() => setInspector(null)}>Close</button></footer></section></div>}
    </div>
  );
}
