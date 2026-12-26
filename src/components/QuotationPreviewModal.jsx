import { buildApiUrl } from '../lib/apiUrl'

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const inr = (v) => {
  const n = Number(v)
  if (!Number.isFinite(n) || n <= 0) return '—'
  return `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function buildDocHtml(title, q, qno, isEst) {
  const rate = Number(q.price) || 0
  const gstPct = Number(q.gst) || 18
  const gstAmt = Math.round(rate * gstPct) / 100
  const total = rate + gstAmt
  const subtitle = isEst ? 'Estimate · budgetary' : 'Quotation · GSTIN on file in Grid'
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
body{font:13px/1.5 Arial,Helvetica,sans-serif;color:#222;max-width:800px;margin:30px auto;padding:0 24px}
.dh{display:flex;justify-content:space-between;border-bottom:2px solid #222;padding-bottom:10px;margin-bottom:14px}
.dh b{font-size:17px}small{color:#666}
table{width:100%;border-collapse:collapse;margin:14px 0}
th,td{border:1px solid #ccc;padding:7px 9px;text-align:left}
th{background:#f3f3f3;font-size:11px;text-transform:uppercase;letter-spacing:.05em}
.r{text-align:right}.meta{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}
.foot{margin-top:24px;font-size:11px;color:#666;border-top:1px solid #e5e7eb;padding-top:8px}
@media print{body{margin:0}}
</style></head><body>
<div class="dh">
  <div><b>${esc(q.vendor)}</b><br><small>${esc(subtitle)}${q.gstin ? ` · GSTIN ${esc(q.gstin)}` : ''}</small></div>
  <div style="text-align:right"><b>${esc(qno)}</b><br><small>Valid till ${esc(q.valid || '30 days')}</small></div>
</div>
<div class="meta">
  <div><b>To</b><br>Clear Thermal Energy (OPC) Pvt Ltd<br>LB Nagar, Hyderabad, Telangana</div>
  <div><b>Terms</b><br>Payment: ${esc(q.terms || 'Against PI')}<br>Delivery: ${esc(q.lead || 'ex-stock')}</div>
</div>
<table>
  <thead><tr><th>#</th><th>Item</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">GST ${gstPct} %</th><th class="r">Amount</th></tr></thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>${esc(q.item)}${q.note ? `<br><small>${esc(q.note)}</small>` : ''}</td>
      <td class="r">1 ${esc(q.unit || 'No.')}</td>
      <td class="r">${esc(inr(rate))}</td>
      <td class="r">${esc(inr(gstAmt))}</td>
      <td class="r"><b>${esc(inr(total))}</b></td>
    </tr>
  </tbody>
</table>
<div class="foot">Grid-generated quotation summary from persisted CRM metadata. Not an original supplier-issued signed PDF.</div>
</body></html>`
}

