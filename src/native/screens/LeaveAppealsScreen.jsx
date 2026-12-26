import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { formatDateTime } from '../../lib/dateTime'
import { getAuthIdentity } from '../../lib/authIdentity'
import fieldActivityData from '../lib/fieldActivityData.cjs'
import Side from './leave-appeals/Side'

const { listFromResponse } = fieldActivityData
const unwrap = (res) => res?.data ?? res

const LEAVE_TYPE_ORDER = ['casual', 'sick', 'earned', 'work from home', 'wfh', 'emergency', 'comp']
function leaveTypeRank(t) {
  const label = `${t?.name || ''} ${t?.code || ''}`.toLowerCase()
  const idx = LEAVE_TYPE_ORDER.findIndex((k) => label.includes(k))
  return idx === -1 ? 99 : idx
}
const CARD_PALETTES = [
  { bg: '#E4EEE9', fg: '#0F4A3A' },
  { bg: '#F8E4DD', fg: '#B5472B' },
  { bg: '#FBF0D6', fg: '#9A6B12' },
  { bg: '#E0F2FE', fg: '#0369A1' },
  { bg: '#FCE7F3', fg: '#9D174D' },
  { bg: '#EDE9FE', fg: '#5B21B6' },
]

function fmtV101Date(val) {
  if (!val) return '—'
  const d = typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val)
    ? new Date(`${val}T12:00:00Z`)
    : new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

