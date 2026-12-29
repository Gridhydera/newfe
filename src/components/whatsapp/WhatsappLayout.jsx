import { useNativeShell } from '../../native/NativeContext'
import { canAccessModule, moduleForScreen } from '../../lib/roleAccess'

export function DeliveryTicks({ status }) {
  if (status === 'read') return <span title="Read" style={{ color: '#2563eb', fontWeight: 700, fontSize: 12 }}>✓✓</span>
  if (status === 'delivered') return <span title="Delivered" style={{ color: '#6b7280', fontWeight: 700, fontSize: 12 }}>✓✓</span>
  if (status === 'sent' || status === 'accepted') return <span title="Sent" style={{ color: '#9ca3af', fontWeight: 700, fontSize: 12 }}>✓</span>
  if (status === 'failed') return <span title="Failed" style={{ color: '#dc2626', fontWeight: 700, fontSize: 12 }}>!</span>
  return <span title="Queued" style={{ color: '#9ca3af', fontSize: 11 }}>◷</span>
}

export function StatusPill({ status }) {
  const s = String(status || '').toUpperCase()
  const palette = {
    APPROVED: { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' },
    READ: { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
    DELIVERED: { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' },
    SENT: { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' },
    ACCEPTED: { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' },
    PENDING: { bg: '#fffbeb', color: '#b45309', border: '#fde68a' },
    QUEUED: { bg: '#fffbeb', color: '#b45309', border: '#fde68a' },
    REJECTED: { bg: '#fef2f2', color: '#b91c1c', border: '#fecaca' },
    FAILED: { bg: '#fef2f2', color: '#b91c1c', border: '#fecaca' },
    OPEN: { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' },
    RESOLVED: { bg: '#f3f4f6', color: '#4b5563', border: '#d1d5db' },
  }[s] || { bg: '#f3f4f6', color: '#374151', border: '#e5e7eb' }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 8px',
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 600,
        background: palette.bg,
        color: palette.color,
        border: `1px solid ${palette.border}`,
        whiteSpace: 'nowrap',
      }}
    >
      {s || '—'}
    </span>
  )
}

export function fmtDateTime(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return String(iso)
  return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}

const WA_TABS = [
  { href: '/whatsapp', screen: 'whatsapp', label: 'Overview' },
  { href: '/whatsapp/inbox', screen: 'whatsapp-inbox', label: 'Inbox' },
  { href: '/whatsapp/contacts', screen: 'whatsapp-contacts', label: 'Contacts' },
  { href: '/whatsapp/templates', screen: 'whatsapp-templates', label: 'Templates' },
  { href: '/whatsapp/automations', screen: 'whatsapp-automations', label: 'Automations' },
  { href: '/whatsapp/history', screen: 'whatsapp-history', label: 'Message History' },
  { href: '/whatsapp/analytics', screen: 'whatsapp-analytics', label: 'Analytics' },
  { href: '/whatsapp/webhook-logs', screen: 'whatsapp-webhook-logs', label: 'Webhook Logs' },
  { href: '/whatsapp/settings', screen: 'whatsapp-settings', label: 'Settings' },
]

export default function WhatsappLayout({ screenName, title, subtitle, actions, children }) {
  const { user, router } = useNativeShell()
  const mod = moduleForScreen(screenName)
  const allowed = canAccessModule(user, mod, 'read')
  const words = String(title || '').trim().split(/\s+/)
  const leadText = words.length > 1 ? words.slice(0, -1).join(' ') + ' ' : ''
  const accentText = words.length > 0 ? words[words.length - 1].replace(/\.$/, '') + '.' : ''

  return (
    <div className="wa-wrap">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
        <div>
          <h1 className="wa-title">
            {leadText}
            <em>{accentText}</em>
          </h1>
          {subtitle && <p className="wa-subtitle">{subtitle}</p>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>{actions}</div>}
      </div>
      <nav className="wa-subnav" aria-label="WhatsApp sections">
        {WA_TABS.filter((t) => canAccessModule(user, moduleForScreen(t.screen), 'read')).map((t) => (
          <a
            key={t.screen}
            href={t.href}
            className={screenName === t.screen ? 'on' : undefined}
            onClick={(e) => {
              e.preventDefault()
              router.push(t.href)
            }}
          >
            {t.label}
          </a>
        ))}
      </nav>
      {!allowed ? (
        <div className="wa-card" style={{ padding: 32, textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 6px', color: '#1F2421' }}>Access Restricted</h3>
          <p style={{ margin: 0, color: '#6E7470', fontSize: 13 }}>
            You do not have permission to view this WhatsApp section. Contact an Administrator.
          </p>
        </div>
      ) : (
        children
      )}
    </div>
  )
}
