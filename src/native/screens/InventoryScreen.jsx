import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { buildApiUrl } from '../../lib/apiUrl'
import { getAuthIdentity } from '../../lib/authIdentity'
import fieldActivityData from '../lib/fieldActivityData.cjs'
import AppSide from './inventory/AppSide'

const { listFromResponse } = fieldActivityData

const TYPE_LABELS = { open: 'Opening', grn: 'Receipt', issue: 'Material request', xfer: 'Transfer', adj: 'Adjustment', ret: 'Return' }
const FORM_TITLES = { issue: 'Request material', grn: 'Receive goods', xfer: 'Transfer stock', adj: 'Adjust stock' }
const FORM_ENDPOINTS = { issue: '/inventory/material-requests', grn: '/inventory/receipts', xfer: '/inventory/transfers', adj: '/inventory/adjustments' }
const TABS = [['stock', 'Stock'], ['mv', 'Movements'], ['dlv', 'Deliveries'], ['sn', 'Serial numbers']]
const ACTIONS = [['issue', '+ Request material'], ['grn', '+ Receive goods'], ['xfer', '+ Transfer'], ['adj', '+ Adjust stock']]

const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0 }
const rupees = (n) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : `₹${Math.round(n).toLocaleString('en-IN')}`)
const pillFor = (status) => {
  const s = String(status || '').toLowerCase()
  if (['posted', 'delivered'].includes(s)) return 'pill won'
  if (['pending', 'requested'].includes(s)) return 'pill hold'
  if (['rejected', 'cancelled'].includes(s)) return 'pill lost'
  return 'pill v101blue'
}
function csvCell(val) {
  const s = String(val ?? '')
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`
}
const isManager = (actor) => ['admin', 'manager'].includes(String(actor?.roleCode || '').toLowerCase())
  || (Array.isArray(actor?.modulePermissions) && actor.modulePermissions.some((p) => p?.moduleCode === 'inventory' && p.actions?.includes('approve')))

export function InventoryWorkspace({ ui, initialTab = 'stock' }) {
  const actor = getAuthIdentity()
  const manager = isManager(actor)
  const canSeeValue = manager

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [tab, setTab] = useState(initialTab)
  const [busy, setBusy] = useState(false)

  const [items, setItems] = useState([])
  const [stockAll, setStockAll] = useState([])
  const [stockByWh, setStockByWh] = useState({})
  const [reorder, setReorder] = useState([])
  const [movements, setMovements] = useState([])
  const [serials, setSerials] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [vendors, setVendors] = useState([])
  const [leads, setLeads] = useState([])
  const [categories, setCategories] = useState([])
  const [subcategories, setSubcategories] = useState([])
  const [units, setUnits] = useState([])

  const [search, setSearch] = useState('')
  const [whFilter, setWhFilter] = useState('all')
  const [catFilter, setCatFilter] = useState('all')
  const [lowOnly, setLowOnly] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [kpi, setKpi] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const [form, setForm] = useState('')
  const [fItem, setFItem] = useState('')
  const [fWh, setFWh] = useState('')
  const [fDest, setFDest] = useState('')
  const [fVendor, setFVendor] = useState('')
  const [fLead, setFLead] = useState('')
  const [fQty, setFQty] = useState('1')
  const [fCost, setFCost] = useState('')
  const [fReason, setFReason] = useState('')
  const [dispatch, setDispatch] = useState(null)
  const [dVehicle, setDVehicle] = useState('')
  const [dDriver, setDDriver] = useState('')
  const [dEway, setDEway] = useState('')
  const [selectedItemId, setSelectedItemId] = useState(null)
  const [selectedMoveId, setSelectedMoveId] = useState(null)
  const [fLines, setFLines] = useState([])
  const [retMove, setRetMove] = useState(null)
  const [retWh, setRetWh] = useState('')
  const [retQty, setRetQty] = useState('1')
  const [retReason, setRetReason] = useState('')
  const [podMove, setPodMove] = useState(null)
  const [podReceiver, setPodReceiver] = useState('')
  const [podPhone, setPodPhone] = useState('')
  const [podFile, setPodFile] = useState(null)

  const seq = useRef(0)

  const loadAll = useCallback(async () => {
    const id = ++seq.current
    setError('')
    try {
      const get = (p) => apiRequest(p).then(listFromResponse).catch(() => [])
      const [itemRows, stockRows, ledger, serialRows, whRows, venRows, leadRows, catRows, subRows, unitRows, reorderRows] = await Promise.all([
        get('/items?page=1&pageSize=200'), get('/inventory/stock'), get('/inventory/ledger?page=1&pageSize=200'), get('/inventory/serials'),
        get('/warehouses?page=1&pageSize=200'), get('/vendors?page=1&pageSize=200'), get('/leads?page=1&pageSize=200'),
        get('/masters/item-categories?page=1&pageSize=200'), get('/masters/item-subcategories?page=1&pageSize=200'), get('/masters/units?page=1&pageSize=200'),
        get('/inventory/reorder-levels?page=1&pageSize=200'),
      ])
      const perWh = await Promise.all(whRows.map((w) => get(`/inventory/stock?warehouseId=${encodeURIComponent(w.id)}`).then((rows) => [String(w.id), rows])))
      if (id !== seq.current) return
      setItems(itemRows); setStockAll(stockRows); setMovements(ledger); setSerials(serialRows); setWarehouses(whRows)
      setVendors(venRows); setLeads(leadRows); setCategories(catRows); setSubcategories(subRows); setUnits(unitRows); setReorder(reorderRows)
      setStockByWh(Object.fromEntries(perWh.map(([w, rows]) => [w, new Map(rows.map((r) => [String(r.itemId), r]))])))
      setFItem((p) => p || (itemRows[0]?.id ? String(itemRows[0].id) : ''))
      setFWh((p) => p || (whRows[0]?.id ? String(whRows[0].id) : ''))
      setFDest((p) => p || (whRows[1]?.id ? String(whRows[1].id) : ''))
    } catch (e) {
      if (id === seq.current) setError(e?.payload?.error?.message || e?.message || 'Could not load inventory.')
    } finally {
      if (id === seq.current) setLoading(false)
    }
  }, [])
  useEffect(() => { void loadAll() }, [loadAll])

  const by = (rows) => new Map(rows.map((r) => [String(r.id), r]))
  const itemsById = useMemo(() => by(items), [items])
  const whById = useMemo(() => by(warehouses), [warehouses])
  const venById = useMemo(() => by(vendors), [vendors])
  const leadById = useMemo(() => by(leads), [leads])
  const catById = useMemo(() => by(categories), [categories])
  const subById = useMemo(() => by(subcategories), [subcategories])
  const unitById = useMemo(() => by(units), [units])
  const leadName = (id) => { const l = leadById.get(String(id)); return l?.customerName || l?.companyName || l?.title || l?.name || '—' }

  const visibleWarehouses = useMemo(() => (whFilter === 'all' ? warehouses : warehouses.filter((w) => String(w.id) === whFilter)), [warehouses, whFilter])

  const rows = useMemo(() => {
    const totals = new Map(stockAll.map((r) => [String(r.itemId), r]))
    return items.map((item) => {
      const id = String(item.id)
      const t = totals.get(id) || {}
      const perWh = visibleWarehouses.map((w) => num(stockByWh[String(w.id)]?.get(id)?.onHand))
      const onHand = perWh.reduce((a, b) => a + b, 0)
      const whEntry = whFilter !== 'all' ? stockByWh[whFilter]?.get(id) : null
      const reorderAt = reorder.filter((r) => String(r.itemId) === id && (whFilter === 'all' || String(r.warehouseId) === whFilter)).reduce((a, r) => a + num(r.minimumQuantity ?? r.reorderLevel ?? r.level ?? r.minimum), 0)
      const avg = num(t.averageCost)
      const reserved = whEntry ? num(whEntry.reserved) : num(t.reserved)
      const inTransit = whEntry ? num(whEntry.inTransit) : num(t.inTransit)
      return {
        id, item, perWh, onHand, reserved, inTransit, available: onHand - reserved, reorderAt, avg, value: onHand * avg,
        category: catById.get(String(item.categoryId))?.name || item.categoryName || '—',
        categoryId: String(item.categoryId || ''),
        subcategory: subById.get(String(item.subcategoryId))?.name || item.subcategoryName || '',
        unit: unitById.get(String(item.unitId))?.name || unitById.get(String(item.unitId))?.code || item.unitName || '',
        hasStock: onHand > 0 || reserved > 0 || inTransit > 0,
      }
    })
  }, [items, stockAll, stockByWh, reorder, visibleWarehouses, whFilter, catById, subById, unitById])

  const kpis = useMemo(() => {
    const stocked = rows.filter((r) => r.hasStock)
    const month = new Date().toISOString().slice(0, 7)
    const st = (m) => String(m.status || '').toLowerCase()
    return {
      stocked: stocked.length,
      value: stocked.reduce((a, r) => a + r.value, 0),
      low: rows.filter((r) => r.reorderAt > 0 && r.available <= r.reorderAt).length,
      wait: movements.filter((m) => ['pending', 'requested'].includes(st(m))).length,
      transit: movements.filter((m) => m.type === 'issue' && st(m) === 'dispatched').length,
      delivered: movements.filter((m) => m.type === 'issue' && st(m) === 'delivered' && String(m.proofOfDelivery?.at || m.updatedAt || '').startsWith(month)).length,
    }
  }, [rows, movements])

  const shownRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return rows.filter((r) => {
      if (!showAll && !r.hasStock) return false
      if (catFilter !== 'all' && r.categoryId !== catFilter) return false
      if ((lowOnly || kpi === 'low') && !(r.reorderAt > 0 && r.available <= r.reorderAt)) return false
      if (q && !`${r.item.name} ${r.item.sku || ''} ${r.item.code || ''}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [rows, showAll, catFilter, lowOnly, kpi, search])

  const mvRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return movements.filter((m) => {
      const s = String(m.status || '').toLowerCase()
      if (kpi === 'wait' && !['pending', 'requested'].includes(s)) return false
      if (statusFilter !== 'all' && s !== statusFilter) return false
      if (whFilter !== 'all' && ![m.warehouseId, m.sourceWarehouseId, m.destinationWarehouseId].some((x) => String(x || '') === whFilter)) return false
      if (q && !`${TYPE_LABELS[m.type] || m.type} ${m.status} ${m.reason || ''} ${(m.lines || []).map((l) => itemsById.get(String(l.itemId))?.name || '').join(' ')}`.toLowerCase().includes(q)) return false
      return true
    }).sort((a, b) => String(b.effectiveAt || b.createdAt || '').localeCompare(String(a.effectiveAt || a.createdAt || '')))
  }, [movements, kpi, statusFilter, whFilter, search, itemsById])

  const dlvRows = useMemo(() => mvRows.filter((m) => m.type === 'issue' && ['approved', 'dispatched', 'delivered'].includes(String(m.status).toLowerCase())
    && (kpi !== 'dlv' || String(m.status).toLowerCase() === 'dispatched')), [mvRows, kpi])
  const snRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return serials.filter((s) => (whFilter === 'all' || String(s.location) === whFilter) && (!q || `${s.serialNumber} ${itemsById.get(String(s.itemId))?.name || ''}`.toLowerCase().includes(q)))
  }, [serials, search, whFilter, itemsById])

  const run = async (fn, okMsg) => {
    if (busy) return
    setBusy(true); setError(''); setNotice('')
    try { await fn(); if (okMsg) setNotice(okMsg); await loadAll() } catch (e) { setError(e?.payload?.error?.message || e?.message || 'Action failed.') } finally { setBusy(false) }
  }

  const submitForm = (e) => {
    e.preventDefault()
    const rawLines = [{ itemId: fItem, quantity: num(fQty), unitCost: num(fCost) }, ...fLines.map((l) => ({ itemId: l.itemId, quantity: num(l.quantity), unitCost: num(l.unitCost) }))]
    const lines = rawLines.filter((l) => l.itemId).map((l) => ({ itemId: l.itemId, quantity: l.quantity, ...(form === 'grn' ? { unitCost: l.unitCost } : {}) }))
    if (!lines.length) return setError('Select at least one item.')
    if (lines.some((l) => !l.quantity || (form !== 'adj' && l.quantity < 0))) return setError('Enter valid quantities for all lines.')
    const body = { lines }
    if (form === 'xfer') { body.sourceWarehouseId = fWh; body.destinationWarehouseId = fDest; if (fReason.trim()) body.reason = fReason.trim() }
    else body.warehouseId = fWh
    if (form === 'grn') {
      body.vendorId = fVendor
      body.receivedDate = new Date().toISOString().slice(0, 10)
      if (fReason.trim()) body.notes = fReason.trim()
    } else if (form === 'issue') {
      body.leadId = fLead
      if (fReason.trim()) body.notes = fReason.trim()
    } else if (form !== 'xfer' && fReason.trim()) {
      body.reason = fReason.trim()
    }
    void run(async () => { await apiRequest(FORM_ENDPOINTS[form], { method: 'POST', body }); setForm(''); setFReason(''); setFLines([]) }, `${FORM_TITLES[form]} saved.`)
  }
  const submitReturn = (e) => {
    e.preventDefault()
    if (!retMove || !retReason.trim()) return setError('Return reason is required.')
    const firstItem = retMove.lines?.[0]?.itemId
    if (!firstItem) return setError('No items on this delivery.')
    void run(async () => {
      await apiRequest('/inventory/returns', { method: 'POST', body: { issueId: retMove.id, warehouseId: retWh || retMove.warehouseId, reason: retReason.trim(), lines: [{ itemId: firstItem, quantity: num(retQty) }] } })
      setRetMove(null); setRetReason(''); setRetQty('1')
    }, 'Customer return recorded.')
  }
  const submitPod = (e) => {
    e.preventDefault()
    if (!podMove || !podReceiver.trim()) return setError('Receiver name is required.')
    if (!podFile) return setError('Photo or signature file is required for proof of delivery.')
    void run(async () => {
      const fd = new FormData(); fd.append('file', podFile); fd.append('purpose', 'pod')
      const uploaded = await apiRequest('/files', { method: 'POST', body: fd })
      const fileId = uploaded?.data?.id || uploaded?.id
      if (!fileId) throw new Error('File upload did not return a file ID.')
      await apiRequest(`/inventory/movements/${encodeURIComponent(podMove.id)}/deliver`, {
        method: 'POST',
        body: { version: podMove.version ?? 0, receiverName: podReceiver.trim(), receiverPhone: podPhone.trim() || undefined, photoFileId: fileId },
      })
      setPodMove(null); setPodReceiver(''); setPodPhone(''); setPodFile(null)
    }, 'Delivery recorded with proof.')
  }
  const act = (m, action) => run(() => apiRequest(`/inventory/movements/${encodeURIComponent(m.id)}/${action}`, { method: 'POST', body: { version: m.version ?? 0, ...(['reject', 'cancel'].includes(action) ? { reason: `${action}ed` } : {}) } }), `Movement ${action}ed.`)
  const submitDispatch = (e) => {
    e.preventDefault()
    void run(async () => {
      await apiRequest(`/inventory/movements/${encodeURIComponent(dispatch.id)}/dispatch`, { method: 'POST', body: { version: dispatch.version ?? 0, vehicleNumber: dVehicle.trim(), driverName: dDriver.trim(), ...(dEway.trim() ? { ewayBillNumber: dEway.trim() } : {}) } })
      setDispatch(null); setDVehicle(''); setDDriver(''); setDEway('')
    }, 'Delivery dispatched.')
  }
  const exportCsv = () => {
    const head = ['Item', 'SKU', 'Category', ...visibleWarehouses.map((w) => w.name), 'Reserved', 'In transit', 'Available', 'Reorder at', ...(canSeeValue ? ['Average cost', 'Value'] : [])]
    const body = shownRows.map((r) => [r.item.name, r.item.sku || '', r.category, ...r.perWh, r.reserved, r.inTransit, r.available, r.reorderAt, ...(canSeeValue ? [r.avg.toFixed(2), r.value.toFixed(2)] : [])])
    const url = URL.createObjectURL(new Blob([[head, ...body].map((l) => l.map(csvCell).join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' }))
    const a = document.createElement('a'); a.href = url; a.download = 'inventory-stock.csv'; a.click(); URL.revokeObjectURL(url)
  }

  const kpiCards = [
    ['stock', String(kpis.stocked), 'Items stocked', warehouses.map((w) => w.name).join(' · ') || 'no warehouses'],
    ...(canSeeValue ? [['stock', rupees(kpis.value), 'Stock value', 'weighted average cost']] : []),
    ['low', String(kpis.low), 'Below reorder level', kpis.low ? 'needs attention' : 'all above'],
    ['wait', String(kpis.wait), 'Awaiting approval', 'requests, receipts, adjustments'],
    ['dlv', String(kpis.transit), 'In transit', 'dispatched, not yet delivered'],
    ['dlv-done', String(kpis.delivered), 'Delivered this month'],
  ]
  const onKpi = (key) => {
    if (key === 'low') { setTab('stock'); setKpi(kpi === 'low' ? '' : 'low') }
    else if (key === 'wait') { setTab('mv'); setKpi(kpi === 'wait' ? '' : 'wait') }
    else if (key === 'dlv') { setTab('dlv'); setKpi(kpi === 'dlv' ? '' : 'dlv') }
    else if (key === 'dlv-done') { setTab('dlv'); setKpi('') }
    else { setTab('stock'); setKpi('') }
  }
  const sel = (v, set, children, extra = '') => <select className={`select ${extra}`} value={v} onChange={(e) => set(e.target.value)}>{children}</select>

  return (
    <section className="mockup-section active" id="inventory">
      <div className="app-shell">
        <AppSide ui={ui} />
        <main className="app-main">
          <div className="topbar">
            <div>
              <div className="crumb"><a className="v7cl" href="/today">Workspace</a> <i className="v7cs">›</i> <b>Inventory</b></div>
              <h1>Inventory</h1>
            </div>
          </div>
          <div className="content" id="invRoot">
            {error && <p className="muted" role="alert" style={{ color: '#B5472B' }}>{error}</p>}
            {notice && <p className="muted" role="status" style={{ color: '#15803d' }}>{notice}</p>}
            <div className="kpis v101kpis">
              {kpiCards.map(([key, v, l, s]) => (
                <div key={l} className="kpi v101kpi" role="button" tabIndex={0} onClick={() => onKpi(key)} onKeyDown={(e) => e.key === 'Enter' && onKpi(key)}>
                  <div className="v">{loading ? '…' : v}</div><div className="l">{l}</div>{s && <div className="s">{s}</div>}
                </div>
              ))}
            </div>
            <div className="v101bar">
              <div className="v101tabs" role="tablist">
                {TABS.map(([k, l]) => <button key={k} type="button" role="tab" className={tab === k ? 'on' : ''} onClick={() => { setTab(k); setKpi('') }}>{l}</button>)}
              </div>
              <div className="v101acts">
                {ACTIONS.filter(([k]) => k !== 'adj' || manager).map(([k, l]) => <button key={k} type="button" className="btn sm" onClick={() => setForm(form === k ? '' : k)}>{l}</button>)}
              </div>
            </div>

            {form && (
              <div className="v101card" style={{ marginBottom: 12 }}>
                <h4 className="v101h4">{FORM_TITLES[form]}</h4>
                <form onSubmit={submitForm}>
                  <div className="v101cols">
                    <div className="field"><label>Item</label>{sel(fItem, setFItem, items.map((i) => <option key={i.id} value={String(i.id)}>{i.name}</option>))}</div>
                    <div className="field"><label>{form === 'xfer' ? 'From warehouse' : 'Warehouse'}</label>{sel(fWh, setFWh, warehouses.map((w) => <option key={w.id} value={String(w.id)}>{w.name}</option>))}</div>
                    {form === 'xfer' && <div className="field"><label>To warehouse</label>{sel(fDest, setFDest, warehouses.map((w) => <option key={w.id} value={String(w.id)}>{w.name}</option>))}</div>}
                    {form === 'grn' && <div className="field"><label>Vendor</label>{sel(fVendor, setFVendor, [<option key="" value="">Select vendor…</option>, ...vendors.map((v) => <option key={v.id} value={String(v.id)}>{v.name}</option>)])}</div>}
                    {form === 'grn' && <div className="field"><label>Unit cost</label><input className="input" type="number" min="0.01" step="0.01" value={fCost} onChange={(e) => setFCost(e.target.value)} required /></div>}
                    {form === 'issue' && <div className="field"><label>Lead / customer</label>{sel(fLead, setFLead, [<option key="" value="">Select lead…</option>, ...leads.map((l) => <option key={l.id} value={String(l.id)}>{leadName(l.id)}</option>)])}</div>}
                    <div className="field"><label>Quantity{form === 'adj' ? ' (+/−)' : ''}</label><input className="input" type="number" step="any" value={fQty} onChange={(e) => setFQty(e.target.value)} required /></div>
                    {fLines.map((ln, idx) => (
                      <div key={idx} style={{ display: 'contents' }}>
                        <div className="field"><label>Item #{idx + 2}</label>{sel(ln.itemId, (v) => setFLines((prev) => prev.map((x, i) => (i === idx ? { ...x, itemId: v } : x))), items.map((i) => <option key={i.id} value={String(i.id)}>{i.name}</option>))}</div>
                        <div className="field"><label>Qty #{idx + 2}</label><input className="input" type="number" step="any" value={ln.quantity} onChange={(e) => setFLines((prev) => prev.map((x, i) => (i === idx ? { ...x, quantity: e.target.value } : x)))} /></div>
                        {form === 'grn' && <div className="field"><label>Unit cost #{idx + 2}</label><input className="input" type="number" step="0.01" min="0.01" value={ln.unitCost} onChange={(e) => setFLines((prev) => prev.map((x, i) => (i === idx ? { ...x, unitCost: e.target.value } : x)))} /></div>}
                        <div className="field"><button type="button" className="btn sm" style={{ marginTop: 22 }} onClick={() => setFLines((prev) => prev.filter((_, i) => i !== idx))}>Remove</button></div>
                      </div>
                    ))}
                    <div className="field wide"><label>Reason / notes{form === 'adj' ? ' *' : ''}</label><input className="input" value={fReason} onChange={(e) => setFReason(e.target.value)} required={form === 'adj'} /></div>
                  </div>
                  <div className="v101acts"><button type="button" className="btn sm" onClick={() => setFLines((prev) => [...prev, { itemId: items[0]?.id ? String(items[0].id) : '', quantity: '1', unitCost: '' }])}>+ Add line</button> <button type="submit" className="btn sm" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button> <button type="button" className="btn sm" onClick={() => { setForm(''); setFLines([]) }}>Cancel</button></div>
                </form>
              </div>
            )}

            <div className="v101body">
              <div className="v101f">
                <input className="input v101q" placeholder="Search items or SKU…" value={search} onChange={(e) => setSearch(e.target.value)} />
                {sel(whFilter, setWhFilter, [<option key="all" value="all">{warehouses.length > 1 ? 'All warehouses' : 'Warehouse'}</option>, ...warehouses.map((w) => <option key={w.id} value={String(w.id)}>{w.name}</option>)], 'v101wh')}
                {tab === 'stock' && sel(catFilter, setCatFilter, [<option key="all" value="all">All categories</option>, ...categories.map((c) => <option key={c.id} value={String(c.id)}>{c.name}</option>)], 'v101cat')}
                {tab === 'stock' && <label className="v101chk"><input type="checkbox" className="v101low" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} /> Below reorder level</label>}
                {tab === 'stock' && <label className="v101chk"><input type="checkbox" className="v101all" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} /> Show all {items.length} master items</label>}
                {tab === 'mv' && sel(statusFilter, setStatusFilter, [['all', 'All statuses'], ['pending', 'Pending'], ['requested', 'Requested'], ['approved', 'Approved'], ['posted', 'Posted'], ['dispatched', 'Dispatched'], ['delivered', 'Delivered'], ['rejected', 'Rejected'], ['cancelled', 'Cancelled']].map(([v, l]) => <option key={v} value={v}>{l}</option>))}
                <span className="muted v101cnt">{tab === 'stock' ? shownRows.length : tab === 'mv' ? mvRows.length : tab === 'dlv' ? dlvRows.length : snRows.length} {tab === 'stock' ? 'items' : tab === 'sn' ? 'serials' : 'records'}</span>
                {tab === 'stock' && <button type="button" className="btn sm" onClick={exportCsv} disabled={!shownRows.length}>Download</button>}
              </div>

              <div className="tablewrap">
                {tab === 'stock' && (
                  <table className="v101tbl">
                    <thead><tr>
                      <th>Item</th><th>Category</th>
                      {visibleWarehouses.map((w) => <th key={w.id} className="r">{w.name}</th>)}
                      <th className="r">Reserved</th><th className="r">In transit</th><th className="r">Available</th><th className="r">Reorder at</th>
                      {canSeeValue && <><th className="r">Avg cost</th><th className="r">Value</th></>}
                    </tr></thead>
                    <tbody>
                      {loading && !rows.length ? <tr><td colSpan={9} className="muted">Loading stock…</td></tr>
                        : !shownRows.length ? <tr><td colSpan={9 + visibleWarehouses.length} className="v101empty">{items.length ? 'No items match these filters. Tick “Show all master items” to include items without stock.' : 'No items in the master yet.'}</td></tr>
                          : shownRows.map((r) => (
                            <tr key={r.id} className="v101row" style={{ cursor: 'pointer' }} onClick={() => setSelectedItemId(r.id)}>
                              <td><b className="co">{r.item.name}</b><span className="sub mono">{[r.item.sku ? `SKU ${r.item.sku}` : 'no SKU', r.item.hsn ? `HSN ${r.item.hsn}` : '', r.unit].filter(Boolean).join(' · ')}{r.item.serialTracked ? ' · ' : ''}{r.item.serialTracked && <span className="v101sn">serial nos.</span>}</span></td>
                              <td>{r.category}{r.subcategory && <span className="sub">{r.subcategory}</span>}</td>
                              {r.perWh.map((q, i) => <td key={i} className="r mono">{q ? q : <span className="muted">0</span>}</td>)}
                              <td className="r mono">{r.reserved || <span className="muted">0</span>}</td>
                              <td className="r mono">{r.inTransit || <span className="muted">0</span>}</td>
                              <td className="r mono"><b>{r.available}</b></td>
                              <td className="r mono">{r.reorderAt || <span className="muted">—</span>}</td>
                              {canSeeValue && <><td className="r mono">{r.avg ? `₹${r.avg.toFixed(2)}` : '—'}</td><td className="r mono">{r.value ? rupees(r.value) : '—'}</td></>}
                            </tr>
                          ))}
                    </tbody>
                  </table>
                )}
                {tab === 'mv' && (
                  <table className="v101tbl">
                    <thead><tr><th>Type</th><th>Items</th><th>Warehouse</th><th>Party</th><th>Status</th><th>Date</th><th></th></tr></thead>
                    <tbody>
                      {!mvRows.length ? <tr><td colSpan={7} className="v101empty">No movements match these filters.</td></tr> : mvRows.map((m) => {
                        const s = String(m.status || '').toLowerCase()
                        const wh = m.type === 'xfer' ? `${whById.get(String(m.sourceWarehouseId))?.name || '—'} → ${whById.get(String(m.destinationWarehouseId))?.name || '—'}` : whById.get(String(m.warehouseId))?.name || '—'
                        return (
                          <tr key={m.id} className="v101row" style={{ cursor: 'pointer' }} onClick={() => setSelectedMoveId(m.id)}>
                            <td><b className="co">{TYPE_LABELS[m.type] || m.type}</b>{m.reason && <span className="sub">{m.reason}</span>}</td>
                            <td>{(m.lines || []).map((l, i) => <div key={i}>{itemsById.get(String(l.itemId))?.name || '—'} <span className="muted mono">× {l.quantity}</span></div>)}</td>
                            <td>{wh}</td>
                            <td>{m.vendorId ? venById.get(String(m.vendorId))?.name || '—' : m.leadId ? leadName(m.leadId) : '—'}</td>
                            <td><span className={pillFor(m.status)}>{m.status}</span></td>
                            <td className="mono">{(m.effectiveAt || m.createdAt || '').slice(0, 10) || '—'}</td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              {manager && ['pending', 'requested'].includes(s) && <><button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'approve')}>Approve</button> <button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'reject')}>Reject</button> </>}
                              {['pending', 'requested', 'approved'].includes(s) && <button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'cancel')}>Cancel</button>}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                )}
                {tab === 'dlv' && (() => {
                  const issueMoves = movements.filter((m) => m.type === 'issue' && (whFilter === 'all' || String(m.warehouseId || '') === whFilter))
                  const cols = [
                    ['Awaiting approval', issueMoves.filter((m) => ['pending', 'requested'].includes(String(m.status).toLowerCase()))],
                    ['Approved — to dispatch', issueMoves.filter((m) => String(m.status).toLowerCase() === 'approved')],
                    ['In transit', issueMoves.filter((m) => String(m.status).toLowerCase() === 'dispatched')],
                    ['Delivered', issueMoves.filter((m) => String(m.status).toLowerCase() === 'delivered')],
                  ]
                  return (
                  <div style={{ padding: 12 }}>
                    {dispatch && (
                      <form className="v101card" onSubmit={submitDispatch} style={{ marginBottom: 12 }}>
                        <h4 className="v101h4">Dispatch {dispatch.challanNumber || 'delivery'}</h4>
                        <div className="v101cols">
                          <div className="field"><label>Vehicle number</label><input className="input" value={dVehicle} onChange={(e) => setDVehicle(e.target.value)} required /></div>
                          <div className="field"><label>Driver name</label><input className="input" value={dDriver} onChange={(e) => setDDriver(e.target.value)} required /></div>
                          <div className="field"><label>E-way bill (if ≥ ₹50,000)</label><input className="input" value={dEway} onChange={(e) => setDEway(e.target.value)} /></div>
                        </div>
                        <div className="v101acts"><button className="btn sm" type="submit" disabled={busy}>Confirm dispatch</button> <button className="btn sm" type="button" onClick={() => setDispatch(null)}>Cancel</button></div>
                      </form>
                    )}
                    <div className="v101cols" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', alignItems: 'start' }}>
                      {cols.map(([title, list]) => (
                        <div key={title} className="v101col">
                          <h4 className="v101h4">{title} <span className="muted">({list.length})</span></h4>
                          {!list.length ? <p className="muted" style={{ fontSize: 12 }}>None</p> : list.map((m) => (
                            <div key={m.id} className="v101card" style={{ marginBottom: 8 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                <b className="mono">{m.challanNumber || String(m.id).slice(0, 8).toUpperCase()}</b>
                                <span className={pillFor(m.status)}>{m.status}</span>
                              </div>
                              <div><b>{leadName(m.leadId)}</b></div>
                              <div className="muted" style={{ fontSize: 12 }}>
                                {whById.get(String(m.warehouseId))?.name || '—'} · {(m.lines || []).length} item{(m.lines || []).length === 1 ? '' : 's'}
                              </div>
                              {m.reason && <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>{m.reason}</div>}
                              {m.dispatch && <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>{m.dispatch.vehicleNumber} · {m.dispatch.driverName}</div>}
                              {manager && ['pending', 'requested'].includes(String(m.status).toLowerCase()) && (
                                <div className="v101acts" style={{ marginTop: 6 }}>
                                  <button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'approve')}>Approve</button>
                                  <button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'reject')}>Reject</button>
                                </div>
                              )}
                              {manager && String(m.status).toLowerCase() === 'approved' && (
                                <div className="v101acts" style={{ marginTop: 6 }}>
                                  <button type="button" className="btn sm" onClick={() => setDispatch(m)}>Dispatch</button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                  )
                })()}
                {tab === 'sn' && (
                  <table className="v101tbl">
                    <thead><tr><th>Serial number</th><th>Item</th><th>Location</th></tr></thead>
                    <tbody>
                      {!snRows.length ? <tr><td colSpan={3} className="v101empty">No tracked serial numbers.</td></tr> : snRows.map((s) => (
                        <tr key={`${s.itemId}-${s.serialNumber}`} className="v101row">
                          <td className="mono"><b>{s.serialNumber}</b></td>
                          <td>{itemsById.get(String(s.itemId))?.name || '—'}</td>
                          <td>{whById.get(String(s.location))?.name || s.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
            {selectedItemId && (() => {
              const row = rows.find((r) => r.id === selectedItemId)
              if (!row) return null
              const itemMoves = movements.filter((m) => (m.lines || []).some((l) => String(l.itemId) === row.id))
              const itemSerials = serials.filter((s) => String(s.itemId) === row.id)
              return (
                <div className="v101card" style={{ marginTop: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 className="v101h4">Stock card · {row.item.name}</h4>
                    <button type="button" className="btn sm" onClick={() => setSelectedItemId(null)}>Close</button>
                  </div>
                  <div className="muted mono" style={{ fontSize: 12, marginBottom: 10 }}>
                    {[row.item.sku ? `SKU ${row.item.sku}` : 'no SKU', row.item.hsn ? `HSN ${row.item.hsn}` : '', row.category, row.unit].filter(Boolean).join(' · ')}
                  </div>
                  <div className="kpis v101kpis" style={{ marginBottom: 10 }}>
                    <div className="kpi v101kpi"><div className="v">{row.onHand}</div><div className="l">On hand</div></div>
                    <div className="kpi v101kpi"><div className="v">{row.reserved}</div><div className="l">Reserved</div></div>
                    <div className="kpi v101kpi"><div className="v">{row.available}</div><div className="l">Available</div></div>
                    <div className="kpi v101kpi"><div className="v">{row.inTransit}</div><div className="l">In transit</div></div>
                    <div className="kpi v101kpi"><div className="v">{row.reorderAt || '—'}</div><div className="l">Reorder at</div></div>
                    {canSeeValue && <div className="kpi v101kpi"><div className="v">{row.value ? rupees(row.value) : '—'}</div><div className="l">Value</div></div>}
                  </div>
                  {itemSerials.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <b style={{ fontSize: 12 }}>Serial numbers ({itemSerials.length}):</b>{' '}
                      <span className="mono" style={{ fontSize: 12 }}>{itemSerials.map((s) => `${s.serialNumber} (${whById.get(String(s.location))?.name || s.location})`).join(', ')}</span>
                    </div>
                  )}
                  <b style={{ fontSize: 12 }}>Movement history ({itemMoves.length})</b>
                  {!itemMoves.length ? <p className="muted" style={{ fontSize: 12 }}>No movements recorded for this item.</p> : (
                    <table className="v101tbl" style={{ marginTop: 6 }}>
                      <thead><tr><th>Type</th><th>Warehouse</th><th>Qty</th><th>Status</th><th>Date</th></tr></thead>
                      <tbody>
                        {itemMoves.map((m) => (
                          <tr key={m.id} className="v101row" style={{ cursor: 'pointer' }} onClick={() => setSelectedMoveId(m.id)}>
                            <td>{TYPE_LABELS[m.type] || m.type}</td>
                            <td>{m.type === 'xfer' ? `${whById.get(String(m.sourceWarehouseId))?.name || '—'} → ${whById.get(String(m.destinationWarehouseId))?.name || '—'}` : whById.get(String(m.warehouseId))?.name || '—'}</td>
                            <td className="mono">{(m.lines || []).filter((l) => String(l.itemId) === row.id).reduce((a, l) => a + num(l.quantity), 0)}</td>
                            <td><span className={pillFor(m.status)}>{m.status}</span></td>
                            <td className="mono">{(m.effectiveAt || m.createdAt || '').slice(0, 10) || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )
            })()}
            {selectedMoveId && (() => {
              const m = movements.find((x) => String(x.id) === String(selectedMoveId))
              if (!m) return null
              const s = String(m.status || '').toLowerCase()
              return (
                <div className="v101card" style={{ marginTop: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 className="v101h4">{TYPE_LABELS[m.type] || m.type} · <span className="mono">{m.challanNumber || String(m.id).slice(0, 8).toUpperCase()}</span></h4>
                    <button type="button" className="btn sm" onClick={() => setSelectedMoveId(null)}>Close</button>
                  </div>
                  <div className="muted" style={{ fontSize: 12, marginBottom: 8 }}>
                    Status: <span className={pillFor(m.status)}>{m.status}</span> · Date: {(m.effectiveAt || m.createdAt || '').slice(0, 10) || '—'} · Warehouse: {m.type === 'xfer' ? `${whById.get(String(m.sourceWarehouseId))?.name || '—'} → ${whById.get(String(m.destinationWarehouseId))?.name || '—'}` : whById.get(String(m.warehouseId))?.name || '—'}
                    {m.leadId ? ` · Customer: ${leadName(m.leadId)}` : ''}
                    {m.vendorId ? ` · Vendor: ${venById.get(String(m.vendorId))?.name || '—'}` : ''}
                  </div>
                  {m.reason && <div style={{ fontSize: 12, marginBottom: 8 }}><b>Reason / notes:</b> {m.reason}</div>}
                  <table className="v101tbl" style={{ marginBottom: 8 }}>
                    <thead><tr><th>Item</th><th className="r">Qty</th></tr></thead>
                    <tbody>
                      {(m.lines || []).map((l, i) => (
                        <tr key={i} className="v101row">
                          <td>{itemsById.get(String(l.itemId))?.name || l.itemId}</td>
                          <td className="r mono">{l.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="v101acts">
                    {manager && ['pending', 'requested'].includes(s) && <><button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'approve')}>Approve</button> <button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'reject')}>Reject</button></>}
                    {['pending', 'requested', 'approved'].includes(s) && <button type="button" className="btn sm" disabled={busy} onClick={() => act(m, 'cancel')}>Cancel</button>}
                    {manager && m.type === 'issue' && s === 'approved' && <button type="button" className="btn sm" onClick={() => setDispatch(m)}>Dispatch</button>}
                    {m.type === 'issue' && ['dispatched', 'delivered'].includes(s) && (
                      <button
                        type="button"
                        className="btn sm"
                        disabled={busy}
                        onClick={() => run(async () => {
                          const res = await apiRequest(`/inventory/movements/${encodeURIComponent(m.id)}/challan`)
                          const job = res?.data ?? res
                          const fid = job?.resultFileId || job?.fileId
                          if (fid && typeof window !== 'undefined') {
                            window.open(buildApiUrl(`/files/${encodeURIComponent(fid)}/download`), '_blank', 'noopener,noreferrer')
                          }
                        }, 'Challan PDF ready.')}
                      >
                        Download challan PDF
                      </button>
                    )}
                    {m.type === 'issue' && s === 'dispatched' && (
                      <button type="button" className="btn sm" onClick={() => setPodMove(m)}>Record delivery</button>
                    )}
                    {m.type === 'issue' && s === 'delivered' && <button type="button" className="btn sm" onClick={() => { setRetMove(m); setRetWh(String(m.warehouseId || '')) }}>Customer return</button>}
                  </div>
                  {podMove?.id === m.id && (
                    <form onSubmit={submitPod} style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #e5e7eb' }}>
                      <div className="v101cols">
                        <div className="field"><label>Receiver name *</label><input className="input" value={podReceiver} onChange={(e) => setPodReceiver(e.target.value)} required /></div>
                        <div className="field"><label>Receiver phone</label><input className="input" value={podPhone} onChange={(e) => setPodPhone(e.target.value)} /></div>
                        <div className="field wide"><label>Photo / signature evidence *</label><input className="input" type="file" accept="image/*,.pdf" onChange={(e) => setPodFile(e.target.files?.[0] || null)} required /></div>
                      </div>
                      <div className="v101acts"><button type="submit" className="btn sm" disabled={busy}>Confirm delivery</button> <button type="button" className="btn sm" onClick={() => setPodMove(null)}>Cancel</button></div>
                    </form>
                  )}
                  {retMove?.id === m.id && (
                    <form onSubmit={submitReturn} style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #e5e7eb' }}>
                      <div className="v101cols">
                        <div className="field"><label>Return warehouse</label>{sel(retWh, setRetWh, warehouses.map((w) => <option key={w.id} value={String(w.id)}>{w.name}</option>))}</div>
                        <div className="field"><label>Quantity</label><input className="input" type="number" step="any" min="0.01" value={retQty} onChange={(e) => setRetQty(e.target.value)} required /></div>
                        <div className="field wide"><label>Return reason *</label><input className="input" value={retReason} onChange={(e) => setRetReason(e.target.value)} required /></div>
                      </div>
                      <div className="v101acts"><button type="submit" className="btn sm" disabled={busy}>Submit return</button> <button type="button" className="btn sm" onClick={() => setRetMove(null)}>Cancel</button></div>
                    </form>
                  )}
                </div>
              )
            })()}
          </div>
        </main>
      </div>
    </section>
  )
}

export default function InventoryScreen({ ui }) {
  return <div className="native-document native-outer" data-native-screen="inventory"><InventoryWorkspace ui={ui} initialTab="stock" /></div>
}
