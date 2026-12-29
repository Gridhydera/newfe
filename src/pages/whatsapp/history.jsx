import { useEffect, useState } from 'react'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

export default function WhatsappHistoryPage() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [direction, setDirection] = useState('all')
  const [status, setStatus] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const qs = new URLSearchParams({ direction, status, ...(search ? { search } : {}) }).toString()
      const res = await apiRequest(`/api/v1/whatsapp/history?${qs}`)
      setItems(res?.items || [])
    } catch (err) {
      setError(err?.message || 'Failed to load message history')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [search, direction, status])

  const handleRetry = async (id) => {
    setError('')
    try {
      await apiRequest(`/api/v1/whatsapp/messages/${id}/retry`, { method: 'POST' })
      load()
    } catch (err) {
      setError(err?.message || 'Retry failed')
    }
  }

  return (
    <WhatsappLayout screenName="whatsapp-history" title="Message History" subtitle="Every incoming and outgoing WhatsApp Cloud API message across Grid">
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search contact, template, content…" style={{ width: 280, padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
        <select value={direction} onChange={(e) => setDirection(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
          <option value="all">All directions</option>
          <option value="outbound">Outbound</option>
          <option value="inbound">Inbound</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
          <option value="all">All statuses</option>
          <option value="accepted">Accepted</option>
          <option value="sent">Sent</option>
          <option value="delivered">Delivered</option>
          <option value="read">Read</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
              <th style={{ padding: '10px 12px' }}>Contact</th>
              <th style={{ padding: '10px 12px' }}>Direction</th>
              <th style={{ padding: '10px 12px' }}>Type / Template</th>
              <th style={{ padding: '10px 12px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Module</th>
              <th style={{ padding: '10px 12px' }}>Sent</th>
              <th style={{ padding: '10px 12px' }}>Delivered</th>
              <th style={{ padding: '10px 12px' }}>Read</th>
              <th style={{ padding: '10px 12px' }}>Failure</th>
              <th style={{ padding: '10px 12px', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={10} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>Loading…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={10} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>No messages found.</td></tr>
            ) : (
              items.map((m) => (
                <tr key={m.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ fontWeight: 600 }}>{m.contactName}</div>
                    <div style={{ fontSize: 11, color: '#6b7280' }}>{m.phoneNumber}</div>
                  </td>
                  <td style={{ padding: '10px 12px', textTransform: 'capitalize' }}>{m.direction}</td>
                  <td style={{ padding: '10px 12px' }}>{m.templateName ? `Template: ${m.templateName}` : m.messageType}</td>
                  <td style={{ padding: '10px 12px' }}><StatusPill status={m.status} /></td>
                  <td style={{ padding: '10px 12px' }}>{m.sourceModule || '—'}</td>
                  <td style={{ padding: '10px 12px' }}>{fmtDateTime(m.sentAt || m.createdAt)}</td>
                  <td style={{ padding: '10px 12px' }}>{fmtDateTime(m.deliveredAt)}</td>
                  <td style={{ padding: '10px 12px' }}>{fmtDateTime(m.readAt)}</td>
                  <td style={{ padding: '10px 12px', color: '#b91c1c', maxWidth: 180 }}>{m.failureReason || '—'}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    {m.status === 'failed' && m.direction === 'outbound' && (
                      <button type="button" onClick={() => handleRetry(m.id)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #dc2626', background: '#fff', color: '#dc2626', fontWeight: 600, cursor: 'pointer' }}>
                        Retry
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </WhatsappLayout>
  )
}
