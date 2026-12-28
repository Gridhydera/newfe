function localDate(value, timezone = 'Asia/Kolkata') {
  if (!value) return ''
  const text = String(value)
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(date)
}

function addDays(date, amount) {
  const value = new Date(`${date}T00:00:00Z`)
  value.setUTCDate(value.getUTCDate() + amount)
  return value.toISOString().slice(0, 10)
}

function taskAgeDays(task, today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())) {
  const created = localDate(task?.createdAt)
  return created ? Math.max(0, Math.floor((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${created}T00:00:00Z`)) / 86400000)) : 0
}

function taskPriority(task, priorities = []) {
  const row = priorities.find((priority) => priority.id === task?.priorityId)
  return String(row?.name || row?.code || task?.priorityBand || '').trim()
}

function taskStatus(task, statuses = []) {
  const row = statuses.find((status) => status.id === task?.statusId || status.systemStateCode === task?.status || status.code === task?.status || status.name === task?.status)
  return String(row?.systemStateCode || row?.code || task?.status || row?.name || '').trim().toLowerCase().replace(/[\s_-]+/g, '')
}

function normalizeDateMode(raw) {
  const s = String(raw || 'due').trim().toLowerCase()
  if (s.includes('creat')) return 'created'
  if (s.includes('mod') || s.includes('updat')) return 'modified'
  return 'due'
}

function normalizeDateRange(raw) {
  const s = String(raw || 'any').trim().toLowerCase()
  if (!s || s.includes('any')) return 'any'
  if (s.includes('overdue')) return 'overdue'
  if (s.includes('today')) return 'today'
  if (s.includes('next')) return 'next7'
  if (s.includes('week')) return 'week'
  if (s.includes('month')) return 'month'
  if (s.includes('custom')) return 'custom'
  return 'any'
}

function normalizeAgeRange(raw) {
  const s = String(raw || 'any').trim().toLowerCase().replace(/[–—]/g, '-')
  if (!s || s.includes('any')) return 'any'
  if (s === '0-7' || (s.includes('0') && s.includes('7'))) return '0-7'
  if (s === '8-15' || (s.includes('8') && s.includes('15'))) return '8-15'
  if (s === '16-30' || (s.includes('16') && s.includes('30'))) return '16-30'
  if (s === '31+' || s.includes('more') || s.includes('than') || s.includes('30+')) return '31+'
  return 'any'
}

function dateRangeLabel(range, mode) {
  const verb = mode === 'created' ? 'Created' : mode === 'modified' ? 'Modified' : 'Due'
  switch (range) {
    case 'overdue': return `${verb}: Overdue`
    case 'today': return `${verb}: Today`
    case 'week': return `${verb}: This week`
    case 'next7': return `${verb}: Next 7 days`
    case 'month': return `${verb}: This month`
    case 'custom': return `${verb}: Custom range`
    default: return ''
  }
}

function ageRangeLabel(age) {
  switch (age) {
    case '0-7': return 'Age: 0–7 days'
    case '8-15': return 'Age: 8–15 days'
    case '16-30': return 'Age: 16–30 days'
    case '31+': return 'Age: More than 30 days'
    default: return ''
  }
}

function filterTasks(tasks, filters = {}, options = {}) {
  const today = options.today || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  const employees = options.employees || []
  const priorities = options.priorities || []
  const leads = options.leads || []
  const query = String(filters.search || '').trim().toLowerCase()
  const dateMode = normalizeDateMode(filters.dateMode)
  const range = normalizeDateRange(filters.dateRange)
  const ageRange = normalizeAgeRange(filters.age)
  const memberIdsRaw = Array.isArray(filters.memberIds) ? filters.memberIds : (filters.memberId ? [filters.memberId] : [])
  const memberIds = memberIdsRaw.map((id) => String(id || '').trim()).filter(Boolean)
  const priority = String(filters.priority || '').trim().toLowerCase()
  const customFrom = String(filters.customFrom || '').slice(0, 10)
  const customTo = String(filters.customTo || '').slice(0, 10)
  const taskDate = (task) => localDate(dateMode === 'created' ? task.createdAt : dateMode === 'modified' ? task.updatedAt : task.dueDate)
  let from = '', to = ''
  if (range === 'overdue') { to = addDays(today, -1) }
  else if (range === 'today') { from = today; to = today }
  else if (range === 'week') {
    const weekday = new Date(`${today}T00:00:00Z`).getUTCDay()
    from = addDays(today, -((weekday + 6) % 7)); to = addDays(from, 6)
  } else if (range === 'next7') { from = today; to = addDays(today, 6) }
  else if (range === 'month') {
    from = `${today.slice(0, 7)}-01`
    const nextMonth = new Date(`${from}T00:00:00Z`); nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1)
    to = addDays(nextMonth.toISOString().slice(0, 10), -1)
  } else if (range === 'custom') { from = customFrom; to = customTo }
  return (tasks || []).filter((task) => {
    const lead = leads.find((row) => row.id === task.leadId)
    const assignees = employees.filter((employee) => (task.assigneeIds || []).includes(employee.id))
    if (query && ![task.title, task.code, task.description, lead?.companyName, ...assignees.map((employee) => employee.fullName)].filter(Boolean).join(' ').toLowerCase().includes(query)) return false
    if (priority && taskPriority(task, priorities).toLowerCase() !== priority) return false
    if (memberIds.length > 0) {
      const assigneesIds = Array.isArray(task.assigneeIds) ? task.assigneeIds : []
      if (!memberIds.some((id) => assigneesIds.includes(id) || task.ownerId === id)) return false
    }
    const date = taskDate(task)
    if (range === 'custom' && (!from || !to)) return true
    if (from && (!date || date < from)) return false
    if (to && (!date || date > to)) return false
    const age = taskAgeDays(task, today)
    if (ageRange === '0-7' && age > 7) return false
    if (ageRange === '8-15' && (age < 8 || age > 15)) return false
    if (ageRange === '16-30' && (age < 16 || age > 30)) return false
    if (ageRange === '31+' && age <= 30) return false
    return true
  })
}

function buildTaskFilterChips(filters = {}, { employees = [] } = {}) {
  const chips = []
  const search = String(filters.search || '').trim()
  if (search) chips.push({ id: 'search', label: `Search: ${search}` })
  const mode = normalizeDateMode(filters.dateMode)
  const range = normalizeDateRange(filters.dateRange)
  if (range !== 'any') {
    if (range === 'custom') {
      const from = String(filters.customFrom || '').slice(0, 10)
      const to = String(filters.customTo || '').slice(0, 10)
      const verb = mode === 'created' ? 'Created' : mode === 'modified' ? 'Modified' : 'Due'
      chips.push({ id: 'date', label: from && to ? `${verb}: ${from} → ${to}` : `${verb}: Custom range` })
    } else {
      chips.push({ id: 'date', label: dateRangeLabel(range, mode) })
    }
  }
  const age = normalizeAgeRange(filters.age)
  if (age !== 'any') chips.push({ id: 'age', label: ageRangeLabel(age) })
  const memberIdsRaw = Array.isArray(filters.memberIds) ? filters.memberIds : (filters.memberId ? [filters.memberId] : [])
  const memberIds = [...new Set(memberIdsRaw.map((id) => String(id || '').trim()).filter(Boolean))]
  for (const id of memberIds) {
    const emp = employees.find((row) => row.id === id)
    chips.push({ id: `member:${id}`, label: `Member: ${emp?.fullName || id}` })
  }
  const priority = String(filters.priority || '').trim()
  if (priority) chips.push({ id: 'priority', label: `Priority: ${priority}` })
  return chips
}

function taskBoardColumn(task, statuses = []) {
  const status = taskStatus(task, statuses)
  if (['done', 'complete', 'completed', 'closed'].includes(status)) return 'done'
  if (['prog', 'progress', 'inprogress', 'active'].includes(status)) return 'progress'
  if (['week', 'thisweek'].includes(status)) return 'week'
  return 'todo'
}

function computeMemberOpenCounts(tasks = [], employees = [], statuses = []) {
  const counts = new Map()
  for (const task of tasks || []) {
    if (!task || task.deletedAt) continue
    const col = taskBoardColumn(task, statuses)
    if (col === 'done') continue
    const ids = new Set([
      ...(Array.isArray(task.assigneeIds) ? task.assigneeIds : []),
      ...(task.ownerId ? [task.ownerId] : []),
    ].filter(Boolean))
    for (const id of ids) {
      counts.set(String(id), (counts.get(String(id)) || 0) + 1)
    }
  }
  return (employees || [])
    .filter((emp) => emp && emp.active !== false)
    .map((emp) => ({
      id: emp.id,
      fullName: emp.fullName || 'Team member',
      designation: emp.designation || emp.roleName || emp.roleCode || '',
      openCount: counts.get(String(emp.id)) || 0,
    }))
    .sort((a, b) => a.fullName.localeCompare(b.fullName))
}

module.exports = {
  localDate,
  taskAgeDays,
  taskPriority,
  taskStatus,
  normalizeDateMode,
  normalizeDateRange,
  normalizeAgeRange,
  filterTasks,
  buildTaskFilterChips,
  computeMemberOpenCounts,
  taskBoardColumn,
}
