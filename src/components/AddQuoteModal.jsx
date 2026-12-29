import { useMemo, useState } from 'react'
import { apiRequest } from '../lib/api'

export default function AddQuoteModal({
  vendors = [],
  items = [],
  units = [],
  presetVendorId = '',
  presetItemId = '',
  onClose,
  onSaved,
}) {
  const activeVendors = useMemo(
    () => vendors.filter((v) => String(v.status || 'Active').toLowerCase() !== 'blacklisted'),
    [vendors],
  )
  const activeItems = useMemo(
    () => items.filter((it) => it.active !== false && it.status !== 'merged'),
    [items],
  )
  const presetItem = activeItems.find((it) => it.id === presetItemId) || null
  const [vendorId, setVendorId] = useState(presetVendorId || activeVendors[0]?.id || '')
  const [itemSearch, setItemSearch] = useState(presetItem?.name || '')
  const [selectedItemId, setSelectedItemId] = useState(presetItemId || '')
  const [showItemMenu, setShowItemMenu] = useState(false)
  const [unitPrice, setUnitPrice] = useState('')
  const [gstPercent, setGstPercent] = useState('18')
  const [minimumOrderQuantity, setMinimumOrderQuantity] = useState('1')
  const [leadTime, setLeadTime] = useState('')
  const [paymentTerms, setPaymentTerms] = useState('Against PI')
  const [validUntil, setValidUntil] = useState('')
  const [productNote, setProductNote] = useState('')
  const [quoteFile, setQuoteFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const matchingItems = useMemo(() => {
    const q = itemSearch.trim().toLowerCase()
    const pool = q
      ? activeItems.filter((it) => `${it.name} ${it.sku || ''} ${it.hsn || ''}`.toLowerCase().includes(q))
      : activeItems
    return pool.slice(0, 60)
  }, [activeItems, itemSearch])

  const selectedItem = activeItems.find((it) => it.id === selectedItemId) || null
  const selectedVendor = activeVendors.find((v) => v.id === vendorId) || null

  const handleSubmit = async (e) => {
    e.preventDefault()
    const finalVendorId = presetVendorId || vendorId
    const typedItemName = itemSearch.trim()
    if (!finalVendorId) { setError('Select a vendor.'); return }
    if (!selectedItemId && !typedItemName) { setError('Select an item from the master or type an item name.'); return }
    const priceNum = Number(unitPrice)
    if (!Number.isFinite(priceNum) || priceNum <= 0) { setError('Enter a valid positive unit price (₹ before GST).'); return }
    if (quoteFile && quoteFile.size > 10 * 1024 * 1024) { setError('Quotation file must be 10 MB or smaller.'); return }

    setBusy(true)
    setError('')
    try {
      let fileId = ''
      let quotationFile = ''
      if (quoteFile) {
        const fd = new FormData()
        fd.append('file', quoteFile)
        fd.append('purpose', 'quotation')
        const upRes = await apiRequest('/files', { method: 'POST', body: fd })
        const uploaded = upRes?.data ?? upRes
        fileId = uploaded?.id || ''
        quotationFile = quoteFile.name
      }

      const leadTimeText = leadTime.trim()
      const leadDaysMatch = leadTimeText.match(/\d+/)
      const leadTimeDays = leadDaysMatch
        ? String(leadTimeText.toLowerCase().includes('week') || leadTimeText.toLowerCase().includes('wk') ? Number(leadDaysMatch[0]) * 7 : Number(leadDaysMatch[0]))
        : undefined

      const res = await apiRequest(`/vendors/${encodeURIComponent(finalVendorId)}/quotes`, {
        method: 'POST',
        body: {
          ...(selectedItemId ? { itemId: selectedItemId } : {}),
          itemName: selectedItem?.name || typedItemName,
          unitId: selectedItem?.unitId || units[0]?.id,
          unitPrice: String(priceNum),
          gstPercent: Number(gstPercent === '' ? 18 : gstPercent),
          ...(minimumOrderQuantity ? { minimumOrderQuantity: String(minimumOrderQuantity) } : {}),
          ...(leadTimeText ? { leadTime: leadTimeText } : {}),
          ...(leadTimeDays ? { leadTimeDays } : {}),
          ...(paymentTerms.trim() ? { paymentTerms: paymentTerms.trim() } : {}),
          ...(validUntil ? { validUntil } : {}),
          ...(productNote.trim() ? { productNote: productNote.trim(), notes: productNote.trim() } : {}),
          ...(fileId ? { fileId, attachmentIds: [fileId], quotationFile } : {}),
        },
      })
      onSaved?.(res?.data ?? res)
      onClose?.()
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not save quotation.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="native-modal-shade"
      onClick={(e) => { if (e.target === e.currentTarget && !busy) onClose?.() }}
    >
      <section className="native-modal" role="dialog" aria-modal="true" aria-label="Add Vendor Quotation">
        <header>
          <div>
            <h2>Add Vendor Quotation</h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#6E7470' }}>
              {selectedVendor ? `Vendor: ${selectedVendor.name}` : 'Pick a vendor and item from the master, or type a new item name'}
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} disabled={busy}>×</button>
        </header>
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="native-modal-scroll">
            {error && <p className="native-error" role="alert" style={{ marginTop: 0 }}>{error}</p>}
            <div className="native-modal-grid">
              {!presetVendorId && (
                <label style={{ gridColumn: '1 / -1' }}>
                  Vendor *
                  <select value={vendorId} onChange={(e) => setVendorId(e.target.value)} required>
                    <option value="">Select vendor…</option>
                    {activeVendors.map((v) => (
                      <option key={v.id} value={v.id}>{v.name}{v.city ? ` (${v.city})` : ''}</option>
                    ))}
                  </select>
                </label>
              )}

              <div style={{ gridColumn: '1 / -1', position: 'relative' }}>
                <label>
                  Item (search master or type a custom item) *
                  <input
                    type="text"
                    required
                    disabled={Boolean(presetItemId && presetItem)}
                    placeholder="Search item name, SKU, HSN — or type a custom item…"
                    value={itemSearch}
                    onFocus={() => setShowItemMenu(true)}
                    onBlur={() => setTimeout(() => setShowItemMenu(false), 180)}
                    onChange={(e) => {
                      const next = e.target.value
                      setItemSearch(next)
                      const exact = activeItems.find((it) => it.name.toLowerCase() === next.trim().toLowerCase())
                      setSelectedItemId(exact ? exact.id : '')
                      setShowItemMenu(true)
                    }}
                  />
                </label>
                {selectedItemId && selectedItem ? (
                  <small style={{ display: 'block', marginTop: 4, color: '#0F4C3A', fontSize: 11.5 }}>
                    Linked to master item: {selectedItem.name}{selectedItem.sku ? ` · ${selectedItem.sku}` : ''}
                  </small>
                ) : itemSearch.trim() ? (
                  <small style={{ display: 'block', marginTop: 4, color: '#6E7470', fontSize: 11.5 }}>
                    Will be saved as custom quoted item: &ldquo;{itemSearch.trim()}&rdquo;
                  </small>
                ) : null}
                {showItemMenu && !presetItemId && matchingItems.length > 0 && (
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
                      boxShadow: '0 10px 28px rgba(15, 23, 42, 0.14)',
                      zIndex: 50,
                    }}
                  >
                    {matchingItems.map((it) => (
                      <button
                        key={it.id}
                        type="button"
                        role="option"
                        aria-selected={it.id === selectedItemId}
                        onMouseDown={(e) => {
                          e.preventDefault()
                          setSelectedItemId(it.id)
                          setItemSearch(it.name)
                          setShowItemMenu(false)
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
                          padding: '8px 12px',
                          background: it.id === selectedItemId ? '#E4EEE9' : '#fff',
                          color: '#1F2421',
                          fontSize: 12.5,
                          cursor: 'pointer',
                        }}
                      >
                        <span style={{ fontWeight: 500 }}>{it.name}</span>
                        {it.sku ? <span style={{ color: '#6E7470', fontSize: 11 }}>{it.sku}</span> : null}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <label>
                Unit price (₹ before GST) *
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  placeholder="e.g. 3049.65"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                />
              </label>

              <label>
                GST %
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={gstPercent}
                  onChange={(e) => setGstPercent(e.target.value)}
                />
              </label>

              <label>
                MOQ
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={minimumOrderQuantity}
                  onChange={(e) => setMinimumOrderQuantity(e.target.value)}
                />
              </label>

              <label>
                Lead time
                <input
                  type="text"
                  placeholder="e.g. ex-stock, 5 days, 2–3 weeks"
                  value={leadTime}
                  onChange={(e) => setLeadTime(e.target.value)}
                />
              </label>

              <label>
                Payment terms
                <input
                  type="text"
                  placeholder="e.g. Against PI, 30 days credit"
                  value={paymentTerms}
                  onChange={(e) => setPaymentTerms(e.target.value)}
                />
              </label>

              <label>
                Valid till
                <input
                  type="date"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                />
              </label>

              <label style={{ gridColumn: '1 / -1' }}>
                Note about the product (make, model, certificates, delivery conditions)
                <textarea
                  rows={2}
                  placeholder="Make, model, test certificates, packing/freight terms…"
                  value={productNote}
                  onChange={(e) => setProductNote(e.target.value)}
                />
              </label>

              <label style={{ gridColumn: '1 / -1' }}>
                Quotation file / photo (PDF or image)
                <input
                  type="file"
                  accept=".pdf,image/*,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => setQuoteFile(e.target.files?.[0] || null)}
                />
                {quoteFile && (
                  <small style={{ color: '#0F4C3A', fontSize: 11.5 }}>
                    Attached: {quoteFile.name} ({Math.max(1, Math.round(quoteFile.size / 1024))} KB)
                  </small>
                )}
              </label>
            </div>
          </div>
          <footer>
            <button type="button" onClick={onClose} disabled={busy}>Cancel</button>
            <button type="submit" className="primary" disabled={busy}>
              {busy ? 'Saving…' : 'Save quote'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  )
}
