import { useState } from 'react'
import { apiRequest } from '../lib/api'
import { buildApiUrl } from '../lib/apiUrl'

const inr = (v) =>
  `₹${(Number(v) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export default function PurchaseOrderModal({
  vendors = [],
  items = [],
  presetVendorId = '',
  presetItemId = '',
  presetRate = '',
  onClose,
  onCreated,
}) {
  const activeVendors = vendors.filter((v) => String(v.status || 'Active').toLowerCase() !== 'blacklisted')
  const [vendorId, setVendorId] = useState(presetVendorId || activeVendors[0]?.id || '')
  const [itemId, setItemId] = useState(presetItemId || items[0]?.id || '')
  const [quantity, setQuantity] = useState('1')
  const [unitPrice, setUnitPrice] = useState(presetRate ? String(presetRate) : '')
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

  const qtyNum = Number(quantity) || 0
  const rateNum = Number(unitPrice) || 0
  const subTotal = qtyNum * rateNum
  const gstAmount = Math.round(subTotal * 18) / 100
  const grandTotal = subTotal + gstAmount

  const selectedVendor = activeVendors.find((v) => v.id === vendorId)
  const selectedItem = items.find((i) => i.id === itemId)

  const handleSubmit = async (andDownloadPdf = true) => {
    if (!vendorId) { setError('Select a vendor.'); return }
    if (!itemId) { setError('Select an item.'); return }
    if (!(qtyNum > 0)) { setError('Enter a valid positive quantity.'); return }
    if (!(rateNum > 0)) { setError('Enter a valid positive unit rate.'); return }
    if (!expectedDeliveryDate) { setError('Select a required-by delivery date.'); return }

    setBusy(true)
    setError('')
    try {
      const res = await apiRequest('/purchase-orders', {
        method: 'POST',
        body: {
          vendorId,
          expectedDeliveryDate,
          notes: [deliverySite ? `Deliver to: ${deliverySite}` : '', paymentTerms ? `Payment: ${paymentTerms}` : '', notes].filter(Boolean).join(' · '),
          lines: [{ itemId, quantity: qtyNum, unitPrice: String(rateNum) }],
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
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1450,
        background: 'rgba(15, 23, 42, 0.48)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose?.() }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          width: '100%',
          maxWidth: '660px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '22px 24px',
          boxShadow: '0 24px 60px rgba(15, 23, 42, 0.25)',
          color: '#111827',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Raise purchase order</h2>
            <div style={{ fontSize: '12px', color: '#4b5563', marginTop: '2px' }}>
              To <strong>{selectedVendor?.name || 'select vendor'}</strong> · a linked delivery task is created for the required-by date
            </div>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#6b7280', lineHeight: 1 }}>×</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px', fontSize: '12.5px' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600 }}>Vendor *</span>
            <select value={vendorId} onChange={(e) => setVendorId(e.target.value)} style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }}>
              <option value="">Select vendor…</option>
              {activeVendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600 }}>Required by *</span>
            <input type="date" value={expectedDeliveryDate} onChange={(e) => setExpectedDeliveryDate(e.target.value)} style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', gridColumn: '1 / -1' }}>
            <span style={{ fontWeight: 600 }}>Item *</span>
            <select value={itemId} onChange={(e) => setItemId(e.target.value)} style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }}>
              <option value="">Select item…</option>
              {items.slice(0, 300).map((it) => <option key={it.id} value={it.id}>{it.name}</option>)}
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600 }}>Quantity *</span>
            <input type="number" min="1" step="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600 }}>Unit rate (₹ before GST) *</span>
            <input type="number" min="0" step="0.01" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} placeholder="e.g. 3049.65" style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600 }}>Deliver to</span>
            <input type="text" value={deliverySite} onChange={(e) => setDeliverySite(e.target.value)} style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600 }}>Payment terms</span>
            <input type="text" value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', gridColumn: '1 / -1' }}>
            <span style={{ fontWeight: 600 }}>Notes</span>
            <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Delivery or inspection instructions…" style={{ height: '34px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }} />
          </label>
        </div>

        {/* Live PO Totals Preview */}
        <div style={{ background: '#F8FAF9', border: '1px solid #D1E3DC', borderRadius: '10px', padding: '12px 14px', marginBottom: '14px', fontSize: '12.5px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span>{selectedItem?.name || 'Selected item'} × {qtyNum}</span>
            <span>Sub total: <strong>{inr(subTotal)}</strong></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4b5563', marginBottom: '4px' }}>
            <span>GST @ 18%</span>
            <span>{inr(gstAmount)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700, color: '#0F4C3A', borderTop: '1px solid #D1E3DC', paddingTop: '6px' }}>
            <span>Grand Total (incl. GST)</span>
            <span>{inr(grandTotal)}</span>
          </div>
        </div>

        {error && <div role="alert" style={{ fontSize: '12px', color: '#b42318', background: '#fef2f2', padding: '8px 10px', borderRadius: '8px', marginBottom: '10px' }}>{error}</div>}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <button type="button" onClick={onClose} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>Cancel</button>
          <button type="button" disabled={busy} onClick={() => handleSubmit(false)} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #0F4C3A', background: '#fff', color: '#0F4C3A', fontWeight: 600, cursor: 'pointer' }}>
            {busy ? 'Saving…' : 'Save PO'}
          </button>
          <button type="button" disabled={busy} onClick={() => handleSubmit(true)} style={{ padding: '7px 16px', borderRadius: '8px', border: 'none', background: '#0F4C3A', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            {busy ? 'Generating…' : 'Raise PO & Download PDF'}
          </button>
        </div>
      </div>
    </div>
  )
}
