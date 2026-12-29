import { memo } from 'react'
import { useNativeShell } from './NativeContext'

const CRUMB_LABELS = {
  today: 'Today',
  dashboard: 'Dashboard',
  leads: 'Leads · Industrial',
  'leads-retail': 'Leads · Retail',
  'leads-teaas': 'Leads · TEaaS',
  'task-filters': 'Tasks',
  'tasks-list': 'Tasks · List',
  'tasks-cal': 'Tasks · Calendar',
  'tasks-tl': 'Tasks · Timeline',
  'tasks-new': 'New Task',
  'tasks-detail': 'Task Detail',
  'tasks-edit': 'Edit Task',
  'tasks-trash': 'Trash',
  'lead-followups': 'Follow-ups',
  'leave-appeals': 'Leave',
  'leave-new': 'New Leave Request',
  announcements: 'Announcements',
  'announcements-new': 'New Announcement',
  people: 'People',
  'people-cards': 'People · Cards',
  'people-cal': 'People · Office Calendar',
  'people-att': 'People · Attendance',
  'people-leave': 'People · Leave',
  'people-org': 'People · Org Chart',
  'people-detail': 'Person Detail',
  'people-new': 'New Person',
  'reminders-comments': 'Reminders & Comments',
  'reporting-timings': 'Reporting Timings',
  'settings-channels': 'Settings · Channels',
  'settings-general': 'Settings',
  'settings-leave': 'Settings · Leave Policy',
  'settings-notif': 'Settings · Notifications',
  'settings-offices': 'Offices',
  'settings-roles': 'Users & Permissions',
  'settings-timings': 'Reporting Timings',
  whatsapp: 'WhatsApp · Overview',
  'whatsapp-inbox': 'WhatsApp · Inbox',
  'whatsapp-contacts': 'WhatsApp · Contacts',
  'whatsapp-templates': 'WhatsApp · Templates',
  'whatsapp-automations': 'WhatsApp · Automations',
  'whatsapp-history': 'WhatsApp · Message History',
  'whatsapp-analytics': 'WhatsApp · Analytics',
  'whatsapp-webhook-logs': 'WhatsApp · Webhook Logs',
  'whatsapp-settings': 'WhatsApp · Settings',
}

export const SHARED_SHELL_SCREENS = new Set(Object.keys(CRUMB_LABELS))

function SharedShell({ name, children }) {
  const { user, Account, Dialog, navigate, router } = useNativeShell()
  const fullName = user?.fullName || ''
  const initials = fullName.trim().split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  const roleCode = user?.roleCode || ''
  const fromToday = router?.query?.from === 'today' && ['people', 'people-cards', 'people-att', 'people-leave', 'people-org', 'announcements', 'leave-appeals', 'lead-followups'].includes(name)

  const toggleAccount = (event) => {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    Account((open) => !open)
  }

  const openGlobalSearch = (event) => {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    Dialog({ kind: 'search', title: 'Search CRM' })
  }

  const openNotifications = (event) => {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    navigate('reminders-comments')
  }

  return (
    <div className="native-document native-shared" data-native-screen={name}>
      <div className="main">
        <header className="top">
          <div className="crumb" id="crumb">
            {fromToday ? (
              <>
                <a href="/today" onClick={(e) => { e.preventDefault(); router.push('/today') }} style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none', marginRight: 8 }}>
                  ← Back to Today
                </a>
                <span style={{ opacity: 0.4, marginRight: 8 }}>|</span>
              </>
            ) : null}
            {name.startsWith('settings-') || name === 'priority' || name === 'masters' ? 'Administration' : 'Workspace'} › <b>{CRUMB_LABELS[name] || 'Workspace'}</b>
          </div>
          <div className="gsearch" role="button" tabIndex="0" title="Search · ⌘K" onClick={openGlobalSearch} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openGlobalSearch(e) }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            Search tasks, leads, people…
          </div>
          <div className="me" id="me" role="button" tabIndex="0" title="Account · profile, help, sign out" onClick={toggleAccount}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5472B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" role="button" tabIndex="0" aria-label="Notifications and reminders" onClick={openNotifications} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openNotifications(e) }}>
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" />
            </svg>
            <span className="avt" title={fullName} style={{ background: '#F29D1B', width: '26px', height: '26px', fontSize: '10px' }}>
              {initials}
            </span>
            <div>
              <b>{fullName}</b>
              <small>{roleCode}</small>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}

export default memo(SharedShell)
