import { useEffect, useState } from 'react'
import { useNative } from './NativeContext'
import GlobalSearchPanel from './GlobalSearchPanel'
import VendorImportModal from '../components/VendorImportModal'
import QuotationPreviewModal from '../components/QuotationPreviewModal'
import PurchaseOrderModal from '../components/PurchaseOrderModal'
import AddQuoteModal from '../components/AddQuoteModal'
export default function NativeDialog() {
  const { dialog, Dialog, Toast, dispatch, navigate } = useNative(),
    [values, Values] = useState({}),
    [error, Error] = useState(''),
    [busy, Busy] = useState(false),
    [rejectOpen, RejectOpen] = useState(false),
    [rejectReason, RejectReason] = useState('')
  useEffect(() => {
    Values(dialog?.initialValues || {})
    Error('')
    RejectOpen(false)
    RejectReason('')
  }, [dialog])
  useEffect(() => {
    if (!dialog) return
    function key(e) {
      if (e.key === 'Escape') Dialog(null)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [dialog])
  if (!dialog) return null
  if (dialog.kind === 'vendor-import') {
    return <VendorImportModal onClose={() => Dialog(null)} onImported={dialog.onImported} />
  }
  if (dialog.kind === 'quotation-preview') {
    return <QuotationPreviewModal quote={dialog.quote} onClose={() => Dialog(null)} onUpload={dialog.onUpload} />
  }
  if (dialog.kind === 'add-quote') {
    return (
      <AddQuoteModal
        vendors={dialog.vendors}
        items={dialog.items}
        units={dialog.units}
        presetVendorId={dialog.presetVendorId}
        presetItemId={dialog.presetItemId}
        onClose={() => Dialog(null)}
        onSaved={dialog.onSaved}
      />
    )
  }
  if (dialog.kind === 'purchase-order') {
    return (
      <PurchaseOrderModal
        vendors={dialog.vendors}
        items={dialog.items}
        presetVendorId={dialog.presetVendorId}
        presetVendorQuotes={dialog.presetVendorQuotes}
        presetItemId={dialog.presetItemId}
        presetRate={dialog.presetRate}
        onClose={() => Dialog(null)}
        onCreated={dialog.onCreated}
      />
    )
  }
  async function submit(e) {
    e.preventDefault()
    Busy(true)
    Error('')
    try {
      if (dialog.onSave) {
        const ok = await dialog.onSave(values)
        if (ok === false) return
      } else if (dialog.onConfirm) await dialog.onConfirm()
      else {
        dispatch({
          type: 'record',
          module: dialog.title,
          record: {
            id: 'react-' + Date.now(),
            name: values.Name || values.Title || dialog.title,
            values,
            status: 'Saved',
          },
        })
        Toast(dialog.title + ' saved in this workspace session')
      }
      Dialog(null)
    } catch (e) {
      Error(e.message)
    } finally {
      Busy(false)
    }
  }
  let fields = dialog.fields || (
    dialog.kind === 'role'
      ? ['Name']
      : dialog.kind === 'note'
        ? ['Message']
        : dialog.kind === 'inventory'
          ? ['Warehouse', 'Item', 'Quantity', 'Reason']
        : ['Name', 'Description'])
  if (dialog.kind === 'confirm') fields = []
  return (
    <div
      className="native-modal-shade"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) Dialog(null)
      }}
    >
      <section className="native-modal" role="dialog" aria-modal="true" aria-label={dialog.title}>
        <header>
          <div>
            <h2>{dialog.title}</h2>
            {dialog.subtitle && (
              <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#6E7470' }}>{dialog.subtitle}</p>
            )}
          </div>
          <button aria-label="Close" onClick={() => Dialog(null)} disabled={busy}>
            ×
          </button>
        </header>
        {dialog.kind === 'search' ? (
          <GlobalSearchPanel onNavigate={navigate} onClose={() => Dialog(null)} />
        ) : dialog.kind === 'unported' ? (
          <div className="native-modal-body">
            <p>{dialog.message}</p>
            <button onClick={() => Dialog(null)}>Close</button>
          </div>
        ) : ['download', 'external'].includes(dialog.kind) ? (
          <div className="native-modal-body">
            <a
              href={dialog.url}
              download={dialog.filename}
              target={dialog.kind === 'external' ? '_blank' : undefined}
              rel="noreferrer"
            >
              {dialog.kind === 'download' ? 'Download file' : 'Open link'}
            </a>
          </div>
        ) : dialog.kind === 'print' ? (
          <div className="native-modal-body">
            <button onClick={() => window.print()}>Print</button>
          </div>
        ) : dialog.kind === 'actions' ? (
          <div className="native-modal-body">
            {dialog.actions.map((action) => (
              <button
                key={action.label}
                disabled={busy}
                onClick={async () => {
                  Busy(true)
                  try {
                    await action.run()
                    Dialog(null)
                  } catch (e) {
                    Error(e.message)
                  } finally {
                    Busy(false)
                  }
                }}
              >
                {action.label}
              </button>
            ))}
            {error && (
              <p className="native-error" role="alert">
                {error}
              </p>
            )}
          </div>
        ) : dialog.kind === 'menu' ? (
          <div className="native-modal-body">
            {['View details', 'Edit', 'Add note', 'Move to Trash'].map((a) => (
              <button
                key={a}
                onClick={() =>
                  Dialog({
                    kind: a === 'Move to Trash' ? 'confirm' : a === 'Add note' ? 'note' : 'form',
                    title: a,
                  })
                }
              >
                {a}
              </button>
            ))}
          </div>
        ) : (
          <form onSubmit={submit} autoComplete={dialog.autoComplete || 'off'}>
            <div className="native-modal-scroll">
              {error && (
                <p className="native-error" role="alert">
                  {error}
                </p>
              )}
              {typeof dialog.renderSummary === 'function' && dialog.renderSummary(values)}
              {dialog.kind === 'confirm' ? (
                <p>{dialog.message || 'Confirm this change?'}</p>
              ) : (
                <div className="native-modal-grid">
                  {fields.map((field, i) => {
                    const name = typeof field === 'string' ? field : field.name,
                      key = typeof field === 'string' ? field : field.key || field.name,
                      required = typeof field === 'string' ? i === 0 : typeof field.required === 'function' ? field.required(values) : !!field.required
                    return field.type === 'link' ? <a key={key} href={field.href} download>{name}</a> : <label key={key} htmlFor={'native-dialog-' + i} style={field.fullWidth ? { gridColumn: '1 / -1' } : undefined}>
                      {name}
                      {required ? ' *' : ''}
                      {field.type === 'checkbox' ? (
                        <input
                          id={'native-dialog-' + i}
                          type="checkbox"
                          checked={!!values[key]}
                          onChange={(e) => Values((v) => ({ ...v, [key]: e.target.checked }))}
                        />
                      ) : field.type === 'file' ? (
                        <input
                          id={'native-dialog-' + i}
                          type="file"
                          accept={field.accept || '.csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}
                          multiple={!!field.multiple}
                          required={required}
                          onChange={(e) => Values((v) => ({ ...v, [key]: field.multiple ? Array.from(e.target.files || []) : e.target.files?.[0] || null }))}
                        />
                      ) : field.type === 'select' ? (
                        <select
                          id={'native-dialog-' + i}
                          required={required}
                          value={values[key] || ''}
                          onChange={(e) => Values((v) => {
                            const next = { ...v, [key]: e.target.value }
                            for (const resetKey of field.resets || []) next[resetKey] = ''
                            return next
                          })}
                        >
                          <option value="">Select {name.toLowerCase()}</option>
                          {(typeof field.options === 'function' ? field.options(values) : field.options || []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                        </select>
                      ) : /description|specification|reason|message/i.test(name) ? (
                        <textarea
                          id={'native-dialog-' + i}
                          required={required}
                          placeholder={field.placeholder}
                          value={values[key] || ''}
                          onChange={(e) => Values((v) => ({ ...v, [key]: e.target.value }))}
                        />
                      ) : (
                        <input
                          id={'native-dialog-' + i}
                          required={required}
                          type={field.type || (name === 'Quantity' ? 'number' : 'text')}
                          placeholder={field.placeholder}
                          autoComplete={field.autoComplete || (field.type === 'password' ? 'new-password' : field.type === 'email' ? 'off' : undefined)}
                          minLength={field.minLength}
                          maxLength={field.maxLength}
                          min={field.min ?? (name === 'Quantity' ? 1 : undefined)}
                          max={field.max}
                          step={field.step}
                          value={values[key] || ''}
                          onChange={(e) => Values((v) => ({ ...v, [key]: e.target.value }))}
                        />
                      )}
                    </label>
                  })}
                </div>
              )}
              {rejectOpen && typeof dialog.onReject === 'function' && (
                <div style={{ marginTop: 14, padding: 12, borderRadius: 8, background: '#FFF5F3', border: '1px solid #EEC8BF' }}>
                  <label htmlFor="native-dialog-reject-reason" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#9C2E21' }}>
                    Rejection reason *
                    <textarea
                      id="native-dialog-reject-reason"
                      placeholder="Explain why this request is rejected…"
                      value={rejectReason}
                      onChange={(e) => RejectReason(e.target.value)}
                      style={{ marginTop: 6, width: '100%' }}
                    />
                  </label>
                </div>
              )}
            </div>
            <footer>
              {typeof dialog.onReject === 'function' && (
                <button
                  type="button"
                  className="native-btn-danger"
                  style={{ marginRight: 'auto' }}
                  disabled={busy}
                  onClick={async () => {
                    if (!rejectOpen) { RejectOpen(true); return }
                    const trimmed = rejectReason.trim()
                    if (!trimmed) { Error('Please enter a rejection reason.'); return }
                    Busy(true)
                    Error('')
                    try {
                      await dialog.onReject(trimmed, values)
                      Dialog(null)
                    } catch (err) {
                      Error(err?.payload?.error?.message || err?.message || 'Could not reject request.')
                    } finally {
                      Busy(false)
                    }
                  }}
                >
                  {rejectOpen ? 'Confirm reject' : (dialog.rejectLabel || 'Reject')}
                </button>
              )}
              <button type="button" onClick={() => { if (rejectOpen) { RejectOpen(false); Error('') } else Dialog(null) }} disabled={busy}>
                {rejectOpen ? 'Back' : 'Cancel'}
              </button>
              {!rejectOpen && (
                <button className="primary" disabled={busy}>
                  {busy ? 'Saving…' : dialog.kind === 'confirm' ? 'Confirm' : (dialog.saveLabel || 'Save')}
                </button>
              )}
            </footer>
          </form>
        )}
      </section>
    </div>
  )
}
