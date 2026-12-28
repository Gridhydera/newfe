function localDateTime(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(value))
}

function localTime(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(value))
}

function dateLabel(value) {
  if (!value) return '—'
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`)
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', timeZone: 'Asia/Kolkata' }).format(date)
}

function fullDateLabel(value) {
  if (!value) return '—'
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`)
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(date)
}

function employeeName(row) {
  return row?.employee?.fullName || row?.employee?.name || row?.name || 'Team member'
}

const dynamicTextKeys = [
  'today-171','today-175','today-180','today-184','today-191','today-199','today-208','today-240','today-242','today-251','today-252','today-254',
  'today-271','today-272','today-274','today-288','today-289','today-291','today-305','today-306','today-308','today-321','today-322','today-324',
  'today-345','today-346','today-348','today-361','today-362','today-364','today-377','today-378','today-380','today-382','today-395','today-396','today-398',
  'today-407','today-414','today-419','today-424','today-426','today-435','today-437','today-446','today-448','today-457','today-459','today-468','today-470',
  'today-478',
  'today-485','today-487','today-489','today-490',
  'today-497','today-499',
  'today-506','today-508','today-510','today-511',
  'today-518','today-520',
  'today-527','today-529','today-531','today-532',
  'today-539','today-541','today-543','today-544',
  'today-551','today-553',
  'today-560','today-562','today-564','today-565',
  'today-572','today-574','today-576','today-577',
  'today-584','today-586','today-588','today-589',
  'today-596','today-598',
  'today-611','today-612','today-617','today-619','today-621','today-624','today-626','today-628','today-632','today-633','today-638','today-640','today-644','today-645','today-650','today-652',
  'today-656','today-657','today-662','today-664','today-666','today-669','today-671','today-673','today-676','today-678','today-680','today-683','today-685','today-687','today-690','today-692','today-694',
  'today-698','today-699','today-704','today-706','today-708','today-711','today-713','today-715','today-718','today-720','today-722',
  'today-732','today-733','today-738','today-742','today-743','today-747','today-751','today-752','today-757','today-761','today-762','today-767','today-771','today-772','today-777','today-785',
]

