const MAX_CACHE_ENTRIES = 200
const invalidationListeners = new Set()
export function subscribeApiInvalidation(listener) { invalidationListeners.add(listener); return () => invalidationListeners.delete(listener) }

const entries = new Map()
const inflight = new Map()
let cacheScope = 'anon'
let cacheEpoch = 0

export function setCacheScope(user) {
  const permsKey = Array.isArray(user?.modulePermissions)
    ? user.modulePermissions
        .map((p) => `${p?.moduleCode || ''}:${(p?.actions || []).join(',')}:${p?.scope || ''}`)
        .sort()
        .join(';')
    : ''
  const nextScope = user?.id
    ? `${user.id}:${user.organizationId || 'org'}:${user.roleCode || 'role'}:${permsKey}`
    : 'anon'
  if (nextScope !== cacheScope) {
    cacheScope = nextScope
    clearApiCache()
  }
}

export function getApiCacheEpoch() { return cacheEpoch }

export function getCacheScope() {
  return cacheScope
}

export function clearApiCache() {
  cacheEpoch += 1
  entries.clear()
  inflight.clear()
}

export function getCachePolicy(path) {
  const clean = String(path || '').split('?')[0]
  if (!clean || clean.startsWith('/auth/')) return null
  if (clean.startsWith('/price-bases') || clean.startsWith('/proposals/')) return null

  if (clean === '/trash') return { ttlMs: 20_000, swr: true }
  if (clean === '/search') return { ttlMs: 5_000, swr: false }
  if (clean === '/today') return { ttlMs: 20_000, swr: true }
  if (clean === '/dashboard') return { ttlMs: 30_000, swr: true }
  if (clean === '/tasks' || clean === '/tasks/summary' || clean === '/comments' || clean === '/reminders') {
    return { ttlMs: 20_000, swr: true }
  }
  if (clean.startsWith('/tasks/')) return { ttlMs: 20_000, swr: true }
  if (clean === '/leads' || clean === '/leads/summary' || clean === '/follow-ups') {
    return { ttlMs: 20_000, swr: true }
  }
  if (clean.startsWith('/leads/') && clean !== '/leads/form-options') {
    return { ttlMs: 20_000, swr: true }
  }
  if (clean === '/leads/form-options' || clean.startsWith('/masters/')) {
    return { ttlMs: 5 * 60_000, swr: true }
  }
  if (
    clean === '/employees' ||
    clean.startsWith('/employees/') ||
    clean === '/offices' ||
    clean.startsWith('/offices/') ||
    clean === '/roles' ||
    clean.startsWith('/roles/') ||
    clean === '/users' ||
    clean === '/permissions/catalog' ||
    clean.startsWith('/settings/')
  ) {
    return { ttlMs: 3 * 60_000, swr: true }
  }
  if (clean === '/items') {
    return { ttlMs: 60_000, swr: true }
  }
  if (
    clean === '/vendors' ||
    clean.startsWith('/vendors/') ||
    clean === '/quotes' ||
    clean.startsWith('/quotes/') ||
    clean === '/proposals' ||
    clean.startsWith('/leave/') ||
    clean === '/announcements' ||
    clean === '/notifications'
  ) {
    return { ttlMs: 30_000, swr: true }
  }
  if (clean === '/attendance' || clean.startsWith('/attendance/')) {
    return { ttlMs: 20_000, swr: true }
  }
  if (clean === '/holidays' || clean === '/reporting-timings') {
    return { ttlMs: 3 * 60_000, swr: true }
  }
  return null
}

function keyFor(path) {
  return `${cacheScope}|${path}`
}

function pruneIfNeeded() {
  while (entries.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = entries.keys().next().value
    if (oldestKey === undefined) break
    entries.delete(oldestKey)
  }
}

export function invalidateApiCache(prefixes = []) {
  if (!prefixes.length) return
  cacheEpoch += 1
  for (const key of entries.keys()) {
    const idx = key.indexOf('|')
    const path = idx === -1 ? key : key.slice(idx + 1)
    if (prefixes.some((prefix) => path.startsWith(prefix))) {
      entries.delete(key)
    }
  }
  for (const key of inflight.keys()) {
    const idx = key.indexOf('|')
    const path = idx === -1 ? key : key.slice(idx + 1)
    if (prefixes.some((prefix) => path.startsWith(prefix))) {
      inflight.delete(key)
    }
  }
  for (const listener of invalidationListeners) listener(prefixes)
}

