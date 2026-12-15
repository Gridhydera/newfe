import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../../lib/api'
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

export function useTaskManagement(screen, taskId, actorId) {
  const enabled = screen === 'task-filters' || screen.startsWith('tasks-')
  const [tasks, Tasks] = useState([])
  const [employees, Employees] = useState([])
  const [priorities, Priorities] = useState([])
  const [statuses, Statuses] = useState([])
  const [leads, Leads] = useState([])
  const [comments, Comments] = useState([])
  const [reminders, Reminders] = useState([])
  const [detail, Detail] = useState(null)
  const [loading, Loading] = useState(enabled)
  const [error, ErrorMessage] = useState('')

  const refresh = useCallback(async () => {
    if (!enabled) return []
    Loading(true); ErrorMessage('')
    try {
      const [taskRows, employeeRows, priorityRows, statusRows, leadRows, commentRows, reminderRows] = await Promise.all([
        loadAll('/tasks?sortBy=dueDate&sortOrder=asc'),
        loadAll('/employees').catch(() => []),
        loadAll('/masters/task-priorities').catch(() => []),
        loadAll('/masters/task-statuses').catch(() => []),
        loadAll('/leads').catch(() => []),
        loadAll('/comments?entityType=tasks').catch(() => []),
        loadAll('/reminders?entityType=tasks').catch(() => []),
      ])
      Tasks(taskRows); Employees(employeeRows); Priorities(priorityRows); Statuses(statusRows); Leads(leadRows); Comments(commentRows); Reminders(reminderRows)
      return taskRows
    } catch (cause) {
      ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load tasks.')
      throw cause
    } finally { Loading(false) }
  }, [enabled])

  const loadDetail = useCallback(async (id = taskId) => {
    if (!enabled || !id || id === 'example') { Detail(null); return null }
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}`)
    const task = unwrap(response)
    Detail(task)
    return task
  }, [enabled, taskId])
  const markRead = useCallback(async (id) => {
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/read`, { method: 'POST' })
    const task = unwrap(response)
    Detail(task)
    return task
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    refresh().catch(() => {})
    return undefined
  }, [enabled, refresh])

  useEffect(() => {
    if (!enabled || !taskId || !['tasks-detail', 'tasks-edit'].includes(screen)) return
    let active = true
    loadDetail(taskId)
      .then(() => screen === 'tasks-detail' ? markRead(taskId) : null)
      .catch((cause) => { if (active) ErrorMessage(cause?.payload?.error?.message || cause?.message || 'Could not load this task.') })
    return () => { active = false }
  }, [enabled, screen, taskId, loadDetail, markRead])

  const create = useCallback(async (body) => {
    const response = await apiRequest('/tasks', { method: 'POST', body })
    await refresh()
    return unwrap(response)
  }, [refresh])
  const update = useCallback(async (id, body) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}`, { method: 'PATCH', body: { ...body, version: task?.version } })
    await refresh(); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [detail, loadDetail, refresh, taskId, tasks])
  const complete = useCallback(async (id) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/complete`, { method: 'POST', body: { version: task?.version } })
    await refresh(); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [detail, loadDetail, refresh, taskId, tasks])
  const changeStatus = useCallback(async (id, statusId, versionOverride) => {
    const task = tasks.find((row) => row.id === id) || detail
    const response = await apiRequest(`/tasks/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: { statusId, version: versionOverride ?? task?.version } })
    await refresh(); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [detail, loadDetail, refresh, taskId, tasks])
  const addComment = useCallback(async (id, text, internal = false, parentCommentId) => {
    const response = await apiRequest('/comments', { method: 'POST', body: { entityType: 'tasks', entityId: id, text, internal, ...(parentCommentId ? { parentCommentId } : {}) } })
    await refresh(); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [loadDetail, refresh, taskId])
  const pinComment = useCallback(async (comment) => {
    const response = await apiRequest(`/comments/${encodeURIComponent(comment.id)}/pin`, { method: 'PATCH', body: { pinned: !comment.pinned, version: comment.version } })
    await refresh(); if (taskId) await loadDetail(taskId).catch(() => {})
    return unwrap(response)
  }, [loadDetail, refresh, taskId])
  const toggleCommentReaction = useCallback(async (comment, reactionCode = 'like') => {
    const mine = (comment.reactions || []).some((reaction) => reaction.code === reactionCode && (reaction.createdBy === actorId || reaction.userId === actorId))
    const response = await apiRequest(`/comments/${encodeURIComponent(comment.id)}/reactions${mine ? `/${encodeURIComponent(reactionCode)}` : ''}`, {
      method: mine ? 'DELETE' : 'POST',
      ...(mine ? {} : { body: { reactionCode } }),
    })
    await refresh(); if (taskId) await loadDetail(taskId).catch(() => {})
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
    if (enabled) { await refresh(); if (taskId) await loadDetail(taskId).catch(() => {}) }
    return unwrap(response)
  }, [detail, enabled, loadDetail, refresh, taskId, tasks])

  return useMemo(() => ({ tasks, employees, priorities, statuses, leads, comments, reminders, detail, loading, error, refresh, loadDetail, markRead, create, update, complete, changeStatus, addComment, pinComment, toggleCommentReaction, assign, remind }), [tasks, employees, priorities, statuses, leads, comments, reminders, detail, loading, error, refresh, loadDetail, markRead, create, update, complete, changeStatus, addComment, pinComment, toggleCommentReaction, assign, remind])
}
