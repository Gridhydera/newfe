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
