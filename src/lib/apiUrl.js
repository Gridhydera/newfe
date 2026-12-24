const defaultApiBase = process.env.NODE_ENV === 'production'
  ? 'https://gridv2api.clearenergy.ai/api/v1'
  : 'http://localhost:4000/api/v1'

export const GRID_API_BASE_URL = normalizeApiBase(
  process.env.NEXT_PUBLIC_GRID_API_BASE_URL || defaultApiBase,
)

export function normalizeApiBase(base) {
  const withoutTrailingSlashes = String(base || '').trim().replace(/\/+$/, '')
  const withoutRepeatedPrefixes = withoutTrailingSlashes.replace(/(?:\/api\/v1)+$/i, '')
  return `${withoutRepeatedPrefixes}/api/v1`
}

export function buildApiUrl(path = '', base = GRID_API_BASE_URL) {
  const apiBase = normalizeApiBase(base)
  const withoutLeadingSlashes = String(path || '').trim().replace(/^\/+/, '')
  const withoutRepeatedPrefixes = withoutLeadingSlashes.replace(/^(?:api\/v1\/?)+/i, '')
  return withoutRepeatedPrefixes ? `${apiBase}/${withoutRepeatedPrefixes}` : apiBase
}

export function socketOrigin() {
  const configured = process.env.NEXT_PUBLIC_SOCKET_URL || GRID_API_BASE_URL
  try {
    return new URL(configured).origin
  } catch {
    return typeof window !== 'undefined' ? window.location.origin : 'http://localhost:4000'
  }
}

export function apiUrl(path = '') {
  // Keep browser auth cookies first-party on local and temporary hosted origins.
  // The canonical production site can call the API directly.
  if (typeof window !== 'undefined' && window.location?.hostname && window.location.hostname !== 'gridv2.clearenergy.ai') {
    return buildApiUrl(path, '/api/v1')
  }
  return buildApiUrl(path, GRID_API_BASE_URL)
}
