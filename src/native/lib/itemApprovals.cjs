function responseRows(response) {
  const payload = response?.data ?? response
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.items)) return payload.items
  return []
}

function quoteItems(items, requests, user) {
  const actorIds = new Set([user?.id, user?.employeeId].filter(Boolean).map(String))
  const available = (items || []).filter((item) => item.active !== false && item.status !== 'inactive')
  const approvedIds = new Set(available.map((item) => item.id))
  const ownPending = (requests || []).filter((request) => request.status === 'pending' && actorIds.has(String(request.ownerId || '')) && !approvedIds.has(request.itemId))
  return [
    ...available.map((item) => ({ id: item.id, name: item.name, item, pending: false })),
    ...ownPending.map((request) => ({ id: `request:${request.id}`, name: request.name, item: request, request, pending: true })),
  ]
}

function itemRequestBody(values, origin = 'items', attachmentIds = []) {
  const cost = Number(values.purchaseCost)
  const selling = String(values.sellingPrice || '').trim()
  const pack = String(values.packQuantity || '').trim()
  let specifications = {}
  const specificationText = String(values.specifications || '').trim()
  if (specificationText) {
    try { specifications = JSON.parse(specificationText) } catch { specifications = { notes: specificationText } }
  }
  const body = {
    name: String(values.name || '').trim(),
    categoryId: values.categoryId,
    subcategoryId: values.subcategoryId,
    unitId: values.unitId,
    purchaseCost: Number.isFinite(cost) ? String(cost) : '',
    specifications,
    serialTracked: Boolean(values.serialTracked),
    origin,
    attachmentIds,
  }
  for (const [source, target] of [['description', 'description'], ['hsnCode', 'hsnCode'], ['gstRateId', 'gstRateId'], ['sku', 'sku'], ['make', 'make']]) {
    const value = String(values[source] || '').trim()
    if (value) body[target] = value
  }
  if (selling) body.sellingPrice = selling
  if (pack) body.packQuantity = pack
  if (origin === 'quote') body.proposedQuote = { source: 'quotation' }
  return body
}

function requestStatus(request) {
  const status = String(request?.status || '').toLowerCase()
  return status === 'approved' || status === 'rejected' ? status : 'pending'
}

module.exports = { responseRows, quoteItems, itemRequestBody, requestStatus }
