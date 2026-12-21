import peopleData from '../lib/peopleData.cjs'
import taskData from '../lib/taskManagementData.cjs'

const normalized = (value) => String(value || '').trim().toLowerCase()
const NO_DATA = 'No Data'
const dateLabel = (value) => value ? String(value).slice(0, 10) : '—'

export default function PeopleProfilePage(props) {
  // Keying only the employee body resets tab selection when the person changes.
  return <Profile key={props.employeeId} {...props} />
}
function Profile({ people, employeeId, navigate, edit, roleAction, timingAction, canEdit, canProvisionZoho, onProvisionZoho, canDelete, onDelete, deleteDialog, selectedTab = 'over', onTab }) {
  const tab = ['over','att','leave','tasks','reports','followups'].includes(selectedTab) ? selectedTab : 'over'
  const Tab = onTab
  const employee = people?.detail?.id === employeeId ? people.detail : null
  const data = people?.profileData?.id === employeeId ? people.profileData : null
  if (!employee) return <div className="v4pg"><button className="back" onClick={() => navigate('/people')}>← Back to People</button><p role="status">{people?.error ? people.error : 'Loading employee profile…'}</p></div>
  const entry = peopleData.enrichEmployees({ ...people, employees: [...people.employees.filter((row) => row.id !== employee.id), employee] }).find((row) => row.id === employee.id)
  const contacts = peopleData.resolveContactLinks(employee)
  const currentAttendance = data?.attendance?.find((row) => row.date === data.orgDate)
  const attendance = peopleData.resolveAttendanceDisplay(employee, currentAttendance, people.timezone)
  const tasks = data?.tasks
  const taskState = (task) => taskData.taskStatus(task, data?.taskStatuses || [])
  const openTasks = tasks?.filter((task) => !['completed','done','cancelled','canceled','closed'].includes(taskState(task)))
  const overdue = openTasks?.filter((task) => task.dueDate && task.dueDate.slice(0,10) < data.orgDate)
  const sixMonths = new Date(`${data?.month || people.todayDate.slice(0,7)}-01T12:00:00Z`)
  sixMonths.setUTCMonth(sixMonths.getUTCMonth() - 5)
  const since = sixMonths.toISOString().slice(0,10)
  const recent = (rows, dateField = 'createdAt') => rows?.filter((row) => row[dateField] && String(row[dateField]).slice(0,10) >= since && String(row[dateField]).slice(0,10) <= data.orgDate)
  const owned = data?.leads
  const won = data?.stages ? recent(owned)?.filter((lead) => normalized(data.stages.find((stage) => stage.id === lead.stageId)?.systemStateCode || data.stages.find((stage) => stage.id === lead.stageId)?.name || lead.status) === 'won') : null
  const metric = (label, value, sub) => <div className="v4kp sm static" key={label}><small>{label}</small><b>{value ?? NO_DATA}</b>{sub && <span className="note">{sub}</span>}</div>
  const attendanceMetric = (month) => {
    const rows = data?.attendance?.filter((row) => row.date.startsWith(month))
    if (!rows?.length) return metric(`Attendance · ${month || '—'}`, NO_DATA)
    const work = rows.filter((row) => ['present','late','absent'].includes(normalized(row.status)))
    const present = work.filter((row) => ['present','late'].includes(normalized(row.status))).length
    return metric(`Attendance · ${month}`, work.length ? `${Math.round(present / work.length * 100)} %` : NO_DATA, `${rows.filter((row) => row.status === 'late').length} late · ${rows.filter((row) => row.status === 'absent').length} absent`)
  }
  const table = (headers, rows, empty) => <div className="tw"><table className="at v4tbl"><thead><tr>{headers.map((title) => <th key={title}>{title}</th>)}</tr></thead><tbody>{rows === null || rows === undefined ? <tr><td colSpan={headers.length}>{NO_DATA}</td></tr> : !rows.length ? <tr><td colSpan={headers.length}>{empty}</td></tr> : rows.map((cells, index) => <tr key={index}>{cells.map((cell, col) => <td key={col}>{cell ?? '—'}</td>)}</tr>)}</tbody></table></div>
  const sales = <section className="v4card" id="person-sales"><div className="v4ch"><h3>Sales · last 6 months</h3></div><p className="note">{since} – {data?.orgDate || people.todayDate}</p><div className="v4kp4">{metric('Leads created', NO_DATA, 'Creator attribution is unavailable in the employee profile contract.')}{metric('Proposals', recent(data?.proposals)?.length)}{metric('Won', won?.length, 'Owned leads created in this period with current Won stage')}{metric('Site visits', recent(data?.visits, 'checkInAt')?.length)}</div></section>
  const leadRows = (tab === 'followups' ? owned?.filter((lead) => lead.followUpDate) : owned)?.map((lead) => [<a href={`/lead/${encodeURIComponent(lead.id)}`} onClick={(event) => { event.preventDefault(); navigate(`/lead/${encodeURIComponent(lead.id)}`) }}>{lead.companyName || lead.name || lead.code || lead.id}</a>, data?.stages?.find((stage) => stage.id === lead.stageId)?.name || lead.status, dateLabel(lead.followUpDate)])
  return <div className="v4pg">
    <button className="back" type="button" onClick={() => navigate('/people')}>← Back to People</button>
    <div className="v4prof"><div className="v4ph">
      <span className="avt" title={entry.fullName} style={{ background: entry.avatarColor, width:64, height:64, fontSize:24 }}>{entry.initials}</span>
      <div><h1>{entry.fullName}</h1><div className="sub">{entry.designation} <span className={`role ${entry.role.badgeClass}`}>{entry.role.name}</span> · {entry.office.name} · {entry.baseLocation || '—'}{contacts.email ? <> · {contacts.email}</> : null}</div><div className="sub">{employee.isUserOnly ? <>{employee.active === false ? 'Inactive' : 'Active'} Grid account · no separate employee record linked</> : <>Reports to <b>{entry.managerName}</b> · joined {dateLabel(employee.joiningDate)} · today <span className={`v4att ${attendance.tone}`}>{attendance.label}</span>{attendance.subLabel && ` · ${attendance.subLabel}`}{!employee.userId && <> · <span className="v4att warn">Zoho sign-in not provisioned</span></>}</>}</div></div>
      <div className="v4pa">{[['Call',contacts.telHref],['WhatsApp',contacts.whatsappHref],['Email',contacts.mailtoHref]].map(([label,href]) => href ? <a className="btn" key={label} href={href} target={label === 'WhatsApp' ? '_blank' : undefined} rel="noopener noreferrer">{label}</a> : <button className="btn" disabled key={label}>{label}</button>)}{canProvisionZoho && <button type="button" className="btn pri" onClick={onProvisionZoho}>Enable Zoho sign-in</button>}<button className="btn" disabled={!canEdit || employee.isUserOnly} onClick={edit}>Edit details</button><button className="btn" disabled={!canEdit || employee.isUserOnly} onClick={roleAction}>Role</button><button className="btn" disabled={!canEdit || employee.isUserOnly || !data?.timings?.length} onClick={timingAction}>Reporting timing</button>{canDelete && <button type="button" className="btn native-btn-danger-outline" onClick={onDelete}>Delete</button>}</div>
    </div><nav className="snav">{[['over','Overview'],['att','Attendance'],['leave','Leaves'],['tasks','Tasks']].map(([id,label]) => <a key={id} href="#" className={tab === id ? 'on' : ''} onClick={(event) => { event.preventDefault(); Tab(id) }}>{label}{id !== 'over' ? ` · ${data?.loading ? '…' : ({att:data?.attendance,leave:data?.leaves,tasks})[id]?.length ?? NO_DATA}` : ''}</a>)}</nav></div>
    <div className="v4pb"><div className="people-background-status" role="status">{data?.refreshing ? 'Updating employee records…' : ''}</div>{!data || data.loading ? <p role="status">Loading employee records…</p> : <>
      {Object.keys(data.errors).length > 0 && <p className="note">Some authorized records are unavailable: {Object.keys(data.errors).join(', ')}. <button className="btn sm" onClick={() => people.loadProfileData(employee.id)}>Retry</button></p>}
      {tab === 'att' ? <section className="v4card"><div className="v4ch"><h3>Attendance · {data.previousMonth} to {data.month}</h3></div>{table(['Date','Status','Check in','Check out'], data.attendance?.map((day) => [day.date, peopleData.resolveAttendanceDisplay(employee, day, people.timezone).label, peopleData.formatTimeInTimezone(day.checkInAt, people.timezone) || '—',peopleData.formatTimeInTimezone(day.checkOutAt, people.timezone) || '—']), 'No attendance records.')}</section> : tab === 'leave' ? <section className="v4card"><div className="v4ch"><h3>Leave balances</h3></div>{table(['Type','Entitlement','Used','Remaining'], data.balances?.map((balance) => [data.leaveTypes?.find((type) => type.id === balance.leaveTypeId)?.name || balance.leaveTypeName || balance.leaveTypeId, balance.entitlement,balance.used,balance.remaining]),'No leave balances.')}<h3>Leave requests</h3>{table(['From','To','Days','Status'], data.leaves?.map((leave) => [dateLabel(leave.fromDate),dateLabel(leave.toDate),leave.days,leave.status]),'No leave requests.')}</section> : tab === 'tasks' ? <section className="v4card"><div className="v4ch"><h3>Tasks · {tasks?.length ?? NO_DATA}</h3></div>{table(['Task','Due','Status'], tasks?.map((task) => [<a href={`/task/${encodeURIComponent(task.id)}`} onClick={(event) => { event.preventDefault(); navigate(`/task/${encodeURIComponent(task.id)}`) }}>{task.title || task.name || task.code || task.id}</a>, dateLabel(task.dueDate), data.taskStatuses?.find((status) => status.id === task.statusId)?.name || task.status]),'No tasks assigned.')}</section> : <>
        {tab === 'over' && <div className="v4kp4">{attendanceMetric(data.month)}{attendanceMetric(data.previousMonth)}{metric('Open tasks', openTasks?.length, overdue ? `${overdue.length} overdue` : NO_DATA)}{metric('Leave balance',data.balances?.length ? data.balances.reduce((sum,row) => sum + Number(row.remaining || 0),0) + ' days' : data.balances ? '0 days' : NO_DATA)}</div>}
        {tab !== 'followups' && sales}
        <section className="v4card"><div className="v4ch"><h3>{tab === 'followups' ? 'Follow-ups' : 'Owned leads'} · {leadRows?.length ?? NO_DATA}</h3><button className="v4l" onClick={() => Tab(tab === 'reports' ? 'over' : 'reports')}>Reports →</button><button className="v4l" onClick={() => Tab(tab === 'followups' ? 'over' : 'followups')}>Follow-ups →</button></div>{table(['Lead','Stage','Follow-up'],leadRows,'No leads match this view.')}</section>
      </>}
    </>}</div>
    {deleteDialog || null}
  </div>
}
