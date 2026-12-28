const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

async function loadFollowUpHelpers() {
  const filePath = path.join(__dirname, '..', 'src', 'native', 'lib', 'followUpHelpers.js')
  return import(pathToFileURL(filePath).href)
}

test('buildFollowUpReminderPayload builds task or lead reminder payload and rejects missing owner', async () => {
  const { buildFollowUpReminderPayload } = await loadFollowUpHelpers()
  const taskPayload = buildFollowUpReminderPayload({
    task: { id: 'tsk-1', ownerId: 'emp-1' },
    lead: { id: 'lead-1', companyName: 'Acme Boilers', ownerId: 'emp-1' },
    dueDate: '2026-12-25',
  })
  assert.deepEqual(taskPayload, {
    entityType: 'tasks',
    entityId: 'tsk-1',
    recipientIds: ['emp-1'],
    channels: ['App'],
    message: 'Follow up with Acme Boilers (due 2026-12-25).',
    scheduleType: 'now',
  })

  const scheduledPayload = buildFollowUpReminderPayload({
    task: { id: 'scheduled-lead-2' },
    lead: { id: 'lead-2', companyName: 'Beta Mills', ownerId: 'emp-2' },
    dueDate: '2026-12-26',
  })
  assert.equal(scheduledPayload.entityType, 'leads')
  assert.equal(scheduledPayload.entityId, 'lead-2')

  assert.throws(() => buildFollowUpReminderPayload({
    task: { id: 'tsk-3' },
    lead: { id: 'lead-3', companyName: 'No Owner Co' },
  }), /Assign an owner/)
})

test('resolveFollowUpActivityCounts extracts comment and reminder counts with live increment', async () => {
  const { resolveFollowUpActivityCounts } = await loadFollowUpHelpers()
  const counts = resolveFollowUpActivityCounts({ commentCount: 3, reminderCount: 1 }, {}, 2)
  assert.deepEqual(counts, { comments: 3, reminders: 3 })
})

test('buildFollowUpRuleUpdates detects changed stage cadences and rejects invalid days', async () => {
  const { buildFollowUpRuleUpdates } = await loadFollowUpHelpers()
  const stages = [
    { id: 'stg-new', name: 'New', followUpDays: 2 },
    { id: 'stg-qual', name: 'Qualified', followUpDays: 7 },
  ]
  const followUps = [{ id: 'fur-1', stageId: 'stg-new', intervalDays: 2, version: 3 }]
  const updates = buildFollowUpRuleUpdates({
    stages,
    followUps,
    values: { 'priority-816': '4', 'priority-824': '7' },
    effectiveFrom: '2026-12-25',
  })
  assert.deepEqual(updates, [
    { stageId: 'stg-new', stageName: 'New', intervalDays: 4, effectiveFrom: '2026-12-25', version: 3 },
  ])

  assert.throws(() => buildFollowUpRuleUpdates({
    stages,
    followUps,
    values: { 'priority-816': '-2' },
    effectiveFrom: '2026-12-25',
  }), /non-negative whole number/)
})

test('M11 frontend integrations wire overdueOnly=false, reminders, counts, and follow-up rule saves', () => {
  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  const leadMgmtSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useLeadManagement.js'), 'utf8')
  const priorityMgmtSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'usePriorityManagement.js'), 'utf8')
  const priorityRowsSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'priority', 'rows.jsx'), 'utf8')

  assert.match(leadMgmtSrc, /\/follow-ups\?overdueOnly=false&page=\$\{page\}&pageSize=200/)
  assert.match(uiSrc, /buildFollowUpReminderPayload/)
  assert.match(uiSrc, /resolveFollowUpActivityCounts/)
  assert.match(uiSrc, /FOLLOW_UP_CADENCE_KEYS/)
  assert.match(priorityMgmtSrc, /\/follow-up-rules\/\$\{encodeURIComponent\(update\.stageId\)\}/)
  assert.match(priorityRowsSrc, /follow-up cadence days/)
})

test('TD-09 Today and Follow-ups resolve owner consistently from lead.ownerId without falling back to task.ownerId', () => {
  const { makeTodayValues } = require('../src/native/lib/todayModuleData.cjs')
  const values = makeTodayValues({
    date: '2026-12-28',
    employees: [{ id: 'emp-1', userId: 'u-1', fullName: 'Gaurav' }],
    pipelineByStage: [{ id: 'st-new', name: 'New' }],
    dueFollowups: [
      { id: 'l-1', companyName: 'qwedqwe', ownerId: 'u-admin', ownerName: 'Grid Administrator', stageId: 'st-new', followUpDate: '2026-12-25' },
      { id: 'l-2', companyName: 'Unassigned Co', ownerId: null, ownerName: 'Grid Administrator', stageId: 'st-new', followUpDate: '2026-12-26' },
      { id: 'l-3', companyName: 'Trst', ownerId: 'u-1', stageId: 'st-new', followUpDate: '2026-12-27' },
    ],
    dueTasks: [
      { id: 't-1', title: 'Assign an owner · Unassigned Co', ownerId: 'u-admin', ownerName: 'Grid Administrator', assigneeIds: ['u-admin'], assigneeNames: ['Grid Administrator'], dueDate: '2026-12-25' },
    ],
  }, { fullName: 'QA' }, false, '')
  assert.equal(values['today-487'], 'Grid Administrator · New · ')
  assert.equal(values['today-489'], 'follow-up overdue since 25 Dec')
  assert.equal(values['today-499'], 'Unassigned · New · follow-up overdue since 26 Dec')
  assert.equal(values['today-508'], 'Gaurav · New · ')
  assert.equal(values['today-510'], 'follow-up overdue since 27 Dec')
  assert.match(values['today-426'], /^Grid Administrator · due /)

  const uiSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'hooks', 'useScreenUI.jsx'), 'utf8')
  assert.doesNotMatch(uiSrc, /row\.id === \(lead\.ownerId \|\| task\.ownerId\)/)
  assert.match(uiSrc, /lead\.ownerId \? \(lead\.ownerName \|\| employees\.find\(\(row\) => row\.id === lead\.ownerId \|\| row\.userId === lead\.ownerId\)\?\.fullName \|\| 'Unassigned'\) : 'Unassigned'/)
})

