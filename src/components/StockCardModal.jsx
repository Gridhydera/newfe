import { useState } from 'react'

const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0 }
const money2 = (n) => `₹${(Number(n) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const TYPE_LABELS_FULL = {
  open: 'Opening stock',
  grn: 'Receipt (GRN)',
  issue: 'Issue / delivery',
  xfer: 'Transfer',
  adj: 'Adjustment',
  ret: 'Customer return',
}

function fmtMoveDate(raw) {
  if (!raw) return '—'
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return String(raw).slice(0, 16)
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(d)
}

function statusMeta(status) {
  const s = String(status || '').toLowerCase()
  if (s === 'posted') return { label: 'Posted', cls: 'pill won' }
  if (s === 'delivered') return { label: 'Delivered', cls: 'pill won' }
  if (s === 'approved') return { label: 'Approved · to dispatch', cls: 'pill v101blue' }
  if (s === 'dispatched') return { label: 'Dispatched', cls: 'pill hold' }
  if (s === 'pending') return { label: 'Pending approval', cls: 'pill hold' }
  if (s === 'requested') return { label: 'Requested', cls: 'pill hold' }
  if (s === 'rejected') return { label: 'Rejected', cls: 'pill lost' }
  if (s === 'cancelled') return { label: 'Cancelled', cls: 'pill lost' }
  return { label: status || '—', cls: 'pill' }
}

export default function StockCardModal({
  row,
  warehouses = [],
  stockByWh = {},
  reorder = [],
  movements = [],
  serials = [],
  whById = new Map(),
  venById = new Map(),
  leadName = () => '—',
  manager = false,
  canSeeValue = false,
  busy = false,
  onClose,
  onSelectMove,
  onSaveReorder,
}) {
  const [editingReorder, setEditingReorder] = useState(false)
  const [reorderWhId, setReorderWhId] = useState(warehouses[0]?.id ? String(warehouses[0].id) : '')
  const [reorderQty, setReorderQty] = useState('')
  const [reorderErr, setReorderErr] = useState('')

  if (!row) return null

  const itemMoves = movements
    .filter((m) => (m.lines || []).some((l) => String(l.itemId) === row.id))
    .sort((a, b) => String(b.effectiveAt || b.createdAt || '').localeCompare(String(a.effectiveAt || a.createdAt || '')))
  const itemSerials = serials.filter((s) => String(s.itemId) === row.id)

  const openReorderEditor = () => {
    const initialWh = reorderWhId || (warehouses[0]?.id ? String(warehouses[0].id) : '')
    const existing = reorder.find((r) => String(r.itemId) === row.id && String(r.warehouseId) === initialWh)
    setReorderWhId(initialWh)
    setReorderQty(existing ? String(existing.minimumQuantity ?? existing.reorderLevel ?? 0) : String(row.reorderAt || 0))
    setReorderErr('')
    setEditingReorder(true)
  }

  const handleSaveReorder = async (e) => {
    e.preventDefault()
    const q = Number(reorderQty)
    if (!reorderWhId) { setReorderErr('Select a warehouse.'); return }
    if (!Number.isFinite(q) || q < 0) { setReorderErr('Enter 0 or a positive reorder quantity.'); return }
    const existing = reorder.find((r) => String(r.itemId) === row.id && String(r.warehouseId) === String(reorderWhId))
    setReorderErr('')
    try {
      await onSaveReorder?.({
        warehouseId: reorderWhId,
        itemId: row.id,
        minimumQuantity: String(q),
        ...(existing?.version ? { version: existing.version } : {}),
      })
      setEditingReorder(false)
    } catch (cause) {
      setReorderErr(cause?.payload?.error?.message || cause?.message || 'Could not update reorder level.')
    }
  }

  const metaParts = [
    row.item.sku ? `SKU ${row.item.sku}` : 'no SKU',
    row.item.hsn ? `HSN ${row.item.hsn}` : 'HSN —',
    [row.category, row.subcategory].filter(Boolean).join(' · '),
    row.unit ? `per ${row.unit}` : '',
    row.item.serialTracked ? 'serial nos.' : '',
  ].filter(Boolean)

  return (
    <div
      className="native-modal-shade"
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose?.() }}
    >
      <section className="native-modal" role="dialog" aria-modal="true" aria-label={`Stock card · ${row.item.name}`} style={{ width: 820 }}>
        <header>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ fontSize: 19, lineHeight: 1.25 }}>{row.item.name}</h2>
            <p className="mono" style={{ margin: '4px 0 0', fontSize: 11.5, color: '#6E7470' }}>
              {metaParts.join(' · ')}
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} disabled={busy}>×</button>
        </header>

        <div className="native-modal-scroll">
          {/* Warehouse-specific balance cards + In transit + Reorder at + Avg cost / Value */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
              gap: 10,
              marginBottom: 16,
            }}
          >
            {warehouses.map((w) => {
              const s = stockByWh[String(w.id)]?.get(row.id) || {}
              const onHand = num(s.onHand)
              const reserved = num(s.reserved)
              const available = onHand - reserved
              return (
                <div key={w.id} style={{ border: '1px solid #e9e3d3', borderRadius: 10, padding: '10px 12px', background: '#fff' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', color: '#6E7470', textTransform: 'uppercase' }}>
                    {w.name}
                  </div>
                  <div className="mono" style={{ fontSize: 20, fontWeight: 700, margin: '4px 0 2px', color: '#1F2421' }}>{onHand}</div>
                  <div style={{ fontSize: 11, color: '#6E7470' }}>
                    {reserved} reserved · {available} available
                  </div>
                </div>
              )
            })}

            <div style={{ border: '1px solid #e9e3d3', borderRadius: 10, padding: '10px 12px', background: '#fff' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', color: '#6E7470', textTransform: 'uppercase' }}>
                In transit
              </div>
              <div className="mono" style={{ fontSize: 20, fontWeight: 700, margin: '4px 0 2px', color: '#1F2421' }}>{row.inTransit}</div>
              <div style={{ fontSize: 11, color: '#6E7470' }}>on challans not yet delivered</div>
            </div>

            <div style={{ border: '1px solid #e9e3d3', borderRadius: 10, padding: '10px 12px', background: '#fff' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', color: '#6E7470', textTransform: 'uppercase' }}>
                Reorder at
              </div>
              <div className="mono" style={{ fontSize: 20, fontWeight: 700, margin: '4px 0 2px', color: '#1F2421' }}>{row.reorderAt}</div>
              {manager ? (
                <button
                  type="button"
                  onClick={openReorderEditor}
                  style={{ border: 0, padding: 0, background: 'none', color: '#0F4C3A', fontSize: 11.5, textDecoration: 'underline', cursor: 'pointer' }}
                >
                  change
                </button>
              ) : (
                <div style={{ fontSize: 11, color: '#6E7470' }}>minimum level</div>
              )}
            </div>

            {canSeeValue && (
              <div style={{ border: '1px solid #e9e3d3', borderRadius: 10, padding: '10px 12px', background: '#fff' }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', color: '#6E7470', textTransform: 'uppercase' }}>
                  Avg cost · value
                </div>
                <div className="mono" style={{ fontSize: 18, fontWeight: 700, margin: '4px 0 2px', color: '#1F2421' }}>
                  {money2(row.avg)}
                </div>
                <div className="mono" style={{ fontSize: 11, color: '#6E7470' }}>
                  {money2(row.value)} on hand
                </div>
              </div>
            )}
          </div>

          {editingReorder && (
            <form
              onSubmit={handleSaveReorder}
              style={{ background: '#F8FAF9', border: '1px solid #D1E3DC', borderRadius: 8, padding: '10px 12px', marginBottom: 14 }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}>
                <label style={{ minWidth: 180 }}>
                  Warehouse
                  <select
                    value={reorderWhId}
                    onChange={(e) => {
                      const nextWh = e.target.value
                      setReorderWhId(nextWh)
                      const existing = reorder.find((r) => String(r.itemId) === row.id && String(r.warehouseId) === nextWh)
                      setReorderQty(existing ? String(existing.minimumQuantity ?? 0) : '0')
                    }}
                  >
                    {warehouses.map((w) => <option key={w.id} value={String(w.id)}>{w.name}</option>)}
                  </select>
                </label>
                <label style={{ width: 130 }}>
                  Reorder level
                  <input type="number" min="0" step="1" value={reorderQty} onChange={(e) => setReorderQty(e.target.value)} required />
                </label>
                <button type="submit" className="primary" disabled={busy}>Save</button>
                <button type="button" onClick={() => setEditingReorder(false)} disabled={busy}>Cancel</button>
              </div>
              {reorderErr && <div className="native-error" style={{ marginTop: 8 }}>{reorderErr}</div>}
            </form>
          )}

          {itemSerials.length > 0 && (
            <div style={{ marginBottom: 14, fontSize: 12 }}>
              <strong>Serial numbers ({itemSerials.length}):</strong>{' '}
              <span className="mono">
                {itemSerials.map((s) => `${s.serialNumber} (${whById.get(String(s.location))?.name || s.location})`).join(', ')}
              </span>
            </div>
          )}

          <div style={{ fontSize: 13, fontWeight: 700, color: '#1F2421', marginBottom: 8 }}>
            Stock card · every movement
          </div>
          <div style={{ border: '1px solid #e9e3d3', borderRadius: 8, overflowX: 'auto' }}>
            <table className="v101tbl" style={{ width: '100%', minWidth: 640, fontSize: 12 }}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Document</th>
                  <th>Type</th>
                  <th>Warehouse</th>
                  <th>Customer / vendor</th>
                  <th className="r">Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {!itemMoves.length ? (
                  <tr>
                    <td colSpan={7} className="muted" style={{ textAlign: 'center', padding: '18px 12px' }}>
                      No movements yet. Receive goods to start its stock card.
                    </td>
                  </tr>
                ) : itemMoves.map((m) => {
                  const qtySum = (m.lines || [])
                    .filter((l) => String(l.itemId) === row.id)
                    .reduce((a, l) => a + num(l.quantity), 0)
                  const isOutbound = m.type === 'issue' || (m.type === 'adj' && qtySum < 0)
                  const qtyDisplay = m.type === 'xfer'
                    ? `±${Math.abs(qtySum)}`
                    : qtySum > 0 && !isOutbound
                      ? `+${qtySum}`
                      : `−${Math.abs(qtySum)}`
                  const qtyColor = m.type === 'xfer' ? '#1F2421' : isOutbound ? '#B5472B' : '#0F4C3A'
                  const docLabel = m.challanNumber || m.documentNumber || String(m.id || '').slice(0, 8).toUpperCase()
                  const whLabel = m.type === 'xfer'
                    ? `${whById.get(String(m.sourceWarehouseId))?.name || '—'} → ${whById.get(String(m.destinationWarehouseId))?.name || '—'}`
                    : whById.get(String(m.warehouseId))?.name || '—'
                  const party = m.vendorId
                    ? venById.get(String(m.vendorId))?.name || '—'
                    : m.leadId
                      ? leadName(m.leadId)
                      : '—'
                  const st = statusMeta(m.status)
                  return (
                    <tr
                      key={m.id}
                      className="v101row"
                      style={{ cursor: 'pointer' }}
                      onClick={() => onSelectMove?.(m.id)}
                    >
                      <td className="mono" style={{ whiteSpace: 'nowrap' }}>{fmtMoveDate(m.effectiveAt || m.createdAt)}</td>
                      <td className="mono" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{docLabel}</td>
                      <td>{TYPE_LABELS_FULL[m.type] || m.type}</td>
                      <td>{whLabel}</td>
                      <td>{party}</td>
                      <td className="r mono" style={{ fontWeight: 700, color: qtyColor, whiteSpace: 'nowrap' }}>{qtyDisplay}</td>
                      <td><span className={st.cls}>{st.label}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <footer>
          <button type="button" onClick={onClose} disabled={busy}>Close</button>
        </footer>
      </section>
    </div>
  )
}
