import { useEffect, useState } from 'react'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

export default function WhatsappTemplatesPage() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [syncing, setSyncing] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const [newTpl, setNewTpl] = useState({ name: '', category: 'UTILITY', language: 'en', headerText: '', bodyText: '', footerText: '' })
  const [testTarget, setTestTarget] = useState(null)
  const [testPhone, setTestPhone] = useState('')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const res = await apiRequest('/api/v1/whatsapp/templates')
      setItems(res?.items || [])
    } catch (err) {
      setError(err?.message || 'Failed to load templates')
    }
  }

  useEffect(() => { load() }, [])

  const handleSync = async () => {
    setSyncing(true)
    setError('')
    setMsg('')
    try {
      const res = await apiRequest('/api/v1/whatsapp/templates/sync', { method: 'POST' })
      setMsg(`Synced ${res?.synced ?? 0} templates from Meta.`)
      await load()
    } catch (err) {
      setError(err?.message || 'Template sync failed')
    } finally {
      setSyncing(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    setMsg('')
    try {
      const components = []
      if (newTpl.headerText.trim()) components.push({ type: 'HEADER', format: 'TEXT', text: newTpl.headerText.trim() })
      components.push({ type: 'BODY', text: newTpl.bodyText.trim() })
      if (newTpl.footerText.trim()) components.push({ type: 'FOOTER', text: newTpl.footerText.trim() })
      await apiRequest('/api/v1/whatsapp/templates', {
        method: 'POST',
        body: {
          name: newTpl.name.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_'),
          category: newTpl.category,
          language: newTpl.language,
          components,
        },
      })
      setShowCreate(false)
      setNewTpl({ name: '', category: 'UTILITY', language: 'en', headerText: '', bodyText: '', footerText: '' })
      setMsg('Template submitted to Meta for approval.')
      await load()
    } catch (err) {
      setError(err?.message || 'Template submission failed')
    }
  }

  const handleTest = async (e) => {
    e.preventDefault()
    if (!testTarget) return
    setError('')
    setMsg('')
    try {
      await apiRequest(`/api/v1/whatsapp/templates/${testTarget.id}/test`, {
        method: 'POST',
        body: { to: testPhone },
      })
      setMsg(`Test template "${testTarget.name}" sent to ${testPhone}.`)
      setTestTarget(null)
    } catch (err) {
      setError(err?.message || 'Failed to send test template')
    }
  }

  const filtered = items.filter((t) => {
    if (statusFilter !== 'ALL' && t.status !== statusFilter) return false
    if (categoryFilter !== 'ALL' && t.category !== categoryFilter) return false
    if (search && !String(t.name || '').toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <WhatsappLayout
      screenName="whatsapp-templates"
      title="Meta WhatsApp Templates"
      subtitle="Synchronize, preview, submit for Meta approval, and test approved templates"
      actions={
        <>
          <button type="button" onClick={handleSync} disabled={syncing} style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            {syncing ? 'Syncing…' : 'Sync from Meta'}
          </button>
          <button type="button" onClick={() => setShowCreate(true)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            + Create Template
          </button>
        </>
      }
    >
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}
      {msg && <div style={{ background: '#ecfdf5', color: '#047857', padding: 10, borderRadius: 8, marginBottom: 12 }}>{msg}</div>}

      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search templates…" style={{ width: 250, padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
          <option value="ALL">All statuses</option>
          <option value="APPROVED">Approved</option>
          <option value="PENDING">Pending</option>
          <option value="REJECTED">Rejected</option>
        </select>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
          <option value="ALL">All categories</option>
          <option value="UTILITY">Utility</option>
          <option value="MARKETING">Marketing</option>
          <option value="AUTHENTICATION">Authentication</option>
        </select>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginBottom: 16, display: 'grid', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: 15 }}>Submit New Template to Meta</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
            <input placeholder="template_name (lowercase_underscores)" value={newTpl.name} onChange={(e) => setNewTpl((p) => ({ ...p, name: e.target.value }))} required style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
            <select value={newTpl.category} onChange={(e) => setNewTpl((p) => ({ ...p, category: e.target.value }))} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
              <option value="UTILITY">UTILITY</option>
              <option value="MARKETING">MARKETING</option>
              <option value="AUTHENTICATION">AUTHENTICATION</option>
            </select>
            <input placeholder="Language (e.g. en, en_US)" value={newTpl.language} onChange={(e) => setNewTpl((p) => ({ ...p, language: e.target.value }))} required style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <input placeholder="Optional Header text" value={newTpl.headerText} onChange={(e) => setNewTpl((p) => ({ ...p, headerText: e.target.value }))} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          <textarea rows={3} placeholder="Body text (use {{1}}, {{2}} for variables)" value={newTpl.bodyText} onChange={(e) => setNewTpl((p) => ({ ...p, bodyText: e.target.value }))} required style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          <input placeholder="Optional Footer text" value={newTpl.footerText} onChange={(e) => setNewTpl((p) => ({ ...p, footerText: e.target.value }))} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Submit to Meta</button>
            <button type="button" onClick={() => setShowCreate(false)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>Cancel</button>
          </div>
        </form>
      )}

      {testTarget && (
        <form onSubmit={handleTest} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 13 }}>Send test for {testTarget.name}:</strong>
          <input value={testPhone} onChange={(e) => setTestPhone(e.target.value)} placeholder="+919876543210" required style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          <button type="submit" style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Send Test</button>
          <button type="button" onClick={() => setTestTarget(null)} style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>Cancel</button>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
        {filtered.length === 0 ? (
          <div style={{ gridColumn: '1/-1', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 28, textAlign: 'center', color: '#6b7280' }}>
            No templates found. Click &ldquo;Sync from Meta&rdquo; to fetch your WhatsApp Business templates.
          </div>
        ) : (
          filtered.map((t) => {
            const body = (t.components || []).find((c) => c.type === 'BODY')?.text || ''
            const footer = (t.components || []).find((c) => c.type === 'FOOTER')?.text || ''
            return (
              <div key={t.id} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: '#6b7280' }}>{t.category} · {t.language}</div>
                  </div>
                  <StatusPill status={t.status} />
                </div>
                <div style={{ background: '#f8fafc', borderRadius: 8, padding: 10, fontSize: 12, color: '#334155', whiteSpace: 'pre-wrap', flex: 1 }}>
                  {body || '—'}
                  {footer && <div style={{ marginTop: 6, fontSize: 11, color: '#64748b' }}>{footer}</div>}
                </div>
                {t.rejectedReason && (
                  <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 8, borderRadius: 6, fontSize: 11 }}>
                    Rejection reason: {t.rejectedReason}
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#9ca3af' }}>
                  <span>Synced {fmtDateTime(t.syncedAt)}</span>
                  {t.status === 'APPROVED' && (
                    <button type="button" onClick={() => setTestTarget(t)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #065f46', background: '#fff', color: '#065f46', fontWeight: 600, cursor: 'pointer' }}>
                      Send Test
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </WhatsappLayout>
  )
}
