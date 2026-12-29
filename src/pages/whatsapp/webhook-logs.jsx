import { useEffect, useState } from 'react'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

export default function WhatsappWebhookLogsPage() {
  const [items, setItems] = useState([])
  const [eventType, setEventType] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const qs = new URLSearchParams({ eventType }).toString()
      const res = await apiRequest(`/api/v1/whatsapp/webhook-logs?${qs}`)
      setItems(res?.items || [])
    } catch (err) {
      setError(err?.message || 'Failed to load webhook logs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [eventType])

  return (
    <WhatsappLayout
      screenName="whatsapp-webhook-logs"
      title="Webhook Logs"
      subtitle="Administrator-only sanitized Meta webhook audit trail (secrets and raw payloads redacted)"
      actions={
        <button type="button" onClick={load} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>
          Refresh
        </button>
      }
    >
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
        <select value={eventType} onChange={(e) => setEventType(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
          <option value="all">All event types</option>
          <option value="message">Incoming messages</option>
          <option value="status">Delivery statuses</option>
        </select>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
              <th style={{ padding: '10px 12px' }}>Timestamp</th>
              <th style={{ padding: '10px 12px' }}>Event Type</th>
              <th style={{ padding: '10px 12px' }}>Signature</th>
              <th style={{ padding: '10px 12px' }}>Processing</th>
              <th style={{ padding: '10px 12px' }}>Status / Type</th>
              <th style={{ padding: '10px 12px' }}>Provider Message ID</th>
              <th style={{ padding: '10px 12px' }}>Request ID</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>Loading…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={7} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>No webhook events recorded yet.</td></tr>
            ) : (
              items.map((w) => (
                <tr key={w.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '10px 12px' }}>{fmtDateTime(w.receivedAt || w.createdAt)}</td>
                  <td style={{ padding: '10px 12px', textTransform: 'capitalize' }}>{w.eventType}</td>
                  <td style={{ padding: '10px 12px' }}><StatusPill status={w.signatureValidated !== false ? 'APPROVED' : 'REJECTED'} /></td>
                  <td style={{ padding: '10px 12px' }}><StatusPill status={w.processingStatus === 'processed' ? 'DELIVERED' : 'PENDING'} /></td>
                  <td style={{ padding: '10px 12px' }}>{w.status || w.messageType || '—'}</td>
                  <td style={{ padding: '10px 12px' }}><code>{w.providerMessageId || '—'}</code></td>
                  <td style={{ padding: '10px 12px' }}><code>{w.requestId || '—'}</code></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </WhatsappLayout>
  )
}
