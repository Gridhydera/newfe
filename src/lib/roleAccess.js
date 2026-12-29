const ADMIN_ONLY_MODULES = new Set(['roles', 'whatsapp-settings', 'whatsapp-webhook-logs'])
const ADMIN_WRITE_MODULES = new Set([
  'roles', 'settings', 'price-bases', 'priority-rules', 'follow-up-rules', 'offices',
  'warehouses', 'reporting-timings', 'holidays', 'notification-templates',
  'document-templates', 'whatsapp-settings',
])

const screenModules = [
  [/^today$/, 'today'],
  [/^dashboard$/, 'dashboard'],
  [/^tasks?($|-)|^task-filters$/, 'tasks'],
  [/^leads?($|-)/, 'leads'],
  [/^vendors?($|-)|^compare$/, 'vendors'],
  [/^items?$/, 'items'],
  [/^masters$/, 'masters'],
  [/^(inventory|warehouses)($|-)/, 'inventory'],
  [/^people($|-)/, 'employees'],
  [/^leave($|-)/, 'leave'],
  [/^field-activity($|-)/, 'field'],
  [/^tracking$/, 'field'],
  [/^announcements($|-)/, 'announcements'],
  [/^reports?($|-)/, 'reports'],
  [/^priority($|-)/, 'priority-rules'],
  [/^system-activity$/, 'activity'],
  [/^reminders-comments$/, 'reminders'],
  [/^proposal($|-)/, 'proposals'],
  [/^whatsapp-settings$/, 'whatsapp-settings'],
  [/^whatsapp-webhook-logs$/, 'whatsapp-webhook-logs'],
  [/^whatsapp($|-)/, 'whatsapp'],
  [/^settings-roles$/, 'roles'],
  [/^settings-offices$/, 'offices'],
  [/^settings-timings$/, 'reporting-timings'],
  [/^settings-leave$/, 'leave'],
  [/^settings-notif$/, 'notifications'],
  [/^settings-/, 'settings'],
]

function normalizedModule(screen) {
  const value = String(screen || '').replace(/:.*/, '')
  return screenModules.find(([pattern]) => pattern.test(value))?.[1] || value
}

export function moduleForScreen(screen) {
  return normalizedModule(screen)
}

export function moduleForRoute(route) {
  const [root, sub] = String(route || '').replace(/^\//, '').split(':')
  if (root === 'reporting-timings') {
    return ({ roles: 'roles', offices: 'offices', timings: 'reporting-timings', general: 'settings' })[
      sub
    ] || 'settings'
  }
  if (root === 'task-filters') return sub === 'trash' ? 'trash' : 'tasks'
  return normalizedModule(root)
}

const ADMIN_ROLE_CODES = new Set(['admin', 'super admin', 'superadmin', 'super_admin'])
const isAdminRole = (roleCode) => ADMIN_ROLE_CODES.has(String(roleCode || '').trim().toLowerCase())

export function canAccessModule(user, moduleCode, action = 'read') {
  const roleCode = String(user?.roleCode || '').trim().toLowerCase()
  if (isAdminRole(roleCode)) return true
  if (!user || !moduleCode || ADMIN_ONLY_MODULES.has(moduleCode)) return false
  const grants = Array.isArray(user.modulePermissions) ? user.modulePermissions : []
  const grant = grants.find((item) => item.moduleCode === moduleCode)
    || (moduleCode === 'field' ? grants.find((item) => item.moduleCode === 'visits') : undefined)
    || (moduleCode === 'follow-ups' ? grants.find((item) => item.moduleCode === 'tasks' || item.moduleCode === 'leads') : undefined)
    || (moduleCode === 'notes' ? grants.find((item) => item.moduleCode === 'leads' || item.moduleCode === 'tasks') : undefined)
  if (!grant && moduleCode === 'whatsapp' && roleCode === 'manager') return true
  return Boolean(grant && Array.isArray(grant.actions) && grant.actions.includes(action))
}

export function canUseAction(user, moduleCode, action) {
  const roleCode = String(user?.roleCode || '').trim().toLowerCase()
  if (isAdminRole(roleCode)) return true
  if (action !== 'read' && ADMIN_WRITE_MODULES.has(moduleCode)) return false
  if (!canAccessModule(user, moduleCode, action)) return false
  if (moduleCode === 'employees' && action !== 'read' && roleCode === 'member') return false
  if (moduleCode === 'trash' && action !== 'read') return false
  return true
}
