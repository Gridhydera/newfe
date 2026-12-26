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
    'inventory-movements': 'Inventory',
    items: 'Items',
    'item-requests': 'Item Requests',
    'purchase-orders': 'Purchase Orders',
    quotes: 'Quotes',
    leave: 'Leave',
    'leave-requests': 'Leave',
    'comp-off-claims': 'Comp-off',
    holidays: 'Holidays',
    'reporting-timings': 'Reporting Timings',
    announcements: 'Announcements',
    comments: 'Comments',
    notes: 'Notes',
    reminders: 'Reminders',
    notifications: 'Notifications',
    files: 'Files',
    offices: 'Offices',
    warehouses: 'Warehouses',
    'price-bases': 'Priority Parameters',
    'priority-rules': 'Priority Parameters',
    'follow-up-rules': 'Follow-up Rules',
    masters: 'Masters',
    reports: 'Reports',
    activity: 'System Activity',
    trash: 'Trash',
    settings: 'Settings',
    roles: 'Roles',
    auth: 'Auth',
  }
  const key = String(moduleCode || '').toLowerCase()
  if (key.startsWith('master:')) return key.slice(7).replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return map[key] || (moduleCode ? String(moduleCode).replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'System')
}

function relatedRouteForEvent(moduleCode, entityId) {
  const mod = String(moduleCode || '').toLowerCase()
  if (mod === 'visits' || mod === 'field') return '/activity/field'
  if (mod === 'leave' || mod === 'leave-requests' || mod === 'comp-off-claims') return '/leave'
  if (mod === 'announcements') return '/announcements'
  if (mod === 'reminders') return '/reminders'
  if (mod === 'reporting-timings') return '/reporting-timings'
  if (mod === 'offices') return '/admin/offices'
  if (mod === 'price-bases' || mod === 'priority-rules') return '/admin/priority-parameters'
  if (mod === 'items') return '/item'
  if (mod === 'notes') return '/notes'
  if (mod === 'trash') return '/admin/trash'
  if (!entityId) return ''
  const id = encodeURIComponent(entityId)
  if (mod === 'leads') return `/lead/${id}`
  if (mod === 'tasks') return `/task/${id}`
  if (mod === 'vendors') return `/vendor/${id}`
  if (mod === 'employees') return `/people/${id}`
  return ''
}

function formatDiffValue(val) {
  if (val === undefined || val === null || val === '') return '—'
  if (typeof val === 'boolean') return val ? 'Yes' : 'No'
  if (typeof val === 'object') {
    try { return JSON.stringify(val) } catch { return String(val) }
  }
  return String(val)
}

function humanizeFieldName(key) {
  return String(key || '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
}

const IGNORED_DIFF_KEYS = new Set(['id', 'kind', 'organizationId', 'version', 'updatedAt', 'updatedBy', 'createdAt', 'createdBy'])

function extractBeforeAfterDiff(changes) {
  const safe = sanitizeActivityChanges(changes)
  if (!safe || typeof safe !== 'object') return { mode: 'none', rows: [] }
  const hasBefore = safe.before && typeof safe.before === 'object' && !Array.isArray(safe.before)
  const hasAfter = safe.after && typeof safe.after === 'object' && !Array.isArray(safe.after)
  if (hasBefore || hasAfter) {
    const before = hasBefore ? safe.before : {}
    const after = hasAfter ? safe.after : {}
    const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])]
      .filter((k) => !IGNORED_DIFF_KEYS.has(k))
    const changed = []
    for (const key of keys) {
      const bStr = formatDiffValue(before[key])
      const aStr = formatDiffValue(after[key])
      if (bStr === aStr) continue
      const kind = before[key] === undefined ? 'added' : after[key] === undefined ? 'removed' : 'changed'
      changed.push({ field: key, label: humanizeFieldName(key), before: bStr, after: aStr, kind })
    }
    return { mode: 'diff', rows: changed }
  }
  const rows = Object.entries(safe)
    .filter(([k]) => !IGNORED_DIFF_KEYS.has(k))
    .map(([key, value]) => ({ field: key, label: humanizeFieldName(key), before: '—', after: formatDiffValue(value), kind: 'detail' }))
  return { mode: 'detail', rows }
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

