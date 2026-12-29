import { useEffect, useState } from 'react'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

export default function WhatsappAutomationsPage() {
  const [items, setItems] = useState([])
  const [catalog, setCatalog] = useState([])
  const [runs, setRuns] = useState([])
  const [templates, setTemplates] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: '',
    triggerEvent: 'proposal.sent',
    recipientMode: 'contact',
    templateName: '',
    templateLanguage: 'en',
    delayMinutes: 0,
    delayHours: 0,
    scheduledAt: '',
    enabled: false,
  })
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const [autoRes, tplRes] = await Promise.all([
        apiRequest('/api/v1/whatsapp/automations'),
        apiRequest('/api/v1/whatsapp/templates'),
      ])
      setItems(autoRes?.items || [])
      setCatalog(autoRes?.catalog || [])
      setRuns(autoRes?.runs || [])
      const approved = (tplRes?.items || []).filter((t) => t.status === 'APPROVED')
      setTemplates(approved)
      if (approved.length > 0 && !form.templateName) setForm((p) => ({ ...p, templateName: approved[0].name }))
    } catch (err) {
      setError(err?.message || 'Failed to load automations')
    }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await apiRequest('/api/v1/whatsapp/automations', { method: 'POST', body: form })
      setShowForm(false)
      load()
    } catch (err) {
      setError(err?.message || 'Failed to save automation')
    }
  }

  const toggleEnabled = async (auto) => {
    try {
      await apiRequest(`/api/v1/whatsapp/automations/${auto.id}`, {
        method: 'PATCH',
        body: { ...auto, enabled: !auto.enabled },
      })
      load()
    } catch (err) {
      setError(err?.message || 'Failed to update automation')
    }
  }

  return (
    <WhatsappLayout
      screenName="whatsapp-automations"
      title="WhatsApp Automations"
      subtitle="Centralized registry for Grid workflow, notification, proposal, and inbound triggers (disabled by default)"
      actions={
        <button type="button" onClick={() => setShowForm(true)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
          + New Automation Rule
        </button>
      }
    >
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}

      {showForm && (
        <form onSubmit={handleCreate} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginBottom: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Rule Name</label>
            <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g. Proposal Sent Notification" required style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Trigger Event</label>
            <select value={form.triggerEvent} onChange={(e) => setForm((p) => ({ ...p, triggerEvent: e.target.value }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
              {catalog.map((c) => <option key={c.eventKey} value={c.eventKey}>[{c.category}] {c.label} ({c.eventKey})</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Approved Template</label>
            <select value={form.templateName} onChange={(e) => setForm((p) => ({ ...p, templateName: e.target.value }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
              <option value="">Select template…</option>
              {templates.map((t) => <option key={t.id} value={t.name}>{t.name} ({t.language})</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Recipient</label>
            <select value={form.recipientMode} onChange={(e) => setForm((p) => ({ ...p, recipientMode: e.target.value }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
              <option value="contact">Client / Contact Phone</option>
              <option value="assigned_employee">Assigned Employee</option>
              <option value="custom_phone">Custom Phone List</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Delay (Minutes)</label>
            <input type="number" min="0" value={form.delayMinutes} onChange={(e) => setForm((p) => ({ ...p, delayMinutes: Number(e.target.value || 0) }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Delay (Hours)</label>
            <input type="number" min="0" value={form.delayHours} onChange={(e) => setForm((p) => ({ ...p, delayHours: Number(e.target.value || 0) }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Scheduled Date/Time (optional)</label>
            <input type="datetime-local" value={form.scheduledAt} onChange={(e) => setForm((p) => ({ ...p, scheduledAt: e.target.value ? new Date(e.target.value).toISOString() : '' }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Save Rule</button>
            <button type="button" onClick={() => setShowForm(false)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>Cancel</button>
          </div>
        </form>
      )}

      {/* Configured Automations */}
      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, overflowX: 'auto', marginBottom: 18 }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb', fontWeight: 700, fontSize: 14 }}>Configured Rules ({items.length})</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
              <th style={{ padding: '10px 14px' }}>Rule</th>
              <th style={{ padding: '10px 14px' }}>Module / Event</th>
              <th style={{ padding: '10px 14px' }}>Template</th>
              <th style={{ padding: '10px 14px' }}>Stats</th>
              <th style={{ padding: '10px 14px' }}>Last Run</th>
              <th style={{ padding: '10px 14px', textAlign: 'right' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>No automation rules configured yet.</td></tr>
            ) : (
              items.map((a) => (
                <tr key={a.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '10px 14px', fontWeight: 600 }}>{a.name}</td>
                  <td style={{ padding: '10px 14px' }}>{a.sourceModule} · <code>{a.triggerEvent}</code></td>
                  <td style={{ padding: '10px 14px' }}>{a.templateName || '—'}</td>
                  <td style={{ padding: '10px 14px' }}>{a.successCount || 0} ok / {a.failureCount || 0} fail</td>
                  <td style={{ padding: '10px 14px', color: '#6b7280' }}>{fmtDateTime(a.lastExecutedAt)}</td>
                  <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={() => toggleEnabled(a)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        border: 'none',
                        background: a.enabled ? '#059669' : '#e5e7eb',
                        color: a.enabled ? '#fff' : '#374151',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {a.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Supported Event Registry + Recent Runs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Grid Business Event Catalog ({catalog.length})</h3>
          <div style={{ maxHeight: 320, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {catalog.map((c) => (
              <div key={c.eventKey} style={{ padding: 8, border: '1px solid #f3f4f6', borderRadius: 8, fontSize: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{c.label}</strong>
                  <code>{c.eventKey}</code>
                </div>
                <div style={{ color: '#6b7280', marginTop: 2 }}>{c.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Execution History</h3>
          {runs.length === 0 ? (
            <div style={{ padding: 20, color: '#6b7280', fontSize: 13 }}>No automation executions yet.</div>
          ) : (
            <div style={{ maxHeight: 320, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {runs.map((r) => (
                <div key={r.id} style={{ padding: 8, borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, gap: 8 }}>
                  <div>
                    <strong>{r.automationName}</strong>
                    <div style={{ color: '#6b7280' }}>{r.triggerEvent} · {fmtDateTime(r.executedAt || r.scheduledAt)}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <StatusPill status={r.status === 'success' ? 'DELIVERED' : r.status === 'scheduled' ? 'PENDING' : r.status === 'cancelled' ? 'SENT' : 'FAILED'} />
                    {r.status === 'scheduled' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/api/v1/whatsapp/automations/runs/${r.id}/cancel`, { method: 'POST' })
                          load()
                        }}
                        style={{ padding: '2px 7px', borderRadius: 6, border: '1px solid #dc2626', background: '#fff', color: '#dc2626', fontSize: 11, cursor: 'pointer' }}
                      >
                        Cancel
                      </button>
                    )}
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
