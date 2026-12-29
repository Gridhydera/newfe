import { useMemo, useState } from 'react'

export default function InventoryActionModal({
  mode, // 'issue' | 'grn' | 'xfer' | 'adj'
  actorName = 'You',
  manager = false,
  items = [],
  warehouses = [],
  vendors = [],
  leads = [],
  stockByWh = {},
  busy = false,
  onClose,
  onSubmit,
}) {
  const defaultSourceWh = warehouses[0]?.id ? String(warehouses[0].id) : ''
  const defaultDestWh = warehouses.length > 1 ? String(warehouses[1].id) : ''

  const [warehouseId, setWarehouseId] = useState(defaultSourceWh)
  const [destinationWarehouseId, setDestinationWarehouseId] = useState(defaultDestWh)
  const [leadId, setLeadId] = useState('')
  const [vendorId, setVendorId] = useState('')
  const [purpose, setPurpose] = useState('Supply against order')
  const [supplierReference, setSupplierReference] = useState('')
  const [note, setNote] = useState('')
  const [lines, setLines] = useState([{ key: 'ln-1', itemId: '', query: '', quantity: '', unitCost: '', open: false }])
  const [error, setError] = useState('')

  const meta = {
    issue: {
      title: 'Request material for a customer',
      subtitle: manager
        ? `You are ${actorName} · it is approved and the stock reserved straight away.`
        : `You are ${actorName} · it is sent to a Manager / Admin for approval.`,
      cta: manager ? 'Approve & reserve' : 'Submit for approval',
    },
    grn: {
      title: 'Receive goods (GRN)',
      subtitle: manager
        ? `You are ${actorName} · it posts to stock straight away.`
        : `You are ${actorName} · it is sent to a Manager / Admin for approval.`,
      cta: manager ? 'Post' : 'Submit for approval',
    },
    xfer: {
      title: 'Transfer between warehouses',
      subtitle: manager
        ? `You are ${actorName} · it posts to stock straight away.`
        : `You are ${actorName} · it is sent to a Manager / Admin for approval.`,
      cta: manager ? 'Post' : 'Submit for approval',
    },
    adj: {
      title: 'Adjust stock',
      subtitle: manager
        ? `You are ${actorName} · it posts to stock straight away.`
        : `You are ${actorName} · it is sent to a Manager / Admin for approval.`,
      cta: manager ? 'Post' : 'Submit for approval',
    },
  }[mode]

  const itemsById = useMemo(() => new Map(items.map((it) => [String(it.id), it])), [items])

  const getAvailable = (itemId, whId) => {
    if (!itemId || !whId) return null
    const row = stockByWh[String(whId)]?.get(String(itemId))
    if (!row) return 0
    const onHand = Number(row.onHand) || 0
    const reserved = Number(row.reserved) || 0
    return onHand - reserved
  }

  const leadLabel = (l) => l.companyName || l.customerName || l.title || l.name || 'Lead'

  const updateLine = (key, patch) => {
    setLines((prev) => prev.map((ln) => (ln.key === key ? { ...ln, ...patch } : ln)))
  }

  const addLine = () => {
    setLines((prev) => [
      ...prev,
      { key: `ln-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, itemId: '', query: '', quantity: '', unitCost: '', open: false },
    ])
  }

  const removeLine = (key) => {
    setLines((prev) => (prev.length > 1 ? prev.filter((ln) => ln.key !== key) : prev))
  }

  const filterItems = (q) => {
    const s = String(q || '').trim().toLowerCase()
    const pool = s
      ? items.filter((it) => `${it.name} ${it.sku || ''} ${it.hsn || ''} ${it.code || ''}`.toLowerCase().includes(s))
      : items
    return pool.slice(0, 50)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!warehouseId) { setError(`Select ${mode === 'xfer' ? 'a source' : 'a'} warehouse.`); return }
    if (mode === 'issue' && !leadId) { setError('Pick a customer before submitting.'); return }
    if (mode === 'grn' && !vendorId) { setError('Select a vendor.'); return }
    if (mode === 'xfer') {
      if (!destinationWarehouseId) {
        setError(warehouses.length < 2 ? 'Configure a second warehouse before transferring stock.' : 'Select a destination warehouse.')
        return
      }
      if (warehouseId === destinationWarehouseId) {
        setError('Source and destination warehouses must be different.')
        return
      }
    }
    if (mode === 'adj' && !note.trim()) { setError('Reason is required for stock adjustments.'); return }

    const validLines = []
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i]
      if (!ln.itemId) { setError(`Pick an item from the list on line ${i + 1}.`); return }
      const q = Number(ln.quantity)
      if (!Number.isFinite(q) || q === 0) {
        setError(`Enter a valid ${mode === 'adj' ? 'non-zero ' : 'positive '}quantity on line ${i + 1}.`)
        return
      }
      if (mode !== 'adj' && q < 0) { setError(`Quantity must be positive on line ${i + 1}.`); return }
      if (mode === 'grn') {
        const c = Number(ln.unitCost)
        if (!Number.isFinite(c) || c <= 0) { setError(`Enter a valid positive unit cost on line ${i + 1}.`); return }
      }
      if (mode === 'issue' || mode === 'xfer' || (mode === 'adj' && q < 0)) {
        const avail = getAvailable(ln.itemId, warehouseId)
        const need = mode === 'adj' ? Math.abs(q) : q
        if (avail != null && need > avail) {
          const itemName = itemsById.get(String(ln.itemId))?.name || 'item'
          setError(`Insufficient available stock for ${itemName} (available: ${avail}, requested: ${need}).`)
          return
        }
      }
      validLines.push({
        itemId: ln.itemId,
        quantity: q,
        ...(mode === 'grn' ? { unitCost: Number(ln.unitCost) } : {}),
      })
    }

    const body = { lines: validLines }
    if (mode === 'xfer') {
      body.sourceWarehouseId = warehouseId
      body.destinationWarehouseId = destinationWarehouseId
      if (note.trim()) body.reason = note.trim()
    } else {
      body.warehouseId = warehouseId
    }
    if (mode === 'issue') {
      body.leadId = leadId
      body.purpose = purpose
      if (note.trim()) body.notes = note.trim()
    } else if (mode === 'grn') {
      body.vendorId = vendorId
      body.receivedDate = new Date().toISOString().slice(0, 10)
      if (supplierReference.trim()) body.supplierReference = supplierReference.trim()
      if (note.trim()) body.notes = note.trim()
    } else if (mode === 'adj') {
      body.reason = note.trim()
    }

    try {
      await onSubmit?.(body)
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not save movement.')
    }
  }

  return (
    <div
      className="native-modal-shade"
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose?.() }}
    >
      <section className="native-modal" role="dialog" aria-modal="true" aria-label={meta.title} style={{ width: 680 }}>
        <header>
          <div>
            <h2>{meta.title}</h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#6E7470' }}>{meta.subtitle}</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} disabled={busy}>×</button>
        </header>

        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="native-modal-scroll">
            {error && <p className="native-error" role="alert" style={{ marginTop: 0 }}>{error}</p>}

            <div className="native-modal-grid" style={{ marginBottom: 16 }}>
              {mode === 'issue' && (
                <label>
                  CUSTOMER *
                  <select value={leadId} onChange={(e) => setLeadId(e.target.value)} required>
                    <option value="">Pick the customer…</option>
                    {leads.map((l) => (
                      <option key={l.id} value={String(l.id)}>{leadLabel(l)}</option>
                    ))}
                  </select>
                </label>
              )}

              <label style={mode === 'adj' ? { gridColumn: '1 / -1' } : undefined}>
                {mode === 'issue' ? 'FROM WAREHOUSE *' : mode === 'grn' ? 'INTO WAREHOUSE *' : mode === 'xfer' ? 'FROM *' : 'WAREHOUSE *'}
                <select value={warehouseId} onChange={(e) => setWarehouseId(e.target.value)} required>
                  <option value="">Select warehouse…</option>
                  {warehouses.map((w) => (
                    <option key={w.id} value={String(w.id)}>{w.name}</option>
                  ))}
                </select>
              </label>

              {mode === 'xfer' && (
                <label>
                  TO *
                  <select value={destinationWarehouseId} onChange={(e) => setDestinationWarehouseId(e.target.value)} required>
                    <option value="">{warehouses.length < 2 ? 'No second warehouse configured' : 'Select destination warehouse…'}</option>
                    {warehouses.map((w) => (
                      <option key={w.id} value={String(w.id)} disabled={String(w.id) === String(warehouseId)}>
                        {w.name}{String(w.id) === String(warehouseId) ? ' (same as source)' : ''}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {mode === 'issue' && (
                <label style={{ gridColumn: '1 / -1' }}>
                  PURPOSE
                  <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
                    <option value="Supply against order">Supply against order</option>
                    <option value="Site survey / trial">Site survey / trial</option>
                    <option value="Warranty replacement">Warranty replacement</option>
                    <option value="Installation / commissioning">Installation / commissioning</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              )}

              {mode === 'grn' && (
                <>
                  <label>
                    VENDOR *
                    <select value={vendorId} onChange={(e) => setVendorId(e.target.value)} required>
                      <option value="">Who supplied it</option>
                      {vendors.map((v) => (
                        <option key={v.id} value={String(v.id)}>{v.name}</option>
                      ))}
                    </select>
                  </label>
                  <label style={{ gridColumn: '1 / -1' }}>
                    INVOICE / PO REFERENCE
                    <input
                      type="text"
                      placeholder="e.g. invoice number or PO reference"
                      value={supplierReference}
                      onChange={(e) => setSupplierReference(e.target.value)}
                    />
                  </label>
                </>
              )}
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#1F2421', marginBottom: 8 }}>Items</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {lines.map((ln) => {
                  const matches = ln.open ? filterItems(ln.query) : []
                  const avail = ln.itemId && mode !== 'grn' ? getAvailable(ln.itemId, warehouseId) : null
                  return (
                    <div
                      key={ln.key}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: mode === 'grn' ? 'minmax(0, 1fr) 82px 104px 32px' : 'minmax(0, 1fr) 92px 32px',
                        gap: 8,
                        alignItems: 'start',
                      }}
                    >
                      <div style={{ position: 'relative', minWidth: 0 }}>
                        <input
                          type="text"
                          placeholder="Click to pick an item, or type to search name / SKU"
                          value={ln.query}
                          onFocus={() => updateLine(ln.key, { open: true })}
                          onBlur={() => setTimeout(() => updateLine(ln.key, { open: false }), 180)}
                          onChange={(e) => {
                            const val = e.target.value
                            const exact = items.find((it) => it.name.toLowerCase() === val.trim().toLowerCase())
                            updateLine(ln.key, { query: val, itemId: exact ? String(exact.id) : '', open: true })
                          }}
                        />
                        {avail != null && (
                          <div style={{ fontSize: 11, color: avail > 0 ? '#0F4C3A' : '#B5472B', marginTop: 3 }}>
                            Available at selected warehouse: {avail}
                          </div>
                        )}
                        {ln.open && matches.length > 0 && (
                          <div
                            role="listbox"
                            style={{
                              position: 'absolute',
                              left: 0,
                              right: 0,
                              top: '100%',
                              marginTop: 2,
                              maxHeight: 200,
                              overflowY: 'auto',
                              background: '#fff',
                              border: '1px solid #d5cebe',
                              borderRadius: 8,
                              boxShadow: '0 10px 28px rgba(15,23,42,0.14)',
                              zIndex: 60,
                            }}
                          >
                            {matches.map((it) => {
                              const itAvail = mode !== 'grn' ? getAvailable(it.id, warehouseId) : null
                              return (
                                <button
                                  key={it.id}
                                  type="button"
                                  role="option"
                                  onMouseDown={(e) => {
                                    e.preventDefault()
                                    updateLine(ln.key, { itemId: String(it.id), query: it.name, open: false })
                                  }}
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    gap: 10,
                                    width: '100%',
                                    textAlign: 'left',
                                    border: 0,
                                    borderBottom: '1px solid #f1ece0',
                                    borderRadius: 0,
                                    padding: '8px 11px',
                                    background: String(it.id) === String(ln.itemId) ? '#E4EEE9' : '#fff',
                                    color: '#1F2421',
                                    fontSize: 12.5,
                                    cursor: 'pointer',
                                  }}
                                >
                                  <span style={{ fontWeight: 500, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {it.name}
                                  </span>
                                  <span style={{ fontSize: 11, color: '#6E7470', whiteSpace: 'nowrap' }}>
                                    {[it.sku || '', itAvail != null ? `avail ${itAvail}` : ''].filter(Boolean).join(' · ')}
                                  </span>
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>

                      <input
                        type="number"
                        step="any"
                        placeholder={mode === 'adj' ? 'Qty (+/−)' : 'Qty'}
                        value={ln.quantity}
                        onChange={(e) => updateLine(ln.key, { quantity: e.target.value })}
                        required
                      />

                      {mode === 'grn' && (
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          placeholder="Unit cost ₹"
                          value={ln.unitCost}
                          onChange={(e) => updateLine(ln.key, { unitCost: e.target.value })}
                          required
                        />
                      )}

                      <button
                        type="button"
                        aria-label="Remove item line"
                        disabled={lines.length === 1}
                        onClick={() => removeLine(ln.key)}
                        style={{ padding: '7px 0', textAlign: 'center', fontSize: 15, color: lines.length === 1 ? '#bbb' : '#9c2e21' }}
                      >
                        ×
                      </button>
                    </div>
                  )
                })}
              </div>
              <button type="button" onClick={addLine} style={{ marginTop: 10, padding: '6px 12px', fontSize: 12.5 }}>
                + Add line
              </button>
            </div>

            {mode === 'adj' ? (
              <label>
                REASON *
                <input
                  type="text"
                  required
                  placeholder="e.g. damaged in the rack, physical count difference"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
            ) : (
              <label>
                NOTE
                <textarea
                  rows={2}
                  placeholder={mode === 'issue' ? 'What it is for, site readiness, delivery window…' : 'Optional note…'}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
            )}
          </div>

          <footer>
            <button type="button" onClick={onClose} disabled={busy}>Cancel</button>
            <button type="submit" className="primary" disabled={busy}>
              {busy ? 'Saving…' : meta.cta}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}
