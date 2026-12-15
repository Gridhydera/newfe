import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useWorkspaceState } from './hooks/useWorkspaceState'
import { apiRequest } from '../lib/api'
const NativeContext = createContext(null)
const targets = {
  today: '/',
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
  'system-activity': '/activity/system',
  'task-filters': '/task',
  'reminders-comments': '/reminders',
  'lead-followups': '/lead/follow-ups',
  'leave-appeals': '/leave',
  announcements: '/announcements',
  'reporting-timings': '/admin/reporting-timings',
  people: '/people',
  proposal: '/proposal',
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
  const [navCounts, NavCounts] = useState({ leads: null, tasks: null, loading: true })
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
  }, [user?.id, router.asPath])
  useEffect(() => {
    if (router.asPath?.split('?')[0] === '/lead/new' && !router.query.leadId)
      workspace.dispatch({ type: 'reset', screen: 'lead-form' })
  }, [router.asPath, router.query.leadId, workspace.dispatch])
  const [toast, Toast] = useState(''),
    [dialog, Dialog] = useState(null),
    [view, View] = useState(null),
    [account, Account] = useState(false)
  const navigate = (target) => {
    View(null)
    Dialog(null)
    Account(false)
    router.push(routeFor(target))
  }
  return (
    <NativeContext.Provider
      value={{
        ...workspace,
        navCounts,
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
      }}
    >
      {children}
    </NativeContext.Provider>
  )
}
export function useNative() {
  const value = useContext(NativeContext)
  if (!value) throw new Error('NativeProvider is required')
  return value
}
