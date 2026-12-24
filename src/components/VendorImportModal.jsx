import { useRef, useState } from 'react'
import { apiRequest } from '../lib/api'

const TEMPLATE_COLUMNS = [
  'Vendor Name',
  'Category',
  'City',
  'Contact Name',
  'Phone',
  'Email',
  'Item / Service',
  'Unit Price',
  'Lead Time (days)',
  'Payment Terms',
  'Valid Till',
  'GSTIN',
]

export default function VendorImportModal({ onClose, onImported }) {
  const fileRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [duplicateStrategy, setDuplicateStrategy] = useState('skip')

  const downloadTemplate = () => {
    const csv = '\ufeff' + TEMPLATE_COLUMNS.join(',') + '\r\n'
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Grid_Vendor_Import_Template.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
  }

  const handleFile = async (picked) => {
    if (!picked) return
    const name = String(picked.name || '')
    if (!/\.(xlsx|csv)$/i.test(name)) {
      setError('Please choose an .xlsx or .csv file.')
      return
    }
    setFile(picked)
    setError('')
    setPreview(null)
    setBusy(true)
    try {
      const fd = new FormData()
      fd.append('file', picked)
      fd.append('purpose', 'import')
      const upRes = await apiRequest('/files', { method: 'POST', body: fd })
      const uploaded = upRes?.data ?? upRes
      if (!uploaded?.id) throw new Error('File upload failed.')

      const prevRes = await apiRequest('/vendors/import/preview', {
        method: 'POST',
        body: {
          fileId: uploaded.id,
          columnMappings: {
            'Vendor Name': 'name',
            Category: 'categoryName',
            City: 'city',
            'Contact Name': 'contactName',
            Phone: 'phone',
            Email: 'email',
            'Item / Service': 'itemName',
            'Unit Price': 'unitPrice',
            'Lead Time (days)': 'leadTimeDays',
            'Payment Terms': 'paymentTerms',
            'Valid Till': 'validUntil',
            GSTIN: 'gstin',
          },
        },
      })
      const p = prevRes?.data ?? prevRes
      if ((p?.rows?.length || 0) > 2000) {
        throw new Error('Maximum 2,000 data rows allowed per import.')
      }
      setPreview(p)
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not validate the selected file.')
    } finally {
      setBusy(false)
    }
  }

  const handleCommit = async () => {
    if (!preview?.id || (preview?.errors?.length || 0) > 0) return
    setBusy(true)
    setError('')
    try {
      const res = await apiRequest('/vendors/import/commit', {
        method: 'POST',
        body: { previewId: preview.id, duplicateStrategy },
      })
      const job = res?.data ?? res
      onImported?.(job)
      onClose?.()
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Vendor import failed.')
    } finally {
      setBusy(false)
    }
  }

  const canImport = Boolean(preview?.id) && (preview?.rows?.length || 0) > 0 && (preview?.errors?.length || 0) === 0 && !busy

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Import vendor list"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1400,
        background: 'rgba(15, 23, 42, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          width: '100%',
          maxWidth: '580px',
          padding: '22px 24px',
          boxShadow: '0 20px 50px rgba(15, 23, 42, 0.22)',
          color: '#111827',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Import vendor list</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#6b7280', lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        <p style={{ margin: '0 0 14px', fontSize: '13px', color: '#4b5563', lineHeight: 1.5 }}>
          Upload an Excel (<code>.xlsx</code>) or CSV (<code>.csv</code>) file with column names in the first row
          (maximum 2,000 data rows). Existing vendors are matched by GSTIN or vendor name to prevent duplicates.
        </p>

        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            handleFile(e.dataTransfer.files?.[0])
          }}
          style={{
            background: dragging ? '#FEF3C7' : '#FFFBEB',
            border: '2px dashed #D97706',
            borderRadius: '12px',
            padding: '26px 18px',
            textAlign: 'center',
            cursor: 'pointer',
            marginBottom: '12px',
          }}
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".xlsx,.csv"
            hidden
            onChange={(e) => {
              handleFile(e.target.files?.[0])
              e.target.value = ''
            }}
          />
          <div style={{ fontWeight: 600, fontSize: '14px', color: '#92400E', marginBottom: '6px' }}>
            {file ? file.name : 'Drop your Excel or CSV file here'}
          </div>
          <div style={{ fontSize: '12px', color: '#78350F', marginBottom: '12px' }}>
            Accepts .xlsx and .csv · up to 2,000 rows
          </div>
          <button
            type="button"
            className="btn small"
            onClick={(e) => {
              e.stopPropagation()
              fileRef.current?.click()
            }}
            style={{
              background: '#ffffff',
              border: '1px solid #D97706',
              color: '#92400E',
              borderRadius: '8px',
              padding: '6px 14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Choose a file
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', fontSize: '12px' }}>
          <button
            type="button"
            onClick={downloadTemplate}
            style={{ background: 'none', border: 'none', padding: 0, color: '#0F4C3A', fontWeight: 600, textDecoration: 'underline', cursor: 'pointer' }}
          >
            Download the template (.csv)
          </button>
          <span style={{ color: '#6b7280' }}>12 supported columns</span>
        </div>

        <div style={{ fontSize: '11px', color: '#6b7280', background: '#f9fafb', borderRadius: '8px', padding: '8px 10px', marginBottom: '12px' }}>
          <strong>Columns:</strong> {TEMPLATE_COLUMNS.join(' · ')}
        </div>

        {busy && <div style={{ fontSize: '12px', color: '#0F4C3A', marginBottom: '10px' }}>Processing file…</div>}
        {error && <div role="alert" style={{ fontSize: '12px', color: '#b42318', background: '#fef2f2', padding: '8px 10px', borderRadius: '8px', marginBottom: '10px' }}>{error}</div>}

        {preview && (
          <div style={{ fontSize: '12px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px 12px', marginBottom: '12px' }}>
            <div>
              <strong>Preview ready:</strong> {preview.rows?.length || 0} row(s) parsed · {preview.errors?.length || 0} error(s)
            </div>
            {preview.errors?.length > 0 && (
              <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: '#b42318' }}>
                {preview.errors.slice(0, 5).map((err, i) => (
                  <li key={i}>Row {err.row}: {err.error}</li>
                ))}
              </ul>
            )}
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
              <span>Duplicate handling:</span>
              <select value={duplicateStrategy} onChange={(e) => setDuplicateStrategy(e.target.value)} style={{ fontSize: '12px', padding: '2px 6px' }}>
                <option value="skip">Skip existing duplicates</option>
                <option value="error">Stop on duplicate</option>
              </select>
            </label>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
          <button type="button" className="btn" onClick={onClose} style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary"
            disabled={!canImport}
            onClick={handleCommit}
            style={{
              padding: '7px 16px',
              borderRadius: '8px',
              border: 'none',
              background: canImport ? '#0F4C3A' : '#9ca3af',
              color: '#fff',
              fontWeight: 600,
              cursor: canImport ? 'pointer' : 'not-allowed',
            }}
          >
            Import
          </button>
        </div>
      </div>
    </div>
  )
}
