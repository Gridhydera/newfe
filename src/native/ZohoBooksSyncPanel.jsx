import { useEffect, useState } from 'react'
import { apiRequest } from '../lib/api'

export default function ZohoBooksSyncPanel() {
  const [configured, setConfigured] = useState(false)
  const [region, setRegion] = useState('in')
  const [organizationId, setOrganizationId] = useState('')
  const [clientId, setClientId] = useState('')
  const [clientSecret, setClientSecret] = useState('')
  const [refreshToken, setRefreshToken] = useState('')
  const [saving, setSaving] = useState(false)
  const [syncing, setSyncing] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true
    apiRequest('/settings/channels')
      .then((res) => {
        if (!active) return
        const ch = res?.data ?? res ?? {}
        setConfigured(Boolean(ch.zohoBooksConfigured))
        if (ch.zohoBooksRegion) setRegion(ch.zohoBooksRegion)
        if (ch.zohoBooksOrganizationId) setOrganizationId(ch.zohoBooksOrganizationId)
        if (ch.zohoBooksClientId) setClientId(ch.zohoBooksClientId)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const saveCredentials = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await apiRequest('/settings/channels/zoho_books/credentials', {
        method: 'PUT',
        body: {
          provider: 'zoho_books',
          credentialValues: {
            region,
            organizationId: organizationId.trim(),
            clientId: clientId.trim(),
            ...(clientSecret.trim() ? { clientSecret: clientSecret.trim() } : {}),
            ...(refreshToken.trim() ? { refreshToken: refreshToken.trim() } : {}),
          },
        },
      })
      setConfigured(true)
      setClientSecret('')
      setRefreshToken('')
      setMessage('Zoho Books credentials saved securely.')
    } catch (err) {
      setMessage(err?.payload?.error?.message || err?.message || 'Could not save Zoho Books credentials.')
    } finally {
      setSaving(false)
    }
  }

  const syncNow = async () => {
    setSyncing(true)
    setMessage('')
    try {
      const res = await apiRequest('/settings/channels/zoho_books/test', {
        method: 'POST',
        body: { recipient: 'zoho_books_sync' },
      })
      const out = res?.data ?? res ?? {}
      setMessage(`Synced ${out.totalFetched ?? 0} Zoho Books items (${out.created ?? 0} created, ${out.updated ?? 0} updated).`)
    } catch (err) {
      setMessage(err?.payload?.error?.message || err?.message || 'Zoho Books sync failed.')
    } finally {
      setSyncing(false)
    }
  }

  return (
    <div className="panel v4p" style={{ marginTop: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ margin: 0 }}>Zoho Books sync</h3>
          <div className="note" style={{ margin: '2px 0 12px' }}>
            Configure your Zoho Books API credentials to sync items, SKUs, HSN/SAC codes, and rates into the Items master.
          </div>
        </div>
        <span className={configured ? 'v4st ok' : 'v4st pend'}>
          {configured ? 'Connected' : 'Not configured'}
        </span>
      </div>
      <form onSubmit={saveCredentials}>
        <div className="v4grid">
          <div className="fl">
            <label>Zoho Data Center</label>
            <select className="sel" value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="in">India (.in)</option>
              <option value="com">Global (.com)</option>
            </select>
          </div>
          <div className="fl">
            <label>Organization ID *</label>
            <input
              className="inp"
              placeholder="e.g. 60012345678"
              value={organizationId}
              onChange={(e) => setOrganizationId(e.target.value)}
            />
          </div>
          <div className="fl">
            <label>Client ID *</label>
            <input
              className="inp"
              placeholder="1000.XXXX..."
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
            />
          </div>
          <div className="fl">
            <label>Client Secret *</label>
            <input
              className="inp"
              type="password"
              placeholder={configured ? '•••••••• (saved — leave blank to keep)' : 'Enter Zoho Client Secret'}
              value={clientSecret}
              onChange={(e) => setClientSecret(e.target.value)}
            />
          </div>
          <div className="fl" style={{ gridColumn: '1 / -1' }}>
            <label>Refresh Token *</label>
            <input
              className="inp"
              type="password"
              placeholder={configured ? '•••••••• (saved — leave blank to keep)' : 'Enter Zoho Books OAuth Refresh Token'}
              value={refreshToken}
              onChange={(e) => setRefreshToken(e.target.value)}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          <button type="submit" className="btn pri sm" disabled={saving}>
            {saving ? 'Saving…' : 'Save Zoho Books credentials'}
          </button>
          <button type="button" className="btn sm" disabled={syncing || !configured} onClick={syncNow}>
            {syncing ? 'Syncing…' : 'Sync items from Zoho Books'}
          </button>
        </div>
        {message && (
          <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--primary, #1B5E3F)' }}>
            {message}
          </div>
        )}
      </form>
    </div>
  )
}
