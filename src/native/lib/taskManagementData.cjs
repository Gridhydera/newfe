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

function filterTasks(tasks, filters = {}, options = {}) {
  const today = options.today || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  const employees = options.employees || []
  const priorities = options.priorities || []
  const leads = options.leads || []
  const query = String(filters.search || '').trim().toLowerCase()
  const dateMode = String(filters.dateMode || 'due').trim().toLowerCase()
  const range = String(filters.dateRange || 'any').trim().toLowerCase()
  const ageRange = String(filters.age || 'any').trim().toLowerCase().replace(/[–—]/g, '-')
  const memberId = String(filters.memberId || '').trim()
  const priority = String(filters.priority || '').trim().toLowerCase()
  const customFrom = String(filters.customFrom || '').slice(0, 10)
  const customTo = String(filters.customTo || '').slice(0, 10)
  const taskDate = (task) => localDate(dateMode.includes('creat') ? task.createdAt : dateMode.includes('mod') ? task.updatedAt : task.dueDate)
  let from = '', to = ''
  if (range.includes('overdue')) { to = addDays(today, -1) }
  else if (range.includes('today')) { from = today; to = today }
  else if (range.includes('week') && !range.includes('next')) {
    const weekday = new Date(`${today}T00:00:00Z`).getUTCDay()
    from = addDays(today, -((weekday + 6) % 7)); to = addDays(from, 6)
  } else if (range.includes('next')) { from = today; to = addDays(today, 6) }
  else if (range.includes('month')) {
    from = `${today.slice(0, 7)}-01`
    const nextMonth = new Date(`${from}T00:00:00Z`); nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1)
    to = addDays(nextMonth.toISOString().slice(0, 10), -1)
  } else if (range.includes('custom')) { from = customFrom; to = customTo }
  return (tasks || []).filter((task) => {
    const lead = leads.find((row) => row.id === task.leadId)
    const assignees = employees.filter((employee) => (task.assigneeIds || []).includes(employee.id))
    if (query && ![task.title, task.code, task.description, lead?.companyName, ...assignees.map((employee) => employee.fullName)].filter(Boolean).join(' ').toLowerCase().includes(query)) return false
    if (priority && taskPriority(task, priorities).toLowerCase() !== priority) return false
    if (memberId && !(task.assigneeIds || []).includes(memberId)) return false
    const date = taskDate(task)
    if (range.includes('custom') && (!from || !to)) return false
    if (from && (!date || date < from)) return false
    if (to && (!date || date > to)) return false
    const age = taskAgeDays(task, today)
    if (ageRange.includes('0') && ageRange.includes('7') && age > 7) return false
    if (ageRange.includes('8') && ageRange.includes('15') && (age < 8 || age > 15)) return false
    if (ageRange.includes('16') && ageRange.includes('30') && (age < 16 || age > 30)) return false
    if ((ageRange.includes('more') || ageRange.includes('than')) && age <= 30) return false
    return true
  })
}

function taskBoardColumn(task, statuses = []) {
  const status = taskStatus(task, statuses)
  if (['done', 'complete', 'completed', 'closed'].includes(status)) return 'done'
  if (['prog', 'progress', 'inprogress', 'active'].includes(status)) return 'progress'
  if (['week', 'thisweek'].includes(status)) return 'week'
  return 'todo'
}

module.exports = { localDate, taskAgeDays, taskPriority, taskStatus, filterTasks, taskBoardColumn }
