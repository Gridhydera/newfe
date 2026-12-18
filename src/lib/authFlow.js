// Restrict post-login destinations to local application paths.
/** @param {unknown} value @param {string} [fallback] */
export function safeNext(value, fallback = '/today') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || /[\\\x00-\x20]/.test(value)) return fallback
  try {
    const url = new URL(value, 'https://grid.invalid')
    return url.origin === 'https://grid.invalid' && url.pathname !== '/login' ? value : fallback
  } catch { return fallback }
}