function formatActionBadge(actionCode) {
  const code = String(actionCode || '').toUpperCase()
  if (/EXPORT|DOWNLOAD/.test(code)) return 'EXPORT'
  if (/SIGN_OUT|LOGOUT/.test(code)) return 'LOGOUT'
  if (/SIGN_IN|LOGIN/.test(code)) return 'LOGIN'
  if (/REFUSED|INVALID|FAIL|ERROR/.test(code)) return 'FAILED'
  if (/CHECK-IN|CHECK_IN/.test(code)) return 'CHECK-IN'
  if (/CHECK-OUT|CHECK_OUT/.test(code)) return 'CHECK-OUT'
  if (/DELETE|REMOVE|PURGE/.test(code)) return 'DELETE'
  if (/CREATE|START/.test(code)) return 'CREATE'
  if (/UPDATE|EDIT|OUTCOME|STAGE/.test(code)) return 'UPDATE'
  return code || 'EVENT'
}

function buildHumanSummary(actorName, moduleLabel, actionCode, safeChanges, entityId) {
  const code = String(actionCode || '').toUpperCase()
  const safe = safeChanges && typeof safeChanges === 'object' ? safeChanges : {}
  if (code === 'SIGN_IN') {
    const via = safe.provider ? ` (${safe.provider})` : ''
    return `${actorName} logged in${via}`
  }
  if (code === 'SIGN_OUT' || code === 'LOGOUT') return `${actorName} logged out`
  if (/REFUSED|INVALID|FAIL/.test(code)) {
    const reason = safe.reason ? ` (${String(safe.reason).replace(/_/g, ' ')})` : ''
    return `${actorName} sign-in failed${reason}`
  }
  if (/EXPORT|DOWNLOAD/.test(code)) return `${actorName} exported ${moduleLabel} data`
  if (/CHECK[-_]IN/.test(code)) return `${actorName} checked in on ${moduleLabel}`
  if (/CHECK[-_]OUT/.test(code)) return `${actorName} checked out on ${moduleLabel}`
  if (/CREATE/.test(code)) return `${actorName} created a record in ${moduleLabel}`
  if (/DELETE|REMOVE|PURGE/.test(code)) return `${actorName} deleted a record in ${moduleLabel}`
  if (/UPDATE|EDIT/.test(code)) {
    const fields = safe.after && typeof safe.after === 'object'
      ? Object.keys(safe.after).filter((k) => !['id', 'kind', 'active', 'updatedAt', 'version', 'updatedBy'].includes(k)).slice(0, 3)
      : []
    return fields.length
      ? `${actorName} updated ${fields.join(', ')} in ${moduleLabel}`
      : `${actorName} updated ${moduleLabel}`
  }
  return `${actorName} · ${actionCode.toLowerCase().replace(/_/g, ' ')} on ${moduleLabel}${entityId ? '' : ''}`
}

function normalizeActivityEvent(event, { employeesById = new Map(), officesById = new Map() } = {}) {
  const emp = employeesById.get(event.actorId) || [...employeesById.values()].find((e) => e.userId === event.actorId)
  const office = emp?.officeId ? officesById.get(emp.officeId) : null
  const actorName = emp?.fullName || emp?.name || (event.actorId === 'sys' ? 'System' : event.actorId || 'System')
  const moduleCode = String(event.moduleCode || 'system')
  const actionCode = String(event.actionCode || 'event')
  const moduleLabel = formatModuleLabel(moduleCode)
  const safeChanges = sanitizeActivityChanges(event.changes)
  const summary = summarizeChanges(event.changes)
  const description = summary || `${actionCode} on ${moduleLabel}${event.entityId ? ` (${event.entityId})` : ''}`
  const humanSummary = buildHumanSummary(actorName, moduleLabel, actionCode, safeChanges, event.entityId)
  const createdAt = event.createdAt || new Date().toISOString()
  const dt = new Date(createdAt)
  const istDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(dt)
  const istHour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(dt)) % 24
  const timeBucket = istHour < 12 ? 'MORNING' : istHour < 17 ? 'AFTERNOON' : 'EVENING'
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
    actionBadge: formatActionBadge(actionCode),
    entityId: event.entityId || '',
    shortEntity: event.entityId ? String(event.entityId).slice(0, 8).toUpperCase() : '',
    relatedRoute: relatedRouteForEvent(moduleCode, event.entityId),
    description,
    humanSummary,
    safeChanges,
    createdAt,
    istDate,
    istHour,
    timeBucket,
  }
}

