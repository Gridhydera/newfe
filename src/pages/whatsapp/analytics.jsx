import { useEffect, useState } from 'react'
import WhatsappLayout from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export default function WhatsappAnalyticsPage() {
  const [fromDate, setFromDate] = useState(() => daysAgo(30))
  const [toDate, setToDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const qs = new URLSearchParams({ fromDate, toDate }).toString()
      const res = await apiRequest(`/api/v1/whatsapp/analytics?${qs}`)
      setData(res)
    } catch (err) {
      setError(err?.message || 'Failed to load analytics')
    }
  }

  useEffect(() => { load() }, [fromDate, toDate])

  const k = data?.kpis || {}

  return (
    <WhatsappLayout screenName="whatsapp-analytics" title="WhatsApp Analytics" subtitle="Database-backed delivery, read, template, and automation performance">
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
        <span style={{ fontSize: 12, color: '#6b7280' }}>to</span>
        <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={{ padding: '6px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
      </div>
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 12, marginBottom: 18 }}>
        {[
          ['Total Messages', k.totalMessages ?? 0],
          ['Incoming', k.incomingMessages ?? 0],
          ['Outgoing', k.outgoingMessages ?? 0],
          ['Delivery Rate', `${k.deliveryRate ?? 0}%`],
          ['Read Rate', `${k.readRate ?? 0}%`],
          ['Failure Rate', `${k.failureRate ?? 0}%`],
        ].map(([label, val]) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>{label}</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 4 }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Template Performance</h3>
          {(data?.templatePerformance || []).length === 0 ? (
            <div style={{ color: '#6b7280', fontSize: 13 }}>No template messages sent in this range.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
                  <th style={{ padding: 6 }}>Template</th>
                  <th style={{ padding: 6 }}>Sent</th>
                  <th style={{ padding: 6 }}>Delivered</th>
                  <th style={{ padding: 6 }}>Read</th>
                  <th style={{ padding: 6 }}>Failed</th>
                </tr>
              </thead>
              <tbody>
                {(data?.templatePerformance || []).map((t) => (
                  <tr key={t.templateName} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: 6, fontWeight: 600 }}>{t.templateName}</td>
                    <td style={{ padding: 6 }}>{t.sent}</td>
                    <td style={{ padding: 6 }}>{t.delivered}</td>
                    <td style={{ padding: 6 }}>{t.read}</td>
                    <td style={{ padding: 6, color: t.failed ? '#dc2626' : '#6b7280' }}>{t.failed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Automation Performance</h3>
          {(data?.automationPerformance || []).length === 0 ? (
            <div style={{ color: '#6b7280', fontSize: 13 }}>No automations configured yet.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
                  <th style={{ padding: 6 }}>Rule</th>
                  <th style={{ padding: 6 }}>Event</th>
                  <th style={{ padding: 6 }}>Success</th>
                  <th style={{ padding: 6 }}>Failed</th>
                </tr>
              </thead>
              <tbody>
                {(data?.automationPerformance || []).map((a) => (
                  <tr key={a.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: 6, fontWeight: 600 }}>{a.name}</td>
                    <td style={{ padding: 6 }}><code>{a.triggerEvent}</code></td>
                    <td style={{ padding: 6, color: '#047857' }}>{a.successCount}</td>
                    <td style={{ padding: 6, color: a.failureCount ? '#dc2626' : '#6b7280' }}>{a.failureCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </WhatsappLayout>
  )
}
