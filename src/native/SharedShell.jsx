import { memo } from 'react'
import { routeFor, useNativeShell } from './NativeContext'
import { warmScreen } from './NativeScreen'
import { canAccessModule, moduleForRoute } from '../lib/roleAccess'

const CRUMB_LABELS = {
  today: 'Today',
  leads: 'Leads',
  'leads-retail': 'Leads · Retail Business',
  'leads-teaas': 'Leads · SAAS / TEaaS',
  dashboard: 'Dashboard',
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
}

function isNavActive(v4, name) {
  if (v4 === 'today') return name === 'today'
  if (v4 === 'dashboard') return name === 'dashboard'
  if (v4 === 'task-filters') return name === 'task-filters' || (name.startsWith('tasks-') && name !== 'tasks-trash')
  if (v4 === 'task-filters:trash') return name === 'tasks-trash'
  if (v4 === 'leads') return name === 'leads' || name.startsWith('leads-') || name === 'lead-form' || name === 'lead-detail'
  if (v4 === 'vendors') return name === 'vendors' || name.startsWith('vendor-') || name === 'compare'
  if (v4 === 'inventory') return name === 'inventory' || name.startsWith('inventory-')
  if (v4 === 'people') return name === 'people' || name.startsWith('people-')
  if (v4 === 'leave-appeals') return name === 'leave-appeals' || name.startsWith('leave-')
  if (v4 === 'announcements') return name === 'announcements' || name.startsWith('announcements-')
  if (v4 === 'reports') return name === 'reports' || name.startsWith('report-')
  if (v4 === 'reporting-timings') return name === 'reporting-timings' || name === 'settings-timings'
  if (v4 === 'reporting-timings:roles') return name === 'settings-roles'
  if (v4 === 'reporting-timings:offices') return name === 'settings-offices'
  if (v4 === 'reporting-timings:general') return ['settings-general', 'settings-channels', 'settings-leave', 'settings-notif'].includes(name)
  return v4 === name
}

export const SHARED_SHELL_SCREENS = new Set(Object.keys(CRUMB_LABELS))

