export const FOLLOW_UP_CADENCE_KEYS = {
  'priority-816': 'New',
  'priority-820': 'Contacted',
  'priority-824': 'Qualified',
  'priority-828': 'Site Survey',
  'priority-832': 'Proposal Sent',
  'priority-836': 'Negotiation',
  'priority-840': 'On Hold',
}

export function buildFollowUpReminderPayload({ task, lead, dueDate }) {
  const isPersistedTask = Boolean(task?.id && !String(task.id).startsWith('scheduled-'))
  const entityType = isPersistedTask ? 'tasks' : 'leads'
  const entityId = isPersistedTask ? task.id : lead?.id
  const recipientId = lead?.ownerId || task?.ownerId || (Array.isArray(task?.assigneeIds) ? task.assigneeIds[0] : '')
  if (!entityId) throw new Error('Follow-up record ID is unavailable.')
  if (!recipientId) throw new Error('Assign an owner before sending a reminder.')
  const company = lead?.companyName || 'this lead'
  return {
    entityType,
    entityId,
    recipientIds: [recipientId],
    channels: ['App'],
    message: dueDate ? `Follow up with ${company} (due ${dueDate}).` : `Follow up with ${company}.`,
    scheduleType: 'now',
  }
}

export function resolveFollowUpActivityCounts(task, lead, extraReminders = 0) {
  const comments = Number(
    task?.commentCount ??
    task?.commentsCount ??
    lead?.commentCount ??
    lead?.commentsCount ??
    (Array.isArray(task?.comments) ? task.comments.length : 0),
  ) || 0
  const reminders = (Number(
    task?.reminderCount ??
    task?.remindersCount ??
    lead?.reminderCount ??
    lead?.remindersCount ??
    (Array.isArray(task?.reminders) ? task.reminders.length : 0),
  ) || 0) + (Number(extraReminders) || 0)
  return { comments, reminders }
}

export function buildFollowUpRuleUpdates({ stages = [], followUps = [], values = {}, effectiveFrom }) {
  const updates = []
  for (const [key, stageName] of Object.entries(FOLLOW_UP_CADENCE_KEYS)) {
    if (values[key] === undefined || values[key] === null || values[key] === '') continue
    const stage = stages.find((row) => String(row.name || row.code || '').toLowerCase() === stageName.toLowerCase())
    if (!stage) continue
    const existing = followUps.find((row) => row.stageId === stage.id)
    const currentDays = existing?.intervalDays ?? stage.followUpDays
    const nextDays = Number(String(values[key]).trim())
    if (!Number.isInteger(nextDays) || nextDays < 0) {
      throw new Error(`${stageName} follow-up cadence must be a non-negative whole number of days.`)
    }
    if (currentDays !== undefined && Number(currentDays) === nextDays) continue
    updates.push({
      stageId: stage.id,
      stageName,
      intervalDays: nextDays,
      effectiveFrom: effectiveFrom || new Date().toISOString().slice(0, 10),
      ...(existing?.version != null ? { version: existing.version } : {}),
    })
  }
  return updates
}
