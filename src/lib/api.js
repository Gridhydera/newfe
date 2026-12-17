import { cachedGet, clearApiCache, invalidationPrefixesForMutation, invalidateApiCache, setCacheScope } from './apiCache.js'
import { apiUrl } from './apiUrl.js'

const CSRF_KEY = 'grid.csrfToken'
let csrfToken = null
let unauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler
}

export function getCsrfToken() {
  if (csrfToken) return csrfToken
  if (typeof window === 'undefined') return null
  try {
    csrfToken = window.localStorage.getItem(CSRF_KEY)
  } catch {}
  return csrfToken
}

export function saveCsrfToken(token) {
  csrfToken = token || null
  if (typeof window === 'undefined') return
  try {
    if (token) window.localStorage.setItem(CSRF_KEY, token)
    else window.localStorage.removeItem(CSRF_KEY)
  } catch {}
}

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

export async function apiRequest(
  path,
  { method = 'GET', body, headers: initialHeaders, csrf = true, onUnauthorized = true, forceCache = false, ...options } = {},
) {
  const verb = method.toUpperCase(),
    headers = new Headers(initialHeaders || {})
  if (body !== undefined && !(body instanceof FormData) && !headers.has('Content-Type'))
    headers.set('Content-Type', 'application/json')
  if (csrf && !['GET', 'HEAD', 'OPTIONS'].includes(verb)) {
    const token = getCsrfToken()
    if (token) headers.set('X-CSRF-Token', token)
  }
  const execute = async () => {
    const response = await fetch(apiUrl(path), {
      ...options,
      method: verb,
      headers,
      credentials: 'include',
      cache: 'no-store',
      body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
    })
    let payload = null
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) payload = await response.json()
    else if (response.status !== 204) payload = { error: { message: await response.text() } }
    if (!response.ok) {
      const message = payload?.error?.message || payload?.message || `Request failed (${response.status})`
      if (response.status === 401 && onUnauthorized) {
        clearApiCache()
        unauthorizedHandler?.()
      }
      throw new ApiError(message, response.status, payload)
    }
    return payload
  }
  if (verb === 'GET' && !options.signal) {
    return cachedGet(path, execute, { force: forceCache })
  }
  const result = await execute()
  if (!['GET', 'HEAD', 'OPTIONS'].includes(verb)) {
    const prefixes = invalidationPrefixesForMutation(path)
    if (prefixes.length) invalidateApiCache(prefixes)
  }
  return result
}

export const authApi = {
  async login(email, password) {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: { email, password },
      csrf: false,
      onUnauthorized: false,
    })
    const data = result?.data
    if (!data?.csrfToken || !data?.user)
      throw new ApiError('The server returned an incomplete login response', 502, result)
    saveCsrfToken(data.csrfToken)
    setCacheScope(data.user)
    return data.user
  },
  async config() {
    const result = await apiRequest('/auth/config', { csrf: false, onUnauthorized: false })
    return result?.data || { authMode: 'hybrid', zohoConfigured: false, allowedDomains: ['clearenergy.ai'], webIdleMinutes: 480 }
  },
  zohoSignInUrl(returnTo = '/today') {
    const query = new URLSearchParams({ platform: 'web', returnTo })
    return apiUrl(`/auth/zoho/start?${query}`)
  },
  async me({ bootstrapCsrf = false } = {}) {
    const result = await apiRequest(bootstrapCsrf ? '/auth/me?bootstrapCsrf=1' : '/auth/me')
    const data = result?.data
    if (data?.csrfToken) saveCsrfToken(data.csrfToken)
    if (data) setCacheScope(data)
    return data
  },
  async logout() {
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } finally {
      saveCsrfToken(null)
      clearApiCache()
      setCacheScope(null)
    }
  },
}