function SharedShell({ name, children }) {
  const { user, navCounts, router, navigate, Account } = useNativeShell()
  const fullName = user?.fullName || ''
  const initials = fullName.trim().split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  const roleCode = user?.roleCode || ''
  const orgName = user?.organizationName || 'Clear Energy'
  const metaText = [roleCode, orgName].filter(Boolean).join(' · ')
  const tasksCount = navCounts?.tasks == null ? '—' : String(navCounts.tasks)
  const leadsCount = navCounts?.leads == null ? '—' : String(navCounts.leads)

  const navLinkProps = (v4) => {
    const active = isNavActive(v4, name)
    const allowed = canAccessModule(user, moduleForRoute(v4), 'read')
    const className = [active ? 'on' : '', !allowed ? 'native-access-hidden' : ''].filter(Boolean).join(' ') || undefined
    return {
      href: '#',
      'data-v4': v4,
      className,
      'aria-current': active ? 'page' : undefined,
      'aria-hidden': !allowed ? 'true' : undefined,
      onMouseEnter: allowed ? () => { router.prefetch(routeFor(v4)); warmScreen(v4) } : undefined,
      onFocus: allowed ? () => { router.prefetch(routeFor(v4)); warmScreen(v4) } : undefined,
      onClick: (event) => {
        event.preventDefault()
        event.stopPropagation()
        navigate(v4)
      },
    }
  }

  const toggleAccount = (event) => {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    Account((open) => !open)
  }

  return (
    <div className="native-document native-shared" data-native-screen={name}>
      <aside className="side">
        <div className="brand">
          <img className="v11lock" alt="Clear Energy · Grid" src="/assets/89cf749235ef1a9bbc.png" />
        </div>
        <nav className="nav" id="nav" aria-label="Grid menu">
          <a {...navLinkProps('today')} data-r="today" title="Opens the Today tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            Today
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('dashboard')} data-r="dash" title="Opens the Dashboard tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
            Dashboard
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('task-filters')} data-r="tasks" title="Opens the Tasks tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 11l2 2 4-4" />
            </svg>
            Tasks
            <span className="cnt" data-v6cnt="task-filters">{tasksCount}</span>
          </a>
          <a {...navLinkProps('leads')} data-r="" title="Opens the Leads tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 3v18h18M7 14l4-4 4 4 5-5" />
            </svg>
            Leads
            <span className="cnt" data-v6cnt="leads">{leadsCount}</span>
          </a>
          <a {...navLinkProps('vendors')} data-r="" title="Opens the Vendors tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" />
              <circle cx="7" cy="17" r="2" />
              <circle cx="17" cy="17" r="2" />
            </svg>
            Vendors
            <span className="cnt" data-v6cnt="vendors">8</span>
          </a>
          <a {...navLinkProps('inventory')} data-r="" title="Opens the Inventory tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
              <path d="M3 8l9 5 9-5M12 13v8" />
            </svg>
            Inventory
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('people')} data-r="people" title="Opens the People tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="7" r="4" />
              <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
            </svg>
            People
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('leave-appeals')} data-r="leave" title="Opens the Leave tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
            </svg>
            Leave
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('field-activity')} data-r="" title="Opens the Field Activity tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="10" r="3" />
              <path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z" />
            </svg>
            Field Activity
          </a>
          <a {...navLinkProps('announcements')} data-r="ann" title="Opens the Announcements tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" />
            </svg>
            Announcements
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('reports')} data-r="" title="Opens the Reports tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 3v18h18" />
              <rect x="7" y="13" width="3" height="5" />
              <rect x="12" y="9" width="3" height="9" />
              <rect x="17" y="6" width="3" height="12" />
            </svg>
            Reports
          </a>
          <h6>Admin</h6>
          <a {...navLinkProps('priority')} data-r="" title="Opens the Priority parameters tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
            </svg>
            Priority parameters
          </a>
          <a {...navLinkProps('masters')} data-r="" title="Opens the Masters tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <ellipse cx="12" cy="5" rx="8" ry="3" />
              <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
            </svg>
            Masters
          </a>
          <a {...navLinkProps('reporting-timings:roles')} data-r="settings" title="Opens the Users & permissions tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Users &amp; permissions
          </a>
          <a {...navLinkProps('reporting-timings:offices')} data-r="settings" title="Opens the Offices tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01" />
            </svg>
            Offices
          </a>
          <a {...navLinkProps('system-activity')} data-r="" title="Opens the System activity tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12h4l3-8 4 16 3-8h4" />
            </svg>
            System activity
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('reporting-timings:timings')} data-r="settings" title="Opens the Reporting timings tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2 2M10 2h4" />
            </svg>
            Reporting timings
            <span className="nw">new</span>
          </a>
          <a {...navLinkProps('reporting-timings:general')} data-r="settings" title="Opens the Settings tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
            </svg>
            Settings
          </a>
          <a {...navLinkProps('task-filters:trash')} data-r="tasks" title="Opens the Trash tab">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
            </svg>
            Trash
            <span className="nw">new</span>
          </a>
        </nav>
        <div className="side-foot" id="sfoot" role="button" tabIndex="0" title="Account · profile, help, sign out" onClick={toggleAccount}>
          <div
            className="av"
            style={{
              background: '#C8183A',
              color: '#fff',
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              fontWeight: '700',
            }}
          >
            {initials}
          </div>
          <div>
            <div className="ws-name">{fullName}</div>
            <div className="ws-meta">{metaText}</div>
          </div>
        </div>
      </aside>
      <div className="main">
        <header className="top">
          <div className="crumb" id="crumb">
            Workspace › <b>{CRUMB_LABELS[name] || 'Workspace'}</b>
          </div>
          <div className="gsearch" role="button" tabIndex="0" title="Search · ⌘K">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            Search tasks, leads, people…
          </div>
          <div className="me" id="me" role="button" tabIndex="0" title="Account · profile, help, sign out" onClick={toggleAccount}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B5472B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
