import peopleData from '../lib/peopleData.cjs'

const key = (value) => String(value ?? '').trim()
const status = (value) => String(value || '').trim().toLowerCase()
const legend = [['hol', 'Holiday'], ['lv', 'Leave'], ['ev', 'Event'], ['ann', 'Work anniversary']]

export default function PeopleOfficeCalendar({ people, month, officeId, onMonth, onOffice }) {
  const calendar = people?.calendarFor?.(month, officeId) || people?.calendar
  const employees = (people?.employees || []).filter((employee) => officeId === 'All' || key(employee.officeId) === key(officeId))
  const employeeById = new Map(employees.map((employee) => [key(employee.id), employee]))
  const allowedOfficeIds = new Set((people?.employees || []).map((employee) => key(employee.officeId)))
  const visibleOfficeIds = new Set(employees.map((employee) => key(employee.officeId)))
  const offices = (people?.offices || []).filter((office) => allowedOfficeIds.has(key(office.id)))
  const timezone = people?.timezone || 'Asia/Kolkata'
  const today = peopleData.todayInTimezone(timezone)
  const [year, monthNumber] = (month || '').split('-').map(Number)
  const shift = (delta) => onMonth(new Date(Date.UTC(year, monthNumber - 1 + delta, 1)).toISOString().slice(0, 7))
  const title = month ? new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month}-01T12:00:00Z`)) : 'Office calendar'
  const loading = !calendar || people?.loading || calendar.loading || !calendar.key.endsWith(`:${month}:${officeId}`)
  const leaves = (calendar?.leaves || []).filter((leave) => employeeById.has(key(leave.employeeId)) && ['approved', 're-approved', 'pending', 'submitted'].includes(status(leave.status)))
  const holidays = (calendar?.holidays || []).filter((holiday) => !holiday.officeIds?.length || holiday.officeIds.some((id) => visibleOfficeIds.has(key(id))))
  const leading = month ? (new Date(`${month}-01T12:00:00Z`).getUTCDay() + 6) % 7 : 0
  const dayCount = month ? new Date(Date.UTC(year, monthNumber, 0)).getUTCDate() : 0
  const positions = Math.ceil((leading + dayCount) / 7) * 7
  const anniversaries = employees.filter((employee) => employee.active !== false && employee.joiningDate && Number(String(employee.joiningDate).slice(0, 4)) < year)
  return <section className="v4card people-office-calendar">
    <div className="office-calendar-toolbar">
      <div className="office-calendar-navigation">
        <button type="button" className="btn sm" aria-label="Previous month" disabled={!month} onClick={() => shift(-1)}>‹</button>
        <h3 aria-live="polite">{title}</h3>
        <button type="button" className="btn sm" aria-label="Next month" disabled={!month} onClick={() => shift(1)}>›</button>
        <button type="button" className="btn sm" onClick={() => onMonth(today.slice(0, 7))}>Today</button>
      </div>
      <div className="office-calendar-legend" aria-label="Calendar legend">{legend.map(([tone, label]) => <span key={tone}><i className={`v4ce ${tone}`} aria-hidden="true" />{label}</span>)}</div>
    </div>
    <div className="office-calendar-options">
      <span className="note">{timezone}</span>
      <div><label>Month <input className="inp" type="month" value={month} onChange={(event) => { if (/^\d{4}-\d{2}$/.test(event.target.value)) onMonth(event.target.value) }} /></label>
        <label>Office <select className="sel" value={officeId} onChange={(event) => onOffice(event.target.value)}><option value="All">All offices</option>{offices.map((office) => <option key={office.id} value={office.id}>{office.name}</option>)}</select></label></div>
    </div>
    <div className="people-background-status" role="status">{calendar?.refreshing ? 'Updating calendar…' : ''}</div>
    {loading ? <p className="muted" role="status">Loading office calendar…</p> : calendar.error && !calendar.days.length ? <div role="alert">{calendar.error} <button type="button" className="btn sm" onClick={() => people.loadCalendar(month, officeId)}>Retry</button></div> : !employees.length ? <p className="muted">No employees are available for this office.</p> : <div className="office-calendar-scroll">
      <div className="v4cal office-calendar-grid" role="grid" aria-label={`${title} office calendar`}>
        <div role="row" className="office-calendar-weekdays">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((weekday) => <div role="columnheader" className="v4cw" key={weekday}>{weekday}</div>)}</div>
        {Array.from({ length: positions / 7 }, (_, week) => <div role="row" className="office-calendar-week" key={week}>{Array.from({ length: 7 }, (_, column) => {
          const number = week * 7 + column - leading + 1
          if (number < 1 || number > dayCount) return <div role="gridcell" className="v4cd x" key={column} />
          const date = `${month}-${String(number).padStart(2, '0')}`
          const dayLeaves = leaves.filter((leave) => String(leave.fromDate).slice(0, 10) <= date && String(leave.toDate).slice(0, 10) >= date)
          const dayHolidays = holidays.filter((holiday) => String(holiday.date).slice(0, 10) === date)
          const dayAnniversaries = anniversaries.filter((employee) => String(employee.joiningDate).slice(5, 10) === date.slice(5, 10))
          return <div role="gridcell" className={`v4cd${date === today ? ' today' : ''}`} aria-label={date} aria-current={date === today ? 'date' : undefined} key={date}>
            <b>{number}</b>
            {dayHolidays.map((holiday) => {
              const label = `${holiday.name || holiday.title || 'Holiday'}${officeId === 'All' && holiday.officeIds?.length ? ` · ${offices.filter((office) => holiday.officeIds.map(key).includes(key(office.id))).map((office) => office.name).join(', ')}` : ''}`
              return <span className="v4ce hol" key={holiday.id} title={label}>{label}</span>
            })}
            {dayLeaves.map((leave) => {
              const pending = ['pending','submitted'].includes(status(leave.status))
              const label = `${employeeById.get(key(leave.employeeId))?.fullName} · ${leave.leaveTypeName || 'Leave'}${leave.halfDay ? ' (half day)' : ''}${pending ? ' · Pending' : ''}`
              return <span className={`v4ce lv${pending ? ' pend' : ''}`} key={leave.id} title={`${label} · ${leave.fromDate} – ${leave.toDate} · ${leave.status}`}>{label}</span>
            })}
            {dayAnniversaries.map((employee) => {
              const years = year - Number(String(employee.joiningDate).slice(0, 4))
              const label = `${employee.fullName} · ${years} ${years === 1 ? 'year' : 'years'}`
              return <span className="v4ce ann" key={employee.id} title={`${label} · Work anniversary`}>{label}</span>
            })}
          </div>
        })}</div>)}
      </div>
    </div>}
  </section>
}
