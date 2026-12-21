const AVATAR_PALETTE = [
  '#F29D1B',
  '#6B5BD6',
  '#E0574F',
  '#2F5D8A',
  '#3B82F6',
  '#A855F7',
  '#0F766E',
  '#C2410C',
  '#2563EB',
  '#B45309',
  '#0E7490',
  '#9D174D',
]

const ROLE_FILTERS = ['All', 'Admin', 'Manager', 'Member']

const ATTENDANCE_SORT_ORDER = {
  present: 1,
  late: 2,
  leave: 3,
  absent: 4,
  off: 5,
  holiday: 6,
  future: 7,
  inactive: 8,
  unknown: 9,
}

function hashSeed(input) {
  const str = String(input || '')
  let hash = 0
  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

function avatarColorFor(employee) {
  const seed = employee?.id || employee?.workEmail || employee?.fullName || 'grid'
  return AVATAR_PALETTE[hashSeed(seed) % AVATAR_PALETTE.length]
}

function initialsFor(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

function todayInTimezone(timezone = 'Asia/Kolkata', dateObj = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: timezone || 'Asia/Kolkata' }).format(dateObj)
  } catch {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(dateObj)
  }
}

function formatTimeInTimezone(isoValue, timezone = 'Asia/Kolkata') {
  if (!isoValue) return ''
  const date = new Date(isoValue)
  if (!Number.isFinite(date.getTime())) return ''
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: timezone || 'Asia/Kolkata',
    }).format(date).toLowerCase()
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(date).toLowerCase()
  }
}

function resolveRole(employee, roles = []) {
  const role = roles.find((row) => row.id === employee?.roleId) || null
  const name = role?.name || role?.code || employee?.roleCode || 'Unassigned'
  const code = String(role?.code || role?.name || employee?.roleCode || '').trim()
  const lower = code.toLowerCase()
  const badgeClass =
    lower === 'admin' ? 'Admin' : lower === 'manager' ? 'Manager' : lower === 'member' ? 'Member' : code || 'Member'
  return { id: role?.id || employee?.roleId || '', code, name, badgeClass }
}

function resolveOffice(employee, offices = [], states = []) {
  const office = offices.find((row) => row.id === employee?.officeId) || null
  const name = office?.name || employee?.officeName || '—'
  const stateObj = states.find((row) => row.id === (employee?.stateId || office?.stateId)) || null
  const stateName = employee?.stateName || employee?.state || office?.stateName || office?.state || stateObj?.name || ''
  const baseLocation = [employee?.baseLocation || employee?.city || office?.city || '', stateName]
    .filter((part, idx, arr) => part && arr.indexOf(part) === idx)
    .join(', ')
  return {
    id: office?.id || employee?.officeId || '',
    name,
    baseLocation,
    city: employee?.city || office?.city || '',
    stateName,
  }
}

