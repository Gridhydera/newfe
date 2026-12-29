import { Component as ReactComponent, Suspense, createContext, startTransition, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import Head from 'next/head'
import { screens } from './registry'
import LeadsWorkspace, { LEAD_WORKSPACE_SCREENS, leadWorkspaceMetadata } from './screens/LeadsWorkspace'
import SettingsWorkspace, { SETTINGS_SCREENS, settingsWorkspaceMetadata } from './screens/SettingsWorkspace'
import TasksWorkspace, { taskWorkspaceMetadata, TASK_WORKSPACE_SCREENS } from './screens/TasksWorkspace'
import PeopleWorkspace, { peopleWorkspaceMetadata, PEOPLE_WORKSPACE_SCREENS } from './screens/PeopleWorkspace'
import { getCacheScope } from '../lib/apiCache'
import { screenFor } from './screenRouting'
import routes from './routes.json'
import { useNative } from './NativeContext'
import SharedShell, { SHARED_SHELL_SCREENS } from './SharedShell'
import PersistentSidebar from './PersistentSidebar'
import GlobalWhatsappSender from '../components/whatsapp/GlobalWhatsappSender'
import { useScreenUI } from './hooks/useScreenUI'
import { useNativeRoles } from './RoleManagement'
import { useLeadManagement } from './hooks/useLeadManagement'
import { useProposalManagement } from './hooks/useProposalManagement'
import { useVendorManagement } from './hooks/useVendorManagement'
import { usePriorityManagement } from './hooks/usePriorityManagement'
import { useTaskManagement } from './hooks/useTaskManagement'
import { useItemApprovalManagement } from './hooks/useItemApprovalManagement'
import { useTodayManagement } from './hooks/useTodayManagement'
import { usePeopleManagement } from './hooks/usePeopleManagement'
import NativeDialog from './NativeDialog'
import { canAccessModule, moduleForRoute, moduleForScreen } from '../lib/roleAccess'
const cache = new Map()
class ScreenErrorBoundary extends ReactComponent {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidUpdate(prevProps) { if (prevProps.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }) }
  render() {
    if (this.state.error) {
      return (
        <div className="native-roles-error" role="alert" style={{ margin: 24 }}>
          <strong>Could not render this screen.</strong> {this.state.error?.message || 'Unexpected render error.'}{' '}
          <button type="button" onClick={() => this.setState({ error: null })}>Retry</button>
        </div>
      )
    }
    return this.props.children
  }
}
const ModuleSupportContext = createContext({ taskSupport: null, leadSupport: null, peopleSupport: null, hasSharedShell: false })
export function warmScreen(target) {
  const s = screenFor(target)
  if (s && !cache.has(s) && screens[s]?.metadata) {
    screens[s].metadata().then((data) => cache.set(s, data)).catch(() => {})
  }
}
function Page({ name, support = {}, shell = false, workspaceChild = false, active = true }) {
  const { router, user, navCounts } = useNative(),
    [metadata, Metadata] = useState(cache.get(name) || null)
  const today = useTodayManagement(name, router.asPath)
  const itemApprovals = useItemApprovalManagement(name, user, today.data)
  const entry = screens[name],
    ui = useScreenUI(name, PEOPLE_WORKSPACE_SCREENS.has(name) ? peopleWorkspaceMetadata : TASK_WORKSPACE_SCREENS.has(name) ? taskWorkspaceMetadata : SETTINGS_SCREENS.has(name) && !workspaceChild ? settingsWorkspaceMetadata : LEAD_WORKSPACE_SCREENS.has(name) ? leadWorkspaceMetadata : metadata, { ...support, navCounts, itemApprovals, today })
  useEffect(() => {
    let current = true
    if (cache.has(name)) {
      Metadata(cache.get(name))
      return
    }
    entry?.metadata().then((data) => {
      cache.set(name, data)
      if (current) startTransition(() => Metadata(data))
    })
    return () => {
      current = false
    }
  }, [name])
  useLayoutEffect(() => {
    if (shell || !metadata) return
    const nav = document.querySelector('.native-shared[data-native-screen] .side .nav')
    if (!nav) return
    nav.querySelectorAll('a').forEach((link) => {
      const route =
        link.getAttribute('data-v4') ||
        link.getAttribute('data-v4tab') ||
        link.getAttribute('data-v101go') ||
        link.getAttribute('data-pfopen') ||
        link.getAttribute('data-go')
      if (!route) return
      const hidden = !canAccessModule(user, moduleForRoute(route), 'read')
      link.classList.toggle('native-access-hidden', hidden)
      if (hidden) link.setAttribute('aria-hidden', 'true')
      else link.removeAttribute('aria-hidden')
    })
  }, [metadata, name, user?.roleCode, user?.modulePermissions])
  if (!entry)
    return (
      <main className="native-loading">
        This view is unavailable. <a href="/">Go to Today</a>
      </main>
    )
  const Component = entry.Component
  return (
    <>
      {active && <Head>
        <title>{name.replace(/-/g, ' ')} · Grid</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>}
      {support.error && (
        <div className="native-roles-error" role="alert">
          {support.error} {support.priority && <button type="button" onClick={support.priority.refresh}>Retry</button>}
        </div>
      )}
      {support.lead?.error && (
        <div className="native-roles-error" role="alert">
          {support.lead.error} <button type="button" onClick={support.lead.refresh}>Retry</button>
        </div>
      )}
      {support.people?.error && (
        <div className="native-roles-error" role="alert">
          {support.people.error} <button type="button" onClick={() => support.people.refresh().catch(() => {})}>Retry</button>
        </div>
      )}
      {LEAD_WORKSPACE_SCREENS.has(name) ? <LeadsWorkspace ui={ui} name={name}/> : SETTINGS_SCREENS.has(name) && !workspaceChild ? <SettingsWorkspace ui={ui} name={name} renderContent={(screen, isActive) => screen === 'settings-roles' ? <RolesPage shell workspaceChild active={isActive}/> : <Page name={screen} shell workspaceChild active={isActive}/>} /> : TASK_WORKSPACE_SCREENS.has(name) ? <TasksWorkspace ui={ui} name={name} /> : PEOPLE_WORKSPACE_SCREENS.has(name) ? <PeopleWorkspace ui={ui} name={name} people={support.people} /> : metadata ? (
        <ScreenErrorBoundary resetKey={name + String(router.asPath || '')}>
          <Suspense fallback={<div className="native-loading">Opening your workspace…</div>}>
            <Component ui={ui} shell={shell} contentOnly={workspaceChild} />
          </Suspense>
        </ScreenErrorBoundary>
      ) : (
        <div className="native-loading">Opening your workspace…</div>
      )}
    </>
  )
}
function RolesPage({ shell = false, workspaceChild = false, active = true }) {
  const support = useNativeRoles()
  return <Page name="settings-roles" support={support} shell={shell} workspaceChild={workspaceChild} active={active} />
}
const LEAD_LIST_SCREENS = new Set(['leads', 'leads-retail', 'leads-teaas'])
const TASK_VIEW_SCREENS = TASK_WORKSPACE_SCREENS
const PEOPLE_VIEW_SCREENS = new Set(['people', 'people-cards', 'people-cal', 'people-att', 'people-leave', 'people-org'])
const FIELD_VIEW_SCREENS = new Set(['field-activity', 'field-activity-checkins', 'field-activity-report', 'field-activity-perf'])
function LeadPage({ name }) {
  const { router, dispatch } = useNative()
  const { leadSupport } = useContext(ModuleSupportContext)
  useLayoutEffect(() => {
    if (name === 'lead-form') dispatch({ type: 'reset', screen: 'lead-form' })
  }, [name, router.query.leadId, dispatch])
  const { hasSharedShell } = useContext(ModuleSupportContext)
  const pageKey = LEAD_LIST_SCREENS.has(name) ? 'leads-segment-shell' : name + String(router.query.leadId || '')
  return <Page key={pageKey} name={name} support={{ lead: leadSupport }} shell={LEAD_LIST_SCREENS.has(name) && hasSharedShell} />
}
function ProposalPage() {
  const support = useProposalManagement('proposal')
  return <Page name="proposal" support={{ proposalCalculation: support.calculation, proposalFuel: support.selectedFuel, proposalModel: support.model, proposalLead: support.lead, proposalLeadId: support.leadId, proposalBoqSummary: support.boqSummary, proposalLogo: support.logoDataUrl, proposalActions: support, error: support.error }} />
}
function VendorPage({ name }) {
  const { router } = useNative()
  const vendorId = router?.query?.vendorId
    ? String(router.query.vendorId)
    : String(router?.asPath?.match(/\/vendor\/([^/?#]+)(?:\/edit)?/i)?.[1] || '').replace(/^(new|compare)$/i, '')
  const vendor = useVendorManagement(name, vendorId)
  return <Page name={name} support={{ vendor, error: vendor.error }} />
}
const VENDOR_SCREENS = new Set(['vendors', 'vendor-form', 'vendor-page', 'items', 'compare'])
function PriorityPage({ shell = false }) {
  const { refreshNavCounts } = useNative()
  const priority = usePriorityManagement(refreshNavCounts)
  return <Page name="priority" support={{ priority, error: priority.error }} shell={shell} />
}
const LEAD_SCREENS = new Set(['leads', 'leads-retail', 'leads-teaas', 'lead-form', 'lead-detail', 'lead-followups'])

export function AppShell({ children }) {
  const ctx = useNative()
  const routeKey = String(ctx.router.pathname || '/').replace(/^\//, '')
  const target = routes[routeKey] || (routeKey === '' ? 'dashboard' : routeKey)
  const name = screenFor(target, ctx.router.asPath, ctx.view)
  const actorKey = getCacheScope()
  const taskSupport = useTaskManagement(name, ctx.router.query.taskId, ctx.user?.id, ctx.refreshNavCounts, actorKey)
  const leadScreen = LEAD_SCREENS.has(name) ? name : ''
  const leadSupport = useLeadManagement(leadScreen, leadScreen ? ctx.router.query.leadId : null, ctx.refreshNavCounts, actorKey, ctx.leadsEpoch)
  const peopleSupport = usePeopleManagement(name, name === 'people-detail' ? ctx.router.query.personId : null, actorKey, ctx.refreshNavCounts)
  const permitted = canAccessModule(ctx.user, moduleForScreen(name), 'read')
  const useSharedShell = permitted && SHARED_SHELL_SCREENS.has(name)
  useEffect(() => {
    if (!ctx.user?.id || typeof window === 'undefined') return undefined
    const warm = name.startsWith('people')
      ? ['people', 'people-cards', 'people-cal', 'people-att', 'people-leave', 'people-org', 'people-new', 'people-detail']
      : ['today', 'dashboard', 'task-filters', 'tasks-list', 'tasks-cal', 'tasks-tl', 'leads', 'leads-retail', 'leads-teaas', 'people', 'people-cards']
    const run = () => {
      for (const s of warm) {
        if (s !== name && !cache.has(s) && screens[s]?.metadata) {
          screens[s].metadata().then((data) => cache.set(s, data)).catch(() => {})
        }
      }
    }
    const id = typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(run) : setTimeout(run, 1200)
    return () => {
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(id)
      else clearTimeout(id)
    }
  }, [ctx.user?.id, name])
  const supportContextValue = useMemo(
    () => ({ taskSupport, leadSupport, peopleSupport, hasSharedShell: useSharedShell }),
    [taskSupport, leadSupport, peopleSupport, useSharedShell],
  )
  return (
    <ModuleSupportContext.Provider value={supportContextValue}>
      <div className="native-app-frame">
        <PersistentSidebar name={name} />
        <div className="native-app-content">
          {useSharedShell ? <SharedShell name={name}>
            {SETTINGS_SCREENS.has(name) ? <Page key="settings-workspace" name={name} shell/> : LEAD_WORKSPACE_SCREENS.has(name) ? <Page key="leads-workspace" name={name} support={{lead:leadSupport}} shell/> : null}
            {children}
          </SharedShell> : children}
          <GlobalWhatsappSender />
        </div>
      </div>
    </ModuleSupportContext.Provider>
  )
}

export default function NativeScreen({ target }) {
  const ctx = useNative(),
    { taskSupport, peopleSupport, hasSharedShell } = useContext(ModuleSupportContext),
    name = screenFor(target, ctx.router.asPath, ctx.view)
  useEffect(() => {
    ctx.View(null)
  }, [ctx.router.asPath])
  useEffect(() => {
    if (!ctx.toast) return
    const timer = setTimeout(() => ctx.Toast(''), 3500)
    return () => clearTimeout(timer)
  }, [ctx.toast])
  const permitted = canAccessModule(ctx.user, moduleForScreen(name), 'read')
  const useSharedShell = permitted && SHARED_SHELL_SCREENS.has(name)
  const content = !permitted ? (
    <main className="native-loading" role="alert">
      Your role does not allow access to this page. <a href="/">Go to Today</a>
    </main>
  ) : hasSharedShell && (SETTINGS_SCREENS.has(name) || LEAD_WORKSPACE_SCREENS.has(name)) ? (
    null
  ) : SETTINGS_SCREENS.has(name) ? (
    <Page key="settings-workspace" name={name} shell />
  ) : name === 'settings-roles' ? (
    <RolesPage shell={useSharedShell} />
  ) : name === 'proposal' ? (
    <ProposalPage key={name} />
  ) : VENDOR_SCREENS.has(name) ? (
    <VendorPage key={name + String(ctx.router.query.vendorId || '')} name={name} />
  ) : name === 'priority' ? (
    <PriorityPage key={name} shell={useSharedShell} />
  ) : LEAD_SCREENS.has(name) ? (
    <LeadPage name={name} />
  ) : (
    <Page key={TASK_VIEW_SCREENS.has(name) ? 'tasks-view-shell' : PEOPLE_VIEW_SCREENS.has(name) ? 'people-view-shell' : FIELD_VIEW_SCREENS.has(name) ? 'field-activity-view-shell' : name} name={name} support={{ task: taskSupport, people: peopleSupport }} shell={useSharedShell} />
  )
  return (
    <>
      {useSharedShell && !hasSharedShell ? <SharedShell name={name}>{content}</SharedShell> : content}
      <NativeDialog />
      {ctx.account && (
        <div className="native-account" role="menu">
          <strong>{ctx.user.fullName}</strong>
          <small>{ctx.user.roleCode}</small>
          <button role="menuitem" onClick={() => ctx.navigate('people:person=' + ctx.user.fullName)}>
            My profile
          </button>
          <button
            role="menuitem"
            onClick={() => {
              ctx.Account(false)
              ctx.logout()
            }}
          >
            Sign out
          </button>
          <button role="menuitem" onClick={() => ctx.Account(false)}>
            Close
          </button>
        </div>
      )}
      {ctx.toast && (
        <div className="native-toast" role="status">
          {ctx.toast}
        </div>
      )}
    </>
  )
}
