import { useMemo, useState } from 'react'
import { getAuthIdentity } from '../../lib/authIdentity'
import peopleData from '../lib/peopleData.cjs'

const APPROVED_STATUSES = new Set(['approved', 're-approved'])
const PENDING_STATUSES = new Set(['pending', 'submitted', 'appealed'])

function normStatus(value) {
  return String(value || '').trim().toLowerCase()
}

function formatDateRange(fromDate, toDate) {
  if (!fromDate) return '—'
  if (!toDate || fromDate === toDate) return fromDate
  return `${fromDate} – ${toDate}`
}

function canApproveLeave(actor) {
  if (!actor) return false
  if (String(actor.roleCode || '').toLowerCase() === 'admin') return true
  const perms = Array.isArray(actor.modulePermissions) ? actor.modulePermissions : []
  return perms.some((p) => p?.moduleCode === 'leave' && Array.isArray(p.actions) && p.actions.includes('approve'))
}

export function PeopleLeavesContent({ people, ui }) {
  const actor = getAuthIdentity()
  const approver = canApproveLeave(actor)
  const actorEmployeeId = actor?.employeeId ? String(actor.employeeId) : ''

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [officeFilter, setOfficeFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [kpiFilter, setKpiFilter] = useState('all')

  const [showApply, setShowApply] = useState(false)
  const [editingLeave, setEditingLeave] = useState(null)
  const [selectedLeaveId, setSelectedLeaveId] = useState(null)
  const [actionBusy, setActionBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')
  const [decisionNote, setDecisionNote] = useState('')

  const [formTypeId, setFormTypeId] = useState('')
  const [formFrom, setFormFrom] = useState('')
  const [formTo, setFormTo] = useState('')
  const [formHalfDay, setFormHalfDay] = useState(false)
  const [formSession, setFormSession] = useState('first_half')
  const [formReason, setFormReason] = useState('')

  const employees = useMemo(
    () => new Map((people?.employees || []).map((e) => [String(e.id), e])),
    [people?.employees],
  )
  const offices = useMemo(
    () => new Map((people?.offices || []).map((o) => [String(o.id), o])),
    [people?.offices],
  )
  const leaveTypes = useMemo(() => people?.leaveTypes || [], [people?.leaveTypes])
  const leaveTypesById = useMemo(
    () => new Map(leaveTypes.map((t) => [String(t.id), t])),
    [leaveTypes],
  )
  const balancesByEmployee = useMemo(
    () => new Map((people?.leaveBalances || []).map((row) => [String(row.employeeId), row.balances || []])),
    [people?.leaveBalances],
  )

  const today = people?.todayDate || ''
  const year = today ? today.slice(0, 4) : String(new Date().getFullYear())

  const scopedLeaves = useMemo(() => {
    const raw = people?.leaveRequests || []
    return raw
      .filter((leave) => employees.has(String(leave.employeeId)))
      .map((leave) => {
        const emp = employees.get(String(leave.employeeId))
        const office = emp?.officeId ? offices.get(String(emp.officeId)) : null
        const manager = emp?.reportingManagerId ? employees.get(String(emp.reportingManagerId)) : null
        const type = leaveTypesById.get(String(leave.leaveTypeId))
        const empBalances = balancesByEmployee.get(String(leave.employeeId)) || []
        const typeBalance = empBalances.find((b) => String(b.leaveTypeId) === String(leave.leaveTypeId))
        return {
          ...leave,
          employeeName: emp?.fullName || 'Unknown',
          designation: emp?.designation || emp?.title || '—',
          officeId: emp?.officeId ? String(emp.officeId) : '',
          officeName: office?.name || '—',
          managerName: manager?.fullName || '—',
          leaveTypeName: type?.name || leave.leaveTypeName || 'Leave',
          leaveTypeCode: type?.code || '',
          remainingBalance: typeBalance ? typeBalance.remaining : null,
        }
      })
      .sort((a, b) => String(b.fromDate || '').localeCompare(String(a.fromDate || '')))
  }, [people?.leaveRequests, employees, offices, leaveTypesById, balancesByEmployee])

  const officeScopedLeaves = useMemo(
    () => (officeFilter === 'all' ? scopedLeaves : scopedLeaves.filter((l) => l.officeId === officeFilter)),
    [scopedLeaves, officeFilter],
  )

  const kpis = useMemo(() => {
    const outToday = officeScopedLeaves.filter(
      (l) => APPROVED_STATUSES.has(normStatus(l.status)) && l.fromDate <= today && l.toDate >= today,
    )
    const pending = officeScopedLeaves.filter((l) => PENDING_STATUSES.has(normStatus(l.status)))
    const approved = officeScopedLeaves.filter((l) => APPROVED_STATUSES.has(normStatus(l.status)))
    const upcoming = officeScopedLeaves.filter(
      (l) => l.fromDate > today && (APPROVED_STATUSES.has(normStatus(l.status)) || PENDING_STATUSES.has(normStatus(l.status))),
    )
    const rejected = officeScopedLeaves.filter((l) => normStatus(l.status) === 'rejected')
    return { outToday, pending, approved, upcoming, rejected }
  }, [officeScopedLeaves, today])

  const filteredLeaves = useMemo(() => {
    const q = search.trim().toLowerCase()
    return officeScopedLeaves.filter((l) => {
      if (kpiFilter === 'out_today' && !(APPROVED_STATUSES.has(normStatus(l.status)) && l.fromDate <= today && l.toDate >= today)) return false
      if (kpiFilter === 'pending' && !PENDING_STATUSES.has(normStatus(l.status))) return false
      if (kpiFilter === 'approved' && !APPROVED_STATUSES.has(normStatus(l.status))) return false
      if (kpiFilter === 'upcoming' && !(l.fromDate > today && (APPROVED_STATUSES.has(normStatus(l.status)) || PENDING_STATUSES.has(normStatus(l.status))))) return false
      if (kpiFilter === 'rejected' && normStatus(l.status) !== 'rejected') return false
      if (statusFilter !== 'all' && normStatus(l.status) !== statusFilter) return false
      if (typeFilter !== 'all' && String(l.leaveTypeId) !== typeFilter) return false
      if (q) {
        const hay = `${l.employeeName} ${l.designation} ${l.officeName} ${l.leaveTypeName} ${l.reason || ''} ${l.managerName} ${l.status}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [officeScopedLeaves, kpiFilter, statusFilter, typeFilter, search, today])

  const selectedLeave = useMemo(
    () => scopedLeaves.find((l) => String(l.id) === String(selectedLeaveId)) || null,
    [scopedLeaves, selectedLeaveId],
  )

  const openApplyModal = (existing = null) => {
    setActionError('')
    setActionSuccess('')
    if (existing) {
      setEditingLeave(existing)
      setFormTypeId(String(existing.leaveTypeId || leaveTypes[0]?.id || ''))
      setFormFrom(existing.fromDate || today)
      setFormTo(existing.toDate || today)
      setFormHalfDay(Boolean(existing.halfDay))
      setFormSession(existing.halfDaySession || 'first_half')
      setFormReason(existing.reason || '')
    } else {
      setEditingLeave(null)
      setFormTypeId(String(leaveTypes[0]?.id || ''))
      setFormFrom(today)
      setFormTo(today)
      setFormHalfDay(false)
      setFormSession('first_half')
      setFormReason('')
    }
    setShowApply(true)
  }

  const submitLeaveForm = async (event) => {
    event.preventDefault()
    if (actionBusy) return
    setActionError('')
    setActionSuccess('')
    if (!formTypeId) { setActionError('Please select a leave type.'); return }
    if (!formFrom || !formTo) { setActionError('Please select start and end dates.'); return }
    if (formTo < formFrom) { setActionError('End date cannot be before start date.'); return }
    if (formHalfDay && formFrom !== formTo) { setActionError('Half-day leave must be a single date.'); return }
    if (!formReason.trim()) { setActionError('Please enter a reason for leave.'); return }
    setActionBusy(true)
    try {
      const payload = {
        leaveTypeId: formTypeId,
        fromDate: formFrom,
        toDate: formTo,
        halfDay: formHalfDay,
        ...(formHalfDay ? { halfDaySession: formSession } : {}),
        reason: formReason.trim(),
      }
      if (editingLeave) {
        await people.updateLeaveRequest(editingLeave.id, { ...payload, version: editingLeave.version ?? 0 })
        setActionSuccess('Leave request updated.')
      } else {
        await people.createLeaveRequest(payload)
        setActionSuccess('Leave request submitted.')
      }
      setShowApply(false)
      setEditingLeave(null)
    } catch (err) {
      setActionError(err?.payload?.error?.message || err?.message || 'Could not save leave request.')
    } finally {
      setActionBusy(false)
    }
  }

  const runLeaveAction = async (leave, action) => {
    if (actionBusy || !leave) return
    if ((action === 'reject' || action === 'appeal') && !decisionNote.trim()) {
      setActionError(`Please provide a reason to ${action}.`)
      return
    }
    setActionError('')
    setActionSuccess('')
    setActionBusy(true)
    try {
      const body = { version: leave.version ?? 0 }
      if (action === 'reject' || action === 'appeal' || action === 'keep-rejection' || action === 'cancel') {
        if (decisionNote.trim()) body.reason = decisionNote.trim()
      } else if (decisionNote.trim()) {
        body.note = decisionNote.trim()
      }
      await people.actOnLeaveRequest(leave.id, action, body)
      setDecisionNote('')
      setActionSuccess(`Leave request ${action === 'keep-rejection' ? 'rejection kept' : action === 'reapprove' ? 're-approved' : `${action}ed`}.`)
    } catch (err) {
      setActionError(err?.payload?.error?.message || err?.message || `Could not ${action} leave request.`)
    } finally {
      setActionBusy(false)
    }
  }

  const actorBalances = actorEmployeeId ? (balancesByEmployee.get(actorEmployeeId) || []) : []
  const selectedFormBalance = actorBalances.find((b) => String(b.leaveTypeId) === String(formTypeId))

  const balanceEmployees = useMemo(() => {
    const list = people?.employees || []
    return officeFilter === 'all' ? list : list.filter((e) => String(e.officeId || '') === officeFilter)
  }, [people?.employees, officeFilter])

  const kpiCards = [
    { key: 'out_today', label: 'Out today', count: kpis.outToday.length },
    { key: 'pending', label: 'Pending', count: kpis.pending.length },
    { key: 'approved', label: 'Approved', count: kpis.approved.length },
    { key: 'upcoming', label: 'Upcoming', count: kpis.upcoming.length },
    { key: 'rejected', label: 'Rejected', count: kpis.rejected.length },
  ]

  return (
    <div id="ppbody">
      <div className="fbar v4fb" style={{ flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {kpiCards.map((card) => (
          <button
            key={card.key}
            type="button"
            className={`btn sm${kpiFilter === card.key ? ' pri' : ''}`}
            onClick={() => setKpiFilter((prev) => (prev === card.key ? 'all' : card.key))}
          >
            {card.label} · <b>{card.count}</b>
          </button>
        ))}
        {kpiFilter !== 'all' && (
          <button type="button" className="btn sm" onClick={() => setKpiFilter('all')}>
            Clear filter
          </button>
        )}
        <button
          type="button"
          className="btn pri"
          id="ppapply"
          style={{ marginLeft: 'auto' }}
          onClick={() => openApplyModal(null)}
        >
          + Apply leave
        </button>
      </div>

      {actionError && <p className="grid-login-error" role="alert" style={{ marginBottom: 10 }}>{actionError}</p>}
      {actionSuccess && <p className="note" role="status" style={{ marginBottom: 10, color: '#15803d' }}>{actionSuccess}</p>}

      {showApply && (
        <section className="v4card" style={{ marginBottom: 14 }}>
          <div className="v4ch">
            <h3>{editingLeave ? 'Edit leave request' : 'Apply for leave'}</h3>
            <button type="button" className="btn sm" onClick={() => { setShowApply(false); setEditingLeave(null) }}>Close</button>
          </div>
          <form onSubmit={submitLeaveForm} style={{ display: 'grid', gap: 10, padding: '8px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              <label>
                <div className="note">Leave type</div>
                <select className="inp" value={formTypeId} onChange={(e) => setFormTypeId(e.target.value)} required>
                  <option value="">Select leave type…</option>
                  {leaveTypes.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
                {selectedFormBalance && (
                  <small className="note">
                    Remaining: {selectedFormBalance.remaining} (Used {selectedFormBalance.used} / Entitlement {selectedFormBalance.entitlement})
                  </small>
                )}
              </label>
              <label>
                <div className="note">Start date</div>
                <input type="date" className="inp" value={formFrom} onChange={(e) => { setFormFrom(e.target.value); if (!formTo || e.target.value > formTo) setFormTo(e.target.value) }} required />
              </label>
              <label>
                <div className="note">End date</div>
                <input type="date" className="inp" value={formHalfDay ? formFrom : formTo} min={formFrom} disabled={formHalfDay} onChange={(e) => setFormTo(e.target.value)} required />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, paddingTop: 18 }}>
                <input type="checkbox" checked={formHalfDay} onChange={(e) => { setFormHalfDay(e.target.checked); if (e.target.checked) setFormTo(formFrom) }} />
                <span>Half day</span>
                {formHalfDay && (
                  <select className="inp" value={formSession} onChange={(e) => setFormSession(e.target.value)} style={{ marginLeft: 6 }}>
                    <option value="first_half">First half</option>
                    <option value="second_half">Second half</option>
                  </select>
                )}
              </label>
            </div>
            <label>
              <div className="note">Reason</div>
              <input type="text" className="inp" placeholder="Reason for leave" value={formReason} onChange={(e) => setFormReason(e.target.value)} required />
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn pri" disabled={actionBusy}>
                {actionBusy ? 'Saving…' : editingLeave ? 'Save changes' : 'Submit request'}
              </button>
              <button type="button" className="btn" disabled={actionBusy} onClick={() => { setShowApply(false); setEditingLeave(null) }}>
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="v4grid2">
        <div>
          <section className="v4card" id="pl-out">
            <div className="v4ch">
              <h3>Out today · {kpis.outToday.length}</h3>
            </div>
            {people?.loading && !people.employees.length ? (
              <p className="muted">Loading leave records…</p>
            ) : kpis.outToday.length ? (
              kpis.outToday.map((leave) => (
                <a
                  key={leave.id}
                  href={`#leave-${leave.id}`}
                  className="v4wk"
                  onClick={(e) => { e.preventDefault(); setSelectedLeaveId(leave.id) }}
                >
                  <b>{leave.employeeName}</b>
                  <span> · {leave.leaveTypeName} · {formatDateRange(leave.fromDate, leave.toDate)} ({leave.days}d)</span>
                </a>
              ))
            ) : (
              <p className="muted">No employees are on approved leave today.</p>
            )}
          </section>

          <section className="v4card" id="pl-up">
            <div className="v4ch">
              <h3>Upcoming · approved and pending ({kpis.upcoming.length})</h3>
              <a href="/leave" className="v4l" onClick={(e) => { e.preventDefault(); ui.peopleOpenLeaveRequests?.() }}>
                Leave requests →
              </a>
            </div>
            {people?.loading && !people.employees.length ? (
              <p className="muted">Loading upcoming leaves…</p>
            ) : kpis.upcoming.length ? (
              kpis.upcoming.slice(0, 8).map((leave) => (
                <a
                  key={leave.id}
                  href={`#leave-${leave.id}`}
                  className="v4wk"
                  onClick={(e) => { e.preventDefault(); setSelectedLeaveId(leave.id) }}
                >
                  <b>{leave.employeeName}</b>
                  <span> · {leave.leaveTypeName} · {formatDateRange(leave.fromDate, leave.toDate)} ({leave.days}d)</span>
                  <small className={`ls ${leave.status}`} style={{ marginLeft: 'auto' }}>{leave.status}</small>
                </a>
              ))
            ) : (
              <p className="muted">No upcoming leave requests.</p>
            )}
          </section>
        </div>

        <div>
          <section className="v4card" id="pl-bal">
            <div className="v4ch">
              <h3>Balances · {year}</h3>
              <a href="/admin/reporting-timings/leave" className="v4l" onClick={(e) => { e.preventDefault(); ui.navigate?.('/admin/reporting-timings/leave') }}>
                Leave policy →
              </a>
            </div>
            {people?.leaveBalancesLoading && !people?.leaveBalances?.length ? (
              <p className="muted">Loading leave balances…</p>
            ) : !balanceEmployees.length || !leaveTypes.length ? (
              <p className="muted">No leave balance records available.</p>
            ) : (
              <div className="tw">
                <table className="at v4tbl">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      {leaveTypes.map((t) => (
                        <th key={t.id}>{t.code || t.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {balanceEmployees.map((emp) => {
                      const rows = balancesByEmployee.get(String(emp.id)) || []
                      return (
                        <tr key={emp.id}>
                          <td><b>{emp.fullName}</b></td>
                          {leaveTypes.map((t) => {
                            const b = rows.find((x) => String(x.leaveTypeId) === String(t.id))
                            return <td key={t.id}>{b ? `${b.remaining} / ${b.entitlement + b.carryForward + b.credit}` : '—'}</td>
                          })}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>

      <section className="v4card" style={{ marginTop: 14 }}>
        <div className="v4ch">
          <h3>Leave requests · {filteredLeaves.length}</h3>
        </div>
        <div className="fbar v4fb" style={{ flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <label className="pill" style={{ padding: '6px 12px' }}>
            <input
              placeholder="Search employee, office, type, reason…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <select className="inp" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="re-approved">Re-approved</option>
            <option value="appealed">Appealed</option>
            <option value="rejected">Rejected</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select className="inp" value={officeFilter} onChange={(e) => setOfficeFilter(e.target.value)}>
            <option value="all">All offices</option>
            {(people?.offices || []).map((o) => (
              <option key={o.id} value={String(o.id)}>{o.name}</option>
            ))}
          </select>
          <select className="inp" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="all">All leave types</option>
            {leaveTypes.map((t) => (
              <option key={t.id} value={String(t.id)}>{t.name}</option>
            ))}
          </select>
        </div>

        <div className="tw">
          <table className="at v4tbl">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Office</th>
                <th>Leave type</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Reporting manager</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {people?.loading && !people.employees.length ? (
                <tr><td colSpan={10} className="muted">Loading leave requests…</td></tr>
              ) : !filteredLeaves.length ? (
                <tr><td colSpan={10} className="muted">No leave requests match the current filters.</td></tr>
              ) : (
                filteredLeaves.map((leave) => {
                  const st = normStatus(leave.status)
                  const isApplicant = actorEmployeeId && String(leave.employeeId) === actorEmployeeId
                  return (
                    <tr key={leave.id} onClick={() => setSelectedLeaveId(leave.id)} style={{ cursor: 'pointer' }}>
                      <td>
                        <b>{leave.employeeName}</b>
                        <div className="note">{leave.designation}</div>
                      </td>
                      <td>{leave.officeName}</td>
                      <td>{leave.leaveTypeName}</td>
                      <td>{formatDateRange(leave.fromDate, leave.toDate)}</td>
                      <td>{leave.days ?? '—'}</td>
                      <td>{leave.reason || '—'}</td>
                      <td>{leave.managerName}</td>
                      <td>{leave.remainingBalance != null ? leave.remainingBalance : '—'}</td>
                      <td><span className={`ls ${leave.status}`}>{leave.status}</span></td>
                      <td onClick={(e) => e.stopPropagation()} style={{ whiteSpace: 'nowrap' }}>
                        <button type="button" className="btn sm" onClick={() => setSelectedLeaveId(leave.id)}>View</button>
                        {approver && st === 'pending' && (
                          <>
                            {' '}
                            <button type="button" className="btn sm pri" disabled={actionBusy} onClick={() => runLeaveAction(leave, 'approve')}>Approve</button>
                          </>
                        )}
                        {isApplicant && st === 'pending' && (
                          <>
                            {' '}
                            <button type="button" className="btn sm" disabled={actionBusy} onClick={() => openApplyModal(leave)}>Edit</button>
                          </>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedLeave && (
        <section className="v4card" style={{ marginTop: 14 }}>
          <div className="v4ch">
            <h3>Leave request details · {selectedLeave.employeeName}</h3>
            <button type="button" className="btn sm" onClick={() => { setSelectedLeaveId(null); setDecisionNote('') }}>Close</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, padding: '8px 0' }}>
            <div><span className="note">Employee</span><div><b>{selectedLeave.employeeName}</b> ({selectedLeave.designation})</div></div>
            <div><span className="note">Office</span><div>{selectedLeave.officeName}</div></div>
            <div><span className="note">Leave type</span><div>{selectedLeave.leaveTypeName}</div></div>
            <div><span className="note">Dates & days</span><div>{formatDateRange(selectedLeave.fromDate, selectedLeave.toDate)} ({selectedLeave.days} day{Number(selectedLeave.days) === 1 ? '' : 's'})</div></div>
            <div><span className="note">Reporting manager</span><div>{selectedLeave.managerName}</div></div>
            <div><span className="note">Status</span><div><span className={`ls ${selectedLeave.status}`}>{selectedLeave.status}</span></div></div>
            <div><span className="note">Remaining balance</span><div>{selectedLeave.remainingBalance != null ? selectedLeave.remainingBalance : '—'}</div></div>
            <div><span className="note">Reason</span><div>{selectedLeave.reason || '—'}</div></div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginTop: 8 }}>
            <input
              type="text"
              className="inp"
              placeholder="Note or reason (required for reject / appeal)"
              value={decisionNote}
              onChange={(e) => setDecisionNote(e.target.value)}
              style={{ minWidth: 260 }}
            />
            {approver && normStatus(selectedLeave.status) === 'pending' && (
              <>
                <button type="button" className="btn pri sm" disabled={actionBusy} onClick={() => runLeaveAction(selectedLeave, 'approve')}>Approve</button>
                <button type="button" className="btn sm" disabled={actionBusy} onClick={() => runLeaveAction(selectedLeave, 'reject')}>Reject</button>
              </>
            )}
            {approver && normStatus(selectedLeave.status) === 'appealed' && (
              <>
                <button type="button" className="btn pri sm" disabled={actionBusy} onClick={() => runLeaveAction(selectedLeave, 'reapprove')}>Re-approve</button>
                <button type="button" className="btn sm" disabled={actionBusy} onClick={() => runLeaveAction(selectedLeave, 'keep-rejection')}>Keep rejection</button>
              </>
            )}
            {(actorEmployeeId === String(selectedLeave.employeeId) || approver) &&
              (PENDING_STATUSES.has(normStatus(selectedLeave.status)) ||
                (APPROVED_STATUSES.has(normStatus(selectedLeave.status)) && selectedLeave.fromDate > today)) && (
                <button type="button" className="btn sm" disabled={actionBusy} onClick={() => runLeaveAction(selectedLeave, 'cancel')}>Cancel request</button>
              )}
            {actorEmployeeId === String(selectedLeave.employeeId) && normStatus(selectedLeave.status) === 'rejected' && (
              <button type="button" className="btn sm" disabled={actionBusy} onClick={() => runLeaveAction(selectedLeave, 'appeal')}>Appeal</button>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

export function PeopleOrgContent({ people, ui }) {
  const entries = peopleData.enrichEmployees(people || {})
  const ids = new Set(entries.map((entry) => String(entry.id)))
  const rendered = new Set()
  const node = (entry, ancestors = new Set()) => {
    if (ancestors.has(entry.id) || rendered.has(entry.id)) return null
    rendered.add(entry.id)
    const next = new Set(ancestors).add(entry.id)
    const children = entries.filter((child) => String(child.employee.reportingManagerId) === String(entry.id))
    return <li key={entry.id}><a className="v4on" href={`/people/${encodeURIComponent(entry.id)}`} onClick={(event) => { event.preventDefault(); ui.peopleOpenEmployee(entry.id) }}><span className="avt" style={{background:entry.avatarColor,width:30,height:30}}>{entry.initials}</span><span className="people-identity"><b>{entry.fullName}</b><small>{entry.designation || entry.role.name}</small></span><small>{entry.office.name}</small></a>{children.length > 0 && <ul>{children.map((child) => node(child, next))}</ul>}</li>
  }
  const roots = entries.filter((entry) => !ids.has(String(entry.employee.reportingManagerId)))
  return <div className="v4org">{people?.loading && !entries.length ? <p className="muted">Loading organization…</p> : !entries.length ? <p className="muted">No employees are available.</p> : <ul>{roots.map((entry) => node(entry))}{entries.filter((entry) => !rendered.has(entry.id)).map((entry) => node(entry))}</ul>}</div>
}
