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
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or phone…" style={{ width: 280, padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
        <select value={consentFilter} onChange={(e) => setConsentFilter(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
          <option value="all">All consent states</option>
          <option value="opted_in">Opted in</option>
          <option value="unknown">Unknown</option>
          <option value="opted_out">Opted out</option>
        </select>
      </div>

      {showAdd && (
        <form onSubmit={handleSave} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginBottom: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Name</label>
            <input value={form.displayName} onChange={(e) => setForm((p) => ({ ...p, displayName: e.target.value }))} required style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Phone Number</label>
            <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} placeholder="+919876543210" required style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Consent</label>
            <select value={form.consentStatus} onChange={(e) => setForm((p) => ({ ...p, consentStatus: e.target.value }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }}>
              <option value="opted_in">Opted in</option>
              <option value="unknown">Unknown</option>
              <option value="opted_out">Opted out</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Save</button>
            <button type="button" onClick={() => setShowAdd(false)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}>Cancel</button>
          </div>
        </form>
      )}

      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb', textAlign: 'left' }}>
              <th style={{ padding: '10px 14px' }}>Name</th>
              <th style={{ padding: '10px 14px' }}>Phone</th>
              <th style={{ padding: '10px 14px' }}>Linked CRM Record</th>
              <th style={{ padding: '10px 14px' }}>Consent</th>
              <th style={{ padding: '10px 14px' }}>Updated</th>
              <th style={{ padding: '10px 14px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>Loading…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: 24, textAlign: 'center', color: '#6b7280' }}>No WhatsApp contacts yet.</td></tr>
            ) : (
              items.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '10px 14px', fontWeight: 600 }}>{c.displayName || c.profileName || '—'}</td>
                  <td style={{ padding: '10px 14px' }}>{c.phoneNumber}</td>
                  <td style={{ padding: '10px 14px' }}>
                    {c.linkedLeadId ? (
                      <button type="button" onClick={() => router.push(`/lead/${c.linkedLeadId}`)} style={{ border: 'none', background: 'none', color: '#065f46', textDecoration: 'underline', cursor: 'pointer', padding: 0 }}>Lead</button>
                    ) : c.linkedVendorId ? 'Vendor' : c.linkedEmployeeId ? 'Employee' : '—'}
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    <StatusPill status={c.optedOut ? 'REJECTED' : c.consentStatus === 'opted_in' ? 'APPROVED' : 'PENDING'} />
                  </td>
                  <td style={{ padding: '10px 14px', color: '#6b7280' }}>{fmtDateTime(c.updatedAt)}</td>
                  <td style={{ padding: '10px 14px', textAlign: 'right', display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    <button type="button" onClick={() => setSendTarget(c)} disabled={c.optedOut} style={{ padding: '5px 10px', borderRadius: 6, border: 'none', background: '#065f46', color: '#fff', fontSize: 12, cursor: 'pointer', opacity: c.optedOut ? 0.4 : 1 }}>
                      Message
                    </button>
                    <button type="button" onClick={() => toggleOptOut(c)} style={{ padding: '5px 10px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', fontSize: 12, cursor: 'pointer' }}>
                      {c.optedOut ? 'Opt In' : 'Opt Out'}
                    </button>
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