function filterActivityEvents(events, { search = '', date = '', roleCode = '', timeSlot = '', kpiFilter = '', moduleCode = '', actionCode = '', actorId = '', officeId = '', sortOrder = 'desc' } = {}) {
  const q = String(search || '').trim().toLowerCase()
  const roleNorm = String(roleCode || '').trim().toLowerCase()
  const slotNorm = String(timeSlot || '').trim().toLowerCase()
  const filtered = (events || []).filter((e) => {
    if (date && e.istDate !== date) return false
    if (roleNorm && roleNorm !== 'all' && String(e.roleCode || '').toLowerCase() !== roleNorm) return false
    if (slotNorm && slotNorm !== 'all' && String(e.timeBucket || '').toLowerCase() !== slotNorm) return false
    if (kpiFilter === 'auth' && !/sign_in|sign_out|login|logout|refused|oauth/i.test(`${e.moduleCode} ${e.actionCode}`)) return false
    if (kpiFilter === 'changes' && !/create|update|delete|edit|remove|purge|stage/i.test(e.actionCode)) return false
    if (kpiFilter === 'field' && !/visit|field|tracking|check[-_]in|check[-_]out/i.test(`${e.moduleCode} ${e.actionCode}`)) return false
    if (kpiFilter === 'exports' && !/export|download/i.test(e.actionCode)) return false
    if (kpiFilter === 'look' && !/fail|refused|invalid|delete|remove|purge|setting/i.test(`${e.moduleCode} ${e.actionCode}`)) return false
    if (moduleCode && moduleCode !== 'All' && e.moduleCode !== moduleCode) return false
    if (actionCode && actionCode !== 'All' && e.actionCode !== actionCode) return false
    if (actorId && actorId !== 'All' && e.actorId !== actorId) return false
    if (officeId && officeId !== 'All' && e.officeId !== officeId) return false
    if (q && !`${e.actorName} ${e.moduleLabel} ${e.actionCode} ${e.description} ${e.humanSummary || ''} ${e.entityId} ${e.officeName}`.toLowerCase().includes(q)) return false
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
  const activeActorIds = new Set()
  const byHour = Array.from({ length: 14 }, (_, idx) => ({ hour: idx + 8, label: `${idx + 8 > 12 ? idx + 8 - 12 : idx + 8} ${idx + 8 >= 12 ? 'pm' : 'am'}`, count: 0 }))
  let signInsAndOuts = 0
  let failedSignIns = 0
  let fieldActivity = 0
  let exportsCount = 0
  let needsLook = 0

  for (const e of events) {
    byActor.set(e.actorName, (byActor.get(e.actorName) || 0) + 1)
    byModule.set(e.moduleLabel, (byModule.get(e.moduleLabel) || 0) + 1)
    if (e.actorId && !/^(sys|anonymous)$/i.test(e.actorId)) activeActorIds.add(e.actorId)
    if (/sign_in|sign_out|login|logout|refused|oauth/i.test(`${e.moduleCode} ${e.actionCode}`)) {
      signInsAndOuts += 1
      if (/fail|refused|invalid/i.test(e.actionCode)) failedSignIns += 1
    }
    if (/visit|field|tracking|check[-_]in|check[-_]out/i.test(`${e.moduleCode} ${e.actionCode}`)) fieldActivity += 1
    if (/export|download/i.test(e.actionCode)) exportsCount += 1
    if (/fail|refused|invalid|delete|remove|purge|setting/i.test(`${e.moduleCode} ${e.actionCode}`)) needsLook += 1
    const hr = Number(e.istHour)
    if (Number.isFinite(hr) && hr >= 8 && hr <= 21) byHour[hr - 8].count += 1
  }
  const topActors = [...byActor.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name, count }))
  const modules = [...byModule.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, count]) => ({ name, count }))
  return {
    total,
    creates,
    updates,
    deletes,
    activeActors: activeActorIds.size,
    signInsAndOuts,
    failedSignIns,
    recordsChanged: creates + updates + deletes,
    fieldActivity,
    exports: exportsCount,
    needsLook,
    byHour,
    topActors,
    modules,
  }
}

module.exports = {
  canViewSystemActivity,
  sanitizeActivityChanges,
  normalizeActivityEvent,
  filterActivityEvents,
  buildActivitySummary,
  relatedRouteForEvent,
  extractBeforeAfterDiff,
}
