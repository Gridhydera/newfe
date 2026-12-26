import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { formatDateTime } from '../../lib/dateTime'
import { useNative } from '../NativeContext'

const DAYS = [['M', 1], ['T', 2], ['W', 3], ['T', 4], ['F', 5], ['S', 6], ['S', 0]]
const today = () => new Intl.DateTimeFormat('en-CA').format(new Date())
const addDaysToDate = (value, days = 1) => {
  const date = new Date(`${value}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}
const rowsOf = (value) => (Array.isArray(value?.data) ? value.data : Array.isArray(value?.data?.data) ? value.data.data : [])
const timeLabel = (time) => {
  if (!time) return '—'
  const [hour, minute] = time.split(':').map(Number)
  return `${String(hour % 12 || 12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`
}
const shiftHours = (start, end) => {
  if (!start || !end) return 0
  let duration = (Number(end.slice(0, 2)) * 60 + Number(end.slice(3))) - (Number(start.slice(0, 2)) * 60 + Number(start.slice(3)))
  if (duration <= 0) duration += 1440
  return duration
}
const errorMessage = (error) => error?.message || 'Could not load reporting timings.'
const NAV_ITEMS = [
  ['Today', 'today', '◷', 'new'], ['Dashboard', 'dashboard', '▦', 'new'], ['Tasks', 'task-filters', '☑', '50'],
  ['Leads', 'leads', '⌁', '26'], ['Vendors', 'vendors', '♧', '8'], ['Inventory', 'inventory', '⬡', 'new'],
  ['People', 'people', '♙'], ['Leave', 'leave-appeals', '▣', 'new'], ['Field Activity', 'field-activity', '⌖'],
  ['Announcements', 'announcements', '◖', 'new'], ['Reports', 'reports', '▥'],
]
const ADMIN_ITEMS = [
  ['Priority parameters', 'priority', '☷'], ['Masters', 'masters', '▤'], ['Users & permissions', 'reporting-timings:roles', '◇'],
  ['Offices', 'reporting-timings:offices', '▦'], ['System activity', 'system-activity', '⌁', 'new'],
  ['Reporting timings', 'reporting-timings:timings', '◷', 'new'], ['Settings', 'reporting-timings:general', '⚙'], ['Trash', 'task-filters:trash', '♜', 'new'],
]

export default function SettingsTimingsScreen({ shell = false , contentOnly = false }) {
  const { user, navigate, Toast } = useNative()
  const [timings, setTimings] = useState([])
  const [employees, setEmployees] = useState([])
  const [roles, setRoles] = useState([])
  const [offices, setOffices] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadedForDate, setLoadedForDate] = useState('')
  const [historyLoading, setHistoryLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('Everyone')
  const [selected, setSelected] = useState([])
  const [effectiveFrom, setEffectiveFrom] = useState('')
  const [organizationDate, setOrganizationDate] = useState(today)
  const [editOpen, setEditOpen] = useState(false)
  const [editingId, setEditingId] = useState('')
  const [useTomorrow, setUseTomorrow] = useState(true)
  const [editIds, setEditIds] = useState([])
  const [checkedFields, setCheckedFields] = useState(['startTime', 'endTime', 'graceMinutes', 'workingDays'])
  const [form, setForm] = useState({ startTime: '09:30', endTime: '18:30', graceMinutes: '15', workingDays: [1, 2, 3, 4, 5, 6] })
  const [checkerEmployee, setCheckerEmployee] = useState('')
  const [checkIn, setCheckIn] = useState('09:14')
  const [checkOut, setCheckOut] = useState('17:40')
  const [checkResult, setCheckResult] = useState(null)
  const [checkError, setCheckError] = useState('')
  const [checking, setChecking] = useState(false)

  const load = useCallback(async (date = effectiveFrom) => {
    setLoading(true)
    setLoadError('')
    try {
      const timingQuery = new URLSearchParams({ page: '1', pageSize: '200' })
      if (date) timingQuery.set('effectiveOn', date)
      const [timingResult, employeeResult, roleResult, officeResult] = await Promise.allSettled([
        apiRequest(`/reporting-timings?${timingQuery}`),
        apiRequest('/employees?page=1&pageSize=200&sortBy=fullName&sortOrder=asc'),
        apiRequest('/roles?page=1&pageSize=200&sortBy=name&sortOrder=asc'),
        apiRequest('/offices?page=1&pageSize=200&sortBy=name&sortOrder=asc'),
      ])
      if (timingResult.status !== 'fulfilled') throw timingResult.reason
      const timingRows = rowsOf(timingResult.value)
      const resolvedDate = date || timingResult.value?.meta?.organizationDate || today()
      setOrganizationDate(timingResult.value?.meta?.organizationDate || resolvedDate)
      setEffectiveFrom((current) => current || resolvedDate)
      const employeeRows = employeeResult.status === 'fulfilled' ? rowsOf(employeeResult.value) : []
      const roleRows = roleResult.status === 'fulfilled' ? rowsOf(roleResult.value) : []
      const officeRows = officeResult.status === 'fulfilled' ? rowsOf(officeResult.value) : []
      const employeeById = new Map(employeeRows.map((person) => [person.id, person]))
      const roleById = new Map(roleRows.map((role) => [role.id, role]))
      const officeById = new Map(officeRows.map((office) => [office.id, office]))
      const merged = timingRows.map((timing) => {
        const employee = employeeById.get(timing.employeeId)
        const role = roleById.get(timing.roleId || employee?.roleId)
        const office = officeById.get(timing.officeId || employee?.officeId)
        return {
          ...timing,
          employeeName: employee?.fullName || timing.employeeName || 'Unknown employee',
          roleName: role?.name || role?.code || timing.roleName || 'Unassigned',
          roleCode: role?.code || timing.roleCode || '',
          officeName: office?.name || timing.officeName || 'Unassigned',
          sourceVersion: Number(timing.sourceVersion ?? timing.version ?? 0),
        }
      }).filter((row) => row.active !== false)
      setTimings(merged)
      setLoadedForDate(resolvedDate)
      setEmployees(employeeRows.filter((person) => person.active !== false))
      setRoles(roleRows)
      setOffices(officeRows)
      setCheckerEmployee((current) => current || merged[0]?.employeeId || '')
      if (employeeResult.status === 'rejected' && !timingRows.length) throw employeeResult.reason
    } catch (error) {
      setLoadError(errorMessage(error))
    } finally {
      setLoading(false)
    }
  }, [effectiveFrom])

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true)
    try {
      const response = await apiRequest('/reporting-timings/history?page=1&pageSize=100')
      setHistory(rowsOf(response))
    } catch {
      setHistory([])
    } finally {
      setHistoryLoading(false)
    }
  }, [])

  useEffect(() => { load(); loadHistory() }, [load, loadHistory])

  const roleNames = useMemo(() => [...new Set(timings.map((row) => row.roleName).filter(Boolean))], [timings])
  const shown = useMemo(() => timings.filter((row) => {
    const needle = query.trim().toLowerCase()
    return (!needle || `${row.employeeName} ${row.officeName}`.toLowerCase().includes(needle)) &&
      (roleFilter === 'Everyone' || row.roleName === roleFilter)
  }), [timings, query, roleFilter])
  const checker = timings.find((row) => row.employeeId === checkerEmployee) || timings[0]
  const canEdit = user?.roleCode === 'Admin'

  function openEditor(ids) {
    const selectedRows = timings.filter((row) => ids.includes(row.employeeId))
    if (!selectedRows.length) return
    const first = selectedRows[0]
    setEditIds(ids)
    setForm({ startTime: first.startTime, endTime: first.endTime, graceMinutes: String(first.graceMinutes), workingDays: [...first.workingDays] })
    if (ids.length === 1) {
      setEditingId(ids[0])
      setEditOpen(false)
      setCheckedFields(['startTime', 'endTime', 'graceMinutes', 'workingDays'])
      setUseTomorrow(true)
      setEffectiveFrom(addDaysToDate(organizationDate || today()))
      setSaveError('')
      return
    }
    setEditingId('')
    setUseTomorrow(false)
    setCheckedFields([])
    setSaveError('')
    setEditOpen(true)
  }

  function toggleSelection(id) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  function toggleField(name) {
    setCheckedFields((current) => current.includes(name) ? current.filter((field) => field !== name) : [...current, name])
  }

  async function saveChanges(event) {
    event.preventDefault()
    setSaveError('')
    if (loading) { setSaveError('Schedules are still loading.'); return }
    if (!editIds.length || !checkedFields.length) { setSaveError('Select at least one field to update.'); return }
    if (form.workingDays.length === 0 && checkedFields.includes('workingDays')) { setSaveError('Choose at least one working day.'); return }
    setSaving(true)
    const updates = editIds.map((employeeId) => {
      const current = timings.find((row) => row.employeeId === employeeId)
      const changes = Object.fromEntries(checkedFields.map((key) => [key, key === 'graceMinutes' ? Number(form.graceMinutes) : form[key]]))
      return { employeeId, version: Number(current?.sourceVersion || 0), changes }
    })
    try {
      await apiRequest('/reporting-timings', { method: 'PUT', body: { effectiveFrom, updates } })
      setEditOpen(false)
      setEditingId('')
      setSelected([])
      await Promise.all([load(effectiveFrom), loadHistory()])
      Toast?.(`${updates.length} reporting ${updates.length === 1 ? 'schedule' : 'schedules'} saved`)
    } catch (error) {
      setSaveError(errorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  async function runCheck(event) {
    event?.preventDefault()
    if (!checker?.employeeId) return
    setChecking(true); setCheckError(''); setCheckResult(null)
    try {
      const params = new URLSearchParams({ employeeId: checker.employeeId, date: effectiveFrom, checkIn, checkOut })
      const result = await apiRequest(`/reporting-timings/check?${params}`)
      setCheckResult(result?.data || result)
    } catch (error) { setCheckError(errorMessage(error)) }
    finally { setChecking(false) }
  }

  const content = (
    <div className="wrap">
          {!contentOnly && (
            <>
              <div className="hd"><div><h1>Set<em>tings.</em></h1><div className="sub">Company-wide settings for Grid. Changes are recorded in System Activity.</div></div></div>
              <div className="tabs"><a href="#" data-v4tab="general" onClick={(e) => { e.preventDefault(); navigate?.('/admin/settings') }}><span>⚙</span>General</a><a href="#" data-v4tab="roles" onClick={(e) => { e.preventDefault(); navigate?.('/admin/users-permissions') }}><span>♢</span>Roles &amp; permissions</a><a href="#" data-v4tab="reporting-timings" className="active"><span>◷</span>Reporting timings</a><a href="#" data-v4tab="leave" onClick={(e) => { e.preventDefault(); navigate?.('settings-leave') }}><span>▦</span>Leave policy</a><a href="#" data-v4tab="notifications" onClick={(e) => { e.preventDefault(); navigate?.('settings-notif') }}><span>♧</span>Notifications</a><a href="#" data-v4tab="email-whatsapp" onClick={(e) => { e.preventDefault(); navigate?.('settings-channels') }}><span>◉</span>Email &amp; WhatsApp</a><a href="#" data-v4tab="offices" onClick={(e) => { e.preventDefault(); navigate?.('/admin/offices') }}><span>▤</span>Offices</a></div>
            </>
          )}

          <section className="panel timing-panel">
            <h3>Reporting timings for each person</h3>
            <p className="hint">Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark <b>Late</b> (check-in after the grace period) and <b>Early leave</b> (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.</p>
            <div className="timing-toolbar">
              <label className="searchbox"><span>⌕</span><input aria-label="Search name or office" placeholder="Search name or office" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
              <div className="role-chips"><button className={roleFilter === 'Everyone' ? 'pc on' : 'pc'} onClick={() => setRoleFilter('Everyone')}>Everyone</button>{roleNames.map((role) => <button key={role} className={roleFilter === role ? 'pc on' : 'pc'} onClick={() => setRoleFilter(role)}>{role}</button>)}</div>
              <span className="people-count">{shown.length} of {timings.length} people</span>
            </div>
            {loadError && <div className="load-error" role="alert">{loadError} <button className="btn" onClick={() => load()}>Retry</button></div>}
            {canEdit && selected.length > 0 && <div className="bulk"><b>{selected.length} selected</b><label>Effective from <input type="date" value={effectiveFrom} onChange={(e) => setEffectiveFrom(e.target.value)} /></label><button className="btn w" onClick={() => openEditor(selected)}>Edit selected</button><button className="btn" onClick={() => setSelected([])}>Clear selection</button></div>}
            <div className="tw">
              <table className="rt">
                <thead><tr><th><input aria-label="Select all visible people" type="checkbox" checked={shown.length > 0 && shown.every((row) => selected.includes(row.employeeId))} onChange={(e) => setSelected(e.target.checked ? [...new Set([...selected, ...shown.map((row) => row.employeeId)])] : selected.filter((id) => !shown.some((row) => row.employeeId === id)))} /></th><th>Person</th><th>Reporting time</th><th>Grace</th><th>Late after</th><th>End time</th><th>Shift</th><th>Working days</th><th></th></tr></thead>
                <tbody>
                  {loading ? <tr><td colSpan="9" className="table-state">Loading employee schedules…</td></tr> : !shown.length ? <tr><td colSpan="9" className="table-state">{loadError ? 'Schedules could not be loaded.' : 'No employees match this search.'}</td></tr> : shown.map((row) => <Fragment key={row.employeeId}>
                    <tr key={row.employeeId} className={editingId === row.employeeId ? 'editing' : ''}>
                      <td><input aria-label={`Select ${row.employeeName}`} type="checkbox" checked={selected.includes(row.employeeId)} onChange={() => toggleSelection(row.employeeId)} /></td>
                      <td><div className="person-cell"><span className="person-avatar">{row.employeeName.split(/\s+/).map((x) => x[0]).join('').slice(0, 2).toUpperCase()}</span><div><b>{row.employeeName}</b><small>{row.roleName} · {row.officeName}{row.effectiveFrom && row.effectiveFrom > organizationDate ? ` · new timing from ${new Date(`${row.effectiveFrom}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}` : ''}</small></div></div></td>
                      <td><b>{timeLabel(row.startTime)}</b></td><td>{row.graceMinutes} min</td><td className="late-cell">{timeLabel(addMinutes(row.startTime, row.graceMinutes))}</td><td><b>{timeLabel(row.endTime)}</b></td><td>{Math.floor(shiftHours(row.startTime, row.endTime) / 60)} h{shiftHours(row.startTime, row.endTime) % 60 ? ` ${shiftHours(row.startTime, row.endTime) % 60} min` : ''}</td>
                      <td><div className="days">{DAYS.map(([label, day], index) => <span key={`${day}-${index}`} className={row.workingDays?.includes(day) ? 'on' : ''} title={['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][day]}>{label}</span>)}</div></td>
                      <td><button className="btn edit-button" aria-label={`Edit ${row.employeeName}`} disabled={!canEdit || saving} onClick={() => openEditor([row.employeeId])}>{editingId === row.employeeId ? 'Editing' : '✎ Edit'}</button></td>
                    </tr>
                    {editingId === row.employeeId && <tr key={`${row.employeeId}-editor`} className="inline-editor-row"><td colSpan="9"><form className="inline-editor" onSubmit={saveChanges}>
                      <label>Reporting time<input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} /></label>
                      <label>Grace period<select value={form.graceMinutes} onChange={(e) => setForm({ ...form, graceMinutes: e.target.value })}>{[...new Set([Number(form.graceMinutes), 0, 5, 10, 15, 20, 30, 45, 60, 90, 120, 180])].sort((a, b) => a - b).map((minutes) => <option key={minutes} value={minutes}>{minutes} min</option>)}</select></label>
                      <label>End time<input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} /></label>
                      <div className="inline-days"><span>Working days</span><div className="weekday-options">{DAYS.map(([label, day], index) => <button type="button" key={`${day}-${index}`} className={form.workingDays.includes(day) ? 'on' : ''} aria-pressed={form.workingDays.includes(day)} onClick={() => setForm({ ...form, workingDays: form.workingDays.includes(day) ? form.workingDays.filter((value) => value !== day) : [...form.workingDays, day] })}>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day]}</button>)}</div></div>
                      <div className="inline-metrics"><span>Marked late after<b>{timeLabel(addMinutes(form.startTime, form.graceMinutes))}</b></span><span>Shift<b>{Math.floor(shiftHours(form.startTime, form.endTime) / 60)} h{shiftHours(form.startTime, form.endTime) % 60 ? ` ${shiftHours(form.startTime, form.endTime) % 60} min` : ''}</b></span></div>
                      <div className="inline-applies"><span>Applies from</span><label><input type="radio" name={`effective-${row.employeeId}`} checked={useTomorrow} onChange={() => { setUseTomorrow(true); setEffectiveFrom(addDaysToDate(organizationDate || today())) }} />Tomorrow, {new Date(`${addDaysToDate(organizationDate || today())}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</label><label><input type="radio" name={`effective-${row.employeeId}`} checked={!useTomorrow} onChange={() => setUseTomorrow(false)} />From <input aria-label="Custom effective date" type="date" value={effectiveFrom} onChange={(e) => { setUseTomorrow(false); setEffectiveFrom(e.target.value) }} /></label><label className="notify-employee"><input type="checkbox" checked disabled />Tell {row.employeeName.split(' ')[0]} on the app</label></div>
                      {saveError && <div className="inline-error" role="alert">{saveError}</div>}
                      <div className="inline-actions"><button type="submit" className="btn pri" disabled={saving || loading || loadedForDate !== effectiveFrom || form.workingDays.length === 0}>{saving ? 'Saving…' : 'Save'}</button><button type="button" className="btn" disabled={saving} onClick={() => { setEditingId(''); setSaveError('') }}>Cancel</button></div>
                    </form></td></tr>}
                  </Fragment>)}
                </tbody>
              </table>
            </div>
          </section>

          <div className="timing-lower">
            <section className="panel glance"><div className="panel-heading"><h3>Day at a glance</h3><label>Effective date <input type="date" value={effectiveFrom} onChange={(e) => { setEffectiveFrom(e.target.value); setCheckResult(null) }} /></label></div>
              {loading ? <p className="muted">Loading schedules…</p> : timings.slice(0, 18).map((row) => {
                const begin = Number(row.startTime.slice(0, 2)) * 60 + Number(row.startTime.slice(3)), end = begin + shiftHours(row.startTime, row.endTime)
                const left = Math.max(0, Math.min(100, ((begin - 360) / 900) * 100)), width = Math.max(4, Math.min(100 - left, ((end - begin) / 900) * 100)), grace = Math.min(width, Number(row.graceMinutes) / 900 * 100)
                return <div className="gr" key={row.employeeId}><span className="chart-name"><b className="mini-avatar">{row.employeeName.slice(0, 1)}</b>{row.employeeName}</span><div className="gt"><i className="gg" style={{ left: `${left}%`, width: `${grace}%` }} /><div className="gs" style={{ left: `${left}%`, width: `${width}%` }}>{timeLabel(row.startTime)} – {timeLabel(row.endTime)}</div></div></div>
              })}
              {!loading && !timings.length && <p className="muted">No employee schedules are available for this date.</p>}
              <div className="gax"><span></span><div><span>6 am</span><span>9 am</span><span>12 pm</span><span>3 pm</span><span>6 pm</span><span>9 pm</span></div></div><div className="lg2"><span><i style={{ background: 'var(--primary)' }} />Working hours</span><span><i style={{ background: 'var(--gold)' }} />Grace period</span></div>
            </section>
            <section className="panel checker"><div className="panel-heading"><h3>Check how a day will be marked</h3><label>Date <input aria-label="Checker date" type="date" value={effectiveFrom} onChange={(e) => { setEffectiveFrom(e.target.value); setCheckResult(null) }} /></label></div>
              <form onSubmit={runCheck}>
                <div className="checker-fields"><label>Person<select value={checkerEmployee} onChange={(e) => { setCheckerEmployee(e.target.value); setCheckResult(null) }}>{timings.map((row) => <option key={row.employeeId} value={row.employeeId}>{row.employeeName}</option>)}</select></label><label>Check-in<input type="time" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></label><label>Check-out<input type="time" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></label></div>
                <p className="muted">{checker ? `${checker.employeeName} · ${timeLabel(checker.startTime)} – ${timeLabel(checker.endTime)} · ${checker.graceMinutes} min grace · ${checker.roleName}${offices.length ? '' : ''}` : 'Select an employee schedule.'}</p>
                <button className="btn primary" disabled={checking || !checker}>{checking ? 'Checking…' : 'Check this day'}</button>
              </form>
              {checkError && <div className="res late" role="alert">{checkError}</div>}
              {checkResult && <>
                {!checkResult.active ? <div className="res warn">This date is not a working day{checkResult.holiday ? ' (holiday)' : checkResult.leave ? ' (approved leave)' : ''}.</div> : null}
                {checkResult.active && checkIn && <div className={`res ${checkResult.late ? 'late' : 'ok'}`}>{checkResult.late ? `Late by ${checkResult.lateMinutes} min — grace ends ${timeLabel(checker?.startTime && addMinutes(checker.startTime, checker.graceMinutes))}` : 'On time within the grace period.'}</div>}
                {checkResult.active && checkOut && <div className={`res ${checkResult.earlyLeave ? 'late' : 'ok'}`}>{checkResult.earlyLeave ? `Early leave by ${checkResult.earlyLeaveMinutes} min — shift ends ${timeLabel(checker?.endTime)}` : 'Checkout is at or after shift end.'}</div>}
              </>}
            </section>
          </div>

          <section className="panel history"><h3>Change history</h3>{historyLoading ? <p className="muted">Loading audit history…</p> : !history.length ? <p className="muted">No timing changes have been recorded.</p> : history.map((entry) => <div className="hi" key={entry.id}><span className="bi">◷</span><div><b>{entry.changes?.actorName || 'Administrator'}</b> changed <b>{entry.changes?.employeeName || 'an employee'}</b> · {describeChanges(entry.changes)}<small>{formatDateTime(entry.createdAt)} · applies from {entry.changes?.effectiveFrom || '—'}</small></div></div>)}</section>
          <div className="v4bar"><span>All changes saved</span><div className="spacer" /><button className="btn sm" type="button" disabled>Discard</button><button className="btn pri sm" type="button" disabled>Save changes</button></div>
    </div>
  )

  const modal = editOpen && <div className="timing-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget && !saving) setEditOpen(false) }}><section className="timing-modal" role="dialog" aria-modal="true" aria-labelledby="timing-edit-title"><header><div><h2 id="timing-edit-title">Update {editIds.length} people</h2><p>Changes apply from the selected effective date.</p></div><button className="btn" aria-label="Close" disabled={saving} onClick={() => setEditOpen(false)}>×</button></header>
        <form onSubmit={saveChanges}><div className="modal-content"><label className="modal-date">Effective from<input required type="date" value={effectiveFrom} onChange={(e) => { setEffectiveFrom(e.target.value); setCheckResult(null) }} /></label>
          {['startTime', 'endTime', 'graceMinutes', 'workingDays'].map((name) => <fieldset className="timing-field" key={name}><label className="field-select"><input type="checkbox" checked={checkedFields.includes(name)} onChange={() => toggleField(name)} disabled={editIds.length === 1} /><b>{({ startTime: 'Reporting time', endTime: 'End time', graceMinutes: 'Grace period', workingDays: 'Working days' })[name]}</b></label>
            {name === 'startTime' && <input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />}
            {name === 'endTime' && <input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />}
            {name === 'graceMinutes' && <div className="grace-input"><input type="number" min="0" max="180" value={form.graceMinutes} onChange={(e) => setForm({ ...form, graceMinutes: e.target.value })} /><span>minutes (0–180)</span></div>}
            {name === 'workingDays' && <div className="weekday-options">{DAYS.map(([label, day], index) => <button type="button" key={`${day}-${index}`} className={form.workingDays.includes(day) ? 'on' : ''} onClick={() => setForm({ ...form, workingDays: form.workingDays.includes(day) ? form.workingDays.filter((value) => value !== day) : [...form.workingDays, day] })}>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day]}</button>)}</div>}
          </fieldset>)}
          {editIds.length > 1 && <p className="bulk-note">For a bulk update, only checked fields will change. All other schedule values stay individual to each person.</p>}
          <p className="bulk-note">An end time earlier than the reporting time is treated as an overnight shift ending the next day.</p>
          {saveError && <div className="load-error" role="alert">{saveError}</div>}
        </div><footer><button type="button" className="btn" disabled={saving} onClick={() => setEditOpen(false)}>Cancel</button><button type="submit" className="btn primary" disabled={saving || loading || loadedForDate !== effectiveFrom || !checkedFields.length}>{saving ? 'Saving…' : 'Save changes'}</button></footer></form></section></div>

  if (shell) return <>{content}{modal}</>

  return (
    <div className="native-document native-shared" data-native-screen="settings-timings">
      <aside className="side">
        <div className="brand"><img className="v11lock" src="/assets/89cf749235ef1a9bbc.png" alt="Clear Energy · Grid" /></div>
        <nav className="nav" aria-label="Grid menu">
          {NAV_ITEMS.map(([label, module, icon, badge]) => <a key={module} href="#" data-v4={module} title={`Opens the ${label} tab`} onClick={(event) => { event.preventDefault(); navigate?.(module) }}><NavIcon>{icon}</NavIcon>{label}{badge === 'new' ? <span className="nw">NEW</span> : badge ? <span className="cnt">{badge}</span> : null}</a>)}
          <h6>Admin</h6>
          {ADMIN_ITEMS.map(([label, module, icon, badge]) => <a key={module} href="#" data-v4={module} className={module === 'reporting-timings:timings' ? 'on' : ''} title={`Opens ${label}`} onClick={(event) => { event.preventDefault(); navigate?.(module) }}><NavIcon>{icon}</NavIcon>{label}{badge && <span className="nw">NEW</span>}</a>)}
        </nav>
        <div className="side-foot"><div className="av">{(user?.fullName || 'A').slice(0, 1).toUpperCase()}</div><div><strong>{user?.fullName || 'Administrator'}</strong><small>{user?.roleCode || 'Admin'} · Clear Energy</small></div></div>
      </aside>
      <main className="main">
        <header className="top"><div className="crumb">Workspace › <b>Settings</b></div><div className="gsearch"><span>⌕</span>Search tasks, leads, people...</div><div className="me"><span aria-hidden="true" style={{ color: 'var(--terracotta)', fontSize: 17 }}>♧</span><span className="av">{(user?.fullName || 'A').slice(0, 1).toUpperCase()}</span><div><b>{user?.fullName || 'Administrator'}</b><small>{user?.roleCode || 'Admin'}</small></div></div></header>
        {content}
      </main>
      {modal}
    </div>
  )
}

function NavIcon({ children }) {
  return <span className="nav-icon" aria-hidden="true">{children}</span>
}

function addMinutes(time, value) {
  if (!time) return ''
  const total = (Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + Number(value || 0)) % 1440
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}
function describeChanges(change = {}) {
  const oldValues = change.oldValues || {}, newValues = change.newValues || {}, names = { startTime: 'reporting time', endTime: 'end time', graceMinutes: 'grace', workingDays: 'working days' }
  return (change.changedFields || []).map((key) => `${names[key] || key} ${formatValue(key, oldValues[key])} → ${formatValue(key, newValues[key])}`).join(' · ') || 'schedule updated'
}
function formatValue(key, value) {
  if (key === 'startTime' || key === 'endTime') return timeLabel(value)
  if (key === 'graceMinutes') return `${value} min`
  if (key === 'workingDays') return (value || []).map((day) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day]).join(', ')
  return String(value ?? '—')
}
