import { useCallback, useEffect, useRef, useState } from 'react'
import { apiRequest } from '../../lib/api'
import { useMutationEpoch } from '../../lib/mutationSync'
import { buildTodayQueryParams } from '../lib/dashboardHelpers'

function unwrap(response) {
  const value = response?.data ?? response
  return value?.data ?? value
}

export function useTodayManagement(screen, routeKey = '', officeId = '') {
  const [data, setData] = useState(null)
  const dataRef = useRef(null)
  dataRef.current = data
  const seqRef = useRef(0)
  const coreMutationEpoch = useMutationEpoch(['/today', '/leads', '/tasks', '/visits', '/follow-ups'])
  const extraMutationEpoch = useMutationEpoch(['/attendance', '/leave', '/item-requests', '/inventory', '/announcements'])
  const mutationEpoch = coreMutationEpoch + extraMutationEpoch
  const [loading, setLoading] = useState(screen === 'today')
  const [error, setError] = useState('')
  const refresh = useCallback(async (overrideOfficeId) => {
    if (screen !== 'today') return null
    const seq = ++seqRef.current
    const params = buildTodayQueryParams({ officeId: overrideOfficeId ?? officeId })
    const query = params.toString()
    if (!dataRef.current) setLoading(true)
    setError('')
    try {
      const result = unwrap(await apiRequest(`/today${query ? `?${query}` : ''}`))
      if (seq !== seqRef.current) return null
      setData(result || null)
      return result
    } catch (cause) {
      if (seq !== seqRef.current) return null
      if (!dataRef.current) setData(null)
      setError(cause?.payload?.error?.message || cause?.message || 'Could not load Today data.')
      throw cause
    } finally {
      if (seq === seqRef.current) setLoading(false)
    }
  }, [officeId, screen])

  useEffect(() => {
    let active = true
    if (screen !== 'today') {
      setLoading(false)
      return undefined
    }
    const seq = ++seqRef.current
    const params = buildTodayQueryParams({ officeId })
    const query = params.toString()
    if (!dataRef.current) setLoading(true)
    setError('')
    apiRequest(`/today${query ? `?${query}` : ''}`)
      .then((response) => {
        if (active && seq === seqRef.current) setData(unwrap(response) || null)
      })
      .catch((cause) => {
        if (!active || seq !== seqRef.current) return
        if (!dataRef.current) setData(null)
        setError(cause?.payload?.error?.message || cause?.message || 'Could not load Today data.')
      })
      .finally(() => { if (active && seq === seqRef.current) setLoading(false) })
    return () => { active = false }
  }, [screen, routeKey, officeId, mutationEpoch])

  return { data, loading, error, refresh }
}
