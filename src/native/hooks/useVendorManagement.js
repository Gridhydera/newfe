import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { buildApiUrl } from '../../lib/apiUrl'

const unwrap = (res) => res?.data ?? res
const asList = (v) => (Array.isArray(v) ? v : Array.isArray(v?.items) ? v.items : [])

const VENDOR_SCREENS = new Set(['vendors', 'vendor-form', 'vendor-page', 'items', 'compare'])

async function downloadFileById(fileId, fallbackName) {
  if (!fileId || typeof window === 'undefined') return
  const dlRes = await fetch(buildApiUrl(`/files/${encodeURIComponent(fileId)}/download`), {
    method: 'GET',
    credentials: 'include',
  })
  if (!dlRes.ok) throw new Error(`Download failed (HTTP ${dlRes.status})`)
  const blob = await dlRes.blob()
  const disp = dlRes.headers.get('content-disposition') || ''
  const utf8Match = disp.match(/filename\*=UTF-8''([^;]+)/i)
  const asciiMatch = disp.match(/filename="?([^";]+)"?/i)
  const filename = utf8Match ? decodeURIComponent(utf8Match[1]) : asciiMatch ? asciiMatch[1] : fallbackName
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

export function useVendorManagement(screen, vendorId) {
  const active = VENDOR_SCREENS.has(screen)
  const [vendors, setVendors] = useState([])
  const [allQuotes, setAllQuotes] = useState([])
  const [items, setItems] = useState([])
  const [itemsTotal, setItemsTotal] = useState(0)
  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [detail, setDetail] = useState(null)
  const [detailQuotes, setDetailQuotes] = useState([])
  const [detailDocuments, setDetailDocuments] = useState([])
  const [detailPerformance, setDetailPerformance] = useState(null)
  const [detailBank, setDetailBank] = useState(null)
  const [comparison, setComparison] = useState([])
  const [masters, setMasters] = useState({
    vendorTypes: [],
    vendorCategories: [],
    itemCategories: [],
    itemSubcategories: [],
    units: [],
    documentTypes: [],
    states: [],
    taxRates: [],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [epoch, setEpoch] = useState(0)

  const refresh = useCallback(() => setEpoch((e) => e + 1), [])

  useEffect(() => {
    if (!active) return
    let current = true
    setLoading(true)
    Promise.all([
      apiRequest('/vendors?page=1&pageSize=200').catch(() => null),
      apiRequest('/items?page=1&pageSize=200').catch(() => null),
      apiRequest('/purchase-orders?page=1&pageSize=100').catch(() => null),
      apiRequest('/masters/vendor-types?page=1&pageSize=50').catch(() => null),
      apiRequest('/masters/vendor-categories?page=1&pageSize=50').catch(() => null),
      apiRequest('/masters/item-categories?page=1&pageSize=100').catch(() => null),
      apiRequest('/masters/item-subcategories?page=1&pageSize=200').catch(() => null),
      apiRequest('/masters/units?page=1&pageSize=100').catch(() => null),
      apiRequest('/masters/document-types?page=1&pageSize=50').catch(() => null),
      apiRequest('/masters/states?page=1&pageSize=100').catch(() => null),
      apiRequest('/masters/tax-rates?page=1&pageSize=50').catch(() => null),
    ])
      .then(([vRes, iRes, poRes, vtRes, vcRes, icRes, isRes, uRes, dtRes, stRes, trRes]) => {
        if (!current) return
        if (vRes) {
          const loadedVendors = asList(unwrap(vRes))
          setVendors(loadedVendors)
          if (loadedVendors.length > 0 && (screen === 'vendors' || screen === 'items' || screen === 'compare')) {
            Promise.all(
              loadedVendors.map((v) =>
                apiRequest(`/vendors/${encodeURIComponent(v.id)}/quotes?page=1&pageSize=100`)
                  .then((qRes) => asList(unwrap(qRes)).map((q) => ({ ...q, vendor: v })))
                  .catch(() => []),
              ),
            ).then((chunks) => {
              if (current) setAllQuotes(chunks.flat())
            })
          }
        }
        if (iRes) {
          const firstList = asList(unwrap(iRes))
          const total = Number(iRes?.meta?.total ?? firstList.length)
          setItems(firstList)
          setItemsTotal(total)
          if (total > firstList.length) {
            const pages = Math.ceil(total / 200)
            const rest = []
            for (let p = 2; p <= pages; p++) {
              rest.push(apiRequest(`/items?page=${p}&pageSize=200`).then((r) => asList(unwrap(r))).catch(() => []))
            }
            Promise.all(rest).then((chunks) => {
              if (current) setItems([...firstList, ...chunks.flat()])
            })
          }
        }
        if (poRes) setPurchaseOrders(asList(unwrap(poRes)))
        setMasters({
          vendorTypes: vtRes ? asList(unwrap(vtRes)) : [],
          vendorCategories: vcRes ? asList(unwrap(vcRes)) : [],
          itemCategories: icRes ? asList(unwrap(icRes)) : [],
          itemSubcategories: isRes ? asList(unwrap(isRes)) : [],
          units: uRes ? asList(unwrap(uRes)) : [],
          documentTypes: dtRes ? asList(unwrap(dtRes)) : [],
          states: stRes ? asList(unwrap(stRes)) : [],
          taxRates: trRes ? asList(unwrap(trRes)) : [],
        })
        setError('')
      })
      .catch((cause) => {
        if (current) setError(cause?.payload?.error?.message || cause?.message || 'Could not load vendor data.')
      })
      .finally(() => {
        if (current) setLoading(false)
      })
    return () => {
      current = false
    }
  }, [active, epoch])

  useEffect(() => {
    if (!active || !vendorId || (screen !== 'vendor-page' && screen !== 'vendor-form')) {
      setDetail(null)
      setDetailQuotes([])
      setDetailDocuments([])
      setDetailPerformance(null)
      setDetailBank(null)
      return
    }
    let current = true
    Promise.all([
      apiRequest(`/vendors/${encodeURIComponent(vendorId)}`).catch(() => null),
      apiRequest(`/vendors/${encodeURIComponent(vendorId)}/quotes?page=1&pageSize=100`).catch(() => null),
      apiRequest(`/vendors/${encodeURIComponent(vendorId)}/documents?page=1&pageSize=100`).catch(() => null),
      apiRequest(`/vendors/${encodeURIComponent(vendorId)}/performance`).catch(() => null),
      apiRequest(`/vendors/${encodeURIComponent(vendorId)}/bank-details`).catch(() => null),
    ]).then(([dRes, qRes, docRes, perfRes, bankRes]) => {
      if (!current) return
      if (dRes) setDetail(unwrap(dRes))
      if (qRes) setDetailQuotes(asList(unwrap(qRes)))
      if (docRes) setDetailDocuments(asList(unwrap(docRes)))
      if (perfRes) setDetailPerformance(unwrap(perfRes))
      if (bankRes) setDetailBank(unwrap(bankRes))
    })
    return () => {
      current = false
    }
  }, [active, screen, vendorId, epoch])

  const createVendor = useCallback(async (payload) => {
    const res = await apiRequest('/vendors', { method: 'POST', body: payload })
    refresh()
    return unwrap(res)
  }, [refresh])

  const updateVendor = useCallback(async (id, payload) => {
    const res = await apiRequest(`/vendors/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload })
    refresh()
    return unwrap(res)
  }, [refresh])

  const deleteVendor = useCallback(async (id, version = 1) => {
    const res = await apiRequest(`/vendors/${encodeURIComponent(id)}?version=${encodeURIComponent(version)}`, { method: 'DELETE' })
    refresh()
    return unwrap(res)
  }, [refresh])

  const addQuote = useCallback(async (vid, payload) => {
    const res = await apiRequest(`/vendors/${encodeURIComponent(vid)}/quotes`, {
      method: 'POST',
      body: { ...payload, leadTimeDays: payload.leadTimeDays != null ? String(payload.leadTimeDays) : undefined },
    })
    refresh()
    return unwrap(res)
  }, [refresh])

  const compareItems = useCallback(async (itemIds, vendorIds) => {
    const res = await apiRequest('/quote-comparisons', {
      method: 'POST',
      body: { itemIds, ...(vendorIds?.length ? { vendorIds } : {}) },
    })
    const rows = asList(unwrap(res))
    setComparison(rows)
    return rows
  }, [])

  const exportComparison = useCallback(async (itemIds, format = 'xlsx') => {
    const res = await apiRequest('/quote-comparisons/export', {
      method: 'POST',
      body: { itemIds, format },
    })
    const job = unwrap(res)
    if (job?.resultFileId) await downloadFileById(job.resultFileId, `Vendor_Price_Comparison.${format}`)
    return job
  }, [])

  const createPurchaseOrder = useCallback(async (payload) => {
    const res = await apiRequest('/purchase-orders', { method: 'POST', body: payload })
    refresh()
    return unwrap(res)
  }, [refresh])

  const exportVendors = useCallback(async (format = 'csv') => {
    const res = await apiRequest('/vendors/export', { method: 'POST', body: { format } })
    const job = unwrap(res)
    if (job?.resultFileId) await downloadFileById(job.resultFileId, `Vendors_Register.${format}`)
    return job
  }, [])

  const activeVendorIds = new Set(
    vendors
      .filter((v) => String(v.status || 'Active').toLowerCase() !== 'blacklisted')
      .map((v) => v.id),
  )
  const coveredHeads = new Set([
    ...vendors
      .filter((v) => activeVendorIds.has(v.id))
      .flatMap((v) => (v.categoryName ? [v.categoryName] : Array.isArray(v.categoryIds) ? v.categoryIds : [])),
    ...allQuotes
      .filter((q) => activeVendorIds.has(q.vendorId || q.vendor?.id))
      .map((q) => q.categoryName),
  ].filter(Boolean))

  const totalBoqHeads = (masters.itemCategories || []).length || 13
  const missingHeadNames = (masters.itemCategories || [])
    .map((c) => c.name || c.code)
    .filter((name) => name && !coveredHeads.has(name))

  const kpis = {
    totalVendors: vendors.length,
    activeVendors: activeVendorIds.size,
    blacklistedVendors: vendors.length - activeVendorIds.size,
    totalQuotes: allQuotes.length,
    boqHeadsCovered: coveredHeads.size,
    totalBoqHeads,
    coveredHeadNames: [...coveredHeads],
    missingHeadNames,
    multiQuoteItems: Object.values(
      allQuotes.reduce((acc, q) => {
        const k = q.itemId || q.itemName
        if (k) acc[k] = (acc[k] || 0) + 1
        return acc
      }, {}),
    ).filter((c) => c >= 2).length,
    posThisMonth: purchaseOrders.length,
  }

  return {
    vendors,
    allQuotes,
    kpis,
    items,
    itemsTotal,
    purchaseOrders,
    detail,
    detailQuotes,
    detailDocuments,
    detailPerformance,
    detailBank,
    comparison,
    masters,
    loading,
    error,
    refresh,
    createVendor,
    updateVendor,
    deleteVendor,
    addQuote,
    compareItems,
    exportComparison,
    createPurchaseOrder,
    exportVendors,
  }
}