function makeTodayValues(data, user, loading, error) {
  const emptyDataValues = Object.fromEntries(dynamicTextKeys.map((key) => [key, '']))
  if (!data) {
    return {
      ...emptyDataValues,
      'today-171': error || (loading ? 'Loading Today data…' : 'Today data is unavailable.'),
      'today-240': error ? 'Today data could not be loaded' : loading ? 'Needs you · loading…' : 'Needs you · 0',
      'today-407': loading ? 'My tasks due · loading…' : 'My tasks due · 0',
      'today-478': loading ? 'Team follow-ups due · loading…' : 'Team follow-ups due · 0',
      'today-605': loading ? 'Team today · loading…' : 'Team today · 0',
    }
  }
  const operations = data.operations || {}
  const attendanceSummary = operations.attendance || {}
  const approvalSummary = operations.approvals || {}
  const dueTasks = data.dueTasks || []
  const myTasks = data.myTasks || []
  const followups = (data.dueFollowups || []).slice().sort((a, b) => String(a.followUpDate || '').localeCompare(String(b.followUpDate || '')))
  const late = data.lateAttendance || []
  const absent = data.absences || []
  const leaveRequests = data.pendingLeaves || []
  const appeals = data.appeals || []
  const itemRequests = data.pendingItemRequests || []
  const inventory = data.inventoryApprovals || []
  const announcements = data.announcements || []
  const inboxCount = leaveRequests.length + appeals.length + late.length + absent.length + itemRequests.length + inventory.length
  const byEmployee = (row) => employeeName(row)
  const resolvePerson = (id) => id ? (data.employees?.find((employee) => employee.id === id || employee.userId === id)?.fullName || '') : ''
  const dueDetail = (task) => {
    const assigned = (Array.isArray(task.assigneeNames) && task.assigneeNames.length ? task.assigneeNames : (task.assigneeIds || []).map((id) => resolvePerson(id))).filter(Boolean).join(', ')
    const priority = data.priorities?.find((item) => item.id === task.priorityId)?.name || task.priorityName || ''
    const taskOwner = assigned || (task.ownerId ? (task.ownerName || resolvePerson(task.ownerId)) : '') || 'Unassigned'
    return [taskOwner, `due ${fullDateLabel(task.dueDate)}`, priority].filter(Boolean).join(' · ')
  }
  const money = (value) => value == null || value === '' ? '—' : `₹${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const itemRequestDetail = (row) => {
    const cat = data.categories?.find((item) => item.id === row.categoryId)?.name
    const sub = data.subcategories?.find((item) => item.id === row.subcategoryId)?.name
    const cost = Number(row.purchaseCost)
    const sell = row.sellingPrice == null || row.sellingPrice === '' ? NaN : Number(row.sellingPrice)
    const markup = Number.isFinite(cost) && cost > 0 && Number.isFinite(sell) ? `markup ${(((sell - cost) / cost) * 100).toFixed(1)}%` : ''
    return [cat && sub ? `${cat} › ${sub}` : cat || sub, `cost ${money(row.purchaseCost)}`, row.sellingPrice == null ? '' : `selling ${money(row.sellingPrice)}`, markup, row.origin === 'quote' ? 'from a quotation' : ''].filter(Boolean).join(' · ')
  }
  const leaveText = (row) => ` requested ${row.days || 1} day${Number(row.days || 1) === 1 ? '' : 's'} of ${data.leaveTypes?.find((item) => item.id === row.leaveTypeId)?.name || 'leave'} · ${dateLabel(row.fromDate)}`
  const values = {
    ...emptyDataValues,
    'today-171': `${new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())}`,
    'today-175': `${(user?.fullName || 'there').split(/\s+/)[0]}.`,
    'today-184': String(inboxCount),
    'today-191': String(myTasks.length),
    'today-199': String(followups.length),
    'today-208': `${attendanceSummary.checkedIn || 0} / ${attendanceSummary.total || 0}`,
    'today-240': `Needs you · ${inboxCount}`,
    'today-242': `${inboxCount} actionable records; cards show a preview. ${leaveRequests.length} leave requests · ${appeals.length} appeals · ${late.length} late check-ins · ${absent.length} not checked in · ${itemRequests.length} item requests · ${inventory.length} inventory approvals`,
    'today-407': `My tasks due · ${myTasks.length}`,
    'today-414': myTasks.length ? myTasks.slice(0, 3).map((task) => task.title || 'Untitled task').join(' · ') : 'No tasks due.',
    'today-419': `Team tasks overdue · ${dueTasks.filter((task) => task.dueDate < data.date).length}`,
    'today-478': `Team follow-ups due · ${followups.length}`,
    'today-605': `Team today · ${(data.attendance || []).length}`,
    'today-613': String(late.length),
    'today-634': String(absent.length),
    'today-646': String(attendanceSummary.onLeave || 0),
    'today-658': '0',
    'today-700': '0',
  }
  leaveRequests.slice(0, 1).forEach((row) => { values['today-251'] = byEmployee({ employee: data.employees?.find((employee) => employee.id === row.employeeId) }); values['today-252'] = leaveText(row); values['today-254'] = row.reason || '' })
  appeals.slice(0, 1).forEach((row) => { values['today-271'] = byEmployee({ employee: data.employees?.find((employee) => employee.id === row.employeeId) }); values['today-272'] = ` appealed a rejected ${data.leaveTypes?.find((item) => item.id === row.leaveTypeId)?.name || 'leave request'}`; values['today-274'] = row.appealReason || row.reason || 'Appeal awaiting review' })
  late.slice(0, 2).forEach((row, index) => {
    const suffix = index ? '305' : '288'
    const idSuffix = index ? '306' : '289'
    const reasonSuffix = index ? '308' : '291'
    const result = row.result || {}
    values[`today-${suffix}`] = byEmployee(row)
    values[`today-${idSuffix}`] = ` checked in late · ${localTime(result.checkInAt)}`
    values[`today-${reasonSuffix}`] = result.lateMinutes == null ? 'Late against the assigned reporting time' : `${result.lateMinutes} min after the assigned reporting time`
  })
  absent.slice(0, 1).forEach((row) => {
    const more = absent.length > 1 ? ` · +${absent.length - 1} more not checked in` : ''
    values['today-321'] = employeeName(row)
    values['today-322'] = ' has not checked in today'
    values['today-324'] = `${row.result?.schedule?.startTime ? `No leave applied · reporting time ${row.result.schedule.startTime}` : 'No leave applied'}${more}`
  })
  itemRequests.slice(0, 2).forEach((row, index) => {
    const nameKey = index ? '361' : '345'
    const descKey = index ? '362' : '346'
    const detailsKey = index ? '364' : '348'
    values[`today-${nameKey}`] = row.submittedByName || row.requesterName || resolvePerson(row.ownerId) || resolvePerson(row.createdBy) || 'Team member'
    values[`today-${descKey}`] = ` submitted a new item · ${row.name}`
    values[`today-${detailsKey}`] = itemRequestDetail(row)
  })
  inventory.slice(0, 2).forEach((row, index) => {
    const nameKey = index ? '395' : '377'
    const descKey = index ? '396' : '378'
    const detailsKey = index ? '398' : '382'
    if (!index) values['today-380'] = data.leadRows?.find((lead) => lead.id === row.leadId)?.companyName || row.leadName || row.leadId || 'Customer request'
    values[`today-${nameKey}`] = data.employees?.find((employee) => employee.id === row.ownerId)?.fullName || 'Requester'
    values[`today-${descKey}`] = index ? ` recorded ${row.code || row.type || 'an inventory approval'}` : ' requests material for '
    values[`today-${detailsKey}`] = (row.lines || []).map((line) => `${line.quantity || ''} × ${data.items?.find((item) => item.id === line.itemId)?.name || line.itemName || 'Item'}`).filter(Boolean).join(', ') || row.reason || row.status || 'Pending inventory approval'
  })
  dueTasks.filter((task) => task.dueDate < data.date).slice().sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate))).slice(0, 5).forEach((task, index) => {
    const titleKeys = ['424', '435', '446', '457', '468']
    const detailKeys = ['426', '437', '448', '459', '470']
    values[`today-${titleKeys[index]}`] = task.title || 'Untitled task'
    values[`today-${detailKeys[index]}`] = dueDetail(task)
  })
  const FOLLOWUP_SLOTS = [
    { titleKey: 'today-485', detailKey: 'today-487', dateKey: 'today-489', suffixKey: 'today-490' },
    { titleKey: 'today-497', detailKey: 'today-499', dateKey: null, suffixKey: null },
    { titleKey: 'today-506', detailKey: 'today-508', dateKey: 'today-510', suffixKey: 'today-511' },
    { titleKey: 'today-518', detailKey: 'today-520', dateKey: null, suffixKey: null },
    { titleKey: 'today-527', detailKey: 'today-529', dateKey: 'today-531', suffixKey: 'today-532' },
    { titleKey: 'today-539', detailKey: 'today-541', dateKey: 'today-543', suffixKey: 'today-544' },
    { titleKey: 'today-551', detailKey: 'today-553', dateKey: null, suffixKey: null },
    { titleKey: 'today-560', detailKey: 'today-562', dateKey: 'today-564', suffixKey: 'today-565' },
    { titleKey: 'today-572', detailKey: 'today-574', dateKey: 'today-576', suffixKey: 'today-577' },
    { titleKey: 'today-584', detailKey: 'today-586', dateKey: 'today-588', suffixKey: 'today-589' },
    { titleKey: 'today-596', detailKey: 'today-598', dateKey: null, suffixKey: null },
  ]
  followups.slice(0, FOLLOWUP_SLOTS.length).forEach((lead, index) => {
    const slot = FOLLOWUP_SLOTS[index]
    const owner = lead.ownerId ? (lead.ownerName || resolvePerson(lead.ownerId) || 'Unassigned') : 'Unassigned'
    const stage = data.pipelineByStage?.find((item) => item.id === lead.stageId)?.name || lead.stageName || 'Stage unset'
    const dueIso = lead.followUpDate ? String(lead.followUpDate).slice(0, 10) : ''
    const todayIso = data.date ? String(data.date).slice(0, 10) : ''
    const dateText = !dueIso
      ? 'follow-up date not set'
      : todayIso && dueIso < todayIso
        ? `follow-up overdue since ${dateLabel(dueIso)}`
        : todayIso && dueIso === todayIso
          ? `follow-up due today (${dateLabel(dueIso)})`
          : `follow-up due ${dateLabel(dueIso)}`
    const contactText = String(lead.contactName || '').trim()
    values[slot.titleKey] = lead.companyName || lead.name || lead.code || 'Lead'
    if (slot.dateKey) {
      values[slot.detailKey] = `${owner} · ${stage} · `
      values[slot.dateKey] = dateText
      if (slot.suffixKey) values[slot.suffixKey] = contactText ? ` · ${contactText}` : ''
    } else {
      values[slot.detailKey] = [owner, stage, dateText, contactText].filter(Boolean).join(' · ')
    }
  })
  const attendanceRows = data.attendance || []
  const upcoming = [
    ...(data.upcomingLeaves || []).map((row) => ({ kind: 'leave', date: row.fromDate, text: `${row.employee} · ${row.leaveType} · ${row.days} day${Number(row.days) === 1 ? '' : 's'}` })),
    ...(data.upcomingAnnouncements || []).map((row) => ({ kind: 'announcement', date: row.scheduledAt || row.publishAt || row.createdAt, text: `Announcement · ${row.title || row.name || 'Scheduled announcement'}` })),
    ...(data.upcomingHolidays || []).map((row) => ({ kind: 'holiday', date: row.date, text: `${row.name || row.title || 'Holiday'} · office closed` })),
  ].sort((a, b) => String(a.date || '').localeCompare(String(b.date || ''))).slice(0, 5)
  const upcomingSlots = [
    ['732', '733', '738'], ['742', '743', '747'], ['751', '752', '757'], ['761', '762', '767'], ['771', '772', '777'],
  ]
  upcoming.forEach((row, index) => {
    const [dayKey, monthKey, textKey] = upcomingSlots[index]
    const date = row.date ? new Date(`${String(row.date).slice(0, 10)}T12:00:00`) : null
    values[`today-${dayKey}`] = date ? new Intl.DateTimeFormat('en-IN', { day: '2-digit', timeZone: 'Asia/Kolkata' }).format(date) : ''
    values[`today-${monthKey}`] = date ? new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'Asia/Kolkata' }).format(date) : ''
    values[`today-${textKey}`] = ` ${row.text}`
  })
  const currentUserAttendance = attendanceRows.find((row) => row.employee?.id === user?.employeeId)
  if (currentUserAttendance) {
    const result = currentUserAttendance.result || {}
    const officeName = currentUserAttendance.employee?.officeName || data.offices?.find((office) => office.id === currentUserAttendance.employee?.officeId)?.name || ''
    values['today-180'] = result.checkInAt
      ? `Checked in ${localTime(result.checkInAt)} · ${result.status === 'late' ? `late by ${result.lateMinutes || 0} min` : 'on time'} · ${result.checkOutAt ? 'off duty' : 'on duty'}${officeName ? ` · ${officeName}` : ''}`
      : `No office check-in recorded today${result.status === 'leave' ? ' · on leave' : ''}`
  } else values['today-180'] = 'Office attendance is not linked to this account.'
  const fieldEmployeeIds = new Set((data.activeVisits || []).map((visit) => visit.employeeId))
  const fieldRows = attendanceRows.filter((row) => fieldEmployeeIds.has(row.employee?.id))
  const officeRows = attendanceRows.filter((row) => row.result?.checkInAt && !row.result?.checkOutAt && ['present','late'].includes(row.result?.status) && !fieldEmployeeIds.has(row.employee?.id))
  values['today-658'] = String(fieldRows.length)
  values['today-700'] = String(officeRows.length)
  const populatePeople = (rows, slots) => rows.slice(0, slots.length).forEach((row, index) => {
    const [initialsKey, nameKey, timeKey] = slots[index]
    const name = employeeName(row)
    if (initialsKey) values[`today-${initialsKey}`] = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    if (nameKey) values[`today-${nameKey}`] = name.split(/\s+/)[0]
    if (timeKey) values[`today-${timeKey}`] = localTime(row.result?.checkInAt)
  })
  populatePeople(late, [['617', '619', '621'], ['624', '626', '628']])
  populatePeople(absent, [['638', '640', '']])
  populatePeople(attendanceRows.filter((row) => row.result?.status === 'leave'), [['650', '652', '']])
  populatePeople(fieldRows, [['662', '664', '666'], ['669', '671', '673'], ['676', '678', '680'], ['683', '685', '687'], ['690', '692', '694']])
  populatePeople(officeRows, [['704', '706', '708'], ['711', '713', '715'], ['718', '720', '722']])
  values['today-611'] = 'Late'
  values['today-632'] = 'Not checked in'
  values['today-644'] = 'On leave'
  values['today-656'] = 'In the field'
  values['today-698'] = 'In office'
  values['today-785'] = announcements.length ? announcements.slice(0, 3).map((row) => row.title || row.name || 'Published announcement').join(' · ') : 'No announcements.'
  return values
}

module.exports = { makeTodayValues, localDateTime, localTime, dateLabel, fullDateLabel }