test('TD-10 Today follow-up rows populate all 11 slots with exact JSX keys and never overwrite Log follow-up buttons', () => {
  const { makeTodayValues } = require('../src/native/lib/todayModuleData.cjs')
  const todayData = require('../src/native/screens/today/data.json')
  const leads = Array.from({ length: 11 }, (_, i) => ({
    id: `l-${i}`,
    companyName: `Lead ${i}`,
    ownerId: i % 2 === 0 ? null : 'emp-1',
    stageId: i === 5 ? 'missing-stage' : 'st-new',
    contactName: i === 0 ? 'Rakesh' : '',
    followUpDate: i === 3 ? '2026-12-28' : i === 4 ? '2026-12-29' : '2026-12-25',
  }))
  const values = makeTodayValues({
    date: '2026-12-28',
    employees: [{ id: 'emp-1', fullName: 'Gaurav' }],
    pipelineByStage: [{ id: 'st-new', name: 'New' }],
    dueFollowups: leads,
  }, { fullName: 'QA' }, false, '')

  const slots = todayData.divItem5.filter((row) => row[0] !== 0)
  assert.equal(slots.length, 11)
  slots.forEach((row) => {
    const [variant, base] = row
    const titleKey = `today-${base + 4}`
    const detailKey = `today-${base + 6}`
    const btnKey = `today-${base + (variant === 1 ? 10 : 7)}`
    const btnTextKey = `today-${base + (variant === 1 ? 11 : 8)}`
    assert.ok(values[titleKey], `missing title for ${titleKey}`)
    assert.ok(values[detailKey], `missing detail for ${detailKey}`)
    assert.equal(values[btnKey], undefined, `must not overwrite button container ${btnKey}`)
    assert.equal(values[btnTextKey], undefined, `must not overwrite button label ${btnTextKey}`)
    if (variant === 1) {
      assert.ok(values[`today-${base + 8}`], `missing date for today-${base + 8}`)
    } else {
      assert.match(values[detailKey], /follow-up (overdue since|due today|due|date not set)/)
    }
  })
  // Slot 0 includes contact suffix when present; slots sorted by followUpDate ascending; unassigned & missing stage are explicit
  assert.equal(values['today-487'], 'Unassigned · New · ')
  assert.equal(values['today-489'], 'follow-up overdue since 25 Dec')
  assert.equal(values['today-490'], ' · Rakesh')
  assert.equal(values['today-499'], 'Gaurav · New · follow-up overdue since 25 Dec')
  assert.equal(values['today-586'], 'Gaurav · New · ')
  assert.equal(values['today-588'], 'follow-up due today (28 Dec)')
  assert.equal(values['today-598'], 'Unassigned · New · follow-up due 29 Dec')
  assert.ok(Object.values(values).some((v) => String(v).includes('Stage unset')))

  const missingDateValues = makeTodayValues({
    date: '2026-12-28',
    employees: [],
    pipelineByStage: [{ id: 'st-new', name: 'New' }],
    dueFollowups: [{ id: 'l-x', companyName: 'No Date Co', ownerId: null, stageId: 'st-new', followUpDate: '' }],
  }, { fullName: 'QA' }, false, '')
  assert.equal(missingDateValues['today-487'], 'Unassigned · New · ')
  assert.equal(missingDateValues['today-489'], 'follow-up date not set')
})

test('TD-11 Follow-ups table renders semantic thead headings and responsive sticky actions wrapper in both shell and standalone views', () => {
  const screenSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'LeadFollowupsScreen.jsx'), 'utf8')
  const viewSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'lead-followups', 'View.jsx'), 'utf8')
  const rowsSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'screens', 'lead-followups', 'rows.jsx'), 'utf8')
  const cssSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'native', 'shared.css'), 'utf8')

  assert.match(screenSrc, /fu-table-wrap/)
  assert.match(screenSrc, /<thead>[\s\S]*renderTableRow3\[0\]/)
  assert.match(screenSrc, /data\.tableRow3\.slice\(1\)/)
  assert.match(viewSrc, /fu-table-wrap/)
  assert.match(viewSrc, /<thead>[\s\S]*renderTableRow8\[0\]/)
  assert.match(viewSrc, /data\.tableRow8\.slice\(1\)/)
  assert.equal((rowsSrc.match(/>Actions<\/th>/g) || []).length, 2)
  assert.match(cssSrc, /\.fu-table-wrap\s+\.at\s+th:last-child/)
  assert.match(cssSrc, /position:sticky;right:0/)
})
