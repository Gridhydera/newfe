import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../../lib/api'

const unwrap = (response) => response?.data ?? response
const asList = (value) => Array.isArray(value) ? value : Array.isArray(value?.items) ? value.items : []

export function useLeadManagement(screen, leadId) {
  const [leads, setLeads] = useState([])
  const [options, setOptions] = useState(null)
  const [employees, setEmployees] = useState([])
  const [states, setStates] = useState([])
  const [followUpTasks, setFollowUpTasks] = useState([])
  const [summary, setSummary] = useState(null)
  const [priceBasis, setPriceBasis] = useState(null)
  const [priceBasisError, setPriceBasisError] = useState('')
  const [detail, setDetail] = useState(null)
  const [related, setRelated] = useState({ estimate: null, score: null, timeline: [], tasks: [], followUps: [], contacts: [], visits: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadList = useCallback(async (filters = {}) => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({ page: '1', pageSize: '200', sortBy: 'updatedAt', sortOrder: 'desc' })
      for (const [key, value] of Object.entries(filters)) if (value !== '' && value != null) params.set(key, String(value))
      const rows = []
      let page = 1
      let total = 0
      do {
        params.set('page', String(page))
        const response = await apiRequest(`/leads?${params}`)
        const result = unwrap(response)
      const pageRows = asList(result)
        rows.push(...pageRows)
        total = Number(response?.meta?.total ?? result?.meta?.total ?? rows.length)
        page += 1
        if (!pageRows.length) break
      } while (rows.length < total)
      setLeads(rows)
      const summaryResponse = await apiRequest(`/leads/summary?${new URLSearchParams(filters)}`)
      setSummary(unwrap(summaryResponse))
      return rows
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load leads.')
      throw cause
    } finally { setLoading(false) }
  }, [])

  const loadOptions = useCallback(async (params = {}) => {
    const query = new URLSearchParams(params)
    const response = await apiRequest(`/leads/form-options${query.size ? `?${query}` : ''}`)
    const data = unwrap(response)
    const [employeeResponse, stateResponse, outcomeResponse, nextStepResponse] = await Promise.all([
      apiRequest('/employees?page=1&pageSize=200').catch(() => null),
      apiRequest('/masters/states?page=1&pageSize=200').catch(() => null),
      apiRequest('/masters/visit-outcomes?page=1&pageSize=200').catch(() => null),
      apiRequest('/masters/next-step-types?page=1&pageSize=200').catch(() => null),
    ])
    setEmployees(asList(unwrap(employeeResponse)))
    setStates(asList(unwrap(stateResponse)))
    const merged = {
      ...data,
      'visit-outcomes': asList(unwrap(outcomeResponse)),
      'next-step-types': asList(unwrap(nextStepResponse)),
    }
    setOptions(merged)
    return merged
  }, [])

  const loadDetail = useCallback(async (id = leadId) => {
    if (!id || id === 'example') { setDetail(null); return null }
    setLoading(true)
    setError('')
    try {
      const [leadResponse, estimateResponse, scoreResponse, timelineResponse, tasksResponse, followUpsResponse, contactsResponse, visitsResponse] = await Promise.all([
        apiRequest(`/leads/${encodeURIComponent(id)}`),
        apiRequest(`/leads/${encodeURIComponent(id)}/estimate`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/score`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/timeline?page=1&pageSize=200`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/tasks?page=1&pageSize=200`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/follow-ups?page=1&pageSize=200`).catch(() => null),
        apiRequest(`/leads/${encodeURIComponent(id)}/contact-logs?page=1&pageSize=200`).catch(() => null),
        apiRequest(`/visits?page=1&pageSize=200&leadId=${encodeURIComponent(id)}`).catch(() => null),
      ])
      const lead = unwrap(leadResponse)
      setDetail(lead)
      setRelated({
        estimate: unwrap(estimateResponse), score: unwrap(scoreResponse),
        timeline: asList(unwrap(timelineResponse)), tasks: asList(unwrap(tasksResponse)),
        followUps: asList(unwrap(followUpsResponse)), contacts: asList(unwrap(contactsResponse)), visits: asList(unwrap(visitsResponse)),
      })
      return lead
    } catch (cause) {
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load this lead.')
      throw cause
    } finally { setLoading(false) }
  }, [leadId])

  const refresh = useCallback(async () => {
    await Promise.all([loadList(), loadOptions()])
    if (leadId && leadId !== 'example') await loadDetail(leadId)
  }, [leadId, loadDetail, loadList, loadOptions])

  useEffect(() => {
    Promise.all([loadList(), loadOptions()]).catch(() => {})
    if (screen === 'lead-followups') apiRequest('/follow-ups?page=1&pageSize=200').then((response) => setFollowUpTasks(asList(unwrap(response)))).catch((cause) => { setError(cause?.payload?.error?.message || cause?.message || 'Could not load follow-ups.') })
    if (leadId && leadId !== 'example') loadDetail(leadId).catch(() => {})
    else {
      setDetail(null)
      setRelated({ estimate: null, score: null, timeline: [], tasks: [], followUps: [], contacts: [], visits: [] })
    }
  }, [screen, leadId, loadList, loadOptions, loadDetail])

  const call = useCallback(async (path, method, body) => unwrap(await apiRequest(path, { method, ...(body === undefined ? {} : { body }) })), [])
  const save = useCallback(async (body, id = leadId) => {
    const result = await call(`/leads${id && id !== 'example' ? `/${encodeURIComponent(id)}` : ''}`, id && id !== 'example' ? 'PATCH' : 'POST', id && id !== 'example' ? { ...body, version: detail?.version } : body)
    await refresh()
    return result
  }, [call, detail?.version, leadId, refresh])
  const changeStage = useCallback(async (id, stageId, version, reason) => { const result = await call(`/leads/${encodeURIComponent(id)}/stage`, 'PATCH', { stageId, version, ...(reason ? { reason } : {}) }); await refresh(); return result }, [call, refresh])
  const changeOwner = useCallback(async (id, ownerId, version) => { const result = await call(`/leads/${encodeURIComponent(id)}/owner`, 'PATCH', { ownerId: ownerId || null, version }); await refresh(); return result }, [call, refresh])
  const changeFollowUp = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/follow-up`, 'PATCH', body); await refresh(); return result }, [call, refresh])
  const logFollowUp = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/follow-ups`, 'POST', body); await loadDetail(id); return result }, [call, loadDetail])
  const logContact = useCallback(async (id, body) => { const result = await call(`/leads/${encodeURIComponent(id)}/contact-logs`, 'POST', body); await loadDetail(id); return result }, [call, loadDetail])
  const remove = useCallback(async (id, version) => { const result = await call(`/leads/${encodeURIComponent(id)}?version=${encodeURIComponent(version)}`, 'DELETE'); await refresh(); return result }, [call, refresh])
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
  const changeSiteLocation = useCallback((id, body) => call(`/leads/${encodeURIComponent(id)}/site-location`, 'PUT', body), [call])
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

  return useMemo(() => ({ leads, options, employees, states, followUpTasks, summary, priceBasis, priceBasisError, detail, related, loading, error, loadList, loadOptions, loadDetail, refresh, save, changeStage, changeOwner, changeFollowUp, logFollowUp, logContact, remove, previewEstimate, getDuplicate, changeSiteLocation, exportLeads, uploadImportFile, importPreview, importCommit, importTemplate }), [leads, options, employees, states, followUpTasks, summary, priceBasis, priceBasisError, detail, related, loading, error, loadList, loadOptions, loadDetail, refresh, save, changeStage, changeOwner, changeFollowUp, logFollowUp, logContact, remove, previewEstimate, getDuplicate, changeSiteLocation, exportLeads, uploadImportFile, importPreview, importCommit, importTemplate])
}
