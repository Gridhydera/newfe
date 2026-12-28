import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { useMutationEpoch } from '../../lib/mutationSync'
import fieldActivityData from '../lib/fieldActivityData.cjs'

const unwrap = (response) => response?.data ?? response
const { listFromResponse } = fieldActivityData
const asList = listFromResponse

async function loadAllContactLogs(leadId) {
  const rows = []
  let page = 1
  let total = 0
  do {
    const response = await apiRequest(`/leads/${encodeURIComponent(leadId)}/contact-logs?page=${page}&pageSize=200`)
    const pageRows = asList(response)
    rows.push(...pageRows)
    total = Number(response?.meta?.total ?? response?.data?.meta?.total ?? rows.length)
    page += 1
    if (!pageRows.length) break
  } while (rows.length < total)
  return rows
}

export function useLeadManagement(screen, leadId, onMutate, actorKey = '', leadsEpoch = 0) {
  const [leads, setLeads] = useState([])
  const [options, setOptions] = useState(null)
  const [employees, setEmployees] = useState([])
  const [states, setStates] = useState([])
  const [fieldPolicy, setFieldPolicy] = useState(null)
  const [followUpTasks, setFollowUpTasks] = useState([])
  const [summary, setSummary] = useState(null)
  const [priceBasis, setPriceBasis] = useState(null)
  const [priceBasisError, setPriceBasisError] = useState('')
  const [detail, setDetail] = useState(null)
  const [related, setRelated] = useState({ estimate: null, score: null, timeline: [], tasks: [], followUps: [], contacts: [], visits: [], notes: [], comments: [], proposals: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [contactError, setContactError] = useState('')
  const [visitError, setVisitError] = useState('')
  const listReqSeq = useRef(0)
  const segmentCacheRef = useRef(new Map())
  const activeSegmentRef = useRef('')
  const optionsLoadedRef = useRef('')
  const optionsDetailLoadedRef = useRef('')
  const optionsPromiseRef = useRef(null)
  const optionsRef = useRef(null)
  optionsRef.current = options
  const deletedLeadIdRef = useRef('')
  const activeSessionRef = useRef('')
  activeSessionRef.current = screen ? `${actorKey || 'anon'}|${screen}` : ''

  const loadList = useCallback(async (filters = {}, { skipSummary = false, segment = '' } = {}) => {
    const seq = ++listReqSeq.current
    const segKey = segment || screen || 'leads'
    const filterKey = JSON.stringify(filters)
    const cacheKey = `${actorKey || 'anon'}|${segKey}|${filterKey}`
    const cached = segmentCacheRef.current.get(cacheKey)
    const segmentChanged = activeSegmentRef.current && activeSegmentRef.current !== segKey
    activeSegmentRef.current = segKey
    if (cached) {
      setLeads(cached.rows)
      if (!skipSummary && cached.summary) setSummary(cached.summary)
      setLoading(false)
    } else {
      if (segmentChanged) {
        setLeads([])
        setSummary(null)
      }
      setLoading(true)
    }
    setError('')
    try {
      const params = new URLSearchParams({ page: '1', pageSize: '200', sortBy: 'updatedAt', sortOrder: 'desc' })
      for (const [key, value] of Object.entries(filters)) if (value !== '' && value != null) params.set(key, String(value))
      const summaryQuery = new URLSearchParams()
      for (const [key, value] of Object.entries(filters)) if (value !== '' && value != null) summaryQuery.set(key, String(value))
      const summaryPromise = skipSummary
        ? Promise.resolve(null)
        : apiRequest(`/leads/summary${summaryQuery.size ? `?${summaryQuery}` : ''}`).catch(() => null)
      const rows = []
      let page = 1
      let total = 0
      let summaryResponse = null
      do {
        params.set('page', String(page))
        const [response, maybeSummary] = await Promise.all([
          apiRequest(`/leads?${params}`),
          page === 1 ? summaryPromise : Promise.resolve(null),
        ])
        if (page === 1) summaryResponse = maybeSummary
        if (seq !== listReqSeq.current) return rows
        const result = unwrap(response)
        const pageRows = asList(result)
        rows.push(...pageRows)
        total = Number(response?.meta?.total ?? result?.meta?.total ?? rows.length)
        page += 1
        if (!pageRows.length) break
      } while (rows.length < total)
      if (seq !== listReqSeq.current) return rows
      const unwrappedSummary = !skipSummary && summaryResponse ? unwrap(summaryResponse) : null
      segmentCacheRef.current.set(cacheKey, { rows, summary: unwrappedSummary })
      if (segmentCacheRef.current.size > 24) {
        const oldestKey = segmentCacheRef.current.keys().next().value
        if (oldestKey !== undefined) segmentCacheRef.current.delete(oldestKey)
      }
      setLeads(rows)
      if (unwrappedSummary) setSummary(unwrappedSummary)
      return rows
    } catch (cause) {
      if (seq === listReqSeq.current && !cached) setError(cause?.payload?.error?.message || cause?.message || 'Could not load leads.')
      throw cause
    } finally {
      if (seq === listReqSeq.current) setLoading(false)
    }
  }, [actorKey, screen])

  const loadOptions = useCallback(async (params = {}, { force = false } = {}) => {
    const query = new URLSearchParams(params)
    const needDetailMasters = screen === 'lead-detail'
    const sessionKey = `${actorKey || 'anon'}|${query.toString()}`
    if (!force && optionsLoadedRef.current === sessionKey && optionsRef.current && (!needDetailMasters || optionsDetailLoadedRef.current === sessionKey)) {
      return optionsRef.current
    }
    if (!force && optionsPromiseRef.current?.key === sessionKey && (!needDetailMasters || optionsPromiseRef.current?.detail)) {
      return optionsPromiseRef.current.promise
    }
    const startedActor = actorKey || 'anon'
    const promise = (async () => {
      const [response, employeeResponse, stateResponse, outcomeResponse, nextStepResponse, fieldPolicyResponse] = await Promise.all([
        apiRequest(`/leads/form-options${query.size ? `?${query}` : ''}`).catch(() => null),
        apiRequest('/employees?page=1&pageSize=200').catch(() => null),
        apiRequest('/masters/states?page=1&pageSize=200').catch(() => null),
        needDetailMasters ? apiRequest('/masters/visit-outcomes?page=1&pageSize=200&sortBy=sortOrder&sortOrder=asc').catch(() => null) : Promise.resolve(null),
        needDetailMasters ? apiRequest('/masters/next-step-types?page=1&pageSize=200&sortBy=sortOrder&sortOrder=asc').catch(() => null) : Promise.resolve(null),
        needDetailMasters ? apiRequest('/settings/field-policy').catch(() => null) : Promise.resolve(null),
      ])
      if (!activeSessionRef.current.startsWith(`${startedActor}|`)) return null
      const data = unwrap(response) || {}
      setEmployees(asList(unwrap(employeeResponse)))
      setStates(asList(unwrap(stateResponse)))
      if (needDetailMasters) {
        setFieldPolicy(unwrap(fieldPolicyResponse))
        optionsDetailLoadedRef.current = sessionKey
      }
      const merged = {
        ...(optionsRef.current || {}),
        ...data,
        ...(needDetailMasters ? {
          'visit-outcomes': asList(unwrap(outcomeResponse)),
          'next-step-types': asList(unwrap(nextStepResponse)),
        } : {}),
      }
      optionsLoadedRef.current = sessionKey
      setOptions(merged)
      return merged
    })().finally(() => {
      if (optionsPromiseRef.current?.key === sessionKey) optionsPromiseRef.current = null
    })
    optionsPromiseRef.current = { key: sessionKey, detail: needDetailMasters, promise }
    return promise
  }, [actorKey, screen])

  const loadDetail = useCallback(async (id = leadId) => {
    if (!id || id === 'example') { setDetail(null); setContactError(''); setVisitError(''); return null }
    const startedActor = actorKey || 'anon'
    setLoading(true)
    setError('')
    setContactError('')
    setVisitError('')
    try {
      const [leadResponse, estimateResponse, scoreResponse, timelineResponse, tasksResponse, followUpsResponse, contactsResponse, visitsResponse, notesResponse, commentsResponse, proposalsResponse] = await Promise.all([
        apiRequest(`/leads/${encodeURIComponent(id)}`),
        apiRequest(`/leads/${encodeURIComponent(id)}/estimate`).catch((cause) => ({ calculationStatus: 'unavailable', calculationError: cause?.payload?.error?.message || cause?.message || 'Calculation unavailable' })),
        apiRequest(`/leads/${encodeURIComponent(id)}/score`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/timeline?page=1&pageSize=200`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/tasks?page=1&pageSize=200`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/follow-ups?page=1&pageSize=200`).catch(() => null),
        loadAllContactLogs(id).catch((cause) => { if (activeSessionRef.current.startsWith(`${startedActor}|`)) setContactError(cause?.payload?.error?.message || cause?.message || 'Could not load contact history.'); return null }),
        apiRequest(`/visits?page=1&pageSize=200&leadId=${encodeURIComponent(id)}`).catch((cause) => { if (activeSessionRef.current.startsWith(`${startedActor}|`)) setVisitError(cause?.payload?.error?.message || cause?.message || 'Could not load site visits.'); return null }),
        apiRequest(`/notes?${new URLSearchParams({ entityType: 'leads', entityId: id, page: '1', pageSize: '200' })}`).catch(() => null),
        apiRequest(`/comments?${new URLSearchParams({ entityType: 'leads', entityId: id, page: '1', pageSize: '200' })}`).catch(() => null),
        apiRequest(`/proposals?${new URLSearchParams({ leadId: id, page: '1', pageSize: '100' })}`).catch(() => null),
      ])
      if (!activeSessionRef.current.startsWith(`${startedActor}|`)) return null
      const lead = unwrap(leadResponse)
      const visitRows = asList(unwrap(visitsResponse))
      const visitsWithAttachments = await Promise.all(visitRows.map(async (visit, index) => {
        if (index >= 10 || !Array.isArray(visit.attachmentIds) || !visit.attachmentIds.length) return visit
        const attachments = await Promise.all(visit.attachmentIds.slice(0, 8).map((fileId) => apiRequest(`/files/${encodeURIComponent(fileId)}`).then(unwrap).catch(() => null)))
        return { ...visit, attachments: attachments.filter(Boolean) }
      }))
      if (!activeSessionRef.current.startsWith(`${startedActor}|`)) return null
      setDetail(lead)
      if (contactsResponse) setContactError('')
      if (visitsResponse) setVisitError('')
      setRelated({
        estimate: unwrap(estimateResponse), score: unwrap(scoreResponse),
        timeline: asList(unwrap(timelineResponse)), tasks: asList(unwrap(tasksResponse)),
        followUps: asList(unwrap(followUpsResponse)), contacts: asList(contactsResponse), visits: visitsWithAttachments, notes: asList(unwrap(notesResponse)), comments: asList(unwrap(commentsResponse)), proposals: asList(unwrap(proposalsResponse)),
      })
      return lead
    } catch (cause) {
      if (activeSessionRef.current.startsWith(`${startedActor}|`)) setError(cause?.payload?.error?.message || cause?.message || 'Could not load this lead.')
      throw cause
    } finally {
      if (activeSessionRef.current.startsWith(`${startedActor}|`)) setLoading(false)
    }
  }, [actorKey, leadId])

  const mutationEpoch = useMutationEpoch(['/leads', '/masters', '/priority-rules', '/price-bases', '/follow-up-rules'])
  const refresh = useCallback(async () => {
    await loadList()
    if (leadId && leadId !== 'example' && String(leadId) !== deletedLeadIdRef.current) await loadDetail(leadId)
  }, [leadId, loadDetail, loadList])

  useEffect(() => {
    if (leadsEpoch <= 0) return
    segmentCacheRef.current.clear()
    if (['leads', 'leads-retail', 'leads-teaas'].includes(screen)) loadList().catch(() => {})
  }, [leadsEpoch, screen, loadList])

  useEffect(() => {
    if (!screen) {
      listReqSeq.current += 1
      segmentCacheRef.current.clear()
      activeSegmentRef.current = ''
      optionsLoadedRef.current = ''
      optionsDetailLoadedRef.current = ''
      optionsPromiseRef.current = null
      setLeads([])
      setOptions(null)
      setEmployees([])
      setStates([])
      setFieldPolicy(null)
      setFollowUpTasks([])
      setSummary(null)
      setPriceBasis(null)
      setPriceBasisError('')
      setDetail(null)
      setRelated({ estimate: null, score: null, timeline: [], tasks: [], followUps: [], contacts: [], visits: [], notes: [], comments: [] })
      setError('')
      setLoading(false)
      return
    }
    loadOptions().catch(() => {})
    if (screen === 'lead-followups') {
      loadList({}, { skipSummary: true }).catch(() => {})
      ;(async () => {
      try {
        const allRows = []
        for (let page = 1; page <= 50; page += 1) {
          const response = await apiRequest(`/follow-ups?overdueOnly=false&page=${page}&pageSize=200`)
          const chunk = asList(unwrap(response))
          allRows.push(...chunk)
          const total = Number(response?.meta?.total ?? allRows.length)
          if (!chunk.length || allRows.length >= total) break
        }
        setFollowUpTasks(allRows)
      } catch (cause) {
        setFollowUpTasks([])
        setError(cause?.payload?.error?.message || cause?.message || 'Could not load follow-ups.')
      }
    })()
    }
    if (leadId && leadId !== 'example' && String(leadId) !== deletedLeadIdRef.current) loadDetail(leadId).catch(() => {})
    else {
      if (String(leadId) !== deletedLeadIdRef.current) deletedLeadIdRef.current = ''
      setDetail(null)
      setRelated({ estimate: null, score: null, timeline: [], tasks: [], followUps: [], contacts: [], visits: [], notes: [], comments: [] })
    }
  }, [screen, leadId, loadList, loadOptions, loadDetail])

  useEffect(() => {
    if (!screen || !mutationEpoch) return
    segmentCacheRef.current.clear()
    loadOptions().catch(() => {})
    refresh().catch(() => {})
  }, [mutationEpoch])
  const call = useCallback(async (path, method, body) => unwrap(await apiRequest(path, { method, ...(body === undefined ? {} : { body }) })), [])
  const save = useCallback(async (body, id = leadId) => {
    const result = await call(`/leads${id && id !== 'example' ? `/${encodeURIComponent(id)}` : ''}`, id && id !== 'example' ? 'PATCH' : 'POST', id && id !== 'example' ? { ...body, version: detail?.version } : body)
    segmentCacheRef.current.clear()
    await refresh(); onMutate?.(['leads', 'tasks'])
    return result
  }, [call, detail?.version, leadId, onMutate, refresh])
  const changeStage = useCallback(async (id, stageId, version, reason) => { const result = await call(`/leads/${encodeURIComponent(id)}/stage`, 'PATCH', { stageId, version, ...(reason ? { reason } : {}) }); segmentCacheRef.current.clear(); await refresh(); onMutate?.(['leads', 'tasks']); return result }, [call, onMutate, refresh])
  const changeOwner = useCallback(async (id, ownerId, version) => { const result = await call(`/leads/${encodeURIComponent(id)}/owner`, 'PATCH', { ownerId: ownerId || null, version }); segmentCacheRef.current.clear(); await refresh(); onMutate?.(['leads', 'tasks']); return result }, [call, onMutate, refresh])
  const changeFollowUp = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/follow-up`, 'PATCH', body); segmentCacheRef.current.clear(); await refresh(); onMutate?.(['leads', 'tasks']); return result }, [call, onMutate, refresh])
  const logFollowUp = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/follow-ups`, 'POST', body); segmentCacheRef.current.clear(); await loadDetail(id); onMutate?.(['leads', 'tasks', 'today', 'follow-ups']); return result }, [call, loadDetail, onMutate])
  const logContact = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/contact-logs`, 'POST', body); await loadDetail(id).catch(() => {}); return result }, [call, loadDetail])
  const uploadContactAttachment = useCallback(async (id, file) => {
    const body = new FormData()
    body.append('file', file)
    body.append('purpose', 'contact-log')
    body.append('entityType', 'leads')
    body.append('entityId', id)
    return unwrap(await apiRequest('/files', { method: 'POST', body }))
  }, [])
  const deleteContactAttachment = useCallback(async (fileId) => {
    await apiRequest(`/files/${encodeURIComponent(fileId)}`, { method: 'DELETE' })
  }, [])
  const addNote = useCallback(async (id, text) => { const result = await call('/notes', 'POST', { entityType: 'leads', entityId: id, text, internal: true }); await loadDetail(id); return result }, [call, loadDetail])
  const addComment = useCallback(async (id, text) => { const result = await call('/comments', 'POST', { entityType: 'leads', entityId: id, text, internal: true }); await loadDetail(id); return result }, [call, loadDetail])
  const completeTask = useCallback(async (taskId, version, id = leadId) => {
    const result = await call(`/tasks/${encodeURIComponent(taskId)}/complete`, 'POST', { version })
    segmentCacheRef.current.clear()
    if (id && id !== 'example') await loadDetail(id)
    onMutate?.(['leads', 'tasks', 'today'])
    return result
  }, [call, leadId, loadDetail, onMutate])
  const remove = useCallback(async (id, version) => {
    const result = await call(`/leads/${encodeURIComponent(id)}?version=${encodeURIComponent(version)}`, 'DELETE')
    deletedLeadIdRef.current = String(id)
    segmentCacheRef.current.clear()
    setLeads((current) => current.filter((row) => String(row.id) !== String(id)))
    if (String(leadId) === String(id)) {
      setDetail(null)
      setRelated({ estimate: null, score: null, timeline: [], tasks: [], followUps: [], contacts: [], visits: [], notes: [], comments: [] })
    }
    await loadList().catch(() => {})
    onMutate?.(['leads', 'tasks'])
    return result
  }, [call, leadId, loadList, onMutate])
  const previewEstimate = useCallback((body) => call('/leads/estimate-preview', 'POST', body), [call])
  const loadEffectivePriceBasis = useCallback(async () => {
    const asOfDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
    try {
      const basis = unwrap(await apiRequest(`/price-bases/effective?${new URLSearchParams({ asOfDate })}`))
      setPriceBasis(basis)
      setPriceBasisError('')
      return basis
    } catch (cause) {
      setPriceBasis(null)
      setPriceBasisError(cause?.payload?.error?.message || cause?.message || 'No effective price basis is configured.')
      return null
    }
  }, [])
  useEffect(() => {
    if (screen === 'lead-form') loadEffectivePriceBasis()
  }, [screen, loadEffectivePriceBasis])
  const getDuplicate = useCallback(async (companyName, excludeLeadId) => { const query = new URLSearchParams({ companyName, ...(excludeLeadId ? { excludeLeadId } : {}) }); return unwrap(await apiRequest(`/leads/check-duplicate?${query}`)) }, [])
  const changeSiteLocation = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/site-location`, 'PUT', body); segmentCacheRef.current.clear(); await refresh(); onMutate?.(['leads', 'field', 'visits']); return result }, [call, onMutate, refresh])
  const checkIn = useCallback(async (body) => { const result = await call('/visits/check-in', 'POST', body); await loadDetail(body.leadId); onMutate?.(['leads', 'field', 'visits']); return result }, [call, loadDetail, onMutate])
  const checkOut = useCallback(async (visitId, body, id = leadId) => { const result = await call(`/visits/${encodeURIComponent(visitId)}/check-out`, 'POST', body); await loadDetail(id); onMutate?.(['leads', 'field', 'visits']); return result }, [call, leadId, loadDetail, onMutate])
  const saveVisitOutcome = useCallback(async (visitId, body) => { const result = await call(`/visits/${encodeURIComponent(visitId)}/outcome`, 'PATCH', body); onMutate?.(['leads', 'field', 'visits']); return result }, [call, onMutate])
  const uploadVisitAttachment = useCallback(async (visitId, file, purpose) => {
    const body = new FormData()
    body.append('file', file)
    body.append('purpose', purpose)
    body.append('entityType', 'visits')
    body.append('entityId', visitId)
    return unwrap(await apiRequest('/files', { method: 'POST', body }))
  }, [])
  const uploadImportFile = useCallback(async (file) => {
    const body = new FormData()
    body.append('file', file)
    body.append('purpose', 'import')
    return unwrap(await apiRequest('/files', { method: 'POST', body }))
  }, [])
  const exportLeads = useCallback((body) => call('/leads/export', 'POST', body), [call])
  const importPreview = useCallback((body) => call('/leads/import/preview', 'POST', body), [call])
  const importCommit = useCallback((body) => call('/leads/import/commit', 'POST', body), [call])
  const importTemplate = useCallback((params = {}) => apiRequest(`/leads/import/template?${new URLSearchParams(params)}`), [])

  return useMemo(() => ({ leads, options, employees, states, fieldPolicy, followUpTasks, summary, priceBasis, priceBasisError, detail, related, loading, error, contactError, visitError, loadList, loadOptions, loadDetail, refresh, save, changeStage, changeOwner, changeFollowUp, logFollowUp, logContact, uploadContactAttachment, deleteContactAttachment, addNote, addComment, completeTask, remove, previewEstimate, getDuplicate, changeSiteLocation, checkIn, checkOut, saveVisitOutcome, uploadVisitAttachment, exportLeads, uploadImportFile, importPreview, importCommit, importTemplate }), [leads, options, employees, states, fieldPolicy, followUpTasks, summary, priceBasis, priceBasisError, detail, related, loading, error, contactError, visitError, loadList, loadOptions, loadDetail, refresh, save, changeStage, changeOwner, changeFollowUp, logFollowUp, logContact, uploadContactAttachment, deleteContactAttachment, addNote, addComment, completeTask, remove, previewEstimate, getDuplicate, changeSiteLocation, checkIn, checkOut, saveVisitOutcome, uploadVisitAttachment, exportLeads, uploadImportFile, importPreview, importCommit, importTemplate])
}
