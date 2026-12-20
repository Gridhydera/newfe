export function screenFor(target, path = '', view = null) {
  if (view) return view
  const [base, sub] = String(target || 'today').split(':')
  if (base === 'leads') return ({ retail:'leads-retail',teaas:'leads-teaas' })[new URLSearchParams(path.split('?')[1] || '').get('segment')] || 'leads'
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
          : ({ list:'tasks-list',cal:'tasks-cal',tl:'tasks-tl',trash:'tasks-trash' })[new URLSearchParams(path.split('?')[1] || '').get('view')] || (new URLSearchParams(path.split('?')[1] || '').get('tab') === 'trash' ? 'tasks-trash' : 'task-filters')
  if (base === 'people') {
    if (/\/people\/[^/]+/.test(path) || sub?.startsWith('person=')) return 'people-detail'
    const query = path.includes('?') ? new URLSearchParams(path.split('?')[1]) : null
    if (query?.get('new') === '1') return 'people-new'
    const tab = query?.get('tab')
    if (tab === 'cal') return 'people-cal'
    if (tab === 'cards') return 'people-cards'
    if (tab === 'att') return 'people-att'
    if (tab === 'leave') return 'people-leave'
    if (tab === 'org') return 'people-org'
    return 'people'
  }
  if (base === 'leave-appeals' && /\/new$/.test(path)) return 'leave-new'
  if (base === 'announcements' && /\/new$/.test(path)) return 'announcements-new'
  return base
}
