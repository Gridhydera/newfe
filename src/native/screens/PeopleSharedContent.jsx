import peopleData from '../lib/peopleData.cjs'

export function PeopleLeavesContent({ people, ui }) {
  const employees = new Map((people?.employees || []).map((employee) => [String(employee.id), employee]))
  const leaves = (people?.leaveRequests || []).filter((leave) => employees.has(String(leave.employeeId)))
  const today = people?.todayDate || ''
  const approved = (leave) => ['approved', 're-approved'].includes(String(leave.status || '').toLowerCase())
  const groups = [
    ['Out today', leaves.filter((leave) => approved(leave) && leave.fromDate <= today && leave.toDate >= today)],
    ['Upcoming · approved and pending', leaves.filter((leave) => leave.fromDate > today && ['approved','re-approved','pending','submitted'].includes(String(leave.status || '').toLowerCase()))],
  ]
  return <div className="v4grid2">{groups.map(([label, rows]) => <section className="v4card" key={label}><div className="v4ch"><h3>{label} · {rows.length}</h3></div>{people?.loading && !people.employees.length ? <p className="muted">Loading leave records…</p> : rows.length ? rows.map((leave) => <div className="v4wk" key={leave.id}><b>{employees.get(String(leave.employeeId))?.fullName}</b><span> · {leave.leaveTypeName || 'Leave'} · {leave.fromDate} – {leave.toDate}</span><small>{leave.status}</small></div>) : <p className="muted">No leave requests in this view.</p>}</section>)}<section className="v4card"><div className="v4ch"><h3>Leave requests · {leaves.length}</h3><a href="/leave" onClick={(event) => { event.preventDefault(); ui.peopleOpenLeaveRequests() }}>Leave requests →</a></div>{!leaves.length && <p className="muted">No leave requests.</p>}{leaves.map((leave) => <div className="v4wk" key={leave.id}><b>{employees.get(String(leave.employeeId))?.fullName}</b><span> · {leave.fromDate} – {leave.toDate} · {leave.status}</span></div>)}</section></div>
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
