import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { invalidateApiCache } from '../../lib/apiCache'
import { useMutationEpoch } from '../../lib/mutationSync'
import fieldActivityData from '../lib/fieldActivityData.cjs'

const { listFromResponse } = fieldActivityData
const unwrap = (response) => response?.data ?? response

async function loadAll(path) {
  const rows = []
  let page = 1, total = 0
  do {
    const response = await apiRequest(`${path}${path.includes('?') ? '&' : '?'}page=${page}&pageSize=200`)
    const pageRows = listFromResponse(response)
    rows.push(...pageRows)
    total = Number(response?.meta?.total ?? response?.data?.meta?.total ?? rows.length)
    page += 1
    if (!pageRows.length) break
  } while (rows.length < total)
  return rows
}

export function useTaskManagement(screen, taskId, actorId, onMutate, actorKey = '') {
  const enabled = screen === 'task-filters' || screen === 'reminders-comments' || (screen.startsWith('tasks-') && screen !== 'tasks-trash')
  const needTasks = enabled && screen !== 'tasks-new'
  const needEngagement = ['task-filters', 'tasks-list', 'tasks-detail', 'tasks-edit', 'reminders-comments'].includes(screen)
  const [tasks, Tasks] = useState([])
  const [deletedTasks, DeletedTasks] = useState([])
  const [employees, Employees] = useState([])
  const [priorities, Priorities] = useState([])
  const [statuses, Statuses] = useState([])
  const [leads, Leads] = useState([])
  const [comments, Comments] = useState([])
  const [reminders, Reminders] = useState([])
  const [detail, Detail] = useState(null)
  const [loading, Loading] = useState(enabled)
  const [error, ErrorMessage] = useState('')
  const loadedCoreRef = useRef('')
  const loadedTasksRef = useRef('')
  const loadedEngagementRef = useRef('')
  const reqSeqRef = useRef(0)
  const tasksRef = useRef([])

  const coreMutationEpoch = useMutationEpoch(['/tasks', '/trash', '/employees', '/masters/task', '/leads'])
  const engagementMutationEpoch = useMutationEpoch(['/comments', '/reminders'])
  const mutationEpoch = coreMutationEpoch + engagementMutationEpoch
  const loadedEpoch = useRef(-1)
  const createPending = useRef(null)
  const submissionKey = useRef(null)
  const deletedTaskIdRef = useRef('')
  const refresh = useCallback(async ({ force = true } = {}) => {
    if (!enabled) return []
    const sessionKey = actorKey || actorId || 'anon'
    const fetchCore = force || loadedCoreRef.current !== sessionKey
    const fetchTasks = needTasks && (force || loadedTasksRef.current !== sessionKey)
    const fetchEngagement = needEngagement && (force || loadedEngagementRef.current !== sessionKey)
    if (!fetchCore && !fetchTasks && !fetchEngagement) {
      Loading(false)
      return tasksRef.current
    }
    const seq = ++reqSeqRef.current
    if (!tasksRef.current.length) Loading(true)
    ErrorMessage('')
    try {
      const [taskRows, deletedTaskRows, employeeRows, priorityRows, statusRows, leadRows, commentRows, reminderRows] = await Promise.all([
        fetchTasks ? loadAll('/tasks?sortBy=dueDate&sortOrder=asc') : Promise.resolve(null),
        fetchTasks ? loadAll('/trash?kind=tasks').catch(() => []) : Promise.resolve(null),
        fetchCore ? loadAll('/employees').catch(() => []) : Promise.resolve(null),
        fetchCore ? loadAll('/masters/task-priorities').catch(() => []) : Promise.resolve(null),
        fetchCore ? loadAll('/masters/task-statuses').catch(() => []) : Promise.resolve(null),
        fetchCore ? loadAll('/leads').catch(() => []) : Promise.resolve(null),
        fetchEngagement ? loadAll(screen === 'reminders-comments' ? '/comments' : '/comments?entityType=tasks').catch(() => []) : Promise.resolve(null),
        fetchEngagement ? loadAll(screen === 'reminders-comments' ? '/reminders' : '/reminders?entityType=tasks').catch(() => []) : Promise.resolve(null),
      ])
      if (seq !== reqSeqRef.current) return tasksRef.current
      if (taskRows !== null) { tasksRef.current = taskRows; Tasks(taskRows); loadedTasksRef.current = sessionKey }
      if (deletedTaskRows !== null) DeletedTasks(deletedTaskRows)
      if (employeeRows !== null) Employees(employeeRows)
      if (priorityRows !== null) Priorities(priorityRows)
      if (statusRows !== null) Statuses(statusRows)
      if (leadRows !== null) Leads(leadRows)
      if (fetchCore) loadedCoreRef.current = sessionKey
      if (commentRows !== null) Comments(commentRows)
      if (reminderRows !== null) Reminders(reminderRows)
      if (fetchEngagement) loadedEngagementRef.current = sessionKey
      return taskRows ?? tasksRef.current
    } catch (cause) {
      if (seq === reqSeqRef.current) ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load tasks.')
      throw cause
    } finally {
      if (seq === reqSeqRef.current) Loading(false)
    }
  }, [actorId, actorKey, enabled, needEngagement, needTasks])

  const loadDetail = useCallback(async (id = taskId) => {
    if (!enabled || !id || id === 'example') { Detail(null); return null }
    const seq = reqSeqRef.current
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}`)
    if (seq !== reqSeqRef.current) return null
    const task = unwrap(response)
    Detail(task)
    return task
  }, [enabled, taskId])
  const markRead = useCallback(async (id) => {
    const seq = reqSeqRef.current
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/read`, { method: 'POST' })
    if (seq !== reqSeqRef.current) return null
    const task = unwrap(response)
    Detail(task)
    return task
  }, [])

  useEffect(() => {
    if (!enabled) {
      reqSeqRef.current += 1
      loadedCoreRef.current = ''
      loadedTasksRef.current = ''
      loadedEngagementRef.current = ''
      tasksRef.current = []
      Tasks([]); DeletedTasks([]); Employees([]); Priorities([]); Statuses([]); Leads([]); Comments([]); Reminders([]); Detail(null); ErrorMessage('')
      Loading(false)
      return undefined
    }
    const force = loadedEpoch.current !== mutationEpoch
    loadedEpoch.current = mutationEpoch
    refresh({ force }).catch(() => {})
    return undefined
  }, [actorKey, enabled, refresh, mutationEpoch])

  useEffect(() => {
    if (!enabled || !taskId || !['tasks-detail', 'tasks-edit'].includes(screen)) {
      if (!taskId || String(taskId) !== deletedTaskIdRef.current) deletedTaskIdRef.current = ''
      return
    }
    if (String(taskId) === deletedTaskIdRef.current) return
    let active = true
    loadDetail(taskId)
      .then(() => screen === 'tasks-detail' ? markRead(taskId) : null)
      .catch((cause) => { if (active) ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load this task.') })
    return () => { active = false }
  }, [enabled, screen, taskId, loadDetail, markRead])

  const create = useCallback((body) => {
    if (createPending.current) return createPending.current
    const fingerprint = JSON.stringify(body)
    if (submissionKey.current?.fingerprint !== fingerprint) submissionKey.current = { fingerprint, key: globalThis.crypto.randomUUID() }
    const promise = apiRequest('/tasks', { method: 'POST', body, headers: { 'Idempotency-Key': submissionKey.current.key } }).then((response) => {
      const task = unwrap(response)
      if (!task?.id) throw new Error('Task creation returned no saved record.')
      tasksRef.current = [...tasksRef.current.filter((row) => row.id !== task.id), task]
      Tasks(tasksRef.current)
      submissionKey.current = null
      onMutate?.(['tasks', 'leads'])
      return task
    }).finally(() => { if (createPending.current === promise) createPending.current = null })
    createPending.current = promise
    return promise
  }, [onMutate])
  const update = useCallback(async (id, body) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}`, { method: 'PATCH', body: { ...body, version: task?.version } })
    const saved = unwrap(response)
    if (saved?.id) { tasksRef.current = tasksRef.current.map((row) => row.id === saved.id ? saved : row); Tasks(tasksRef.current) }
    await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {}); onMutate?.(['tasks', 'leads'])
    return unwrap(response)
  }, [detail, loadDetail, onMutate, refresh, taskId, tasks])
  const complete = useCallback(async (id) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/complete`, { method: 'POST', body: { version: task?.version } })
    const saved = unwrap(response)
    if (saved?.id) { tasksRef.current = tasksRef.current.map((row) => row.id === saved.id ? saved : row); Tasks(tasksRef.current) }
    await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {}); onMutate?.(['tasks', 'leads'])
    return unwrap(response)
  }, [detail, loadDetail, onMutate, refresh, taskId, tasks])
  const changeStatus = useCallback(async (id, statusId, versionOverride) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: { statusId, version: versionOverride ?? task?.version } })
    const saved = unwrap(response)
    if (saved?.id) { tasksRef.current = tasksRef.current.map((row) => row.id === saved.id ? saved : row); Tasks(tasksRef.current) }
    await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {}); onMutate?.(['tasks', 'leads'])
    return unwrap(response)
  }, [detail, loadDetail, onMutate, refresh, taskId, tasks])
  const addComment = useCallback(async (id, text, internal = false, parentCommentId, opts = {}) => {
    const entityType = opts.entityType || 'tasks'
    const body = {
      entityType,
      entityId: id,
      ...(text ? { text } : {}),
      internal: Boolean(internal),
      ...(parentCommentId ? { parentCommentId } : {}),
      ...(Array.isArray(opts.mentionedUserIds) && opts.mentionedUserIds.length ? { mentionedUserIds: opts.mentionedUserIds } : {}),
      ...(Array.isArray(opts.attachmentIds) && opts.attachmentIds.length ? { attachmentIds: opts.attachmentIds } : {}),
      ...(opts.voiceFileId ? { voiceFileId: opts.voiceFileId } : {}),
    }
    const response = await apiRequest('/comments', { method: 'POST', body })
    await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [loadDetail, refresh, taskId])
  const pinComment = useCallback(async (comment) => {
    const response = await apiRequest(`/comments/${encodeURIComponent(comment.id)}/pin`, { method: 'PATCH', body: { pinned: !comment.pinned, version: comment.version } })
    const saved = unwrap(response)
    if (saved?.id) { tasksRef.current = tasksRef.current.map((row) => row.id === saved.id ? saved : row); Tasks(tasksRef.current) }
    await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [loadDetail, refresh, taskId])
  const toggleCommentReaction = useCallback(async (comment, reactionCode = 'like') => {
    const mine = (comment.reactions || []).some((reaction) => reaction.code === reactionCode && (reaction.createdBy === actorId || reaction.userId === actorId))
    const response = await apiRequest(`/comments/${encodeURIComponent(comment.id)}/reactions${mine ? `/${encodeURIComponent(reactionCode)}` : ''}`, {
      method: mine ? 'DELETE' : 'POST',
      ...(mine ? {} : { body: { reactionCode } }),
    })
    const saved = unwrap(response)
    if (saved?.id) { tasksRef.current = tasksRef.current.map((row) => row.id === saved.id ? saved : row); Tasks(tasksRef.current) }
    await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [actorId, loadDetail, refresh, taskId])
  const assign = useCallback(async (id, assigneeIds) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/assignees`, { method: 'PUT', body: { assigneeIds, version: task?.version } })
    await refresh(); return unwrap(response)
  }, [detail, refresh, tasks])
  const remind = useCallback(async (id) => {
    const task = tasks.find((row) => row.id === id) || (detail?.id === id ? detail : null) || unwrap(await apiRequest(`/tasks/${encodeURIComponent(id)}`))
    const recipients = task?.assigneeIds || []
    if (!recipients.length) throw new Error('Assign a member before sending a reminder.')
    const response = await apiRequest('/reminders', { method: 'POST', body: { entityType: 'tasks', entityId: id, recipientIds: recipients, channels: ['App'], message: `Reminder: ${task.title}`, scheduleType: 'now' } })
    invalidateApiCache(['/today', '/tasks', '/reminders'])
    if (enabled) { await refresh(); if (taskId) await loadDetail(taskId).catch(() => {}) }
    return unwrap(response)
  }, [detail, enabled, loadDetail, refresh, taskId, tasks])

  const sendReminder = useCallback(async (payload) => {
    const response = await apiRequest('/reminders', { method: 'POST', body: payload })
    if (enabled) { await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {}) }
    return unwrap(response)
  }, [enabled, loadDetail, refresh, taskId])

  const cancelReminder = useCallback(async (id, version = 1) => {
    const response = await apiRequest(`/reminders/${encodeURIComponent(id)}/cancel`, { method: 'POST', body: { version: Number(version) || 1 } })
    if (enabled) { await refresh().catch(() => {}); if (taskId) await loadDetail(taskId).catch(() => {}) }
    return unwrap(response)
  }, [enabled, loadDetail, refresh, taskId])

  const remove = useCallback(async (id, versionOverride) => {
    const task = tasksRef.current.find((row) => row.id === id) || (detail?.id === id ? detail : null)
    const version = versionOverride ?? task?.version
    if (version == null) throw new Error('Task version is unavailable. Reload the task and try again.')
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}?version=${encodeURIComponent(version)}`, { method: 'DELETE' })
    deletedTaskIdRef.current = String(id)
    tasksRef.current = tasksRef.current.filter((row) => String(row.id) !== String(id))
    Tasks(tasksRef.current)
    if (String(taskId) === String(id)) Detail(null)
    await refresh({ force: true }).catch(() => {})
    onMutate?.(['tasks', 'leads'])
    return unwrap(response)
  }, [detail, onMutate, refresh, taskId])

  const restoreTask = useCallback(async (id, version) => {
    const response = await apiRequest(`/trash/${encodeURIComponent(id)}/restore`, { method: 'POST', body: version == null ? {} : { version } })
    if (String(deletedTaskIdRef.current) === String(id)) deletedTaskIdRef.current = ''
    await refresh({ force: true }); onMutate?.(['tasks', 'leads'])
    return unwrap(response)
  }, [onMutate, refresh])

  return useMemo(() => ({ tasks, deletedTasks, employees, priorities, statuses, leads, comments, reminders, detail, loading, error, refresh, loadDetail, markRead, create, update, complete, changeStatus, addComment, pinComment, toggleCommentReaction, assign, remind, remove, restoreTask, sendReminder, cancelReminder }), [tasks, deletedTasks, employees, priorities, statuses, leads, comments, reminders, detail, loading, error, refresh, loadDetail, markRead, create, update, complete, changeStatus, addComment, pinComment, toggleCommentReaction, assign, remind, remove, restoreTask, sendReminder, cancelReminder])
}
