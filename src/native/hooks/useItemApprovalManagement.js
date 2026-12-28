import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../../lib/api'
import itemApprovalData from '../lib/itemApprovals.cjs'

const { responseRows } = itemApprovalData
const unwrap = (response) => response?.data ?? response

async function loadAll(path) {
  const rows = []
  let page = 1, total = 0
  do {
    const response = await apiRequest(`${path}${path.includes('?') ? '&' : '?'}page=${page}&pageSize=200`)
    const pageRows = responseRows(response)
    rows.push(...pageRows)
    total = Number(response?.meta?.total ?? response?.data?.meta?.total ?? rows.length)
    page += 1
    if (!pageRows.length) break
  } while (rows.length < total)
  return rows
}

export function useItemApprovalManagement(screen, user, todayData = null) {
  const enabled = ['items', 'masters', 'vendors', 'today'].includes(screen)
  const autoLoad = ['items', 'masters', 'vendors'].includes(screen)
  const [requests, Requests] = useState([])
  const [items, Items] = useState([])
  const [categories, Categories] = useState([])
  const [subcategories, Subcategories] = useState([])
  const [units, Units] = useState([])
  const [taxRates, TaxRates] = useState([])
  const [employees, Employees] = useState([])
  const [loading, Loading] = useState(autoLoad)
  const [error, ErrorMessage] = useState('')

  useEffect(() => {
    if (screen !== 'today' || !todayData) return
    if (Array.isArray(todayData.categories)) Categories(todayData.categories)
    if (Array.isArray(todayData.subcategories)) Subcategories(todayData.subcategories)
    if (Array.isArray(todayData.units)) Units(todayData.units)
    if (Array.isArray(todayData.taxRates) && todayData.taxRates.length) TaxRates(todayData.taxRates)
    if (Array.isArray(todayData.employees)) Employees(todayData.employees)
  }, [screen, todayData])

  const refresh = useCallback(async () => {
    if (!enabled) return { requests: [], items: [] }
    Loading(true); ErrorMessage('')
    const [requestResult, itemResult, categoryResult, subcategoryResult, unitResult, taxResult, employeeResult] = await Promise.all([
      loadAll('/item-requests').then((rows) => ({ rows })).catch((cause) => ({ cause })),
      loadAll('/items').then((rows) => ({ rows })).catch((cause) => ({ cause })),
      loadAll('/masters/item-categories').then((rows) => ({ rows })).catch((cause) => ({ cause })),
      loadAll('/masters/item-subcategories').then((rows) => ({ rows })).catch((cause) => ({ cause })),
      loadAll('/masters/units').then((rows) => ({ rows })).catch((cause) => ({ cause })),
      loadAll('/masters/tax-rates').then((rows) => ({ rows })).catch((cause) => ({ cause })),
      loadAll('/employees').then((rows) => ({ rows })).catch(() => ({ rows: [] })),
    ])
    const requestRows = requestResult.rows || []
    const itemRows = itemResult.rows || []
    Requests(requestRows); Items(itemRows)
    Categories(categoryResult.rows || []); Subcategories(subcategoryResult.rows || [])
    Units(unitResult.rows || []); TaxRates(taxResult.rows || []); Employees(employeeResult.rows || [])
    const failure = requestResult.cause || itemResult.cause || categoryResult.cause || subcategoryResult.cause || unitResult.cause || taxResult.cause
    ErrorMessage(failure ? failure?.payload?.error?.message || failure.message || 'Could not load item approval data.' : '')
    Loading(false)
    if (failure && !requestResult.rows && !itemResult.rows) throw failure
    return { requests: requestRows, items: itemRows }
  }, [enabled])

  useEffect(() => {
    if (!autoLoad) return undefined
    refresh().catch(() => {})
    return undefined
  }, [autoLoad, refresh])

  const submit = useCallback(async (body) => {
    const response = await apiRequest('/item-requests', { method: 'POST', body })
    await refresh()
    return unwrap(response)
  }, [refresh])
  const createDirect = useCallback(async (body) => {
    const response = await apiRequest('/items', { method: 'POST', body })
    await refresh()
    return unwrap(response)
  }, [refresh])
  const loadRequestBundle = useCallback(async (id) => {
    const [requestResponse, taxResponse] = await Promise.all([
      apiRequest(`/item-requests/${encodeURIComponent(id)}`),
      taxRates.length ? Promise.resolve(taxRates) : loadAll('/masters/tax-rates').catch(() => []),
    ])
    const resolvedTaxRates = Array.isArray(taxResponse) && taxResponse.length ? taxResponse : taxRates
    if (Array.isArray(taxResponse) && taxResponse.length && taxResponse !== taxRates) TaxRates(taxResponse)
    return { request: unwrap(requestResponse), taxRates: resolvedTaxRates }
  }, [taxRates])
  const loadRequest = useCallback(async (id) => (await loadRequestBundle(id)).request, [loadRequestBundle])
  const approve = useCallback(async (request, edits) => {
    const response = await apiRequest(`/item-requests/${encodeURIComponent(request.id)}/approve`, { method: 'POST', body: { edits, version: request.version } })
    if (autoLoad) await refresh()
    return unwrap(response)
  }, [autoLoad, refresh])
  const reject = useCallback(async (request, reason) => {
    const response = await apiRequest(`/item-requests/${encodeURIComponent(request.id)}/reject`, { method: 'POST', body: { reason: String(reason || '').trim(), version: request.version } })
    if (autoLoad) await refresh()
    return unwrap(response)
  }, [autoLoad, refresh])
  const upload = useCallback(async (file) => {
    const form = new FormData()
    form.append('file', file)
    form.append('purpose', 'item-attachment')
    const response = await apiRequest('/files', { method: 'POST', body: form })
    return unwrap(response)
  }, [])

  return { requests, items, categories, subcategories, units, taxRates, employees, loading, error, refresh, loadRequest, loadRequestBundle, submit, createDirect, approve, reject, upload, user }
}
