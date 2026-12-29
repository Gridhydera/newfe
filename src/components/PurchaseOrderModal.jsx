import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../lib/api'
import { buildApiUrl } from '../lib/apiUrl'

const inr = (v) =>
  `₹${(Number(v) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const unwrap = (res) => res?.data ?? res
const asList = (v) => (Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : [])

function buildLinesFromQuotes(quotes, items, presetItemId = '', presetRate = '') {
  const todayIso = new Date().toISOString().slice(0, 10)
  const itemById = new Map(items.map((it) => [it.id, it]))
  const eligibleQuotes = (quotes || []).filter((q) => {
    if (q.superseded) return false
    const price = Number(q.unitPrice)
    if (!Number.isFinite(price) || price <= 0) return false
    if (q.validUntil && String(q.validUntil).slice(0, 10) < todayIso) return false
    return true
  })

  if (eligibleQuotes.length > 0) {
    return eligibleQuotes.map((q, idx) => {
      const it = itemById.get(q.itemId)
      const isPresetMatch = presetItemId && q.itemId === presetItemId
      return {
        key: q.id || `q-${idx}`,
        selected: presetItemId ? Boolean(isPresetMatch) : true,
        itemId: q.itemId || '',
        itemName: q.itemName || it?.name || 'Quoted item',
        quantity: '1',
        unitPrice: String(isPresetMatch && presetRate ? presetRate : q.unitPrice),
        gstPercent: String(q.gstPercent ?? 18),
        quoteRef: q.referenceNumber || q.quotationFile || '',
        fromQuote: true,
      }
    })
  }

  const presetItem = items.find((it) => it.id === presetItemId) || items[0] || null
  return [{
    key: `line-${Date.now()}`,
    selected: true,
    itemId: presetItem?.id || '',
    itemName: presetItem?.name || '',
    quantity: '1',
    unitPrice: presetRate ? String(presetRate) : '',
    gstPercent: '18',
    quoteRef: '',
    fromQuote: false,
  }]
}

export default function PurchaseOrderModal({
  vendors = [],
  items = [],
  presetVendorId = '',
  presetVendorQuotes = [],
  presetItemId = '',
  presetRate = '',
  onClose,
  onCreated,
}) {
  const poEligibleVendors = useMemo(
    () =>
      vendors.filter((v) => {
        const st = String(v.status || 'Active').toLowerCase()
        return st !== 'blacklisted' && st !== 'on hold'
      }),
    [vendors],
  )
  const initialVendorId = presetVendorId || poEligibleVendors[0]?.id || ''
  const [vendorId, setVendorId] = useState(initialVendorId)
  const [quotesLoading, setQuotesLoading] = useState(false)
  const [lines, setLines] = useState(() =>
    buildLinesFromQuotes(presetVendorId ? presetVendorQuotes : [], items, presetItemId, presetRate),
  )
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + 7)
    return d.toISOString().slice(0, 10)
  })
  const [deliverySite, setDeliverySite] = useState('LB Nagar Main Warehouse, Hyderabad')
  const [paymentTerms, setPaymentTerms] = useState('Against PI')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (presetVendorId) setVendorId(presetVendorId)
  }, [presetVendorId])

  useEffect(() => {
    if (!vendorId) {
      setLines(buildLinesFromQuotes([], items, presetItemId, presetRate))
      return
    }
    const vendorObj = vendors.find((v) => v.id === vendorId)
    if (vendorObj?.paymentTerms) setPaymentTerms(vendorObj.paymentTerms)
    if (presetVendorId && vendorId === presetVendorId && presetVendorQuotes.length > 0) {
      setLines(buildLinesFromQuotes(presetVendorQuotes, items, presetItemId, presetRate))
    }
    let alive = true
    setQuotesLoading(true)
    apiRequest(`/vendors/${encodeURIComponent(vendorId)}/quotes?page=1&pageSize=100`)
      .then((res) => {
        if (!alive) return
        const fetched = asList(unwrap(res))
        setLines(buildLinesFromQuotes(fetched, items, presetItemId, presetRate))
      })
      .catch(() => {
        if (!alive) return
        setLines(buildLinesFromQuotes(presetVendorId && vendorId === presetVendorId ? presetVendorQuotes : [], items, presetItemId, presetRate))
      })
      .finally(() => {
        if (alive) setQuotesLoading(false)
      })
    return () => { alive = false }
  }, [vendorId])

  const selectedVendor = vendors.find((v) => v.id === vendorId)
  const vendorStatus = String(selectedVendor?.status || 'Active').toLowerCase()
  const vendorBlocked = vendorStatus === 'blacklisted' || vendorStatus === 'on hold'

  const activeLines = lines.filter((l) => l.selected)
  const totals = activeLines.reduce(
    (acc, l) => {
      const qty = Number(l.quantity) || 0
      const rate = Number(l.unitPrice) || 0
      const gst = Number(l.gstPercent === '' ? 18 : l.gstPercent) || 0
      const sub = qty * rate
      const tax = Math.round(sub * gst) / 100
      return { subTotal: acc.subTotal + sub, gstAmount: acc.gstAmount + tax }
    },
    { subTotal: 0, gstAmount: 0 },
  )
  const grandTotal = totals.subTotal + totals.gstAmount

  const updateLine = (key, patch) => {
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, ...patch } : l)))
  }

  const addBlankLine = () => {
    setLines((prev) => [
      ...prev,
      {
        key: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        selected: true,
        itemId: items[0]?.id || '',
        itemName: items[0]?.name || '',
        quantity: '1',
        unitPrice: '',
        gstPercent: '18',
        quoteRef: '',
        fromQuote: false,
      },
    ])
  }

  const removeLine = (key) => {
    setLines((prev) => prev.filter((l) => l.key !== key))
  }

  const handleSubmit = async (andDownloadPdf = true) => {
    if (!vendorId) { setError('Select a vendor.'); return }
    if (vendorBlocked) {
      setError(`Cannot raise a PO for ${selectedVendor?.name || 'this vendor'} because status is ${selectedVendor?.status}.`)
      return
    }
    if (!activeLines.length) { setError('Select or add at least one PO line.'); return }
    for (const l of activeLines) {
      if (!l.itemId && !l.itemName.trim()) { setError('Every selected PO line needs an item.'); return }
      if (!(Number(l.quantity) > 0)) { setError(`Enter a positive quantity for ${l.itemName || 'item'}.`); return }
      if (!(Number(l.unitPrice) > 0)) { setError(`Enter a positive unit rate for ${l.itemName || 'item'}.`); return }
    }
    if (!expectedDeliveryDate) { setError('Select a required-by delivery date.'); return }

    setBusy(true)
    setError('')
    try {
      const payloadLines = activeLines.map((l) => ({
        ...(l.itemId ? { itemId: l.itemId } : {}),
        itemName: l.itemName,
        quantity: Number(l.quantity),
        unitPrice: String(Number(l.unitPrice)),
        gstPercent: Number(l.gstPercent === '' ? 18 : l.gstPercent),
      }))
      const res = await apiRequest('/purchase-orders', {
        method: 'POST',
        body: {
          vendorId,
          expectedDeliveryDate,
          notes: [deliverySite ? `Deliver to: ${deliverySite}` : '', paymentTerms ? `Payment: ${paymentTerms}` : '', notes].filter(Boolean).join(' · '),
          lines: payloadLines,
        },
      })
      const po = res?.data ?? res
      if (andDownloadPdf && po?.id) {
        const docRes = await apiRequest(`/purchase-orders/${encodeURIComponent(po.id)}/documents`, {
          method: 'POST',
          body: { format: 'pdf' },
        })
        const fid = docRes?.data?.resultFileId || docRes?.resultFileId
        if (fid && typeof window !== 'undefined') {
          const dl = await fetch(buildApiUrl(`/files/${encodeURIComponent(fid)}/download`), { credentials: 'include' })
          if (dl.ok) {
            const blob = await dl.blob()
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `${po.code || 'Purchase_Order'}.pdf`
            document.body.appendChild(a)
            a.click()
            a.remove()
            setTimeout(() => URL.revokeObjectURL(url), 5000)
          }
        }
      }
      onCreated?.(po)
      onClose?.()
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not create purchase order.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Raise purchase order"
      className="native-modal-shade"
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose?.() }}
    >
      <section className="native-modal" style={{ width: '760px' }}>
        <header>
          <div>
            <h2>Raise purchase order</h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#6E7470' }}>
              To <strong>{selectedVendor?.name || 'select vendor'}</strong> · linked delivery task created for the required-by date
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} disabled={busy}>×</button>
        </header>

        <div className="native-modal-scroll">
          {vendorBlocked && (
            <div className="native-error" role="alert" style={{ marginBottom: 12 }}>
              <strong>{selectedVendor?.name}</strong> is currently <strong>{selectedVendor?.status}</strong> and cannot be used for a new PO until resumed.
            </div>
          )}

          <div className="native-modal-grid" style={{ marginBottom: 16 }}>
            <label>
              Vendor *
              <select value={vendorId} onChange={(e) => setVendorId(e.target.value)} disabled={busy}>
                <option value="">Select vendor…</option>
                {selectedVendor && vendorBlocked && (
                  <option value={selectedVendor.id}>{selectedVendor.name} ({selectedVendor.status})</option>
                )}
                {poEligibleVendors.map((v) => (
                  <option key={v.id} value={v.id}>{v.name}{v.city ? ` (${v.city})` : ''}</option>
                ))}
              </select>
            </label>
            <label>
              Required by *
              <input type="date" value={expectedDeliveryDate} onChange={(e) => setExpectedDeliveryDate(e.target.value)} />
            </label>
            <label>
              Deliver to
              <input type="text" value={deliverySite} onChange={(e) => setDeliverySite(e.target.value)} />
            </label>
            <label>
              Payment terms
              <input type="text" value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} />
            </label>
            <label style={{ gridColumn: '1 / -1' }}>
              Notes
              <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Delivery or inspection instructions…" />
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#0F4C3A', letterSpacing: '.04em', textTransform: 'uppercase' }}>
              PO Lines {quotesLoading ? '· Loading quotes…' : `· ${activeLines.length} selected`}
            </div>
            <button type="button" onClick={addBlankLine} style={{ padding: '5px 10px', fontSize: 12 }}>+ Add line</button>
          </div>

          <div style={{ border: '1px solid #e0d9ca', borderRadius: 8, overflowX: 'auto', marginBottom: 14 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ background: '#F8FAF9', textAlign: 'left', borderBottom: '1px solid #e0d9ca' }}>
                  <th style={{ padding: '8px 6px', width: 28 }}></th>
                  <th style={{ padding: '8px 8px' }}>Item</th>
                  <th style={{ padding: '8px 6px', width: 72 }}>Qty</th>
                  <th style={{ padding: '8px 6px', width: 112 }}>Rate (₹)</th>
                  <th style={{ padding: '8px 6px', width: 68 }}>GST %</th>
                  <th style={{ padding: '8px 8px', width: 110, textAlign: 'right' }}>Amount (₹)</th>
                  <th style={{ padding: '8px 6px', width: 28 }}></th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => {
                  const rowAmt = (Number(l.quantity) || 0) * (Number(l.unitPrice) || 0)
                  return (
                    <tr key={l.key} style={{ borderBottom: '1px solid #f1ece0', opacity: l.selected ? 1 : 0.55 }}>
                      <td style={{ padding: '6px', textAlign: 'center' }}>
                        <input
                          type="checkbox"
                          checked={l.selected}
                          onChange={(e) => updateLine(l.key, { selected: e.target.checked })}
                          style={{ width: 'auto', margin: 0 }}
                        />
                      </td>
                      <td style={{ padding: '6px 8px' }}>
                        {l.fromQuote ? (
                          <div>
                            <div style={{ fontWeight: 600 }}>{l.itemName}</div>
                            {l.quoteRef ? <div style={{ fontSize: 10.5, color: '#6E7470' }}>Quote: {l.quoteRef}</div> : null}
                          </div>
                        ) : (
                          <select
                            value={l.itemId}
                            onChange={(e) => {
                              const picked = items.find((it) => it.id === e.target.value)
                              updateLine(l.key, { itemId: e.target.value, itemName: picked?.name || '' })
                            }}
                            style={{ margin: 0, padding: '5px 7px', fontSize: 12 }}
                          >
                            <option value="">Select item…</option>
                            {items.slice(0, 300).map((it) => <option key={it.id} value={it.id}>{it.name}</option>)}
                          </select>
                        )}
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={l.quantity}
                          onChange={(e) => updateLine(l.key, { quantity: e.target.value })}
                          style={{ margin: 0, padding: '5px 7px', fontSize: 12 }}
                        />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={l.unitPrice}
                          onChange={(e) => updateLine(l.key, { unitPrice: e.target.value })}
                          style={{ margin: 0, padding: '5px 7px', fontSize: 12 }}
                        />
                      </td>
                      <td style={{ padding: '6px' }}>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={l.gstPercent}
                          onChange={(e) => updateLine(l.key, { gstPercent: e.target.value })}
                          style={{ margin: 0, padding: '5px 7px', fontSize: 12 }}
                        />
                      </td>
                      <td style={{ padding: '6px 8px', textAlign: 'right', fontFamily: 'JetBrains Mono, monospace' }}>
                        {inr(rowAmt)}
                      </td>
                      <td style={{ padding: '6px', textAlign: 'center' }}>
                        {lines.length > 1 && (
                          <button
                            type="button"
                            aria-label="Remove line"
                            onClick={() => removeLine(l.key)}
                            style={{ border: 0, background: 'none', color: '#9c2e21', padding: 2, cursor: 'pointer', fontSize: 15 }}
                          >
                            ×
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div style={{ background: '#F8FAF9', border: '1px solid #D1E3DC', borderRadius: 10, padding: '12px 14px', fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span>Sub total ({activeLines.length} line{activeLines.length === 1 ? '' : 's'})</span>
              <strong>{inr(totals.subTotal)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4b5563', marginBottom: 4 }}>
              <span>GST</span>
              <span>{inr(totals.gstAmount)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700, color: '#0F4C3A', borderTop: '1px solid #D1E3DC', paddingTop: 6 }}>
              <span>Grand Total (incl. GST)</span>
              <span>{inr(grandTotal)}</span>
            </div>
          </div>

          {error && <div role="alert" className="native-error" style={{ marginTop: 12 }}>{error}</div>}
        </div>

        <footer>
          <button type="button" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="button" disabled={busy || vendorBlocked} onClick={() => handleSubmit(false)}>
            {busy ? 'Saving…' : 'Save PO'}
          </button>
          <button type="button" className="primary" disabled={busy || vendorBlocked} onClick={() => handleSubmit(true)}>
            {busy ? 'Generating…' : 'Raise PO & Download PDF'}
          </button>
        </footer>
      </section>
    </div>
  )
}
