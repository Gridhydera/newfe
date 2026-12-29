import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useWorkspaceState } from './hooks/useWorkspaceState'
import { apiRequest } from '../lib/api'
import { setCacheScope } from '../lib/apiCache'
const NativeContext = createContext(null)
const NativeShellContext = createContext(null)
const targets = {
  today: '/today',
  dashboard: '/dashboard',
  leads: '/lead',
  'lead-form': '/lead/new',
  'lead-detail': '/lead/example',
  vendors: '/vendor',
  'vendor-form': '/vendor/new',
  'vendor-page': '/vendor/example',
  items: '/item',
  inventory: '/inventory',
  compare: '/vendor/compare',
  priority: '/priority',
  reports: '/reports',
  masters: '/masters',
  'field-activity': '/activity/field',
  tracking: '/tracking',
  'system-activity': '/activity/system',
  'task-filters': '/task',
  'reminders-comments': '/reminders',
  'lead-followups': '/lead/follow-ups',
  'leave-appeals': '/leave',
  announcements: '/announcements',
  notes: '/notes',
  'reporting-timings': '/admin/reporting-timings',
  people: '/people',
  proposal: '/proposal',
  whatsapp: '/whatsapp',
  'whatsapp-inbox': '/whatsapp/inbox',
  'whatsapp-contacts': '/whatsapp/contacts',
  'whatsapp-templates': '/whatsapp/templates',
  'whatsapp-automations': '/whatsapp/automations',
  'whatsapp-history': '/whatsapp/history',
  'whatsapp-analytics': '/whatsapp/analytics',
  'whatsapp-webhook-logs': '/whatsapp/webhook-logs',
  'whatsapp-settings': '/whatsapp/settings',
}
export function routeFor(target) {
  if (!target) return '/'
  if (target.startsWith('/')) return target
  const [root, sub] = target.split(':')
  if (root === 'reporting-timings')
    return sub === 'roles'
      ? '/admin/users-permissions'
      : sub === 'offices'
        ? '/admin/offices'
        : sub === 'general'
          ? '/admin/settings'
          : sub
            ? '/admin/reporting-timings/' + sub
            : targets[root]
  if (root === 'task-filters' && sub?.startsWith('task=')) return '/task/' + encodeURIComponent(sub.slice(5))
  if (root === 'task-filters' && sub === 'trash') return '/task/trash'
  if (root === 'people' && sub?.startsWith('person=')) return '/people/' + encodeURIComponent(sub.slice(7))
  return targets[root] || '/' + root
}
export function NativeProvider({ user, logout, children }) {
  const router = useRouter(),
    workspace = useWorkspaceState(user)
  setCacheScope(user)
  const [navCounts, NavCounts] = useState({ leads: null, tasks: null, loading: true })
  const [leadsEpoch, LeadsEpoch] = useState(0)
  const refreshNavCounts = useMemo(() => (targets = ['leads', 'tasks']) => {
    const wantLeads = targets.includes('leads')
    const wantTasks = targets.includes('tasks')
    if (!wantLeads && !wantTasks) return Promise.resolve()
    if (wantLeads) LeadsEpoch((n) => n + 1)
    return Promise.allSettled([
      wantLeads ? apiRequest('/leads/summary') : Promise.resolve(null),
      wantTasks ? apiRequest('/tasks/summary') : Promise.resolve(null),
    ]).then(([leadResult, taskResult]) => {
      const leadSummary = wantLeads && leadResult.status === 'fulfilled' ? leadResult.value?.data ?? leadResult.value : null
      const taskSummary = wantTasks && taskResult.status === 'fulfilled' ? taskResult.value?.data ?? taskResult.value : null
      const nextLeads = leadSummary ? Number(leadSummary.open) : null
      const nextTasks = taskSummary ? Number(taskSummary.open) : null
      NavCounts((current) => ({
        leads: wantLeads ? (Number.isFinite(nextLeads) ? nextLeads : current.leads) : current.leads,
        tasks: wantTasks ? (Number.isFinite(nextTasks) ? nextTasks : current.tasks) : current.tasks,
        loading: false,
      }))
    })
  }, [])
  useEffect(() => {
    let current = true
    NavCounts({ leads: null, tasks: null, loading: true })
    Promise.allSettled([apiRequest('/leads/summary'), apiRequest('/tasks/summary')]).then(([leadResult, taskResult]) => {
      if (!current) return
      const leadSummary = leadResult.status === 'fulfilled' ? leadResult.value?.data ?? leadResult.value : null
      const taskSummary = taskResult.status === 'fulfilled' ? taskResult.value?.data ?? taskResult.value : null
      const leads = Number(leadSummary?.open)
      const tasks = Number(taskSummary?.open)
      NavCounts({ leads: Number.isFinite(leads) ? leads : null, tasks: Number.isFinite(tasks) ? tasks : null, loading: false })
    })
    return () => { current = false }
  }, [user?.id, user?.organizationId])
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const refreshLeads = () => {
      if (document.visibilityState === 'visible') refreshNavCounts(['leads'])
    }
    window.addEventListener('focus', refreshLeads)
    document.addEventListener('visibilitychange', refreshLeads)
    const timer = window.setInterval(refreshLeads, 60000)
    return () => {
      window.removeEventListener('focus', refreshLeads)
      document.removeEventListener('visibilitychange', refreshLeads)
      window.clearInterval(timer)
    }
  }, [refreshNavCounts])
  useEffect(() => {
    if (router.asPath?.split('?')[0] === '/lead/new' && !router.query.leadId)
      workspace.dispatch({ type: 'reset', screen: 'lead-form' })
    const cleanPath = router.asPath?.split('?')[0] || ''
    if (cleanPath === '/vendor/new' || /^\/vendor\/[^/]+\/edit\/?$/i.test(cleanPath))
      workspace.dispatch({ type: 'reset', screen: 'vendor-form' })
  }, [router.asPath, router.query.leadId, router.query.vendorId, workspace.dispatch])
  const [toast, Toast] = useState(''),
    [dialog, Dialog] = useState(null),
    [view, View] = useState(null),
    [account, Account] = useState(false)
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === 'k') {
        event.preventDefault()
        Dialog({ kind: 'search', title: 'Search CRM' })
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [])
  const navigate = useCallback((target) => {
    const destination = routeFor(target)
    const currentPath = router.asPath?.split('?')[0] || '/'
    if (destination === currentPath) View(null)
    Dialog(null)
    Account(false)
    router.push(destination)
  }, [router])
  const contextValue = useMemo(() => ({
    ...workspace,
    navCounts,
    leadsEpoch,
    refreshNavCounts,
    user,
    logout,
    router,
    navigate,
    view,
    View,
    dialog,
    Dialog,
    account,
    Account,
    toast,
    Toast,
  }), [workspace, navCounts, leadsEpoch, refreshNavCounts, user, logout, router, navigate, view, dialog, account, toast])
  const shellValue = useMemo(() => ({
    user,
    navCounts,
    logout,
    router,
    navigate,
    Account,
    Dialog,
  }), [user, navCounts, logout, router, navigate, Account, Dialog])
  return (
    <NativeContext.Provider value={contextValue}>
      <NativeShellContext.Provider value={shellValue}>
        {children}
      </NativeShellContext.Provider>
    </NativeContext.Provider>
  )
}
export function useNative() {
  const value = useContext(NativeContext)
  if (!value) throw new Error('NativeProvider is required')
  return value
}
export function useNativeShell() {
  const value = useContext(NativeShellContext)
  if (!value) throw new Error('NativeProvider is required')
  return value
}
