import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest, authApi } from '../../lib/api'
import { getApiCacheEpoch } from '../../lib/apiCache'
import fieldActivityData from '../lib/fieldActivityData.cjs'
import peopleData from '../lib/peopleData.cjs'

const { listFromResponse } = fieldActivityData
const { todayInTimezone } = peopleData
const unwrap = (response) => response?.data ?? response

export function usePeopleManagement(screen, personId, actorKey = '', onMutate) {
  const enabled = String(screen || '').startsWith('people')
  const [employees, Employees] = useState([])
  const [roles, Roles] = useState([])
  const [offices, Offices] = useState([])
  const [attendance, Attendance] = useState([])
  const [timings, Timings] = useState([])
  const [leaveRequests, LeaveRequests] = useState([])
  const [departments, Departments] = useState([])
  const [designations, Designations] = useState([])
  const [employmentTypes, EmploymentTypes] = useState([])
  const [states, States] = useState([])
  const [timezone, Timezone] = useState('Asia/Kolkata')
  const [attendanceDate, AttendanceDate] = useState(() => todayInTimezone('Asia/Kolkata'))
  const [detail, Detail] = useState(null)
  const [loading, Loading] = useState(enabled)
  const [attendanceLoading, AttendanceLoading] = useState(false)
  const [passwordLoginEnabled, PasswordLoginEnabled] = useState(false)
  const [error, ErrorMessage] = useState('')
  const cacheEpoch = getApiCacheEpoch()
  const snapshots = useRef(new Map())
  const snapshotKey = (type, value) => `${actorKey}:${getApiCacheEpoch()}:${type}:${value}`
  const saveSnapshot = (key, data) => {
    snapshots.current.delete(key)
    snapshots.current.set(key, { data, at: Date.now() })
    while (snapshots.current.size > 12) snapshots.current.delete(snapshots.current.keys().next().value)
  }
  const requests = useRef(new Map())
  const requestPeople = useCallback((path) => {
    const key = `${actorKey}:${getApiCacheEpoch()}:${path}`
    if (requests.current.has(key)) return requests.current.get(key)
    const pending = apiRequest(path).finally(() => {
      if (requests.current.get(key) === pending) requests.current.delete(key)
    })
    requests.current.set(key, pending)
    return pending
  }, [actorKey])
  const listAll = useCallback(async (path) => {
    const collected = []
    for (let page = 1; ; page += 1) {
      const response = await requestPeople(`${path}${path.includes('?') ? '&' : '?'}page=${page}&pageSize=200`)
      const rows = listFromResponse(response)
      collected.push(...rows)
      if (Array.isArray(response) || Array.isArray(response?.data)) {
        if (!response?.meta && !response?.data?.meta) break
      }
      const total = response?.meta?.total ?? response?.data?.meta?.total
      if (total != null ? collected.length >= Number(total) : rows.length < 200) break
      if (!rows.length) throw new Error('People pagination returned an incomplete result.')
    }
    return collected
  }, [requestPeople])
  const [leavePolicies, LeavePolicies] = useState([])
  const [leaveTypes, LeaveTypes] = useState([])
  const [leaveBalances, LeaveBalances] = useState([])
  const [leaveBalancesLoading, LeaveBalancesLoading] = useState(false)
  const [rolePermissions, RolePermissions] = useState({})
  const loadLeaveBalances = useCallback(async () => {
    if (!enabled) return []
    LeaveBalancesLoading(true)
    try {
      const response = await requestPeople('/leave/balances?scope=all').catch(() => null)
      const rows = response ? listFromResponse(response) : []
      LeaveBalances(rows)
      return rows
    } finally {
      LeaveBalancesLoading(false)
    }
  }, [enabled, requestPeople])
  useEffect(() => {
    if (screen !== 'people-new' && screen !== 'people-leave') return
    let current = true
    Promise.all([
      listAll('/settings/leave-policy').catch(() => null),
      listAll('/masters/leave-types').catch(() => []),
      screen === 'people-leave' ? loadLeaveBalances().catch(() => []) : Promise.resolve(null),
    ]).then(([policies, types]) => {
      if (current) {
        if (policies) LeavePolicies(policies)
        LeaveTypes(types)
      }
    })
    return () => { current = false }
  }, [screen, listAll, loadLeaveBalances, cacheEpoch])
  useEffect(() => {
    if (screen !== 'people-new' || !roles.length) return
    let current = true
    Promise.all(roles.map(async (role) => [role.id, await requestPeople(`/roles/${encodeURIComponent(role.id)}/permissions`).then(listFromResponse).catch(() => null)])).then((entries) => {
      if (current) RolePermissions(Object.fromEntries(entries))
    })
    return () => { current = false }
  }, [screen, roles, requestPeople])
  const createdMember = useRef(null)
  const [calendar, Calendar] = useState({ key: '', loading: false, error: '', days: [], holidays: [], leaves: [] })
  const calendarRef = useRef(calendar)
  calendarRef.current = calendar
  const calendarSequence = useRef(0)
  const calendarPending = useRef(new Map())
  const loadCalendar = useCallback((month, officeId = 'All') => {
    const key = `${actorKey}:${getApiCacheEpoch()}:${month}:${officeId}`
    const saved = snapshots.current.get(key)
    if (saved && Date.now() - saved.at < 20000) { Calendar(saved.data); return Promise.resolve(saved.data) }
    const previous = saved?.data || (calendarRef.current.key.startsWith(`${actorKey}:`) && calendarRef.current.key.endsWith(`:${month}:${officeId}`) ? calendarRef.current : null)
    if (calendarPending.current.has(key)) {
      const sequence = ++calendarSequence.current
      Calendar(previous ? { ...previous, refreshing: true } : { key, loading: true, error: '', days: [], holidays: [], leaves: [] })
      return calendarPending.current.get(key).then((result) => {
        if (sequence === calendarSequence.current) Calendar(result)
      })
    }
    const sequence = ++calendarSequence.current
    Calendar(previous ? { ...previous, refreshing: true } : { key, loading: true, error: '', days: [], holidays: [], leaves: [] })
    const pending = (async () => {
      try {
        const [year, monthNumber] = month.split('-').map(Number)
        const count = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate()
        const fromDate = `${month}-01`, toDate = `${month}-${count}`
        const officeQuery = officeId === 'All' ? '' : `&officeId=${encodeURIComponent(officeId)}`
        const [holidays, leaves] = await Promise.all([
          listAll('/holidays'),
          listAll(`/leave/calendar?fromDate=${fromDate}&toDate=${toDate}${officeQuery}`),
        ])
        const days = []
        // Attendance returns authoritative daily schedule, holiday and leave decisions.
        for (let start = 1; start <= count; start += 4) {
          days.push(...await Promise.all(Array.from({ length: Math.min(4, count - start + 1) }, async (_, offset) => {
            const date = `${month}-${String(start + offset).padStart(2, '0')}`
            return { date, rows: await listAll(`/attendance?date=${date}${officeQuery}`) }
          })))
        }
        const result = { key, loading: false, refreshing: false, error: '', days, holidays, leaves }
        saveSnapshot(key, result)
        if (sequence === calendarSequence.current) Calendar(result)
        return result
      } catch (error) {
        const result = { ...(previous || { days: [], holidays: [], leaves: [] }), key, loading: false, refreshing: false, error: error?.message || 'Could not load office calendar.' }
        if (sequence === calendarSequence.current) Calendar(result)
        return result
      } finally { calendarPending.current.delete(key) }
    })()
    calendarPending.current.set(key, pending)
    return pending
  }, [actorKey, listAll])
  const sequence = useRef(0)
  const attendanceSequence = useRef(0)
  const detailSequence = useRef(0)
  const loadedActorRef = useRef(null)
  const loadedEpochRef = useRef(-1)
  const attendanceDateRef = useRef(attendanceDate)
  attendanceDateRef.current = attendanceDate
  const employeesRef = useRef([])
  employeesRef.current = employees

  const refresh = useCallback(async () => {
    if (!enabled) return []
    const request = ++sequence.current
    if (loadedActorRef.current !== actorKey) Loading(true)
    ErrorMessage('')
    try {
      const [
        orgResponse,
        employeeResponse,
        roleResponse,
        officeResponse,
        leaveResponse,
        deptResponse,
        desigResponse,
        empTypeResponse,
        stateResponse,
      ] = await Promise.all([
        requestPeople('/settings/organisation').catch(() => null),
        listAll('/employees?sortBy=fullName&sortOrder=asc'),
        listAll('/roles').catch(() => null),
        listAll('/offices').catch(() => null),
        listAll('/leave/requests').catch(() => null),
        listAll('/masters/departments').catch(() => null),
        listAll('/masters/designations').catch(() => null),
        listAll('/masters/employment-types').catch(() => null),
        listAll('/masters/states').catch(() => null),
      ])
      if (request !== sequence.current) return []
      const officeRows = officeResponse ? listFromResponse(officeResponse) : []
      const orgData = orgResponse ? unwrap(orgResponse) : null
      const orgTimezone = orgData?.timezone || officeRows[0]?.timezone || 'Asia/Kolkata'
      const date = loadedActorRef.current === actorKey ? attendanceDateRef.current : todayInTimezone(orgTimezone)

      const [attendanceResponse, timingResponse] = await Promise.all([
        listAll(`/attendance?date=${date}`).catch(() => null),
        listAll(`/reporting-timings?effectiveOn=${date}`).catch(() => null),
      ])
      if (request !== sequence.current) return []

      const rows = listFromResponse(employeeResponse)
      loadedActorRef.current = actorKey
      loadedEpochRef.current = getApiCacheEpoch()
      Timezone(orgTimezone)
      AttendanceDate(date)
      saveSnapshot(snapshotKey('attendance', date), { attendance: attendanceResponse ? listFromResponse(attendanceResponse) : [], timings: timingResponse ? listFromResponse(timingResponse) : [] })
      Employees(rows)
      Roles(roleResponse ? listFromResponse(roleResponse) : [])
      Offices(officeRows)
      Attendance(attendanceResponse ? listFromResponse(attendanceResponse) : [])
      LeaveRequests(leaveResponse ? listFromResponse(leaveResponse) : [])
      Timings(timingResponse ? listFromResponse(timingResponse) : [])
      Departments(deptResponse ? listFromResponse(deptResponse) : [])
      Designations(desigResponse ? listFromResponse(desigResponse) : [])
      EmploymentTypes(empTypeResponse ? listFromResponse(empTypeResponse) : [])
      States(stateResponse ? listFromResponse(stateResponse) : [])
      return rows
    } catch (cause) {
      if (request === sequence.current) {
        ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load People.')
      }
      throw cause
    } finally {
      if (request === sequence.current) Loading(false)
    }
  }, [actorKey, enabled, listAll, requestPeople])

  const loadAttendanceDate = useCallback(async (nextDate) => {
    if (!enabled || !nextDate) return []
    const request = ++attendanceSequence.current
    const key = snapshotKey('attendance', nextDate)
    const saved = snapshots.current.get(key)
    if (saved && Date.now() - saved.at < 20000) {
      Attendance(saved.data.attendance); Timings(saved.data.timings); AttendanceDate(nextDate); AttendanceLoading(false)
      return saved.data.attendance
    }
    AttendanceLoading(true)
    try {
      const [attendanceResponse, timingResponse] = await Promise.all([
        listAll(`/attendance?date=${encodeURIComponent(nextDate)}`).catch(() => null),
        listAll(`/reporting-timings?effectiveOn=${encodeURIComponent(nextDate)}`).catch(() => null),
      ])
      if (request !== attendanceSequence.current) return []
      const rows = attendanceResponse ? listFromResponse(attendanceResponse) : []
      const timingRows = timingResponse ? listFromResponse(timingResponse) : []
      saveSnapshot(key, { attendance: rows, timings: timingRows })
      AttendanceDate(nextDate)
      Attendance(rows)
      Timings(timingRows)
      return rows
    } finally {
      if (request === attendanceSequence.current) AttendanceLoading(false)
    }
  }, [enabled, listAll])

  const [profileData, ProfileData] = useState({ id: '', loading: false, errors: {} })
  const profileSequence = useRef(0)
  const loadProfileData = useCallback(async (id) => {
    const sequence = ++profileSequence.current
    const key = snapshotKey('profile', id)
    const saved = snapshots.current.get(key)
    if (saved && Date.now() - saved.at < 20000) { ProfileData(saved.data); return }
    ProfileData((previous) => saved ? { ...saved.data, refreshing: true } : previous.id === id && previous.scope === actorKey ? { ...previous, refreshing: true } : { id, scope: actorKey, loading: true, errors: {} })
    const errors = {}
    const read = async (name, path) => {
      try { return await listAll(path) } catch (error) { errors[name] = error.message; return null }
    }
    const orgDate = todayInTimezone(timezone)
    const month = orgDate.slice(0, 7)
    const previous = new Date(`${month}-01T12:00:00Z`)
    previous.setUTCMonth(previous.getUTCMonth() - 1)
    const from = previous.toISOString().slice(0, 10)
    const [tasks, leaves, balances, leads, proposals, visits, stages, timings, taskStatuses, profileLeaveTypes] = await Promise.all([
      read('tasks', '/tasks'), read('leaves', `/leave/requests?employeeId=${encodeURIComponent(id)}`),
      read('balances', `/employees/${encodeURIComponent(id)}/leave-balances?asOfDate=${orgDate}`),
      read('leads', `/leads?ownerId=${encodeURIComponent(id)}`), read('proposals', `/proposals?ownerId=${encodeURIComponent(id)}`),
      read('visits', `/visits?employeeId=${encodeURIComponent(id)}`), read('stages', '/masters/lead-stages'),
      read('timings', `/reporting-timings?employeeId=${encodeURIComponent(id)}&effectiveOn=${orgDate}`), read('taskStatuses', '/masters/task-statuses'), read('leaveTypes', '/masters/leave-types'),
    ])
    const employmentStart = employeesRef.current.find((employee) => String(employee.id) === String(id))?.joiningDate
    const attendanceStart = employmentStart && employmentStart > from ? String(employmentStart).slice(0, 10) : from
    const dates = []
    for (let date = new Date(`${attendanceStart}T12:00:00Z`); date.toISOString().slice(0,10) <= orgDate; date.setUTCDate(date.getUTCDate() + 1)) dates.push(date.toISOString().slice(0,10))
    const attendance = []
    for (let start = 0; start < dates.length; start += 4) {
      if (sequence !== profileSequence.current) return
      const days = await Promise.all(dates.slice(start, start + 4).map(async (date) => {
        const rows = await read('attendance', `/attendance?date=${date}&employeeId=${encodeURIComponent(id)}`)
        return rows?.filter((row) => String(row.employeeId) === String(id)).map((row) => ({ ...row, date })) || []
      }))
      attendance.push(...days.flat())
    }
    if (sequence !== profileSequence.current) return
    const same = (row, field) => String(row[field] ?? '') === String(id)
    const result = { id, scope: actorKey, loading: false, refreshing: false, errors, orgDate, month, previousMonth: from.slice(0,7), attendance: errors.attendance ? null : attendance,
      tasks: tasks?.filter((row) => same(row, 'ownerId') || same(row, 'employeeId') || row.assigneeIds?.some((value) => String(value) === String(id))),
      leaves: leaves?.filter((row) => same(row, 'employeeId')), balances,
      leads: leads?.filter((row) => same(row, 'ownerId')), proposals: proposals?.filter((row) => same(row, 'ownerId')),
      visits: visits?.filter((row) => same(row, 'employeeId')), stages, timings, taskStatuses, leaveTypes: profileLeaveTypes,
    }
    if (!Object.keys(errors).length) saveSnapshot(key, result)
    ProfileData(result)
  }, [actorKey, listAll, timezone])
  useEffect(() => {
    if (screen !== 'people-detail' || !personId) { profileSequence.current += 1; return }
    loadProfileData(personId)
    return () => { profileSequence.current += 1 }
  }, [screen, personId, loadProfileData, cacheEpoch])

  const loadDetail = useCallback(async (id = personId) => {
    if (!enabled || !id) { Detail(null); return null }
    Detail((previous) => loadedActorRef.current === actorKey && previous?.id === id ? previous : null)
    const request = ++detailSequence.current
    const result = unwrap(await requestPeople(`/employees/${encodeURIComponent(id)}`))
    if (request === detailSequence.current) Detail(result)
    return result
  }, [actorKey, enabled, personId, requestPeople])

  const create = useCallback(async (body, timing) => {
    if (createdMember.current && JSON.stringify(body) !== createdMember.current.body) {
      const error = new Error('An employee was already created. Restore the submitted details to retry its reporting timing; do not submit a different member until that save is resolved.')
      error.employeeCreated = true
      throw error
    }
    const result = createdMember.current?.employee || unwrap(await apiRequest('/employees', { method: 'POST', body }))
    createdMember.current = { employee: result, body: JSON.stringify(body) }
    try {
      const rows = await listAll(`/reporting-timings?employeeId=${encodeURIComponent(result.id)}&effectiveOn=${timing.effectiveFrom}`)
      const schedule = rows.find((row) => row.employeeId === result.id)
      if (!schedule) throw new Error('Reporting schedule could not be loaded.')
      if (schedule.startTime !== timing.startTime || schedule.endTime !== timing.endTime || Number(schedule.graceMinutes) !== timing.graceMinutes) await apiRequest('/reporting-timings', { method: 'PUT', body: {
        effectiveFrom: timing.effectiveFrom,
        updates: [{ employeeId: result.id, version: schedule.sourceVersion ?? schedule.version ?? 0, changes: { startTime: timing.startTime, endTime: timing.endTime, graceMinutes: timing.graceMinutes } }],
      } })
    } catch (error) {
      await refresh().catch(() => {})
      onMutate?.(['people', 'employees'])
      error.employeeCreated = true
      throw error
    }
    createdMember.current = null
    await refresh().catch(() => {})
    onMutate?.(['people', 'employees'])
    return result
  }, [listAll, onMutate, refresh])

  const createLeaveRequest = useCallback(async (body) => {
    const result = unwrap(await apiRequest('/leave/requests', { method: 'POST', body }))
    await Promise.all([refresh().catch(() => {}), loadLeaveBalances().catch(() => {})])
    onMutate?.(['people', 'leave', 'attendance'])
    return result
  }, [loadLeaveBalances, onMutate, refresh])

  const updateLeaveRequest = useCallback(async (id, body) => {
    const result = unwrap(await apiRequest(`/leave/requests/${encodeURIComponent(id)}`, { method: 'PATCH', body }))
    await Promise.all([refresh().catch(() => {}), loadLeaveBalances().catch(() => {})])
    onMutate?.(['people', 'leave', 'attendance'])
    return result
  }, [loadLeaveBalances, onMutate, refresh])

  const actOnLeaveRequest = useCallback(async (id, action, body) => {
    const result = unwrap(await apiRequest(`/leave/requests/${encodeURIComponent(id)}/${encodeURIComponent(action)}`, { method: 'POST', body }))
    await Promise.all([refresh().catch(() => {}), loadLeaveBalances().catch(() => {})])
    onMutate?.(['people', 'leave', 'attendance'])
    return result
  }, [loadLeaveBalances, onMutate, refresh])

  const update = useCallback(async (id, body) => {
    const employee = detail?.id === id ? detail : employees.find((row) => row.id === id)
    const result = unwrap(await apiRequest(`/employees/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { ...body, version: employee?.version },
    }))
    await refresh()
    await loadDetail(id).catch(() => {})
    await loadProfileData(id)
    onMutate?.(['people', 'employees'])
    return result
  }, [detail, employees, loadDetail, loadProfileData, onMutate, refresh])

  useEffect(() => {
    if (!enabled) {
      sequence.current += 1
      attendanceSequence.current += 1
      loadedActorRef.current = null
      snapshots.current.clear()
      calendarSequence.current += 1
      Calendar({ key: '', loading: false, error: '', days: [], holidays: [], leaves: [] })
      Employees([]); Roles([]); Offices([]); Attendance([]); Timings([]); LeaveRequests([])
      Departments([]); Designations([]); EmploymentTypes([]); States([]); Detail(null)
      ErrorMessage(''); Loading(false); AttendanceLoading(false)
      return undefined
    }
    if (loadedActorRef.current && loadedActorRef.current !== actorKey) {
      snapshots.current.clear(); Employees([]); Roles([]); Offices([]); Attendance([]); LeaveRequests([]); Detail(null)
    }
    if (loadedActorRef.current === actorKey && loadedEpochRef.current === cacheEpoch) {
      return undefined
    }
    refresh().catch(() => {})
    return undefined
  }, [actorKey, enabled, refresh, cacheEpoch])

  useEffect(() => {
    if (!enabled || !personId || screen !== 'people-detail') { Detail(null); return undefined }
    let current = true
    loadDetail(personId).catch((cause) => {
      if (current) ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load this profile.')
    })
    return () => { current = false; detailSequence.current += 1 }
  }, [enabled, loadDetail, personId, screen])

  useEffect(() => {
    if (!enabled) return undefined
    let active = true
    authApi.config().then((cfg) => {
      if (active) PasswordLoginEnabled(Boolean(cfg?.passwordLoginEnabled))
    }).catch(() => {})
    return () => { active = false }
  }, [enabled])

  const todayDate = useMemo(() => todayInTimezone(timezone), [timezone])

  return useMemo(() => ({
    dataEpoch: cacheEpoch,
    profileData: loadedActorRef.current === actorKey && profileData.scope === actorKey ? profileData : { id: '', loading: true, errors: {} }, loadProfileData,
    leavePolicies, leaveTypes, leaveBalances, leaveBalancesLoading, loadLeaveBalances, rolePermissions,
    createLeaveRequest, updateLeaveRequest, actOnLeaveRequest,
    calendar,
    calendarFor: (month, officeId) => snapshots.current.get(`${actorKey}:${getApiCacheEpoch()}:${month}:${officeId}`)?.data || calendar,
    loadCalendar,
    employees: loadedActorRef.current === actorKey ? employees : [],
    roles: loadedActorRef.current === actorKey ? roles : [],
    offices: loadedActorRef.current === actorKey ? offices : [],
    attendance: loadedActorRef.current === actorKey ? attendance : [],
    timings: loadedActorRef.current === actorKey ? timings : [],
    leaveRequests: loadedActorRef.current === actorKey ? leaveRequests : [],
    departments: loadedActorRef.current === actorKey ? departments : [],
    designations: loadedActorRef.current === actorKey ? designations : [],
    employmentTypes: loadedActorRef.current === actorKey ? employmentTypes : [],
    states: loadedActorRef.current === actorKey ? states : [],
    timezone,
    todayDate,
    attendanceDate,
    detail: loadedActorRef.current === actorKey ? detail : null,
    loading: enabled && loadedActorRef.current !== actorKey || loading,
    attendanceLoading,
    passwordLoginEnabled,
    error,
    refresh,
    loadAttendanceDate,
    loadDetail,
    create,
    update,
  }), [
    actorKey, enabled, cacheEpoch, profileData, loadProfileData, leavePolicies, leaveTypes, leaveBalances, leaveBalancesLoading, loadLeaveBalances, rolePermissions, createLeaveRequest, updateLeaveRequest, actOnLeaveRequest, calendar, loadCalendar, employees, roles, offices, attendance, timings, leaveRequests,
    departments, designations, employmentTypes, states, timezone, todayDate, attendanceDate,
    detail, loading, attendanceLoading, passwordLoginEnabled, error, refresh, loadAttendanceDate, loadDetail, create, update,
  ])
}
