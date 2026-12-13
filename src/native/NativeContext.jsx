import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useWorkspaceState } from './hooks/useWorkspaceState'
import { canAccessModule, moduleForRoute } from '../lib/roleAccess'
import routes from './routes.json'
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
  const [toast, Toast] = useState(''),
    [dialog, Dialog] = useState(null),
    [view, View] = useState(null),
    [account, Account] = useState(false)
  useEffect(() => {
    const applySidebarPermissions = () => {
      document.querySelectorAll('.side .nav a').forEach((link) => {
        const route =
          link.getAttribute('data-v4') ||
          link.getAttribute('data-v4tab') ||
          link.getAttribute('data-v101go') ||
          link.getAttribute('data-pfopen') ||
          link.getAttribute('data-go')
        if (!route) return
        const hidden = !canAccessModule(user, moduleForRoute(route), 'read')
        link.classList.toggle('native-access-hidden', hidden)
        link.hidden = hidden
        if (hidden) link.setAttribute('aria-hidden', 'true')
        else link.removeAttribute('aria-hidden')
      })
    }
    applySidebarPermissions()
    const observer = new MutationObserver(applySidebarPermissions)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-v4', 'data-v4tab', 'data-v101go', 'data-pfopen', 'data-go'],
    })
    return () => observer.disconnect()
  }, [user?.id, user?.roleCode, user?.modulePermissions])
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