export default function QuotationPreviewModal({ quote, onClose, onUpload }) {
  const q = quote || {}
  const file = String(q.file || 'Quotation')
  const isWa = /whatsapp/i.test(file)
  const isEst = /estimate/i.test(file)
  const qno = /\.pdf$/i.test(file)
    ? file.replace(/\.pdf$/i, '')
    : isEst
      ? 'Estimate'
      : `WA-${String(q.vendor || 'QUOTE').replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase()}`

  const rate = Number(q.price) || 0
  const gstPct = Number(q.gst) || 18
  const gstAmt = Math.round(rate * gstPct) / 100
  const total = rate + gstAmt

  const handleDownload = () => {
    if (q.fileId && typeof window !== 'undefined') {
      window.open(buildApiUrl(`/files/${encodeURIComponent(q.fileId)}/download`), '_blank', 'noopener,noreferrer')
      return
    }
    if (isWa) {
      const txt = [
        `Grid-generated WhatsApp Quotation Summary (${qno})`,
        `Vendor: ${q.vendor || '—'}`,
        `Item: ${q.item || '—'}`,
        `Rate: ${inr(rate)} + GST ${gstPct}% (${inr(gstAmt)}) = ${inr(total)}`,
        `Delivery: ${q.lead || 'ex-stock'}`,
        `Payment: ${q.terms || 'Against PI'}`,
        `Valid till: ${q.valid || '—'}`,
        q.note ? `Note: ${q.note}` : '',
      ].filter(Boolean).join('\n')
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${qno}.txt`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 4000)
      return
    }
    const html = buildDocHtml(file, q, qno, isEst)
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${qno}.html`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={file}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1450,
        background: 'rgba(15, 23, 42, 0.48)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px',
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
          maxWidth: '760px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '22px 24px',
          boxShadow: '0 24px 60px rgba(15, 23, 42, 0.26)',
          color: '#111827',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{file}</h2>
            <div style={{ fontSize: '12.5px', color: '#4b5563', marginTop: '2px' }}>
              {q.vendor || 'Vendor'} · {q.item || 'Item'}
            </div>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer', color: '#6b7280', lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        {isWa ? (
          <div style={{ background: '#ECE5DD', borderRadius: '12px', padding: '18px', marginBottom: '14px' }}>
            <div style={{ fontSize: '11px', color: '#4b5563', marginBottom: '10px', textAlign: 'center' }}>
              Reconstructed quotation summary from Grid CRM metadata (no original WhatsApp attachment uploaded)
            </div>
            <div style={{ background: '#ffffff', borderRadius: '10px', padding: '12px 14px', maxWidth: '460px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px', padding: '10px', marginBottom: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#166534' }}>Quotation summary</div>
                <div style={{ fontWeight: 700, fontSize: '13.5px', margin: '2px 0' }}>{q.item}</div>
                <div style={{ fontWeight: 700, color: '#0F4C3A' }}>{inr(rate)} + GST {gstPct}% ({inr(total)} incl. GST)</div>
              </div>
              <div style={{ fontSize: '12.5px', color: '#1f2937' }}>
                Rate for <strong>{q.item}</strong>: {inr(rate)} + GST {gstPct}%, delivery {q.lead || 'ex-stock'}, payment {q.terms || 'Against PI'}.
              </div>
              <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '6px' }}>{q.vendor} · WhatsApp</div>
            </div>
          </div>
        ) : (
          <div style={{ border: '1px solid #d1d5db', borderRadius: '10px', padding: '20px 22px', background: '#ffffff', marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #1f2937', paddingBottom: '10px', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 700 }}>{q.vendor || 'Supplier'}</div>
                <div style={{ fontSize: '11.5px', color: '#6b7280' }}>
                  {isEst ? 'Estimate · budgetary' : 'Quotation · GSTIN on file in Grid'}{q.gstin ? ` · ${q.gstin}` : ''}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>{qno}</div>
                <div style={{ fontSize: '11.5px', color: '#6b7280' }}>Valid till {q.valid || '30 days'}</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '12.5px', marginBottom: '14px' }}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: '2px' }}>To</div>
                <div>Clear Thermal Energy (OPC) Pvt Ltd</div>
                <div style={{ color: '#4b5563' }}>LB Nagar, Hyderabad, Telangana</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: '2px' }}>Terms</div>
                <div>Payment: {q.terms || 'Against PI'}</div>
                <div>Delivery: {q.lead || 'ex-stock'}</div>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', marginBottom: '12px' }}>
              <thead>
                <tr style={{ background: '#f3f4f6' }}>
                  <th style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'left', width: '32px' }}>#</th>
                  <th style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'left' }}>Item</th>
                  <th style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>Qty</th>
                  <th style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>Rate</th>
                  <th style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>GST {gstPct}%</th>
                  <th style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #d1d5db', padding: '7px 8px' }}>1</td>
                  <td style={{ border: '1px solid #d1d5db', padding: '7px 8px' }}>
                    <div style={{ fontWeight: 600 }}>{q.item || '—'}</div>
                    {q.note && <div style={{ fontSize: '11.5px', color: '#6b7280', marginTop: '2px' }}>{q.note}</div>}
                  </td>
                  <td style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>1 {q.unit || 'No.'}</td>
                  <td style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>{inr(rate)}</td>
                  <td style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right' }}>{inr(gstAmt)}</td>
                  <td style={{ border: '1px solid #d1d5db', padding: '7px 8px', textAlign: 'right', fontWeight: 700 }}>{inr(total)}</td>
                </tr>
              </tbody>
            </table>

            <div style={{ fontSize: '11px', color: '#6b7280', borderTop: '1px solid #e5e7eb', paddingTop: '8px' }}>
              {q.fileId
                ? 'Original supplier attachment uploaded and linked in Grid CRM.'
                : 'Grid-generated quotation summary from persisted CRM metadata (original supplier PDF not yet uploaded).'}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <div>
            {!q.fileId && typeof onUpload === 'function' && (
              <button
                type="button"
                className="btn small"
                onClick={onUpload}
                style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #d1d5db', background: '#fff', fontSize: '12px', cursor: 'pointer' }}
              >
                Upload actual attachment
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="btn"
              onClick={onClose}
              style={{ padding: '7px 14px', borderRadius: '8px', border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}
            >
              Close
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={handleDownload}
              style={{ padding: '7px 16px', borderRadius: '8px', border: 'none', background: '#0F4C3A', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
            >
              {q.fileId ? 'Download original file' : isWa ? 'Download chat text (.txt)' : 'Download (.html)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
