import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import WhatsappSendModal from '../../components/whatsapp/WhatsappSendModal'
import { apiRequest } from '../../lib/api'

export default function WhatsappContactsPage() {
  const router = useRouter()
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [consentFilter, setConsentFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ displayName: '', phone: '', consentStatus: 'opted_in', tags: '' })
  const [sendTarget, setSendTarget] = useState(null)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const qs = new URLSearchParams({ consentStatus: consentFilter, ...(search ? { search } : {}) }).toString()
      const res = await apiRequest(`/api/v1/whatsapp/contacts?${qs}`)
      setItems(res?.items || [])
    } catch (err) {
      setError(err?.message || 'Failed to load contacts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [search, consentFilter])

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await apiRequest('/api/v1/whatsapp/contacts', {
        method: 'POST',
        body: {
          displayName: form.displayName,
          phone: form.phone,
          consentStatus: form.consentStatus,
          optedOut: form.consentStatus === 'opted_out',
          tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        },
      })
      setShowAdd(false)
      setForm({ displayName: '', phone: '', consentStatus: 'opted_in', tags: '' })
      load()
    } catch (err) {
      setError(err?.message || 'Failed to save contact')
    }
  }

  const toggleOptOut = async (c) => {
    const nextOptOut = !c.optedOut
    await apiRequest('/api/v1/whatsapp/contacts', {
      method: 'POST',
      body: {
        phone: c.phoneDigits || c.phoneNumber,
        optedOut: nextOptOut,
        consentStatus: nextOptOut ? 'opted_out' : 'opted_in',
      },
    })
    load()
  }

  return (
    <WhatsappLayout
      screenName="whatsapp-contacts"
      title="WhatsApp Contacts"
      subtitle="Normalized international phone numbers, CRM links, consent and opt-out tracking"
      actions={
        <button type="button" onClick={() => setShowAdd(true)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
          + Add Contact
        </button>
      }
    >
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <input className="wa-input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or phone…" style={{ width: 280, maxWidth: '100%' }} />
        <select className="wa-select" value={consentFilter} onChange={(e) => setConsentFilter(e.target.value)} style={{ width: 'auto', minWidth: 180 }}>
          <option value="all">All consent states</option>
          <option value="opted_in">Opted in</option>
          <option value="unknown">Unknown</option>
          <option value="opted_out">Opted out</option>
        </select>
      </div>

      {showAdd && (
        <form onSubmit={handleSave} className="wa-card" style={{ padding: 16, marginBottom: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'end' }}>
          <div style={{ minWidth: 0 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Name</label>
            <input className="wa-input" value={form.displayName} onChange={(e) => setForm((p) => ({ ...p, displayName: e.target.value }))} required />
          </div>
          <div style={{ minWidth: 0 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Phone Number</label>
            <input className="wa-input" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} placeholder="+919876543210" required />
          </div>
          <div style={{ minWidth: 0 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Consent</label>
            <select className="wa-select" value={form.consentStatus} onChange={(e) => setForm((p) => ({ ...p, consentStatus: e.target.value }))}>
              <option value="opted_in">Opted in</option>
              <option value="unknown">Unknown</option>
              <option value="opted_out">Opted out</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="submit" className="wa-btn-pri">Save</button>
            <button type="button" onClick={() => setShowAdd(false)} className="wa-btn">Cancel</button>
          </div>
        </form>
      )}

      <div className="wa-table-wrap">
        <table className="wa-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Linked CRM Record</th>
              <th>Consent</th>
              <th>Updated</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: 'var(--muted, #6E7470)' }}>Loading…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: 'var(--muted, #6E7470)' }}>No WhatsApp contacts yet.</td></tr>
            ) : (
              items.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 600 }}>{c.displayName || c.profileName || '—'}</td>
                  <td>{c.phoneNumber}</td>
                  <td>
                    {c.linkedLeadId ? (
                      <button type="button" onClick={() => router.push(`/lead/${c.linkedLeadId}`)} style={{ border: 'none', background: 'none', color: 'var(--primary, #0F4A3A)', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontWeight: 600 }}>Lead</button>
                    ) : c.linkedVendorId ? 'Vendor' : c.linkedEmployeeId ? 'Employee' : '—'}
                  </td>
                  <td>
                    <StatusPill status={c.optedOut ? 'REJECTED' : c.consentStatus === 'opted_in' ? 'APPROVED' : 'PENDING'} />
                  </td>
                  <td style={{ color: 'var(--muted, #6E7470)', whiteSpace: 'nowrap' }}>{fmtDateTime(c.updatedAt)}</td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'inline-flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button type="button" className="wa-btn-pri" onClick={() => setSendTarget(c)} disabled={c.optedOut} style={{ padding: '5px 10px', fontSize: 12 }}>
                        Message
                      </button>
                      <button type="button" className="wa-btn" onClick={() => toggleOptOut(c)} style={{ padding: '5px 10px', fontSize: 12 }}>
                        {c.optedOut ? 'Opt In' : 'Opt Out'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <WhatsappSendModal
        open={Boolean(sendTarget)}
        onClose={() => setSendTarget(null)}
        recipientName={sendTarget?.displayName}
        recipientPhone={sendTarget?.phoneNumber}
        sourceModule="whatsapp_contacts"
        relatedEntityId={sendTarget?.id}
      />
    </WhatsappLayout>
  )
}