function resolveAttendanceDisplay(employee, attendanceRow, timezone = 'Asia/Kolkata') {
  if (employee?.active === false) {
    return { key: 'inactive', label: 'Inactive', tone: 'm', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  if (!attendanceRow || !attendanceRow.status) {
    if (employee?.isUserOnly === true) {
      return { key: 'active', label: 'Active', tone: 'g', subLabel: 'Account only', checkInAt: null, lateMinutes: 0 }
    }
    return { key: 'unknown', label: '—', tone: 'm', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  const status = String(attendanceRow.status).toLowerCase()
  const checkInStr = formatTimeInTimezone(attendanceRow.checkInAt, timezone)
  const lateMinutes = Number(attendanceRow.lateMinutes || 0)
  if (status === 'present') {
    return {
      key: 'present',
      label: 'Present',
      tone: 'g',
      subLabel: checkInStr ? `in ${checkInStr}` : '',
      checkInAt: attendanceRow.checkInAt || null,
      lateMinutes: 0,
    }
  }
  if (status === 'late') {
    return {
      key: 'late',
      label: lateMinutes > 0 ? `Late · ${lateMinutes} min` : 'Late',
      tone: 'a',
      subLabel: checkInStr ? `in ${checkInStr}` : '',
      checkInAt: attendanceRow.checkInAt || null,
      lateMinutes,
    }
  }
  if (status === 'leave') {
    return { key: 'leave', label: 'On leave', tone: 'b', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  if (status === 'absent') {
    return { key: 'absent', label: 'Absent', tone: 'r', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  if (status === 'off') {
    return { key: 'off', label: 'Week off', tone: 'm', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  if (status === 'holiday') {
    return { key: 'holiday', label: 'Holiday', tone: 'b', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  if (status === 'future') {
    return { key: 'future', label: 'Scheduled', tone: 'm', subLabel: '', checkInAt: null, lateMinutes: 0 }
  }
  return {
    key: status,
    label: status.charAt(0).toUpperCase() + status.slice(1),
    tone: 'm',
    subLabel: checkInStr ? `in ${checkInStr}` : '',
    checkInAt: attendanceRow.checkInAt || null,
    lateMinutes,
  }
}

function resolveContactLinks(employee) {
  const rawPhone = String(employee?.phone || '').trim()
  const digits = rawPhone.replace(/\D/g, '')
  const telHref = digits ? `tel:${rawPhone.startsWith('+') ? '+' : digits.length === 10 ? '+91' : ''}${digits}` : ''
  const waDigits = digits.length >= 10 ? (digits.length === 10 ? `91${digits}` : digits) : ''
  const whatsappHref = waDigits ? `https://wa.me/${waDigits}` : ''
  const email = String(employee?.workEmail || employee?.email || '').trim()
  const mailtoHref = email && email.includes('@') ? `mailto:${email}` : ''
  return { phone: rawPhone, telHref, whatsappHref, email, mailtoHref }
}

const employeeKey = (value) => String(value ?? '').trim()
const normalizeStatus = (value) => String(value || '').trim().toLowerCase().replace(/[ _-]+/g, '_')
const attendanceStatus = (value) => ({ on_leave: 'leave', checked_in: 'present', week_off: 'off' }[normalizeStatus(value)] || normalizeStatus(value))

function pendingPeopleLeaves({ employees = [], leaveRequests = [] }) {
  const ids = new Set(employees.map((employee) => employeeKey(employee.id)))
  return [...new Map(leaveRequests.filter((row) => ids.has(employeeKey(row.employeeId)) && ['pending', 'submitted'].includes(normalizeStatus(row.status))).map((row, index) => [row.id ? employeeKey(row.id) : `request-${index}`, row])).values()]
}

function employeeAttendance({ attendance = [], attendanceDate = '' }) {
  const byEmployee = new Map()
  for (const row of attendance) {
    if (attendanceDate && row.date && String(row.date).slice(0, 10) !== attendanceDate) continue
    const id = employeeKey(row.employeeId)
    if (!id) continue
    const previous = byEmployee.get(id)
    // Daily API summaries are authoritative; choose the latest revision for duplicates.
    const revision = (item) => String(item?.updatedAt || item?.createdAt || item?.checkInAt || '')
    if (!previous || revision(row) >= revision(previous)) byEmployee.set(id, { ...row, employeeId: id, status: attendanceStatus(row.status) })
  }
  return byEmployee
}

function computePeopleKpis(data) {
  const entries = enrichEmployees(data)
  const counts = Object.fromEntries(['present', 'checked_in', 'late', 'leave', 'absent'].map((key) => [key, entries.filter((entry) => matchesKpiFilter(entry, key)).length]))
  return { ...counts, leave_requests: pendingPeopleLeaves(data).length }
}

function enrichEmployees({
  employees = [],
  roles = [],
  offices = [],
  attendance = [],
  leaveRequests = [],
  departments = [],
  designations = [],
  states = [],
  timezone = 'Asia/Kolkata',
  attendanceDate = '',
}) {
  const employeeById = new Map(employees.map((row) => [row.id, row]))
  const attendanceByEmployeeId = employeeAttendance({ attendance, attendanceDate })
  const departmentById = new Map(departments.map((row) => [row.id, row]))
  const designationById = new Map(designations.map((row) => [row.id, row]))
  const pendingLeaveEmployeeIds = new Set(pendingPeopleLeaves({ employees, leaveRequests }).map((row) => employeeKey(row.employeeId)))

  return [...new Map(employees.map((employee) => [employeeKey(employee.id), employee])).values()].map((employee) => {
    const fullName = String(employee.fullName || employee.name || 'Unnamed member').trim()
    const role = resolveRole(employee, roles)
    const office = resolveOffice(employee, offices, states)
    const manager = employee.reportingManagerId ? employeeById.get(employee.reportingManagerId) : null
    const managerName = manager?.fullName || manager?.name || '—'
    const designationName =
      employee.designation ||
      designationById.get(employee.designationId)?.name ||
      departmentById.get(employee.departmentId)?.name ||
      employee.departmentName ||
      ''
    const attendanceRow = attendanceByEmployeeId.get(employeeKey(employee.id)) || null
    const attendanceDisplay = resolveAttendanceDisplay(employee, attendanceRow, timezone)
    const contact = resolveContactLinks(employee)
    const hasPendingLeave = pendingLeaveEmployeeIds.has(employeeKey(employee.id))

    const searchableText = [
      fullName,
      designationName,
      employee.city,
      employee.workEmail,
      employee.email,
      employee.phone,
      employee.baseLocation,
      office.name,
      office.baseLocation,
      office.stateName,
      role.name,
      role.code,
      managerName === '—' ? '' : managerName,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return {
      id: employee.id,
      employee,
      fullName,
      initials: initialsFor(fullName),
      avatarColor: avatarColorFor(employee),
      designation: designationName,
      role,
      office,
      baseLocation: office.baseLocation,
      managerName,
      attendanceRow,
      attendance: attendanceDisplay,
      contact,
      hasPendingLeave,
      searchableText,
    }
  })
}

function matchesKpiFilter(entry, kpiFilter) {
  if (!kpiFilter) return true
  const status = attendanceStatus(entry.attendanceRow?.status)
  switch (kpiFilter) {
    case 'present':
      return status === 'present'
    case 'checked_in':
      return Boolean(entry.attendanceRow?.checkInAt && !entry.attendanceRow?.checkOutAt)
    case 'late':
      return status === 'late'
    case 'leave':
      return status === 'leave'
    case 'absent':
      return status === 'absent'
    case 'leave_requests':
      return entry.hasPendingLeave
    default:
      return true
  }
}

function filterAndSortEmployees(entries, { search = '', role = 'All', officeId = 'All', kpiFilter = '', sort = null } = {}) {
  const query = String(search || '').trim().toLowerCase()
  const roleFilter = String(role || 'All').trim().toLowerCase()
  const selectedOffice = String(officeId || 'All').trim()

  const filtered = entries.filter((entry) => {
    if (query && !entry.searchableText.includes(query)) return false
    if (roleFilter && roleFilter !== 'all') {
      const candidateCode = String(entry.role.code || '').toLowerCase()
      const candidateName = String(entry.role.name || '').toLowerCase()
      if (candidateCode !== roleFilter && candidateName !== roleFilter) return false
    }
    if (selectedOffice && selectedOffice !== 'All' && entry.office.id !== selectedOffice) return false
    if (!matchesKpiFilter(entry, kpiFilter)) return false
    return true
  })

  if (!sort?.column) return filtered

  const col = String(sort.column).replace(/[▾▴↕↑↓]/g, '').trim().toLowerCase()
  const dir = sort.order === -1 ? -1 : 1

  return filtered.slice().sort((a, b) => {
    let cmp = 0
    if (col === 'person') {
      cmp = a.fullName.localeCompare(b.fullName, 'en', { sensitivity: 'base' })
    } else if (col === 'role') {
      cmp = a.role.name.localeCompare(b.role.name, 'en', { sensitivity: 'base' })
    } else if (col.startsWith('office')) {
      cmp = `${a.office.name} ${a.baseLocation}`.localeCompare(`${b.office.name} ${b.baseLocation}`, 'en', {
        sensitivity: 'base',
      })
    } else if (col.startsWith('reports')) {
      cmp = a.managerName.localeCompare(b.managerName, 'en', { sensitivity: 'base' })
    } else if (col === 'today') {
      const oa = ATTENDANCE_SORT_ORDER[a.attendance.key] ?? 99
      const ob = ATTENDANCE_SORT_ORDER[b.attendance.key] ?? 99
      cmp = oa !== ob ? oa - ob : String(a.attendance.checkInAt || '').localeCompare(String(b.attendance.checkInAt || ''))
      if (cmp === 0) cmp = a.attendance.label.localeCompare(b.attendance.label, 'en', { sensitivity: 'base' })
    }
    if (cmp === 0) cmp = a.fullName.localeCompare(b.fullName, 'en', { sensitivity: 'base' })
    return cmp * dir
  })
}

module.exports = {
  AVATAR_PALETTE,
  ROLE_FILTERS,
  avatarColorFor,
  initialsFor,
  todayInTimezone,
  formatTimeInTimezone,
  resolveRole,
  resolveOffice,
  resolveAttendanceDisplay,
  resolveContactLinks,
  computePeopleKpis,
  pendingPeopleLeaves,
  enrichEmployees,
  matchesKpiFilter,
  filterAndSortEmployees,
}
