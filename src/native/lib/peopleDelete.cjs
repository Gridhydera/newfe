const PROTECTED_ADMIN_EMAIL = 'test@clearenergy.ai'
const DELETE_CONFIRMATION_WORD = 'DELETE'

const DEPENDENCY_LABELS = {
  reportingManagerOfProtectedAdmin: 'Protected Admin reporting manager link',
  reportingSubordinates: 'Active direct reports',
  tasks: 'Tasks',
  leads: 'Leads',
  followUps: 'Follow-ups',
  contactLogs: 'Contact logs',
  comments: 'Comments',
  notes: 'Notes',
  reminders: 'Reminders',
  notifications: 'Notifications',
  announcements: 'Announcements',
  attendance: 'Attendance records',
  attendanceRegularisations: 'Attendance regularisations',
  leaveRequests: 'Leave requests',
  compOffClaims: 'Comp-off claims',
  reportingTimings: 'Reporting timing schedules',
  visits: 'Field visits',
  locations: 'Location logs',
  trackingSessions: 'Live tracking sessions',
  otherResources: 'Other linked records',
  auditEventsAsActor: 'Audit events (as actor)',
  auditEventsAsEntity: 'Audit events (as record)',
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase()
}

function isProtectedAdmin(person) {
  if (!person) return false
  return (
    normalizeEmail(person.workEmail) === PROTECTED_ADMIN_EMAIL ||
    normalizeEmail(person.email) === PROTECTED_ADMIN_EMAIL
  )
}

function isSameUser(actor, person) {
  if (!actor || !person) return false
  if (person.userId && actor.id && String(person.userId) === String(actor.id)) return true
  if (person.isUserOnly && actor.id && String(person.id) === String(actor.id)) return true
  if (person.employeeId && actor.employeeId && String(person.employeeId) === String(actor.employeeId)) return true
  if (!person.isUserOnly && actor.employeeId && String(person.id) === String(actor.employeeId)) return true
  return false
}

function canDeletePerson(actor, person) {
  if (!actor || !person) return false
  if (actor.roleCode !== 'Admin') return false
  if (isProtectedAdmin(person)) return false
  if (isSameUser(actor, person)) return false
  return true
}

function formatDependencyItems(dependencies) {
  if (!dependencies || typeof dependencies !== 'object') return []
  const items = []
  for (const [key, label] of Object.entries(DEPENDENCY_LABELS)) {
    const raw = dependencies[key]
    const count = typeof raw === 'boolean' ? (raw ? 1 : 0) : Number(raw || 0)
    if (count > 0) {
      items.push({ key, label, count })
    }
  }
  return items
}

function deleteTargetId(person) {
  return person?.id || person?.employeeId || person?.userId || ''
}

module.exports = {
  PROTECTED_ADMIN_EMAIL,
  DELETE_CONFIRMATION_WORD,
  DEPENDENCY_LABELS,
  normalizeEmail,
  isProtectedAdmin,
  isSameUser,
  canDeletePerson,
  formatDependencyItems,
  deleteTargetId,
}
