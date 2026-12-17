export function screenFor(target, path = '', view = null) {
  if (view) return view
  const [base, sub] = String(target || 'today').split(':')
  if (base === 'overview') return 'today'
  if (base === 'reporting-timings') return 'settings-' + (sub || 'timings')
  if (base === 'task-filters')
    return /\/task\/new/.test(path)
      ? 'tasks-new'
      : /\/task\/[^/]+\/edit(?:\?|$)/.test(path)
        ? 'tasks-edit'
      : /\/task\/trash(?:\?|$)/.test(path) || sub === 'trash'
        ? 'tasks-trash'
        : /\/task\/[^/]+/.test(path) || sub?.startsWith('task=')
          ? 'tasks-detail'
          : 'task-filters'
  if (base === 'people')
    return /\/people\/[^/]+/.test(path) || sub?.startsWith('person=') ? 'people-detail' : 'people'
  if (base === 'leave-appeals' && /\/new$/.test(path)) return 'leave-new'
  if (base === 'announcements' && /\/new$/.test(path)) return 'announcements-new'
  return base
}