function initialsOf(name) {
  const parts = String(name || '?').trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  return (parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function normStatus(value) {
  return String(value || '').trim().toLowerCase()
}

function formatDateRange(from, to) {
  if (!from) return '—'
  if (!to || from === to) return from
  return `${from} — ${to}`
}

function canApproveModule(actor, mod) {
  if (!actor) return false
  if (String(actor.roleCode || '').toLowerCase() === 'admin') return true
  const perms = Array.isArray(actor.modulePermissions) ? actor.modulePermissions : []
  return perms.some((p) => p?.moduleCode === mod && Array.isArray(p.actions) && p.actions.includes('approve'))
}

function isAdminActor(actor) {
  return String(actor?.roleCode || '').toLowerCase() === 'admin'
}

function csvCell(val) {
  const s = String(val ?? '')
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s
  return `"${safe.replace(/"/g, '""')}"`
}

function overlapDaysInMonth(fromDate, toDate, year, month) {
  if (!fromDate || !toDate) return 0
  const mStr = String(month).padStart(2, '0')
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const mStart = `${year}-${mStr}-01`
  const mEnd = `${year}-${mStr}-${String(lastDay).padStart(2, '0')}`
  const start = fromDate > mStart ? fromDate : mStart
  const end = toDate < mEnd ? toDate : mEnd
  if (end < start) return 0
  return Math.floor((Date.parse(end) - Date.parse(start)) / 86400000) + 1
}

function LeaveWorkspace() {
  const actor = getAuthIdentity()
  const isAdmin = isAdminActor(actor)
  const canApproveLeave = canApproveModule(actor, 'leave')
  const canApproveCompOff = canApproveModule(actor, 'comp-off')
  const actorEmployeeId = actor?.employeeId ? String(actor.employeeId) : ''

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [activeTab, setActiveTab] = useState('requests')

  const [employees, setEmployees] = useState([])
  const [offices, setOffices] = useState([])
  const [leaveTypes, setLeaveTypes] = useState([])
  const [leaveRequests, setLeaveRequests] = useState([])
  const [leaveBalances, setLeaveBalances] = useState([])
  const [compOffClaims, setCompOffClaims] = useState([])
  const [holidays, setHolidays] = useState([])
  const [monthlyReportRows, setMonthlyReportRows] = useState([])
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('')

  // Filters
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [officeFilter, setOfficeFilter] = useState('all')
  const [fromFilter, setFromFilter] = useState('')
  const [toFilter, setToFilter] = useState('')

  // Monthly report period
  const now = useMemo(() => new Date(), [])
  const [reportYear, setReportYear] = useState(now.getFullYear())
  const [reportMonth, setReportMonth] = useState(now.getMonth() + 1)

  // Modals / panels
  const [showApply, setShowApply] = useState(false)
  const [showHolidays, setShowHolidays] = useState(false)
  const [selectedRequestId, setSelectedRequestId] = useState(null)
  const [busy, setBusy] = useState(false)

  // Apply leave form
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const [applyEmpId, setApplyEmpId] = useState('')
  const [applyTypeId, setApplyTypeId] = useState('')
  const [applyFrom, setApplyFrom] = useState(todayIso)
  const [applyTo, setApplyTo] = useState(todayIso)
  const [applyHalfDay, setApplyHalfDay] = useState(false)
  const [applySession, setApplySession] = useState('first_half')
  const [applyReason, setApplyReason] = useState('')

  // Review & comments
  const [decisionNote, setDecisionNote] = useState('')
  const [comments, setComments] = useState([])
  const [commentsLoading, setCommentsLoading] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [commentInternal, setCommentInternal] = useState(false)
  const [commentFilter, setCommentFilter] = useState('all')
  const [editingCommentId, setEditingCommentId] = useState(null)
  const [editingCommentText, setEditingCommentText] = useState('')

  // Comp-off form
  const [compWorkedDate, setCompWorkedDate] = useState(todayIso)
  const [compReason, setCompReason] = useState('')
  const [compCreditDays, setCompCreditDays] = useState('1')

  // Holiday form
  const [holEditId, setHolEditId] = useState(null)
  const [holEditVersion, setHolEditVersion] = useState(0)
  const [holDate, setHolDate] = useState(todayIso)
  const [holName, setHolName] = useState('')
  const [holOfficeId, setHolOfficeId] = useState('')
  const [holOptional, setHolOptional] = useState(false)

  const seqRef = useRef(0)

  const loadAll = useCallback(async () => {
    const seq = ++seqRef.current
    setError('')
    try {
      const [empRes, offRes, typeRes, reqRes, balRes, compRes, holRes] = await Promise.all([
        apiRequest('/employees?sortBy=fullName&sortOrder=asc&page=1&pageSize=200').catch(() => null),
        apiRequest('/offices?page=1&pageSize=200').catch(() => null),
        apiRequest('/masters/leave-types?page=1&pageSize=200').catch(() => null),
        apiRequest('/leave/requests?page=1&pageSize=200').catch(() => null),
        apiRequest('/leave/balances?scope=all').catch(() => null),
        apiRequest('/comp-off/claims?page=1&pageSize=200').catch(() => null),
        apiRequest('/holidays?page=1&pageSize=200').catch(() => null),
      ])
      if (seq !== seqRef.current) return
      const empRows = empRes ? listFromResponse(empRes) : []
      const typeRows = (typeRes ? listFromResponse(typeRes) : []).slice().sort((a, b) => leaveTypeRank(a) - leaveTypeRank(b))
      setEmployees(empRows)
      setOffices(offRes ? listFromResponse(offRes) : [])
      setLeaveTypes(typeRows)
      setLeaveRequests(reqRes ? listFromResponse(reqRes) : [])
      setLeaveBalances(balRes ? listFromResponse(balRes) : [])
      setCompOffClaims(compRes ? listFromResponse(compRes) : [])
      setHolidays(holRes ? listFromResponse(holRes) : [])
      setSelectedEmployeeId((prev) => {
        if (prev && empRows.some((e) => String(e.id) === String(prev))) return prev
        if (actorEmployeeId && empRows.some((e) => String(e.id) === actorEmployeeId)) return actorEmployeeId
        return empRows[0]?.id ? String(empRows[0].id) : ''
      })
      setApplyEmpId((prev) => {
        if (prev && empRows.some((e) => String(e.id) === String(prev))) return prev
        if (actorEmployeeId && empRows.some((e) => String(e.id) === actorEmployeeId)) return actorEmployeeId
        return empRows[0]?.id ? String(empRows[0].id) : ''
      })
      setApplyTypeId((prev) => prev || (typeRows[0]?.id ? String(typeRows[0].id) : ''))
    } catch (err) {
      if (seq === seqRef.current) setError(err?.payload?.error?.message || err?.message || 'Could not load leave data.')
    } finally {
      if (seq === seqRef.current) setLoading(false)
    }
  }, [actorEmployeeId])

  useEffect(() => {
    void loadAll()
  }, [loadAll])

  // Load comments when a request is selected
  useEffect(() => {
    if (!selectedRequestId) {
      setComments([])
      return
    }
    let active = true
    setCommentsLoading(true)
    apiRequest(`/comments?entityType=leave-requests&entityId=${encodeURIComponent(selectedRequestId)}`)
      .then((res) => { if (active) setComments(listFromResponse(res)) })
      .catch(() => { if (active) setComments([]) })
      .finally(() => { if (active) setCommentsLoading(false) })
    return () => { active = false }
  }, [selectedRequestId])

  const employeesById = useMemo(() => new Map(employees.map((e) => [String(e.id), e])), [employees])
  const officesById = useMemo(() => new Map(offices.map((o) => [String(o.id), o])), [offices])
  const typesById = useMemo(() => new Map(leaveTypes.map((t) => [String(t.id), t])), [leaveTypes])
  const balancesByEmployee = useMemo(
    () => new Map(leaveBalances.map((row) => [String(row.employeeId), row.balances || []])),
    [leaveBalances],
  )

  const selectedBalances = useMemo(
    () => (selectedEmployeeId ? balancesByEmployee.get(selectedEmployeeId) || [] : []),
    [balancesByEmployee, selectedEmployeeId],
  )

  const enrichedRequests = useMemo(() => {
    return leaveRequests
      .map((r) => {
        const emp = employeesById.get(String(r.employeeId))
        const office = emp?.officeId ? officesById.get(String(emp.officeId)) : null
        const manager = emp?.reportingManagerId ? employeesById.get(String(emp.reportingManagerId)) : null
        const type = typesById.get(String(r.leaveTypeId))
        const empBals = balancesByEmployee.get(String(r.employeeId)) || []
        const typeBal = empBals.find((b) => String(b.leaveTypeId) === String(r.leaveTypeId))
        return {
          ...r,
          employeeName: emp?.fullName || 'Unknown',
          officeId: emp?.officeId ? String(emp.officeId) : '',
          officeName: office?.name || '—',
          managerName: manager?.fullName || '—',
          leaveTypeName: type?.name || r.leaveTypeName || 'Leave',
          remainingBalance: typeBal ? typeBal.remaining : null,
        }
      })
      .sort((a, b) => String(b.fromDate || '').localeCompare(String(a.fromDate || '')))
  }, [leaveRequests, employeesById, officesById, typesById, balancesByEmployee])

  const pendingAppealsCount = useMemo(
    () => enrichedRequests.filter((r) => normStatus(r.status) === 'appealed').length,
    [enrichedRequests],
  )

  const pendingCompOffCount = useMemo(
    () => compOffClaims.filter((c) => normStatus(c.status) === 'pending').length,
    [compOffClaims],
  )

  const filteredRequests = useMemo(() => {
    const q = search.trim().toLowerCase()
    return enrichedRequests.filter((r) => {
      if (statusFilter !== 'all' && normStatus(r.status) !== statusFilter) return false
      if (typeFilter !== 'all' && String(r.leaveTypeId) !== typeFilter) return false
      if (officeFilter !== 'all' && r.officeId !== officeFilter) return false
      if (fromFilter && r.toDate < fromFilter) return false
      if (toFilter && r.fromDate > toFilter) return false
      if (q) {
        const hay = `${r.employeeName} ${r.officeName} ${r.leaveTypeName} ${r.reason || ''} ${r.status} ${r.managerName}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [enrichedRequests, statusFilter, typeFilter, officeFilter, fromFilter, toFilter, search])

  const selectedRequest = useMemo(
    () => enrichedRequests.find((r) => String(r.id) === String(selectedRequestId)) || null,
    [enrichedRequests, selectedRequestId],
  )

  const submitApplyLeave = async (e) => {
    e.preventDefault()
    if (busy) return
    setError('')
    setNotice('')
    if (!applyTypeId) { setError('Please select a leave type.'); return }
    if (!applyFrom || !applyTo) { setError('Please select start and end dates.'); return }
    if (applyTo < applyFrom) { setError('End date cannot precede start date.'); return }
    if (applyHalfDay && applyFrom !== applyTo) { setError('Half-day leave must be a single date.'); return }
    if (!applyReason.trim()) { setError('Please enter a reason.'); return }
    setBusy(true)
    try {
      const body = {
        ...(applyEmpId && applyEmpId !== actorEmployeeId ? { employeeId: applyEmpId } : {}),
        leaveTypeId: applyTypeId,
        fromDate: applyFrom,
        toDate: applyHalfDay ? applyFrom : applyTo,
        halfDay: applyHalfDay,
        ...(applyHalfDay ? { halfDaySession: applySession } : {}),
        reason: applyReason.trim(),
      }
      await apiRequest('/leave/requests', { method: 'POST', body })
      setApplyReason('')
      setApplyHalfDay(false)
      setShowApply(false)
      setNotice('Leave request submitted.')
      await loadAll()
    } catch (err) {
      const f = err?.payload?.error?.fields
      const details = [
        ...(f?.formErrors || []),
        ...Object.entries(f?.fieldErrors || {}).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`),
      ]
      setError(details.length ? `${err?.payload?.error?.message || 'Invalid request fields'} (${details.join('; ')})` : (err?.payload?.error?.message || err?.message || 'Could not submit leave request.'))
    } finally {
      setBusy(false)
    }
  }

  const runRequestAction = async (reqRow, action) => {
    if (busy || !reqRow) return
    if ((action === 'reject' || action === 'appeal') && !decisionNote.trim()) {
      setError(`Please enter a reason to ${action}.`)
      return
    }
    setError('')
    setNotice('')
    setBusy(true)
    try {
      const body = { version: reqRow.version ?? 0 }
      if (['reject', 'appeal', 'keep-rejection', 'cancel'].includes(action)) {
        if (decisionNote.trim()) body.reason = decisionNote.trim()
      } else if (decisionNote.trim()) {
        body.note = decisionNote.trim()
      }
      await apiRequest(`/leave/requests/${encodeURIComponent(reqRow.id)}/${action}`, { method: 'POST', body })
      setDecisionNote('')
      setNotice(`Leave request updated (${action}).`)
      await loadAll()
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || `Could not ${action} leave request.`)
    } finally {
      setBusy(false)
    }
  }

  const submitComment = async (e) => {
    e.preventDefault()
    if (busy || !selectedRequest || !commentText.trim()) return
    setBusy(true)
    setError('')
    try {
      await apiRequest('/comments', {
        method: 'POST',
        body: {
          entityType: 'leave-requests',
          entityId: selectedRequest.id,
          text: commentText.trim(),
          internal: canApproveLeave ? Boolean(commentInternal) : false,
        },
      })
      setCommentText('')
      setCommentInternal(false)
      const res = await apiRequest(`/comments?entityType=leave-requests&entityId=${encodeURIComponent(selectedRequest.id)}`)
      setComments(listFromResponse(res))
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || 'Could not post comment.')
    } finally {
      setBusy(false)
    }
  }

  const submitCompOff = async (e) => {
    e.preventDefault()
    if (busy) return
    setError('')
    setNotice('')
    if (!compWorkedDate || !compReason.trim()) { setError('Worked date and reason are required.'); return }
    setBusy(true)
    try {
      await apiRequest('/comp-off/claims', { method: 'POST', body: { workedDate: compWorkedDate, reason: compReason.trim(), hoursWorked: compCreditDays === '0.5' ? 3 : 6 } })
      setCompReason('')
      setNotice('Comp-off claim submitted.')
      await loadAll()
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || 'Could not submit comp-off claim.')
    } finally {
      setBusy(false)
    }
  }

  const actOnCompOff = async (claim, action) => {
    if (busy) return
    setError('')
    setNotice('')
    setBusy(true)
    try {
      const body = action === 'approve'
        ? { creditDays: compCreditDays || '1', notes: decisionNote.trim() || undefined, version: claim.version ?? 0 }
        : { reason: decisionNote.trim() || 'Rejected by reviewer', version: claim.version ?? 0 }
      await apiRequest(`/comp-off/claims/${encodeURIComponent(claim.id)}/${action}`, { method: 'POST', body })
      setDecisionNote('')
      setNotice(`Comp-off claim ${action}d.`)
      await loadAll()
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || `Could not ${action} comp-off claim.`)
    } finally {
      setBusy(false)
    }
  }

  const submitHoliday = async (e) => {
    e.preventDefault()
    if (busy) return
    setError('')
    setNotice('')
    if (!holDate || !holName.trim()) { setError('Holiday date and name are required.'); return }
    setBusy(true)
    try {
      const payload = {
        date: holDate,
        name: holName.trim(),
        officeIds: holOfficeId ? [holOfficeId] : offices.map((o) => String(o.id)),
        optional: holOptional,
      }
      if (holEditId) {
        await apiRequest(`/holidays/${encodeURIComponent(holEditId)}`, { method: 'PATCH', body: { ...payload, version: holEditVersion } })
        setNotice('Holiday updated.')
      } else {
        await apiRequest('/holidays', { method: 'POST', body: payload })
        setNotice('Holiday added.')
      }
      setHolEditId(null)
      setHolName('')
      setHolOptional(false)
      await loadAll()
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || 'Could not save holiday.')
    } finally {
      setBusy(false)
    }
  }

  const deleteHoliday = async (hol) => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await apiRequest(`/holidays/${encodeURIComponent(hol.id)}?version=${encodeURIComponent(hol.version ?? 1)}`, { method: 'DELETE' })
      setNotice('Holiday removed.')
      await loadAll()
    } catch (err) {
      setError(err?.payload?.error?.message || err?.message || 'Could not delete holiday.')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    let active = true
    const officeQuery = officeFilter === 'all' ? '' : `&officeId=${encodeURIComponent(officeFilter)}`
    apiRequest(`/leave/monthly-report?year=${reportYear}&month=${reportMonth}${officeQuery}`)
      .then((res) => { if (active) setMonthlyReportRows(listFromResponse(res)) })
      .catch(() => { if (active) setMonthlyReportRows([]) })
    return () => { active = false }
  }, [reportYear, reportMonth, officeFilter, leaveRequests])

  // Monthly report rows (authoritative backend working-day calculation)
  const monthlyRows = useMemo(() => {
    return monthlyReportRows.map((row) => ({
      employee: employeesById.get(String(row.employeeId)) || { id: row.employeeId, fullName: row.employeeName || 'Unknown', officeId: row.officeId },
      byType: row.byType || {},
      total: Number(row.total || 0),
    }))
  }, [monthlyReportRows, employeesById])

  const downloadMonthlyCsv = () => {
    const headers = ['Employee', 'Office', ...leaveTypes.map((t) => t.name), 'Total Days']
    const lines = [
      headers.map(csvCell).join(','),
      ...monthlyRows.map((row) => [
        row.employee.fullName,
        officesById.get(String(row.employee.officeId || ''))?.name || '',
        ...leaveTypes.map((t) => row.byType[String(t.id)] || 0),
        row.total,
      ].map(csvCell).join(',')),
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leave-monthly-report-${reportYear}-${String(reportMonth).padStart(2, '0')}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const activeEmployeesForApply = useMemo(
    () => employees.filter((e) => e.active !== false),
    [employees],
  )
  const applyEmpBalance = useMemo(() => {
    const list = balancesByEmployee.get(String(applyEmpId || actorEmployeeId)) || []
    return list.find((b) => String(b.leaveTypeId) === String(applyTypeId)) || null
  }, [balancesByEmployee, applyEmpId, actorEmployeeId, applyTypeId])

  if (selectedRequest) {
    const reqEmp = employeesById.get(String(selectedRequest.employeeId))
    const reqBalances = balancesByEmployee.get(String(selectedRequest.employeeId)) || []
    const st = normStatus(selectedRequest.status)
    const statusCls = String(selectedRequest.status).replace(/^re-approved$/i, 'Reapproved').replace(/^./, (c) => c.toUpperCase())
    const roleLabel = reqEmp?.designation || reqEmp?.roleCode || 'Member'
    const roleCls = /admin/i.test(roleLabel) ? 'Admin' : /manager/i.test(roleLabel) ? 'Manager' : 'Member'
    const firstName = String(selectedRequest.employeeName || '').trim().split(/\s+/)[0] || 'member'
    const daysNum = Number(selectedRequest.days || 0)
    const canApproveNow = canApproveLeave && st === 'pending'
    const canReviewAppeal = canApproveLeave && st === 'appealed'
    const canCancelNow = (actorEmployeeId === String(selectedRequest.employeeId) || canApproveLeave) &&
      (['pending', 'appealed'].includes(st) || (['approved', 're-approved'].includes(st) && selectedRequest.fromDate > todayIso))
    const canAppealNow = actorEmployeeId === String(selectedRequest.employeeId) && st === 'rejected'
    const journey = Array.isArray(selectedRequest.journey) ? selectedRequest.journey : []
    const leftVal = selectedRequest.remainingBalance != null ? Number(selectedRequest.remainingBalance) : 0
    const dateText = selectedRequest.fromDate === selectedRequest.toDate
      ? fmtV101Date(selectedRequest.fromDate)
      : `${fmtV101Date(selectedRequest.fromDate)} – ${fmtV101Date(selectedRequest.toDate)}`
    return (
      <div className="wrap" id="view">
        <button type="button" className="back" onClick={() => { setSelectedRequestId(null); setDecisionNote('') }}>
          ← Back to Leave Management
        </button>
        {error && <p className="grid-login-error" role="alert" style={{ marginBottom: 10 }}>{error}</p>}
        {notice && <p className="note" role="status" style={{ marginBottom: 10, color: '#15803d' }}>{notice}</p>}
        <div className="hero">
          <span className="avt" style={{ background: '#0F4A3A', width: 52, height: 52, fontSize: 18 }}>
            {initialsOf(selectedRequest.employeeName)}
          </span>
          <div style={{ flex: 1, minWidth: 260 }}>
            <h1>{selectedRequest.employeeName}</h1>
            <div className="meta">
              <span className={`role ${roleCls}`}>{roleCls}</span>
              <span>{selectedRequest.leaveTypeName}</span>
              <span>·</span>
              <span>{dateText}</span>
              <span>·</span>
              <span>{daysNum} working day{daysNum === 1 ? '' : 's'}</span>
              <span className={`ls ${statusCls}`}>{selectedRequest.status}</span>
            </div>
          </div>
        </div>
        <div className="cols2">
          <div>
            {canApproveNow && (
              <div className="dbox neu">
                <h4>Waiting for your decision</h4>
                <p>
                  {selectedRequest.employeeName} asked for {daysNum} day{daysNum === 1 ? '' : 's'} of {String(selectedRequest.leaveTypeName || 'leave').toLowerCase()}.{' '}
                  {leftVal >= daysNum ? 'Balance is enough.' : `Balance is not enough — ${leftVal} day(s) left.`}
                </p>
                <textarea className="inp" rows={2} placeholder={`Note to ${firstName} (needed if you reject)`} value={decisionNote} onChange={(e) => setDecisionNote(e.target.value)} style={{ width: '100%' }} />
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button type="button" className="btn green" disabled={busy} onClick={() => runRequestAction(selectedRequest, 'approve')}>✓ Approve</button>
                  <button type="button" className="btn red" disabled={busy} onClick={() => runRequestAction(selectedRequest, 'reject')}>✕ Reject</button>
                </div>
              </div>
            )}
            {canReviewAppeal && (
              <div className="dbox ap">
                <h4>{selectedRequest.employeeName} has appealed the rejection</h4>
                {selectedRequest.appealReason && <p style={{ fontStyle: 'italic' }}>“{selectedRequest.appealReason}”</p>}
                <textarea className="inp" rows={2} placeholder={`Note to ${firstName} (optional)`} value={decisionNote} onChange={(e) => setDecisionNote(e.target.value)} style={{ width: '100%' }} />
                <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn green" disabled={busy} onClick={() => runRequestAction(selectedRequest, 'reapprove')}>✓ Re-approve leave</button>
                  <button type="button" className="btn" disabled={busy} onClick={() => runRequestAction(selectedRequest, 'keep-rejection')}>Keep rejected</button>
                </div>
              </div>
            )}
            <div className="panel" style={{ padding: '16px 18px' }}>
              <h3>Approval journey</h3>
              <div className="jr">
                <div className="js">
                  <span className="jd">•</span>
                  <div>
                    <b>Applied</b>
                    <small>{selectedRequest.employeeName} · {selectedRequest.createdAt ? formatDateTime(selectedRequest.createdAt) : '—'}</small>
                  </div>
                </div>
                {journey.map((step, i) => {
                  const act = String(step.action || '').toLowerCase()
                  const cls = act.includes('reject') || act.includes('cancel') ? 'r' : act.includes('appeal') ? 'p' : 'g'
                  const label = act === 'approve' ? 'Approved' : act === 'reject' ? 'Rejected' : act === 'reapprove' ? 'Re-approved after appeal' : act === 'keep-rejection' ? 'Appeal reviewed · decision kept' : act.replace(/-/g, ' ')
                  return (
                    <div key={i} className="js">
                      <span className={`jd ${cls}`}>{cls === 'r' ? '✕' : cls === 'p' ? '↻' : '✓'}</span>
                      <div>
                        <b style={{ textTransform: 'capitalize' }}>{label}</b>
                        <small>{step.byName || (String(step.by) === String(actor?.id) ? actor?.fullName : selectedRequest.approvedName) || 'Reviewer'} · {step.at ? formatDateTime(step.at) : '—'}</small>
                        {step.reason && <div className="q">{step.reason}</div>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="panel" style={{ padding: '16px 18px' }}>
              <h3>Request</h3>
              <dl className="kv2">
                <dt>Leave type</dt><dd>{selectedRequest.leaveTypeName}</dd>
                <dt>Dates</dt><dd>{dateText} · {daysNum} day{daysNum === 1 ? '' : 's'}{selectedRequest.halfDay ? ` (${selectedRequest.halfDaySession === 'second_half' ? 'Second half' : 'First half'})` : ''}</dd>
                <dt>Reason</dt><dd style={{ fontStyle: 'italic' }}>{selectedRequest.reason || '—'}</dd>
                <dt>Applied on</dt><dd>{selectedRequest.createdAt ? formatDateTime(selectedRequest.createdAt) : '—'}</dd>
                <dt>Approver</dt><dd>{selectedRequest.approvedName || selectedRequest.managerName || '—'}</dd>
              </dl>
              {(canCancelNow || canAppealNow) && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginTop: 12, paddingTop: 12, borderTop: '1px solid #F1ECDD' }}>
                  {canAppealNow && (
                    <input type="text" className="inp" placeholder="Reason for appeal (required)…" value={decisionNote} onChange={(e) => setDecisionNote(e.target.value)} style={{ flex: '1 1 220px' }} />
                  )}
                  {canCancelNow && <button type="button" className="btn sm" disabled={busy} onClick={() => runRequestAction(selectedRequest, 'cancel')}>Cancel request</button>}
                  {canAppealNow && <button type="button" className="btn pri sm" disabled={busy} onClick={() => runRequestAction(selectedRequest, 'appeal')}>Submit appeal</button>}
                </div>
              )}
            </div>
            <div className="panel" style={{ padding: '16px 18px' }}>
              <div className="thd">
                <h3>Comments <span className="cn">{comments.length}</span></h3>
                <div className="seg sm">
                  {[['all', 'All'], ['comments', 'Comments'], ['updates', 'Updates']].map(([k, l]) => (
                    <button key={k} type="button" className={commentFilter === k ? 'on' : ''} onClick={() => setCommentFilter(k)}>{l}</button>
                  ))}
                </div>
              </div>
              {commentsLoading ? (
                <div className="note" style={{ padding: '12px 0' }}>Loading comments…</div>
              ) : (() => {
                const shownComments = commentFilter === 'updates' ? [] : comments
                if (!shownComments.length) return <div className="note" style={{ padding: '12px 0' }}>Nothing here yet.</div>
                return shownComments.map((c) => {
                  const empMatch = employees.find((e) => String(e.userId || '') === String(c.createdBy || '') || String(e.id) === String(c.ownerId || ''))
                  const authorName = c.authorName || empMatch?.fullName || (String(c.createdBy) === String(actor?.id) ? actor?.fullName : 'User')
                  const authorRole = empMatch?.roleCode || (String(c.createdBy) === String(actor?.id) ? actor?.roleCode : 'Member')
                  const roleClsC = /admin/i.test(authorRole) ? 'Admin' : /manager/i.test(authorRole) ? 'Manager' : 'Member'
                  const isMine = String(c.createdBy) === String(actor?.id)
                  const when = c.createdAt ? formatDateTime(c.createdAt) : ''
                  const refreshComments = async () => {
                    const res = await apiRequest(`/comments?entityType=leave-requests&entityId=${encodeURIComponent(selectedRequest.id)}`)
                    setComments(listFromResponse(res))
                  }
                  const togglePin = async () => {
                    try {
                      await apiRequest(`/comments/${encodeURIComponent(c.id)}/pin`, { method: 'PATCH', body: { pinned: !c.pinned, version: c.version ?? 1 } })
                      await refreshComments()
                    } catch (err) { setError(err?.payload?.error?.message || err?.message || 'Could not update pin.') }
                  }
                  const saveEdit = async () => {
                    if (!editingCommentText.trim()) return
                    try {
                      await apiRequest(`/comments/${encodeURIComponent(c.id)}`, { method: 'PATCH', body: { text: editingCommentText.trim(), version: c.version ?? 1 } })
                      setEditingCommentId(null); setEditingCommentText('')
                      await refreshComments()
                    } catch (err) { setError(err?.payload?.error?.message || err?.message || 'Could not edit comment.') }
                  }
                  const deleteComment = async () => {
                    if (typeof window !== 'undefined' && !window.confirm('Delete this comment?')) return
                    try {
                      await apiRequest(`/comments/${encodeURIComponent(c.id)}?version=${encodeURIComponent(c.version ?? 1)}`, { method: 'DELETE' })
                      await refreshComments()
                    } catch (err) { setError(err?.payload?.error?.message || err?.message || 'Could not delete comment.') }
                  }
                  return (
                    <div key={c.id} className={`cmt${c.internal ? ' intc' : ''}`}>
                      <span className="avt" style={{ background: '#0F4A3A', width: 32, height: 32, fontSize: 11 }}>{initialsOf(authorName)}</span>
                      <div>
                        <div className="who">
                          <b>{authorName}</b>
                          <span className={`role ${roleClsC}`}>{roleClsC}</span>
                          {c.pinned && <span className="lockb">Pinned</span>}
                          {c.internal && <span className="lockb">Internal note</span>}
                          <span className="when">{when}</span>
                        </div>
                        {editingCommentId === c.id ? (
                          <div style={{ marginTop: 6 }}>
                            <textarea className="inp" rows={2} style={{ width: '100%' }} value={editingCommentText} onChange={(e) => setEditingCommentText(e.target.value)} />
                            <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                              <button type="button" className="btn pri sm" onClick={saveEdit}>Save</button>
                              <button type="button" className="btn sm" onClick={() => setEditingCommentId(null)}>Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="body">{c.text}</div>
                            <div style={{ display: 'flex', gap: 10, marginTop: 4, fontSize: 11.5 }}>
                              {canApproveLeave && <button type="button" className="back" style={{ margin: 0, fontSize: 11.5 }} onClick={togglePin}>{c.pinned ? 'Unpin' : 'Pin'}</button>}
                              {isMine && <button type="button" className="back" style={{ margin: 0, fontSize: 11.5 }} onClick={() => { setEditingCommentId(c.id); setEditingCommentText(c.text || '') }}>Edit</button>}
                              {(isMine || canApproveLeave) && <button type="button" className="back" style={{ margin: 0, fontSize: 11.5, color: '#B5472B' }} onClick={deleteComment}>Delete</button>}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )
                })
              })()}
              <form className="comp" onSubmit={submitComment}>
                <textarea
                  placeholder="Write a comment…"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); submitComment(e) } }}
                />
                <div className="ctb">
                  <span className="sp" />
                  {canApproveLeave && (
                    <label className="intt">
                      <input type="checkbox" checked={commentInternal} onChange={(e) => setCommentInternal(e.target.checked)} />
                      Internal note
                    </label>
                  )}
                  <span className="hint">Ctrl + Enter to send</span>
                  <button type="submit" className="btn pri sm" disabled={busy || !commentText.trim()}>Send</button>
                </div>
              </form>
            </div>
          </div>
          <aside>
            <div className="panel">
              <h3>{firstName}’s balance</h3>
              {leaveTypes.map((type) => {
                const b = reqBalances.find((x) => String(x.leaveTypeId) === String(type.id))
                const tot = b ? Number(b.entitlement || 0) + Number(b.carryForward || 0) + Number(b.credit || 0) : 0
                const used = b ? Number(b.used || 0) : 0
                const rem = b ? Math.max(0, Number(b.remaining || 0)) : 0
                const pct = tot > 0 ? Math.min(100, Math.round((used / tot) * 100)) : 0
                return (
                  <div key={type.id} className="bar">
                    <span className="n">{type.name}</span>
                    <span className="tr"><i style={{ width: `${pct}%` }} /></span>
                    <span className="c" style={{ width: 44 }}>{type.balanceTracked === false ? `${used} used` : `${rem} left`}</span>
                  </div>
                )
              })}
            </div>
            <div className="panel">
              <h3>Appeal rules</h3>
              <ul className="rules">
                <li>A rejected leave can be appealed <b>once</b>, within <b>7 days</b> of the rejection.</li>
                <li>The member writes why and can attach proof.</li>
                <li>The approver, their manager or any admin can <b>re-approve</b> or keep it rejected.</li>
                <li>Re-approval deducts the balance and notifies the member on the app.</li>
                <li>Every step is recorded in System Activity.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    )
  }

  return (
    <div className="wrap" id="view">
      <div className="hd">
        <div>
          <h1>People <em>leaves.</em></h1>
          <div className="sub">Manage holidays and track upcoming team absences</div>
        </div>
        <div className="r">
          {isAdmin && (
            <button className="btn" id="lvhol" type="button" onClick={() => { setShowHolidays((v) => !v); setShowApply(false) }}>
              Manage holidays ({holidays.length})
            </button>
          )}
          {!isAdmin && canApproveLeave && (
            <a className="btn" href="/people?tab=cal">Office calendar</a>
          )}
          <button className="btn pri" id="lvapply" type="button" onClick={() => { setShowApply((v) => !v); setShowHolidays(false) }}>
            + Apply leave
          </button>
        </div>
      </div>

      {error && <p className="grid-login-error" role="alert" style={{ marginBottom: 10 }}>{error}</p>}
      {notice && <p className="note" role="status" style={{ marginBottom: 10, color: '#15803d' }}>{notice}</p>}

      {activeTab === 'requests' && (
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
        <b style={{ fontSize: 13 }}>Viewing Balance For:</b>
        <select
          className="sel"
          id="lvwho"
          value={selectedEmployeeId}
          onChange={(e) => setSelectedEmployeeId(e.target.value)}
          disabled={loading || !employees.length}
        >
          {!employees.length ? (
            <option value="">No employees available</option>
          ) : (
            employees.map((emp) => (
              <option key={emp.id} value={String(emp.id)}>{emp.fullName}</option>
            ))
          )}
        </select>
      </div>
      )}

      {activeTab === 'requests' && (
      <div className="bal" style={{ gridTemplateColumns: `repeat(${Math.min(6, Math.max(1, leaveTypes.length))}, minmax(0, 1fr))` }}>
        {loading && !leaveTypes.length ? (
          <div className="balc"><div className="l">Loading leave balances…</div></div>
        ) : !leaveTypes.length ? (
          <div className="balc"><div className="l">No leave types configured in Settings → Leave Policy.</div></div>
        ) : (
          leaveTypes.map((type, idx) => {
            const pal = CARD_PALETTES[idx % CARD_PALETTES.length]
            const bal = selectedBalances.find((b) => String(b.leaveTypeId) === String(type.id))
            const total = bal ? Number(bal.entitlement || 0) + Number(bal.carryForward || 0) + Number(bal.credit || 0) : 0
            const used = bal ? Number(bal.used || 0) : 0
            const remaining = bal ? Number(bal.remaining || 0) : 0
            const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
            return (
              <div className="balc" key={type.id}>
                <div className="bi" style={{ background: pal.bg, color: pal.fg }}>
                  {(type.code || type.name || 'L').slice(0, 2).toUpperCase()}
                </div>
                <div className="l">{type.name}</div>
                <div className="v">
                  {type.balanceTracked === false ? `${used} ` : `${remaining} `}
                  <small>{type.balanceTracked === false ? 'days used' : 'days left'}</small>
                </div>
                <div className="tr"><i style={{ width: `${pct}%` }} /></div>
                <div className="u">
                  {type.balanceTracked === false ? `Used ${used} (policy-tracked)` : `Used ${used} of ${total}`}
                </div>
              </div>
            )
          })
        )}
      </div>
      )}

      {showApply && (
        <section className="v4card" style={{ marginTop: 14, marginBottom: 14 }}>
          <div className="v4ch">
            <h3>Apply for leave</h3>
            <button type="button" className="btn sm" onClick={() => setShowApply(false)}>Close</button>
          </div>
          <form onSubmit={submitApplyLeave} style={{ display: 'grid', gap: 10, padding: '8px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {canApproveLeave && (
                <label>
                  <div className="note">Employee</div>
                  <select className="inp" value={applyEmpId} onChange={(e) => setApplyEmpId(e.target.value)} required>
                    {activeEmployeesForApply.map((e) => (
                      <option key={e.id} value={String(e.id)}>{e.fullName}</option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                <div className="note">Leave type</div>
                <select className="inp" value={applyTypeId} onChange={(e) => setApplyTypeId(e.target.value)} required>
                  <option value="">Select leave type…</option>
                  {leaveTypes.map((t) => (
                    <option key={t.id} value={String(t.id)}>{t.name}</option>
                  ))}
                </select>
                {applyEmpBalance && (
                  <small className="note">Remaining: {applyEmpBalance.remaining} (Used {applyEmpBalance.used})</small>
                )}
              </label>
              <label>
                <div className="note">Start date</div>
                <input type="date" className="inp" value={applyFrom} onChange={(e) => { setApplyFrom(e.target.value); if (e.target.value > applyTo) setApplyTo(e.target.value) }} required />
              </label>
              <label>
                <div className="note">End date</div>
                <input type="date" className="inp" value={applyHalfDay ? applyFrom : applyTo} min={applyFrom} disabled={applyHalfDay} onChange={(e) => setApplyTo(e.target.value)} required />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, paddingTop: 18 }}>
                <input type="checkbox" checked={applyHalfDay} onChange={(e) => { setApplyHalfDay(e.target.checked); if (e.target.checked) setApplyTo(applyFrom) }} />
                <span>Half day</span>
                {applyHalfDay && (
                  <select className="inp" value={applySession} onChange={(e) => setApplySession(e.target.value)}>
                    <option value="first_half">First half</option>
                    <option value="second_half">Second half</option>
                  </select>
                )}
              </label>
            </div>
            <label>
              <div className="note">Reason</div>
              <input type="text" className="inp" placeholder="Reason for leave" value={applyReason} onChange={(e) => setApplyReason(e.target.value)} required />
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn pri" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</button>
              <button type="button" className="btn" onClick={() => setShowApply(false)}>Cancel</button>
            </div>
          </form>
        </section>
      )}

      {showHolidays && isAdmin && (
        <section className="v4card" style={{ marginTop: 14, marginBottom: 14 }}>
          <div className="v4ch">
            <h3>Manage holidays ({holidays.length})</h3>
            <button type="button" className="btn sm" onClick={() => setShowHolidays(false)}>Close</button>
          </div>
          <form onSubmit={submitHoliday} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'end', marginBottom: 12 }}>
            <label>
              <div className="note">Date</div>
              <input type="date" className="inp" value={holDate} onChange={(e) => setHolDate(e.target.value)} required />
            </label>
            <label style={{ flex: '1 1 200px' }}>
              <div className="note">Holiday name</div>
              <input type="text" className="inp" placeholder="e.g. Republic Day" value={holName} onChange={(e) => setHolName(e.target.value)} required />
            </label>
            <label>
              <div className="note">Office</div>
              <select className="inp" value={holOfficeId} onChange={(e) => setHolOfficeId(e.target.value)}>
                <option value="">All offices</option>
                {offices.map((o) => <option key={o.id} value={String(o.id)}>{o.name}</option>)}
              </select>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 4, paddingBottom: 6 }}>
              <input type="checkbox" checked={holOptional} onChange={(e) => setHolOptional(e.target.checked)} />
              <span>Optional</span>
            </label>
            <button type="submit" className="btn pri sm" disabled={busy}>{holEditId ? 'Update' : 'Add holiday'}</button>
            {holEditId && <button type="button" className="btn sm" onClick={() => { setHolEditId(null); setHolName('') }}>Cancel edit</button>}
          </form>
          <div className="tw">
            <table className="at v4tbl">
              <thead><tr><th>Date</th><th>Name</th><th>Optional</th><th>Actions</th></tr></thead>
              <tbody>
                {!holidays.length ? (
                  <tr><td colSpan={4} className="muted">No holidays configured.</td></tr>
                ) : (
                  holidays.slice().sort((a, b) => String(a.date).localeCompare(String(b.date))).map((h) => (
                    <tr key={h.id}>
                      <td>{h.date}</td>
                      <td><b>{h.name}</b></td>
                      <td>{h.optional ? 'Optional' : 'Mandatory'}</td>
                      <td>
                        <button type="button" className="btn sm" onClick={() => { setHolEditId(h.id); setHolEditVersion(h.version ?? 1); setHolDate(h.date); setHolName(h.name); setHolOptional(Boolean(h.optional)); setHolOfficeId(Array.isArray(h.officeIds) && h.officeIds.length === 1 ? String(h.officeIds[0]) : '') }}>Edit</button>{' '}
                        <button type="button" className="btn sm" disabled={busy} onClick={() => deleteHoliday(h)}>Remove</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="vt">
        {[
          ['requests', 'Leave Requests'],
          ['balance', 'Leave Balance'],
          ['reports', 'Monthly Reports'],
          ['compoff', `Comp-off · ${pendingCompOffCount}`],
        ].map(([key, label]) => (
          <button key={key} type="button" className={activeTab === key ? 'on' : ''} onClick={() => setActiveTab(key)}>
            {label}
          </button>
        ))}
        <div className="r" style={{ paddingBottom: 6 }}>
          {pendingAppealsCount > 0 && (
            <span className="ls Appealed" role="button" tabIndex={0} style={{ alignSelf: 'center', cursor: 'pointer' }}
              onClick={() => { setActiveTab('requests'); setStatusFilter('appealed') }}>
              {pendingAppealsCount} appeal{pendingAppealsCount === 1 ? '' : 's'} waiting for review
            </span>
          )}
        </div>
      </div>

      {activeTab === 'requests' && (
        <section className="v4card">
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr', gap: 10, marginBottom: 14 }}>
            <label className="pill" style={{ padding: '6px 12px' }}>
              <input id="lvq" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <select className="sel" id="lvst" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="appealed">Appealed</option>
              <option value="re-approved">Re-approved</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select className="sel" id="lvty" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="all">All Types</option>
              {leaveTypes.map((t) => <option key={t.id} value={String(t.id)}>{t.name}</option>)}
            </select>
          </div>

          {loading && !enrichedRequests.length ? (
            <p className="muted">Loading leave requests…</p>
          ) : !filteredRequests.length ? (
            <p className="muted">No leave requests match the current filters.</p>
          ) : (
            <div>
              {filteredRequests.map((r) => (
                <div key={r.id} className={`lrow ${String(r.status).replace(/^re-approved$/i, 'Reapproved').replace(/^./, (c) => c.toUpperCase())}`} onClick={() => setSelectedRequestId(r.id)}>
                  <div className="nm">
                    <span className="avt" title={r.employeeName} style={{ background: '#0F4A3A', width: 34, height: 34, fontSize: 13 }}>{initialsOf(r.employeeName)}</span>
                    <div><b>{r.employeeName}</b><small> {r.leaveTypeName}</small></div>
                  </div>
                  <div className="dt">{formatDateRange(r.fromDate, r.toDate)}<small>{r.days ?? '—'} working day{Number(r.days) === 1 ? '' : 's'}</small></div>
                  <div className="why">{r.reason || '—'}</div>
                  <div className="rt">
                    <button type="button" className="btn sm" onClick={(e) => { e.stopPropagation(); setSelectedRequestId(r.id) }}>Review</button>
                    <span className={`ls ${String(r.status).replace(/^re-approved$/i, 'Reapproved').replace(/^./, (c) => c.toUpperCase())}`}>{r.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'balance' && (() => {
        const balanceEmps = employees.filter((e) => officeFilter === 'all' || String(e.officeId || '') === officeFilter)
        const pendingDaysFor = (empId) => enrichedRequests
          .filter((r) => String(r.employeeId) === String(empId) && ['pending', 'submitted', 'appealed'].includes(normStatus(r.status)))
          .reduce((sum, r) => sum + Number(r.days || 0), 0)
        const downloadBalanceCsv = () => {
          const head = ['Person', ...leaveTypes.map((t) => t.name), 'Pending']
          const lines = [
            head.map(csvCell).join(','),
            ...balanceEmps.map((emp) => {
              const rows = balancesByEmployee.get(String(emp.id)) || []
              return [
                emp.fullName,
                ...leaveTypes.map((t) => {
                  const b = rows.find((x) => String(x.leaveTypeId) === String(t.id))
                  return b ? `${b.remaining} (used ${b.used})` : '0'
                }),
                pendingDaysFor(emp.id),
              ].map(csvCell).join(',')
            }),
          ]
          const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' }))
          const a = document.createElement('a'); a.href = url; a.download = 'leave-balances.csv'; a.click(); URL.revokeObjectURL(url)
        }
        return (
        <section className="v4card">
          <div className="v4ch" style={{ flexWrap: 'wrap', gap: 8 }}>
            <h3>Leave balance · {balanceEmps.length}</h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <select className="inp" value={officeFilter} onChange={(e) => setOfficeFilter(e.target.value)}>
                <option value="all">All Offices</option>
                {offices.map((o) => <option key={o.id} value={String(o.id)}>{o.name}</option>)}
              </select>
              <button type="button" className="btn sm" onClick={downloadBalanceCsv} disabled={!balanceEmps.length}>Download</button>
            </div>
          </div>
          <div className="tw">
            <table className="at v4tbl">
              <thead>
                <tr>
                  <th>Person</th>
                  {leaveTypes.map((t) => <th key={t.id}>{t.name}</th>)}
                  <th>Pending</th>
                </tr>
              </thead>
              <tbody>
                {!balanceEmps.length ? (
                  <tr><td colSpan={leaveTypes.length + 2} className="muted">No employees available.</td></tr>
                ) : (
                  balanceEmps.map((emp) => {
                    const rows = balancesByEmployee.get(String(emp.id)) || []
                    const pending = pendingDaysFor(emp.id)
                    return (
                      <tr key={emp.id}>
                        <td>
                          <a href={`/people/${encodeURIComponent(emp.id)}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'inherit', textDecoration: 'none' }}>
                            <span className="avt" style={{ background: '#0F4A3A', width: 26, height: 26, fontSize: 10 }}>{initialsOf(emp.fullName)}</span>
                            <b>{emp.fullName}</b>
                          </a>
                        </td>
                        {leaveTypes.map((t) => {
                          const b = rows.find((x) => String(x.leaveTypeId) === String(t.id))
                          if (!b) return <td key={t.id}>—</td>
                          const tot = Number(b.entitlement || 0) + Number(b.carryForward || 0) + Number(b.credit || 0)
                          return (
                            <td key={t.id}>
                              <b>{b.remaining}</b>
                              <div className="note">{b.used} / {tot}</div>
                            </td>
                          )
                        })}
                        <td><b>{pending}</b></td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
        )
      })()}

      {activeTab === 'reports' && (() => {
        const CHART_COLORS = ['#0F4A3A', '#B5472B', '#9A6B12', '#0369A1', '#9D174D', '#5B21B6']
        const monthTotals = Array.from({ length: 12 }, (_, idx) => {
          const m = idx + 1
          const mStr = String(m).padStart(2, '0')
          const last = new Date(Date.UTC(reportYear, m, 0)).getUTCDate()
          const mStart = `${reportYear}-${mStr}-01`, mEnd = `${reportYear}-${mStr}-${String(last).padStart(2, '0')}`
          const byType = {}
          let total = 0
          for (const r of enrichedRequests) {
            if (!['approved', 're-approved'].includes(normStatus(r.status))) continue
            if (officeFilter !== 'all' && r.officeId !== officeFilter) continue
            if (r.fromDate > mEnd || r.toDate < mStart) continue
            const days = m === reportMonth
              ? (monthlyRows.find((mr) => String(mr.employee.id) === String(r.employeeId))?.byType?.[String(r.leaveTypeId)] ?? 0)
              : (r.fromDate >= mStart && r.toDate <= mEnd ? Number(r.days || 0) : overlapDaysInMonth(r.fromDate, r.toDate, reportYear, m))
            if (m !== reportMonth) {
              const tid = String(r.leaveTypeId)
              byType[tid] = (byType[tid] || 0) + days
              total += days
            }
          }
          if (m === reportMonth) {
            for (const mr of monthlyRows) {
              for (const t of leaveTypes) {
                const v = Number(mr.byType?.[String(t.id)] || 0)
                if (v > 0) { byType[String(t.id)] = (byType[String(t.id)] || 0) + v; total += v }
              }
            }
          }
          return { m, label: new Date(Date.UTC(reportYear, idx, 1)).toLocaleString('en', { month: 'short' }), byType, total: Math.round(total * 100) / 100 }
        })
        const maxTotal = Math.max(1, ...monthTotals.map((x) => x.total))
        return (
        <section className="v4card">
          <div className="v4ch" style={{ flexWrap: 'wrap', gap: 8 }}>
            <h3>Monthly leave report · {reportYear}</h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <select className="inp" value={reportMonth} onChange={(e) => setReportMonth(Number(e.target.value))}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>{new Date(Date.UTC(reportYear, m - 1, 1)).toLocaleString('en', { month: 'long' })}</option>
                ))}
              </select>
              <input type="number" className="inp" style={{ width: 90 }} value={reportYear} min={2020} max={2035} onChange={(e) => setReportYear(Number(e.target.value))} />
              <select className="inp" value={officeFilter} onChange={(e) => setOfficeFilter(e.target.value)}>
                <option value="all">All Offices</option>
                {offices.map((o) => <option key={o.id} value={String(o.id)}>{o.name}</option>)}
              </select>
              <button type="button" className="btn sm" onClick={downloadMonthlyCsv} disabled={!monthlyRows.length}>Download CSV</button>
            </div>
          </div>
          <div className="v4mbars">
            {monthTotals.map((mt) => (
              <div key={mt.m} className="v4mb2" style={{ cursor: 'pointer' }} onClick={() => setReportMonth(mt.m)}>
                <div className="v4mstack">
                  {leaveTypes.map((t, idx) => {
                    const v = Number(mt.byType[String(t.id)] || 0)
                    if (!v) return null
                    return <i key={t.id} title={`${t.name}: ${v}d`} style={{ height: `${Math.round((v / maxTotal) * 100)}%`, background: CHART_COLORS[idx % CHART_COLORS.length] }} />
                  })}
                </div>
                <small>{mt.total || ''}</small>
                <small style={{ fontWeight: mt.m === reportMonth ? 700 : 400 }}>{mt.label}</small>
              </div>
            ))}
          </div>
          <div className="v4leg" style={{ marginBottom: 14 }}>
            {leaveTypes.map((t, idx) => (
              <span key={t.id}><i style={{ background: CHART_COLORS[idx % CHART_COLORS.length] }} />{t.name}</span>
            ))}
          </div>
          <div className="tw">
            <table className="at v4tbl">
              <thead>
                <tr>
                  <th>Month</th>
                  {leaveTypes.map((t) => <th key={t.id} style={{ textAlign: 'right' }}>{t.name}</th>)}
                  <th style={{ textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {monthTotals.map((mt) => (
                  <tr key={mt.m} onClick={() => setReportMonth(mt.m)} style={{ cursor: 'pointer', fontWeight: mt.m === reportMonth ? 600 : 400 }}>
                    <td>{new Date(Date.UTC(reportYear, mt.m - 1, 1)).toLocaleString('en', { month: 'short' })} {reportYear}</td>
                    {leaveTypes.map((t) => {
                      const val = Number(mt.byType[String(t.id)] || 0)
                      return <td key={t.id} style={{ textAlign: 'right' }}>{val ? val : '—'}</td>
                    })}
                    <td style={{ textAlign: 'right' }}><b>{mt.total}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        )
      })()}

      {activeTab === 'compoff' && (() => {
        const compType = leaveTypes.find((t) => String(t.code || '').toLowerCase() === 'compoff' || /comp/i.test(String(t.name || '')))
        const compBal = compType ? selectedBalances.find((b) => String(b.leaveTypeId) === String(compType.id)) : null
        const earned = Number(compBal?.credit || 0)
        const used = Number(compBal?.used || 0)
        const bal = Number(compBal?.remaining || 0)
        const pendingClaims = compOffClaims.filter((c) => normStatus(c.status) === 'pending')
        const actorEmp = actorEmployeeId ? employeesById.get(actorEmployeeId) : null
        const approverName = actorEmp?.reportingManagerId ? (employeesById.get(String(actorEmp.reportingManagerId))?.fullName || 'Manager') : 'Manager / Admin'
        return (
        <div>
          <div className="note" style={{ padding: '10px 14px', background: '#FBF0D6', color: '#78350F', border: '1px solid #F59E0B', borderRadius: 10, marginBottom: 14 }}>
            <b>How Comp-off works:</b> Work on a weekly off or holiday and claim on the next working day. 4.5 hours or more earns 1 day; less earns 0.5 day. Approved entitlement does not expire.
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
            <b style={{ fontSize: 13 }}>Viewing comp-off for:</b>
            <select className="sel" value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)} disabled={loading || !employees.length}>
              {!employees.length ? <option value="">No employees available</option> : employees.map((emp) => (
                <option key={emp.id} value={String(emp.id)}>{emp.fullName}</option>
              ))}
            </select>
          </div>

          <div className="bal" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', marginBottom: 14 }}>
            <div className="balc"><div className="l">Earned</div><div className="v">{earned} <small>days</small></div><div className="u">approved days</div></div>
            <div className="balc"><div className="l">Used</div><div className="v">{used} <small>days</small></div><div className="u">taken as leave</div></div>
            <div className="balc"><div className="l">Balance</div><div className="v">{bal} <small>days left</small></div><div className="u">no expiry</div></div>
            <div className="balc"><div className="l">Waiting for approval</div><div className="v">{pendingCompOffCount}</div><div className="u">claims for you to decide</div></div>
          </div>

          {canApproveCompOff && pendingClaims.length > 0 && (
            <section className="v4card" style={{ marginBottom: 14 }}>
              <div className="v4ch"><h3>Waiting for your decision · {pendingClaims.length}</h3></div>
              <div style={{ display: 'grid', gap: 8 }}>
                {pendingClaims.map((c) => {
                  const emp = employeesById.get(String(c.employeeId))
                  return (
                    <div key={c.id} className="lrow Pending" style={{ cursor: 'default' }}>
                      <div className="nm">
                        <span className="avt" style={{ background: '#0F4A3A', width: 34, height: 34, fontSize: 13 }}>{initialsOf(emp?.fullName)}</span>
                        <div><b>{emp?.fullName || 'Unknown'}</b><small> Comp-off claim</small></div>
                      </div>
                      <div className="dt">{c.workedDate || '—'}<small>{c.creditDays || '1'} day credit</small></div>
                      <div className="why">{c.reason || '—'}</div>
                      <div className="rt">
                        <input type="number" step="0.5" min="0.5" max="2" className="inp" style={{ width: 58 }} value={compCreditDays} onChange={(e) => setCompCreditDays(e.target.value)} />
                        <button type="button" className="btn pri sm" disabled={busy} onClick={() => actOnCompOff(c, 'approve')}>Approve</button>
                        <button type="button" className="btn sm" disabled={busy} onClick={() => actOnCompOff(c, 'reject')}>Reject</button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          <section className="v4card" style={{ marginBottom: 14 }}>
            <div className="v4ch"><h3>Claim comp-off · for yourself</h3></div>
            {!actorEmployeeId ? (
              <p className="muted" style={{ margin: 0 }}>
                Your account is not linked to an employee profile, so you cannot submit a self-service Comp-off claim.
              </p>
            ) : (
              <form onSubmit={submitCompOff} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, alignItems: 'end' }}>
                <label>
                  <div className="note">Day you worked</div>
                  <input type="date" className="inp" value={compWorkedDate} onChange={(e) => setCompWorkedDate(e.target.value)} required />
                </label>
                <label>
                  <div className="note">Hours worked</div>
                  <select className="sel" value={compCreditDays} onChange={(e) => setCompCreditDays(e.target.value)}>
                    <option value="0.5">Less than 4.5 hours (0.5 day)</option>
                    <option value="1">4.5 hours or more (1 day)</option>
                  </select>
                </label>
                <label style={{ gridColumn: 'span 2' }}>
                  <div className="note">What you worked on</div>
                  <input type="text" className="inp" placeholder="Holiday / weekly off work reason" value={compReason} onChange={(e) => setCompReason(e.target.value)} required />
                </label>
                <div className="note">Earns: <b>{compCreditDays} day</b> · Approver: <b>{approverName}</b></div>
                <div><button type="submit" className="btn pri sm" disabled={busy}>Send for approval</button></div>
              </form>
            )}
          </section>

          <section className="v4card">
            <div className="v4ch"><h3>Claim history</h3></div>
            <div className="tw">
              <table className="at v4tbl">
                <thead>
                  <tr><th>S.No</th><th>Person</th><th>Day Worked</th><th>Hours</th><th>Earns</th><th>Reason</th><th>Approver</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {!compOffClaims.length ? (
                    <tr><td colSpan={8} className="muted">No Comp-off claims found.</td></tr>
                  ) : (
                    compOffClaims.map((c, idx) => {
                      const emp = employeesById.get(String(c.employeeId))
                      const mgr = emp?.reportingManagerId ? employeesById.get(String(emp.reportingManagerId)) : null
                      return (
                        <tr key={c.id}>
                          <td>{idx + 1}</td>
                          <td>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                              <span className="avt" style={{ background: '#0F4A3A', width: 24, height: 24, fontSize: 10 }}>{initialsOf(emp?.fullName)}</span>
                              <b>{emp?.fullName || 'Unknown'}</b>
                            </span>
                          </td>
                          <td>{c.workedDate || '—'}</td>
                          <td>{c.hoursWorked != null ? `${c.hoursWorked} h` : '—'}</td>
                          <td>{c.creditDays != null ? `${c.creditDays} d` : '—'}</td>
                          <td>{c.reason || '—'}</td>
                          <td>{mgr?.fullName || c.approvedName || '—'}</td>
                          <td><span className={`ls ${String(c.status).replace(/^./, (ch) => ch.toUpperCase())}`}>{c.status}</span></td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
        )
      })()}
    </div>
  )
}

export default function LeaveAppealsScreen({ ui, shell = false }) {
  if (shell) return <LeaveWorkspace />
  return (
    <div className="native-document native-shared" data-native-screen="leave-appeals">
      <Side ui={ui} />
      <main className="main"><LeaveWorkspace /></main>
      <div className="toast" id="toast"></div>
    </div>
  )
}
