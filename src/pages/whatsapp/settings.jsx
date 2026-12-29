import { useEffect, useState } from 'react'
import WhatsappLayout, { StatusPill, fmtDateTime } from '../../components/whatsapp/WhatsappLayout'
import { apiRequest } from '../../lib/api'

export default function WhatsappSettingsPage() {
  const [settings, setSettings] = useState(null)
  const [prefs, setPrefs] = useState({
    defaultLanguage: 'en',
    defaultCountryCode: '91',
    respectOptOut: true,
    autoCreateContacts: true,
    autoLinkLeads: true,
    inboundDraftProposalEnabled: false,
    showInSidebar: true,
  })
  const [testTo, setTestTo] = useState('')
  const [testTpl, setTestTpl] = useState('hello_world')
  const [busy, setBusy] = useState('')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const res = await apiRequest('/api/v1/whatsapp/settings')
      setSettings(res)
      setPrefs({
        defaultLanguage: res?.defaultLanguage || 'en',
        defaultCountryCode: res?.defaultCountryCode || '91',
        respectOptOut: res?.respectOptOut !== false,
        autoCreateContacts: res?.autoCreateContacts !== false,
        autoLinkLeads: res?.autoLinkLeads !== false,
        inboundDraftProposalEnabled: res?.inboundDraftProposalEnabled === true,
        showInSidebar: res?.showInSidebar !== false,
      })
    } catch (err) {
      setError(err?.message || 'Failed to load WhatsApp settings')
    }
  }

  useEffect(() => { load() }, [])

  const savePrefs = async (e) => {
    e.preventDefault()
    setBusy('save')
    setError('')
    setNotice('')
    try {
      const updated = await apiRequest('/api/v1/whatsapp/settings', { method: 'PATCH', body: prefs })
      setSettings(updated)
      const showSidebar = updated?.showInSidebar !== false
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('grid_wa_show_sidebar', String(showSidebar))
        window.dispatchEvent(new CustomEvent('grid:whatsapp-sidebar-toggle', { detail: { showInSidebar: showSidebar } }))
      }
      setNotice('WhatsApp preferences saved.')
    } catch (err) {
      setError(err?.message || 'Failed to save preferences')
    } finally {
      setBusy('')
    }
  }

  const runConnectionTest = async () => {
    setBusy('test')
    setError('')
    setNotice('')
    try {
      const res = await apiRequest('/api/v1/whatsapp/settings/test-connection', { method: 'POST' })
      if (res?.ok) {
        setNotice(`Connected! Verified name: ${res.verifiedName || 'OK'} (${res.displayPhoneNumber || ''})`)
      } else {
        setError(res?.error || 'Connection test failed')
      }
      await load()
    } catch (err) {
      setError(err?.message || 'Connection test failed')
    } finally {
      setBusy('')
    }
  }

  const syncTemplates = async () => {
    setBusy('sync')
    setError('')
    setNotice('')
    try {
      const res = await apiRequest('/api/v1/whatsapp/templates/sync', { method: 'POST' })
      setNotice(`Synchronized ${res?.synced ?? 0} templates from Meta.`)
      await load()
    } catch (err) {
      setError(err?.message || 'Template sync failed')
    } finally {
      setBusy('')
    }
  }

  const sendTest = async (e) => {
    e.preventDefault()
    setBusy('send')
    setError('')
    setNotice('')
    try {
      const res = await apiRequest('/api/v1/whatsapp/settings/test-message', {
        method: 'POST',
        body: { to: testTo, templateName: testTpl || 'hello_world', languageCode: 'en_US' },
      })
      if (res?.status === 'failed') setError('Test message failed — check Meta template name or phone number.')
      else setNotice(`Test message accepted (ID: ${res?.providerMessageId || res?.messageId}).`)
    } catch (err) {
      setError(err?.message || 'Failed to send test message')
    } finally {
      setBusy('')
    }
  }

  return (
    <WhatsappLayout screenName="whatsapp-settings" title="WhatsApp Settings" subtitle="Meta Cloud API status, webhook endpoint, template sync, and messaging preferences">
      {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, marginBottom: 12 }}>{error}</div>}
      {notice && <div style={{ background: '#ecfdf5', color: '#047857', padding: 10, borderRadius: 8, marginBottom: 12 }}>{notice}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 16 }}>
        {/* Connection Details */}
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontSize: 15 }}>Cloud API Configuration</h3>
            <StatusPill status={settings?.configured ? 'APPROVED' : 'PENDING'} />
          </div>
          <div style={{ display: 'grid', gap: 8, fontSize: 13 }}>
            <div><strong>Source:</strong> {settings?.source || 'environment'}</div>
            <div><strong>Business Account ID:</strong> <code>{settings?.businessAccountId || '—'}</code></div>
            <div><strong>Phone Number ID:</strong> <code>{settings?.phoneNumberId || '—'}</code></div>
            <div><strong>Registered Number:</strong> {settings?.registeredNumber || '—'}</div>
            <div><strong>Verified Name:</strong> {settings?.verifiedName || '—'}</div>
            <div><strong>API Version:</strong> {settings?.apiVersion || 'v25.0'}</div>
            <div><strong>Webhook URL:</strong> <code style={{ wordBreak: 'break-all' }}>{settings?.webhookUrl || '—'}</code></div>
            <div><strong>Last Webhook Received:</strong> {fmtDateTime(settings?.lastWebhookAt)}</div>
            <div><strong>Last Template Sync:</strong> {fmtDateTime(settings?.lastTemplateSyncAt)}</div>
            <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>
              Credentials (Access Token, App Secret, Verify Token) are kept strictly server-side and never returned to the browser.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            <button type="button" onClick={runConnectionTest} disabled={busy === 'test'} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
              {busy === 'test' ? 'Testing…' : 'Test API Connection'}
            </button>
            <button type="button" onClick={syncTemplates} disabled={busy === 'sync'} style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', fontWeight: 600, cursor: 'pointer' }}>
              {busy === 'sync' ? 'Syncing…' : 'Sync Templates'}
            </button>
          </div>
        </div>

        {/* Preferences & Test Message */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <form onSubmit={savePrefs} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 18, display: 'grid', gap: 10 }}>
            <h3 style={{ margin: 0, fontSize: 15 }}>Default Messaging Preferences</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Default Language</label>
                <input value={prefs.defaultLanguage} onChange={(e) => setPrefs((p) => ({ ...p, defaultLanguage: e.target.value }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Default Country Code</label>
                <input value={prefs.defaultCountryCode} onChange={(e) => setPrefs((p) => ({ ...p, defaultCountryCode: e.target.value }))} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
              </div>
            </div>
            {[
              ['respectOptOut', 'Respect STOP / Opt-out keywords automatically'],
              ['autoCreateContacts', 'Auto-create contacts on incoming messages'],
              ['autoLinkLeads', 'Auto-link unambiguous matching Leads / Vendors / Employees'],
              ['showInSidebar', 'Show WhatsApp showcase in left sidebar'],
            ].map(([key, label]) => (
              <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                <input type="checkbox" checked={prefs[key]} onChange={(e) => setPrefs((p) => ({ ...p, [key]: e.target.checked }))} />
                {label}
              </label>
            ))}
            <div>
              <button type="submit" disabled={busy === 'save'} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#111827', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                {busy === 'save' ? 'Saving…' : 'Save Preferences'}
              </button>
            </div>
          </form>

          <form onSubmit={sendTest} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: 18, display: 'grid', gap: 10 }}>
            <h3 style={{ margin: 0, fontSize: 15 }}>Send Test Template Message</h3>
            <input value={testTo} onChange={(e) => setTestTo(e.target.value)} placeholder="Recipient phone (e.g. +919876543210)" required style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
            <input value={testTpl} onChange={(e) => setTestTpl(e.target.value)} placeholder="Approved template name (default: hello_world)" style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #d1d5db' }} />
            <div>
              <button type="submit" disabled={busy === 'send'} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#065f46', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
                {busy === 'send' ? 'Sending…' : 'Send Test Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </WhatsappLayout>
  )
}
