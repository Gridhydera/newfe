import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import fieldActivityData from '../lib/fieldActivityData.cjs'

const { listFromResponse } = fieldActivityData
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
  const [detail, Detail] = useState(null)
  const [loading, Loading] = useState(enabled)
  const [error, ErrorMessage] = useState('')
  const sequence = useRef(0)

  const refresh = useCallback(async () => {
    if (!enabled) return []
    const request = ++sequence.current
    Loading(true)
    ErrorMessage('')
    try {
      const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
      const [employeeResponse, roleResponse, officeResponse, attendanceResponse, leaveResponse, timingResponse, deptResponse, desigResponse, empTypeResponse] = await Promise.all([
        apiRequest('/employees?page=1&pageSize=200&sortBy=fullName&sortOrder=asc'),
        apiRequest('/roles?page=1&pageSize=200').catch(() => null),
        apiRequest('/offices?page=1&pageSize=200').catch(() => null),
        apiRequest(`/attendance?date=${date}&page=1&pageSize=200`).catch(() => null),
        apiRequest('/leave/requests?page=1&pageSize=200').catch(() => null),
        apiRequest(`/reporting-timings?asOfDate=${date}&page=1&pageSize=200`).catch(() => null),
        apiRequest('/masters/departments?page=1&pageSize=200').catch(() => null),
        apiRequest('/masters/designations?page=1&pageSize=200').catch(() => null),
        apiRequest('/masters/employment-types?page=1&pageSize=200').catch(() => null),
      ])
      if (request !== sequence.current) return []
      const rows = listFromResponse(employeeResponse)
      Employees(rows)
      Roles(roleResponse ? listFromResponse(roleResponse) : [])
      Offices(officeResponse ? listFromResponse(officeResponse) : [])
      Attendance(attendanceResponse ? listFromResponse(attendanceResponse) : [])
      LeaveRequests(leaveResponse ? listFromResponse(leaveResponse) : [])
      Timings(timingResponse ? listFromResponse(timingResponse) : [])
      Departments(deptResponse ? listFromResponse(deptResponse) : [])
      Designations(desigResponse ? listFromResponse(desigResponse) : [])
      EmploymentTypes(empTypeResponse ? listFromResponse(empTypeResponse) : [])
      return rows
    } catch (cause) {
      if (request === sequence.current) ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load People.')
      throw cause
    } finally {
      if (request === sequence.current) Loading(false)
    }
  }, [enabled])

  const loadDetail = useCallback(async (id = personId) => {
    if (!enabled || !id) { Detail(null); return null }
    const result = unwrap(await apiRequest(`/employees/${encodeURIComponent(id)}`))
    Detail(result)
    return result
  }, [enabled, personId])

  const create = useCallback(async (body) => {
    const result = unwrap(await apiRequest('/employees', { method: 'POST', body }))
    await refresh()
    onMutate?.(['people', 'employees'])
    return result
  }, [onMutate, refresh])

  const update = useCallback(async (id, body) => {
    const employee = detail?.id === id ? detail : employees.find((row) => row.id === id)
    const result = unwrap(await apiRequest(`/employees/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { ...body, version: employee?.version },
    }))
    await refresh()
    await loadDetail(id).catch(() => {})
    onMutate?.(['people', 'employees'])
    return result
  }, [detail, employees, loadDetail, onMutate, refresh])

  useEffect(() => {
    if (!enabled) {
      sequence.current += 1
      Employees([]); Roles([]); Offices([]); Attendance([]); Timings([]); LeaveRequests([]); Departments([]); Designations([]); EmploymentTypes([]); Detail(null); ErrorMessage(''); Loading(false)
      return undefined
    }
    refresh().catch(() => {})
    return undefined
  }, [actorKey, enabled, refresh])

  useEffect(() => {
    if (!enabled || !personId || screen !== 'people-detail') { Detail(null); return undefined }
    let current = true
    loadDetail(personId).catch((cause) => {
      if (current) ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load this profile.')
    })
    return () => { current = false }
  }, [enabled, loadDetail, personId, screen])

  return useMemo(() => ({ employees, roles, offices, attendance, timings, leaveRequests, departments, designations, employmentTypes, detail, loading, error, refresh, loadDetail, create, update }), [employees, roles, offices, attendance, timings, leaveRequests, departments, designations, employmentTypes, detail, loading, error, refresh, loadDetail, create, update])
}
