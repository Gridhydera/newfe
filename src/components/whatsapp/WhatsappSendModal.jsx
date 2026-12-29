import { useEffect, useState } from 'react'
import { apiRequest } from '../../lib/api'

export default function WhatsappSendModal({
  open,
  onClose,
  recipientName = '',
  recipientPhone = '',
  sourceModule = 'whatsapp',
  relatedEntityId = null,
  relatedEntityType = null,
  defaultText = '',
  onSent,
}) {
  const [phone, setPhone] = useState(recipientPhone)
  const [mode, setMode] = useState('template')
  const [templates, setTemplates] = useState([])
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [varValues, setVarValues] = useState({})
  const [textBody, setTextBody] = useState(defaultText)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!open) return
    setPhone(recipientPhone || '')
    setTextBody(defaultText || '')
    setError('')
    setSuccess('')
    apiRequest('/api/v1/whatsapp/templates')
      .then((res) => {
        const approved = (res?.items || []).filter((t) => t.status === 'APPROVED')
        setTemplates(approved)
        if (approved.length > 0 && !selectedTemplate) setSelectedTemplate(approved[0].name)
      })
      .catch(() => {})
  }, [open, recipientPhone, defaultText])

  if (!open) return null

  const activeTpl = templates.find((t) => t.name === selectedTemplate)
  const bodyComp = activeTpl?.components?.find((c) => c.type === 'BODY')
  const matches = String(bodyComp?.text || '').match(/\{\{\d+\}\}/g) || []
  const varIndices = Array.from(new Set(matches.map((m) => m.replace(/\D/g, '')))).sort()

  const handleSend = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    setSuccess('')
    try {
      const components =
        mode === 'template' && varIndices.length > 0
          ? [{ type: 'body', parameters: varIndices.map((idx) => ({ type: 'text', text: varValues[idx] || recipientName || '-' })) }]
          : []
      const res = await apiRequest('/api/v1/whatsapp/messages/send', {
        method: 'POST',
        body: {
          to: phone,
          type: mode,
          ...(mode === 'template'
            ? { templateName: selectedTemplate, languageCode: activeTpl?.language || 'en', components }
            : { textBody }),
          sourceModule,
          relatedEntityId,
          relatedEntityType,
        },
      })
      if (res?.status === 'failed') {
        setError('Message logged as failed — check WhatsApp Settings or 24-hour service window.')
      } else {
        setSuccess('Sent via Grid WhatsApp Cloud API and logged to Message History.')
        onSent?.(res)
      }
    } catch (err) {
      setError(err?.message || 'Failed to send WhatsApp message')
    } finally {
      setSending(false)
    }
  }

  const digits = String(phone || '').replace(/\D/g, '')
  const waMeHref = digits ? `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}?text=${encodeURIComponent(textBody || '')}` : '#'

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.45)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#fff', borderRadius: 14, width: '100%', maxWidth: 520, boxShadow: '0 20px 45px rgba(0,0,0,0.2)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Send via Grid WhatsApp</h3>
            {recipientName && <div style={{ fontSize: 12, color: '#6b7280' }}>{recipientName}</div>}
          </div>
          <button type="button" onClick={onClose} style={{ border: 'none', background: 'none', fontSize: 20, cursor: 'pointer', color: '#6b7280' }}>×</button>
        </div>
        <form onSubmit={handleSend} style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Recipient Phone</label>
            <input className="inp" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+919876543210" required style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" onClick={() => setMode('template')} style={{ flex: 1, padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db', background: mode === 'template' ? '#065f46' : '#fff', color: mode === 'template' ? '#fff' : '#374151', fontWeight: 600, cursor: 'pointer' }}>
              Approved Template
            </button>
            <button type="button" onClick={() => setMode('text')} style={{ flex: 1, padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db', background: mode === 'text' ? '#065f46' : '#fff', color: mode === 'text' ? '#fff' : '#374151', fontWeight: 600, cursor: 'pointer' }}>
              Free-form Text (24h Window)
            </button>
          </div>
          {mode === 'template' ? (
            <>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Approved Meta Template</label>
                <select value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
                  {templates.length === 0 && <option value="">No approved templates synced yet</option>}
                  {templates.map((t) => (
                    <option key={t.id} value={t.name}>{t.name} ({t.language})</option>
                  ))}
                </select>
              </div>
              {bodyComp?.text && (
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: 10, fontSize: 12, color: '#334155', whiteSpace: 'pre-wrap' }}>
                  {bodyComp.text}
                </div>
              )}
              {varIndices.map((idx) => (
                <div key={idx}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Variable {`{{${idx}}}`}</label>
                  <input value={varValues[idx] || ''} onChange={(e) => setVarValues((p) => ({ ...p, [idx]: e.target.value }))} placeholder={`Value for {{${idx}}}`} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
                </div>
              ))}
            </>
          ) : (
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Message</label>
              <textarea rows={4} value={textBody} onChange={(e) => setTextBody(e.target.value)} required style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
            </div>
          )}
          {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, fontSize: 12 }}>{error}</div>}
          {success && <div style={{ background: '#ecfdf5', color: '#047857', padding: 10, borderRadius: 8, fontSize: 12 }}>{success}</div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <a href={waMeHref} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#6b7280', textDecoration: 'underline' }}>
              External WhatsApp Web (not tracked)
            </a>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" onClick={onClose} style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>Close</button>
              <button type="submit" disabled={sending || (mode === 'template' && !selectedTemplate)} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                {sending ? 'Sending…' : 'Send via Grid'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
