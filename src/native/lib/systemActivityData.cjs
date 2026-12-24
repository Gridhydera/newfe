const SENSITIVE_KEY_RE = /password|token|secret|credential|ciphertext|storagename|csrf|hash|private|apikey|api_key/i

function canViewSystemActivity(user) {
  if (!user) return false
  const roleCode = String(user.roleCode || '').trim().toLowerCase()
  if (roleCode === 'admin') return true
  const grants = Array.isArray(user.modulePermissions) ? user.modulePermissions : []
  const grant = grants.find((g) => g.moduleCode === 'activity')
  if (!grant || grant.scope === 'none') return false
  const actions = Array.isArray(grant.actions) ? grant.actions : []
  return actions.includes('read') && actions.includes('approve')
}

function sanitizeActivityChanges(value, depth = 0) {
  if (value == null || depth > 3) return undefined
  if (Array.isArray(value)) {
    return value.slice(0, 10).map((item) => sanitizeActivityChanges(item, depth + 1)).filter((v) => v !== undefined)
  }
  if (typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      if (SENSITIVE_KEY_RE.test(k)) continue
      const cleaned = sanitizeActivityChanges(v, depth + 1)
      if (cleaned !== undefined) out[k] = cleaned
    }
    return out
  }
  return value
}

function formatModuleLabel(moduleCode) {
  const map = {
    leads: 'Leads',
    visits: 'Visits',
    field: 'Field Activity',
    tasks: 'Tasks',
    employees: 'People',
    attendance: 'Attendance',
    vendors: 'Vendors',
    proposals: 'Proposals',
    inventory: 'Inventory',
    settings: 'Settings',
    roles: 'Roles',
    auth: 'Auth',
  }
  const key = String(moduleCode || '').toLowerCase()
  return map[key] || (moduleCode ? String(moduleCode).replace(/[-_]/g, ' ') : 'System')
}

function relatedRouteForEvent(moduleCode, entityId) {
  if (!entityId) return ''
  const mod = String(moduleCode || '').toLowerCase()
  const id = encodeURIComponent(entityId)
  if (mod === 'leads') return `/lead/${id}`
  if (mod === 'tasks') return `/task/${id}`
  if (mod === 'vendors') return `/vendor/${id}`
  if (mod === 'employees') return `/people/${id}`
  if (mod === 'visits' || mod === 'field') return '/activity/field'
  return ''
}

function summarizeChanges(changes) {
  const safe = sanitizeActivityChanges(changes)
  if (!safe || typeof safe !== 'object') return ''
  if (safe.after && typeof safe.after === 'object') {
    const keys = Object.keys(safe.after).filter((k) => !['updatedAt', 'version', 'updatedBy'].includes(k)).slice(0, 4)
    if (keys.length) return `Updated: ${keys.join(', ')}`
  }
  const keys = Object.keys(safe).slice(0, 4)
  if (!keys.length) return ''
  return keys.map((k) => {
    const val = safe[k]
    const str = typeof val === 'object' ? JSON.stringify(val) : String(val)
    return `${k}: ${str.slice(0, 40)}`
  }).join(' · ')
}

function normalizeActivityEvent(event, { employeesById = new Map(), officesById = new Map() } = {}) {
  const emp = employeesById.get(event.actorId) || [...employeesById.values()].find((e) => e.userId === event.actorId)
  const office = emp?.officeId ? officesById.get(emp.officeId) : null
  const actorName = emp?.fullName || emp?.name || (event.actorId === 'sys' ? 'System' : event.actorId || 'System')
  const moduleCode = String(event.moduleCode || 'system')
  const actionCode = String(event.actionCode || 'event')
  const moduleLabel = formatModuleLabel(moduleCode)
  const summary = summarizeChanges(event.changes)
  const description = summary || `${actionCode} on ${moduleLabel}${event.entityId ? ` (${event.entityId})` : ''}`
  const createdAt = event.createdAt || new Date().toISOString()
  const istDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date(createdAt))
  return {
    id: event.id,
    actorId: event.actorId || '',
    actorName,
    roleCode: emp?.roleCode || '',
    officeId: emp?.officeId || '',
    officeName: office?.name || emp?.officeName || '—',
    moduleCode,
    moduleLabel,
    actionCode,
    entityId: event.entityId || '',
    relatedRoute: relatedRouteForEvent(moduleCode, event.entityId),
    description,
    safeChanges: sanitizeActivityChanges(event.changes),
    createdAt,
    istDate,
  }
}

function filterActivityEvents(events, { search = '', date = '', moduleCode = '', actionCode = '', actorId = '', officeId = '', sortOrder = 'desc' } = {}) {
  const q = String(search || '').trim().toLowerCase()
  const filtered = (events || []).filter((e) => {
    if (date && e.istDate !== date) return false
    if (moduleCode && moduleCode !== 'All' && e.moduleCode !== moduleCode) return false
    if (actionCode && actionCode !== 'All' && e.actionCode !== actionCode) return false
    if (actorId && actorId !== 'All' && e.actorId !== actorId) return false
    if (officeId && officeId !== 'All' && e.officeId !== officeId) return false
    if (q && !`${e.actorName} ${e.moduleLabel} ${e.actionCode} ${e.description} ${e.entityId} ${e.officeName}`.toLowerCase().includes(q)) return false
    return true
  })
  return filtered.sort((a, b) => sortOrder === 'asc'
    ? Date.parse(a.createdAt) - Date.parse(b.createdAt)
    : Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

function buildActivitySummary(events = []) {
  const total = events.length
  const creates = events.filter((e) => /create|check-in|start/i.test(e.actionCode)).length
  const updates = events.filter((e) => /update|outcome|check-out|stage|edit/i.test(e.actionCode)).length
  const deletes = events.filter((e) => /delete|remove|purge|stop/i.test(e.actionCode)).length

  const byActor = new Map()
  const byModule = new Map()
  for (const e of events) {
    byActor.set(e.actorName, (byActor.get(e.actorName) || 0) + 1)
    byModule.set(e.moduleLabel, (byModule.get(e.moduleLabel) || 0) + 1)
  }
  const topActors = [...byActor.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name, count }))
  const modules = [...byModule.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, count]) => ({ name, count }))
  return { total, creates, updates, deletes, topActors, modules }
}

module.exports = {
  canViewSystemActivity,
  sanitizeActivityChanges,
  normalizeActivityEvent,
  filterActivityEvents,
  buildActivitySummary,
  relatedRouteForEvent,
}
