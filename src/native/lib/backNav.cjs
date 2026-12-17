const ORIGIN_MAP = {
  today: { route: '/today', label: 'Back to Today' },
  dashboard: { route: '/dashboard', label: 'Back to Dashboard' },
  announcements: { route: '/announcements', label: 'Back to Announcements' },
  people: { route: '/people', label: 'Back to People' },
  tasks: { route: '/task', label: 'Back to Tasks' },
  leads: { route: '/lead', label: 'Back to Leads' },
  'follow-ups': { route: '/lead/follow-ups', label: 'Back to Follow-ups' },
  leave: { route: '/leave', label: 'Back to Leave' },
  'field-activity': { route: '/activity/field', label: 'Back to Field Activity' },
}

const MODULE_DEFAULTS = {
  tasks: { route: '/task', label: 'Back to Tasks' },
  people: { route: '/people', label: 'Back to People' },
  announcements: { route: '/announcements', label: 'Back to Announcements' },
  leave: { route: '/leave', label: 'Back to Leave Management' },
  leads: { route: '/lead', label: 'Back to Leads' },
}

function resolveBackTarget(screen, module, query = {}, detailId = '') {
  const from = typeof query?.from === 'string' ? query.from.trim().toLowerCase() : ''
  if (from && ORIGIN_MAP[from]) {
    return ORIGIN_MAP[from]
  }
  if (screen === 'tasks-edit') {
    const id = query?.taskId || detailId || ''
    return { route: id ? `/task/${encodeURIComponent(id)}` : '/task', label: 'Back to Task' }
  }
  if (screen === 'lead-form' && (query?.leadId || detailId)) {
    const id = query?.leadId || detailId
    return { route: `/lead/${encodeURIComponent(id)}`, label: 'Back to Lead' }
  }
  if (screen === 'reminders-comments') {
    return { route: '/task', label: 'Back to Tasks' }
  }
  return MODULE_DEFAULTS[module] || { route: '/today', label: 'Back to Today' }
}

function formatBackLabel(label, hasSvgArrow = false) {
  const clean = String(label || '').replace(/^[←\s]+/, '').trim()
  return hasSvgArrow ? clean : `← ${clean}`
}

module.exports = { ORIGIN_MAP, MODULE_DEFAULTS, resolveBackTarget, formatBackLabel }
