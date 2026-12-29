import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

function dateDaysAgo(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}

export default function WhatsappOverviewPage() {
  const router = useRouter()
  const [preset, setPreset] = useState('30d')
  const [fromDate, setFromDate] = useState(() => dateDaysAgo(30))
  const [toDate, setToDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async (f = fromDate, t = toDate) => {
    setLoading(true)
    setError('')
    try {
      const qs = new URLSearchParams({ fromDate: f, toDate: t }).toString()
      const res = await apiRequest(`/api/v1/whatsapp/overview?${qs}`)
      setData(res)
    } catch (err) {
      setError(err?.message || 'Failed to load WhatsApp overview')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load(fromDate, toDate)
  }, [fromDate, toDate])

  const applyPreset = (p) => {
    setPreset(p)
    const today = new Date().toISOString().slice(0, 10)
    if (p === 'today') {
      setFromDate(today)
      setToDate(today)
    } else if (p === '7d') {
      setFromDate(dateDaysAgo(7))
      setToDate(today)
    } else if (p === '30d') {
      setFromDate(dateDaysAgo(30))
      setToDate(today)
    }
  }

  const s = data?.settings || {}
  const k = data?.kpis || {}
  const trends = data?.trends || []
  const maxTrend = Math.max(1, ...trends.map((t) => Math.max(t.incoming || 0, t.outgoing || 0)))

  return (
    <WhatsappLayout
      screenName="whatsapp"
      title="WhatsApp Overview"
      subtitle="Centralized Cloud API messaging health, volume, automations, and recent activity"
      actions={
        <>
          <button type="button" onClick={() => router.push('/whatsapp/inbox')} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            Open Inbox
          </button>
          <button type="button" onClick={() => load()} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>
            Refresh
          </button>
        </>
      }
    >
      {/* Date filter bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 16 }}>
        {[['today', 'Today'], ['7d', 'Last 7 days'], ['30d', 'Last 30 days'], ['custom', 'Custom']].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid #d1d5db',
              background: preset === key ? '#065f46' : '#fff',
              color: preset === key ? '#fff' : '#374151',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
        <input type="date" value={fromDate} onChange={(e) => { setPreset('custom'); setFromDate(e.target.value) }} style={{ padding: '5px 8px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12 }} />
        <span style={{ fontSize: 12, color: '#6b7280' }}>to</span>
        <input type="date" value={toDate} onChange={(e) => { setPreset('custom'); setToDate(e.target.value) }} style={{ padding: '5px 8px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 12 }} />
      </div>

      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 12, borderRadius: 10, marginBottom: 16 }}>{error}</div>}

      {/* Connection Banner */}
      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginBottom: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: s.configured ? '#10b981' : '#f59e0b' }} />
            <strong style={{ fontSize: 15 }}>{s.configured ? 'WhatsApp Cloud API Connected' : 'WhatsApp Configuration Needed'}</strong>
            <StatusPill status={s.configured ? 'APPROVED' : 'PENDING'} />
          </div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            Business: <strong>{s.verifiedName || 'Clear Energy'}</strong> · Number: <strong>{s.registeredNumber || 'Configured via Meta'}</strong> · WABA ID: <code>{s.businessAccountId || '—'}</code> · Phone ID: <code>{s.phoneNumberId || '—'}</code>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#6b7280', textAlign: 'right' }}>
          <div>Last webhook: <strong>{fmtDateTime(s.lastWebhookAt)}</strong></div>
          <div>Last template sync: <strong>{fmtDateTime(s.lastTemplateSyncAt)}</strong></div>
        </div>
      </div>

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 12, marginBottom: 18 }}>
        {[
          ['Total Messages', k.totalMessages ?? 0, `${k.incomingMessages ?? 0} in · ${k.outgoingMessages ?? 0} out`],
          ['Sent / Accepted', k.sentMessages ?? 0, `${k.deliveryRate ?? 0}% delivery rate`],
          ['Delivered', k.deliveredMessages ?? 0, `${k.readMessages ?? 0} read (${k.readRate ?? 0}%)`],
          ['Failed', k.failedMessages ?? 0, `${k.failureRate ?? 0}% failure rate`],
          ['Unread Conversations', k.unreadConversations ?? 0, `${k.activeConversations ?? 0} open threads`],
          ['Active Automations', k.activeAutomations ?? 0, `${k.totalAutomations ?? 0} configured`],
          ['Approved Templates', k.approvedTemplates ?? 0, `${k.pendingTemplates ?? 0} pending · ${k.rejectedTemplates ?? 0} rejected`],
        ].map(([label, val, sub]) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>{label}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#111827', margin: '4px 0' }}>{loading ? '…' : val}</div>
            <div style={{ fontSize: 11, color: '#6b7280' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Chart + Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 700 }}>Daily Message Volume</h3>
          {trends.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: '#6b7280', fontSize: 13 }}>No messages recorded in the selected date range.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {trends.slice(-14).map((t) => (
                <div key={t.date} style={{ display: 'grid', gridTemplateColumns: '85px 1fr 70px', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <span style={{ color: '#4b5563' }}>{t.date}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <div style={{ height: 7, borderRadius: 4, background: '#10b981', width: `${Math.round(((t.outgoing || 0) / maxTrend) * 100)}%`, minWidth: t.outgoing ? 4 : 0 }} title={`Outgoing: ${t.outgoing}`} />
                    <div style={{ height: 7, borderRadius: 4, background: '#3b82f6', width: `${Math.round(((t.incoming || 0) / maxTrend) * 100)}%`, minWidth: t.incoming ? 4 : 0 }} title={`Incoming: ${t.incoming}`} />
                  </div>
                  <span style={{ textAlign: 'right', color: '#374151', fontWeight: 600 }}>{t.outgoing}↑ / {t.incoming}↓</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 700 }}>Recent WhatsApp Activity</h3>
          {(data?.recentActivity || []).length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: '#6b7280', fontSize: 13 }}>No recent messages yet.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(data?.recentActivity || []).slice(0, 8).map((m) => (
                <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingBottom: 8, borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {m.direction === 'inbound' ? '← Inbound' : '→ Outbound'} · +{m.phoneDigits}
                    </div>
                    <div style={{ fontSize: 12, color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {m.templateName ? `Template: ${m.templateName}` : m.content}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <StatusPill status={m.status} />
                    <div style={{ fontSize: 10, color: '#9ca3af', marginTop: 2 }}>{fmtDateTime(m.createdAt)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </WhatsappLayout>
  )
}
