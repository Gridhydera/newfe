import { Suspense, useEffect, useLayoutEffect, useState } from 'react'
import Head from 'next/head'
import { screens } from './registry'
import { screenFor } from './screenRouting'
import { useNative } from './NativeContext'
import { useScreenUI } from './hooks/useScreenUI'
import { useNativeRoles } from './RoleManagement'
import { useLeadManagement } from './hooks/useLeadManagement'
import { useProposalManagement } from './hooks/useProposalManagement'
import { usePriorityManagement } from './hooks/usePriorityManagement'
import { useTaskManagement } from './hooks/useTaskManagement'
import { useItemApprovalManagement } from './hooks/useItemApprovalManagement'
import { useTodayManagement } from './hooks/useTodayManagement'
import NativeDialog from './NativeDialog'
import { canAccessModule, moduleForRoute, moduleForScreen } from '../lib/roleAccess'
const cache = new Map()
function Page({ name, support = {} }) {
  const { router, user, navCounts } = useNative(),
    [metadata, Metadata] = useState(cache.get(name) || null)
  const taskSupport = useTaskManagement(name, router.query.taskId, user?.id)
  const itemApprovals = useItemApprovalManagement(name, user)
  const today = useTodayManagement(name, router.asPath)
  const entry = screens[name],
    ui = useScreenUI(name, metadata, { ...support, navCounts, task: taskSupport, itemApprovals, today })
  useEffect(() => {
    let current = true
    if (cache.has(name)) {
      Metadata(cache.get(name))
      return
    }
    Metadata(null)
    entry?.metadata().then((data) => {
      cache.set(name, data)
      if (current) Metadata(data)
    })
    return () => {
      current = false
    }
  }, [name])
  useLayoutEffect(() => {
    if (!metadata) return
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
      <Head>
        <title>{name.replace(/-/g, ' ')} · Grid</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>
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
      {metadata ? (
        <Suspense fallback={<div className="native-loading">Opening your workspace…</div>}>
          <Component ui={ui} />
        </Suspense>
      ) : (
        <div className="native-loading">Opening your workspace…</div>
      )}
    </>
  )
}
function RolesPage() {
  const support = useNativeRoles()
  return <Page name="settings-roles" support={support} />
}
function LeadPage({ name }) {
  const { router, dispatch } = useNative()
  const support = useLeadManagement(name, router.query.leadId)
  useLayoutEffect(() => {
    if (name === 'lead-form') dispatch({ type: 'reset', screen: 'lead-form' })
  }, [name, router.query.leadId, dispatch])
  return <Page name={name} support={{ lead: support }} />
}
function ProposalPage() {
  const support = useProposalManagement('proposal')
  return <Page name="proposal" support={{ proposalCalculation: support.calculation, proposalFuel: support.selectedFuel, proposalModel: support.model, error: support.error }} />
}
function PriorityPage() {
  const priority = usePriorityManagement()
  return <Page name="priority" support={{ priority, error: priority.error }} />
}
export default function NativeScreen({ target }) {
  const ctx = useNative(),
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
  return (
    <>
      {permitted ? (
        name === 'settings-roles' ? <RolesPage /> : name === 'proposal' ? <ProposalPage key={name} /> : name === 'priority' ? <PriorityPage key={name} /> : name === 'leads' || name === 'leads-retail' || name === 'leads-teaas' || name === 'lead-form' || name === 'lead-detail' || name === 'lead-followups' ? <LeadPage key={name + String(ctx.router.query.leadId || '')} name={name} /> : <Page key={name} name={name} />
      ) : (
        <main className="native-loading" role="alert">
          Your role does not allow access to this page. <a href="/">Go to Today</a>
        </main>
      )}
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
