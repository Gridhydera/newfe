import { useEffect, useState } from 'react'
import { apiRequest } from '../lib/api'
import { useNative } from './NativeContext'

export default function SignInSettingsPanel() {
  const { user, Toast } = useNative()
  const isAdmin = String(user?.roleCode || '').toLowerCase() === 'admin'
  const [data, setData] = useState(null)
  const [domains, setDomains] = useState('')
  const [idleMinutes, setIdleMinutes] = useState('480')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!isAdmin) return undefined
    let active = true
    apiRequest('/settings/signin')
      .then((res) => {
        if (!active) return
        const payload = res?.data
        if (!payload) return
        setData(payload)
        setDomains(Array.isArray(payload.allowedDomains) ? payload.allowedDomains.join(', ') : 'clearenergy.ai')
        setIdleMinutes(String(payload.webIdleMinutes || 480))
      })
      .catch((cause) => {
        if (active) setError(cause?.message || 'Could not load sign-in settings.')
      })
    return () => {
      active = false
    }
  }, [isAdmin])

  if (!isAdmin) return null

  const save = async (event) => {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const parsedDomains = domains
        .split(/[\s,]+/)
        .map((d) => d.trim().toLowerCase().replace(/^@/, ''))
        .filter(Boolean)
      if (!parsedDomains.length || parsedDomains.some((d) => d !== 'clearenergy.ai')) {
        throw new Error('Only clearenergy.ai accounts are allowed.')
      }
      const parsedIdle = Number(idleMinutes)
      const res = await apiRequest('/settings/signin', {
        method: 'PUT',
        body: { allowedDomains: parsedDomains, webIdleMinutes: parsedIdle },
      })
      const saved = res?.data
      if (saved) {
        setDomains((saved.allowedDomains || parsedDomains).join(', '))
        setIdleMinutes(String(saved.webIdleMinutes || parsedIdle))
      }
      setNotice('Sign-in settings saved.')
      Toast?.('Sign-in settings saved')
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not save sign-in settings.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="card" style={{ marginTop: 16, padding: 18 }} onSubmit={save} data-native-key="settings-signin-panel">
      <h3 style={{ margin: '0 0 6px' }}>Sign-in &amp; Zoho OAuth</h3>
      <p className="muted" style={{ margin: '0 0 14px', fontSize: 13 }}>
        Configure allowed organization email domains and web inactivity timeout. Client secrets remain server-side only.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <span>Allowed email domains (Zoho OAuth locked)</span>
          <input
            className="inp"
            value={domains}
            readOnly
            disabled
            aria-label="Allowed email domains (locked to clearenergy.ai)"
          />
          <small className="muted">Locked to clearenergy.ai for Zoho OAuth sign-in.</small>
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <span>Web inactivity timeout (minutes)</span>
          <input
            className="inp"
            type="number"
            min={5}
            max={1440}
            value={idleMinutes}
            onChange={(e) => setIdleMinutes(e.target.value)}
            required
          />
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          <span>Authentication mode</span>
          <strong>
            {data ? `${data.signInWith} (${data.zohoConfigured ? 'Zoho configured' : 'Zoho credentials pending'})` : 'Loading…'}
          </strong>
        </div>
      </div>
      {error && (
        <p className="native-error" role="alert" style={{ marginTop: 10 }}>
          {error}
        </p>
      )}
      {notice && (
        <p style={{ marginTop: 10, color: '#1B5E3F', fontSize: 13 }} role="status">
          {notice}
        </p>
      )}
      <div style={{ marginTop: 14 }}>
        <button type="submit" className="btn pri sm" disabled={saving}>
          {saving ? 'Saving…' : 'Save sign-in settings'}
        </button>
      </div>
    </form>
  )
}
