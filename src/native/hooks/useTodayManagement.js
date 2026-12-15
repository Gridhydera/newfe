import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../../lib/api'

function unwrap(response) {
  const value = response?.data ?? response
  return value?.data ?? value
}

export function useTodayManagement(screen, routeKey = '') {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(screen === 'today')
  const [error, setError] = useState('')
  const refresh = useCallback(async () => {
    if (screen !== 'today') return null
    setLoading(true)
    setError('')
    try {
      const result = unwrap(await apiRequest('/today'))
      setData(result || null)
      return result
    } catch (cause) {
      setData(null)
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load Today data.')
      throw cause
    } finally {
      setLoading(false)
    }
  }, [screen])

  useEffect(() => {
    let active = true
    if (screen !== 'today') {
      setLoading(false)
      return undefined
    }
    setLoading(true)
    setError('')
    apiRequest('/today')
      .then((response) => {
        if (active) setData(unwrap(response) || null)
      })
      .catch((cause) => {
        if (!active) return
        setData(null)
        setError(cause?.payload?.error?.message || cause?.message || 'Could not load Today data.')
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [screen, routeKey])

  return { data, loading, error, refresh }
}