export function invalidationPrefixesForMutation(path) {
  const clean = String(path || '').split('?')[0]
  if (/^\/tasks\/[^/]+\/read$/.test(clean)) return []
  if (clean.startsWith('/trash')) return ['/trash', '/tasks', '/leads', '/follow-ups', '/today', '/dashboard', '/employees', '/offices']
  if (
    clean === '/leads/estimate-preview' ||
    clean === '/proposals/calculation-preview' ||
    clean === '/proposals/sizing-preview' ||
    clean === '/leads/check-duplicate'
  ) {
    return []
  }
  if (clean.startsWith('/tasks') || clean.startsWith('/comments') || clean.startsWith('/reminders')) {
    return ['/tasks', '/trash', '/leads', '/follow-ups', '/today', '/dashboard', '/comments', '/reminders']
  }
  if (clean.startsWith('/leads') || clean.startsWith('/follow-ups') || clean.startsWith('/visits')) {
    return ['/leads', '/trash', '/follow-ups', '/tasks', '/visits', '/today', '/dashboard']
  }
  if (clean.startsWith('/masters') || clean.startsWith('/items') || clean.startsWith('/item-requests')) {
    return ['/masters', '/leads', '/leads/form-options', '/employees', '/items', '/item-requests', '/today', '/dashboard']
  }
  if (
    clean.startsWith('/roles') ||
    clean.startsWith('/employees') ||
    clean.startsWith('/offices') ||
    clean.startsWith('/users') ||
    clean.startsWith('/settings')
  ) {
    return ['/users', '/roles', '/offices', '/employees', '/permissions', '/settings', '/organisation', '/attendance', '/reporting-timings', '/leave', '/today', '/dashboard']
  }
  if (clean.startsWith('/leave') || clean.startsWith('/announcements') || clean.startsWith('/inventory') || clean.startsWith('/attendance')) {
    return ['/today', '/dashboard', '/leave', '/employees', '/announcements', '/inventory', '/attendance']
  }
  if (clean.startsWith('/vendors') || clean.startsWith('/quotes')) {
    return ['/vendors', '/quotes', '/today', '/dashboard']
  }
  if (clean.startsWith('/proposals')) {
    return ['/proposals', '/leads', '/dashboard']
  }
  if (clean.startsWith('/price-bases') || clean.startsWith('/priority-rules') || clean.startsWith('/follow-up-rules')) {
    return ['/price-bases', '/priority-rules', '/follow-up-rules', '/leads', '/leads/form-options', '/today', '/dashboard']
  }
  if (clean.startsWith('/reporting-timings') || clean.startsWith('/holidays')) {
    return ['/reporting-timings', '/holidays', '/attendance', '/employees', '/leave', '/today', '/dashboard']
  }
  if (clean.startsWith('/notifications')) {
    return ['/notifications', '/today']
  }
  return []
}

export async function cachedGet(path, fetcher, { force = false } = {}) {
  const policy = getCachePolicy(path)
  if (cacheScope === 'anon') return fetcher()
  if (!policy) {
    const key = keyFor(path), prior = inflight.get(key)
    if (prior) return prior
    const pending = Promise.resolve().then(fetcher).finally(() => { if (inflight.get(key) === pending) inflight.delete(key) })
    inflight.set(key, pending)
    return pending
  }

  const key = keyFor(path)
  const now = Date.now()
  const existing = !force ? entries.get(key) : null

  if (existing && now - existing.ts < policy.ttlMs) {
    // Refresh LRU order
    entries.delete(key)
    entries.set(key, existing)
    return existing.data
  }

  const startEpoch = cacheEpoch
  const runFetch = () => {
    const inflightExisting = inflight.get(key)
    if (inflightExisting) return inflightExisting

    const promise = Promise.resolve()
      .then(fetcher)
      .then((data) => {
        if (cacheEpoch === startEpoch && key.startsWith(`${cacheScope}|`)) {
          pruneIfNeeded()
          entries.set(key, { data, ts: Date.now() })
        }
        return data
      })
      .finally(() => {
        if (inflight.get(key) === promise) inflight.delete(key)
      })
    inflight.set(key, promise)
    return promise
  }

  const maxStaleMs = Math.max(policy.ttlMs * 4, 60_000)
  if (existing && policy.swr && now - existing.ts < maxStaleMs) {
    // Serve bounded stale data immediately and revalidate in background
    void runFetch().catch(() => {})
    return existing.data
  }

  return runFetch()
}

export function getCacheStats() {
  return { entries: entries.size, inflight: inflight.size, scope: cacheScope, epoch: cacheEpoch }
}
