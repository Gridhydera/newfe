import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { ApiError, authApi, getCsrfToken, saveCsrfToken, setUnauthorizedHandler } from '../lib/api'
import { setCacheScope } from '../lib/apiCache'
import { setAuthIdentity } from '../lib/authIdentity'
import { setTrackingPaused, startBackgroundTracking } from '../lib/backgroundTracking'
import LoginPage from '../pages/login'

import { safeNext } from '../lib/authFlow'

export default function AuthGate({ children }) {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [state, setState] = useState('checking')
  const [error, setError] = useState('')
  const [authConfig, setAuthConfig] = useState(null)
  const initialCheck = useRef(false)
  const isLogin = router.pathname === '/login'

  const expire = useCallback(() => {
    setAuthIdentity(null)
    saveCsrfToken(null)
    setCacheScope(null)
    setUser(null)
    setState('signed-out')
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(expire)
    const onExpired = () => expire()
    const onLogout = () => {
      void logout()
    }
    window.addEventListener('grid:auth-expired', onExpired)
    window.addEventListener('grid:logout', onLogout)
    return () => {
      setUnauthorizedHandler(null)
      window.removeEventListener('grid:auth-expired', onExpired)
      window.removeEventListener('grid:logout', onLogout)
    }
  }, [expire])

  useEffect(() => {
    if (!router.isReady || !isLogin) return undefined
    let active = true
    authApi.config().then((cfg) => { if (active) setAuthConfig(cfg) }).catch(() => {})
    return () => { active = false }
  }, [isLogin, router.isReady])

  useEffect(() => {
    if (!router.isReady || initialCheck.current) return
    initialCheck.current = true
    if (isLogin && !getCsrfToken()) {
      setState('signed-out')
      return undefined
    }
    let active = true
    const needsCsrf = !getCsrfToken()
    authApi
      .me({ bootstrapCsrf: needsCsrf })
      .then((current) => {
        if (!active) return
        if (!getCsrfToken()) {
          setAuthIdentity(null)
          setUser(null)
          setState('signed-out')
          setError('Your sign-in needs to be refreshed. Please sign in again.')
        } else {
          setAuthIdentity(current)
          setUser(current)
          setState('signed-in')
        }
      })
      .catch((cause) => {
        if (!active) return
        setAuthIdentity(null)
        saveCsrfToken(null)
        setUser(null)
        setState('signed-out')
        if (!(cause instanceof ApiError && cause.status === 401))
          setError(cause.message || 'Could not reach the sign-in service.')
      })
    return () => {
      active = false
    }
  }, [router.isReady])

  useEffect(() => {
    if (!router.isReady || state === 'checking') return
    if (state === 'signed-out' && !isLogin) {
      const next = router.asPath && router.asPath !== '/' ? `?next=${encodeURIComponent(router.asPath)}` : ''
      router.replace(`/login${next}`)
    } else if (state === 'signed-in' && isLogin) {
      router.replace(safeNext(router.query.next))
    }
  }, [isLogin, router, router.isReady, router.asPath, router.query.next, state])

  useEffect(() => {
    if (state !== 'signed-in' || !user?.id) return undefined
    return startBackgroundTracking(user)
  }, [state, user?.id])

  const logout = async () => {
    setTrackingPaused(false)
    try {
      await authApi.logout()
    } catch {}
    setAuthIdentity(null)
    setUser(null)
    setState('signed-out')
    setError('')
    await router.replace('/login')
  }

  const zohoQuery = isLogin ? { error: router.query.error, email: router.query.email, domain: router.query.domain, next: safeNext(router.query.next) } : null
  if (isLogin && state === 'checking')
    return <LoginPage error={error} checking authConfig={authConfig} zohoQuery={zohoQuery} />
  if (state === 'checking')
    return (
      <div className="grid-auth-loading" aria-live="polite">
        Checking your session…
      </div>
    )
  if (isLogin) {
    if (state === 'signed-in')
      return (
        <div className="grid-auth-loading" aria-live="polite">
          Opening Grid…
        </div>
      )
    return <LoginPage error={error} authConfig={authConfig} zohoQuery={zohoQuery} />
  }
  if (state !== 'signed-in')
    return (
      <div className="grid-auth-loading" aria-live="polite">
        Opening sign in…
      </div>
    )
  return <>{children(user, logout)}</>
}
