import { apiRequest } from './api'

const PAUSE_KEY = 'grid:tracking-paused'
const MIN_SEND_INTERVAL_MS = 15000

export function setTrackingPaused(paused) {
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (paused) sessionStorage.setItem(PAUSE_KEY, '1')
      else sessionStorage.removeItem(PAUSE_KEY)
    }
  } catch {}
}

export function isTrackingPaused() {
  try {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(PAUSE_KEY) === '1'
  } catch {
    return false
  }
}

export function startBackgroundTracking(user) {
  if (
    typeof window === 'undefined' ||
    typeof navigator === 'undefined' ||
    !navigator.geolocation ||
    !user?.id ||
    isTrackingPaused()
  ) {
    return () => {}
  }

  let cancelled = false
  let watchId = null
  let sessionId = null
  let lastSentAt = 0

  const clearWatch = () => {
    if (watchId != null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId)
      watchId = null
    }
  }

  const sendPoint = async (position, force = false) => {
    if (cancelled || !sessionId || !position?.coords) return
    const now = Date.now()
    if (!force && now - lastSentAt < MIN_SEND_INTERVAL_MS) return
    lastSentAt = now
    try {
      await apiRequest('/tracking/locations', {
        method: 'POST',
        body: {
          sessionId,
          point: {
            capturedAt: new Date(position.timestamp || now).toISOString(),
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracyMetres: position.coords.accuracy,
            speedMetresPerSecond: position.coords.speed,
            headingDegrees: position.coords.heading,
          },
        },
      })
    } catch {}
  }

  const begin = async () => {
    try {
      const getPosition = (highAccuracy) => new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: highAccuracy,
          maximumAge: 60000,
          timeout: highAccuracy ? 10000 : 15000,
        })
      })
      const initialPos = await getPosition(true).catch(() => getPosition(false))
      if (cancelled || isTrackingPaused()) return

      const statusRes = await apiRequest('/tracking/status').catch(() => null)
      if (cancelled) return
      sessionId = statusRes?.data?.session?.id || null

      if (!sessionId) {
        const startRes = await apiRequest('/tracking/start', {
          method: 'POST',
          body: { deviceId: 'web-browser' },
        }).catch(() => null)
        if (cancelled) return
        sessionId = startRes?.data?.id || null
      }
      if (!sessionId) return

      await sendPoint(initialPos, true)
      if (cancelled) return

      watchId = navigator.geolocation.watchPosition(
        (pos) => { void sendPoint(pos, false) },
        () => {},
        { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 },
      )
    } catch {
      // Geolocation permission denied or unavailable; do not block app usage.
    }
  }

  const onStop = () => {
    cancelled = true
    sessionId = null
    clearWatch()
  }

  window.addEventListener('grid:tracking-stop', onStop)
  window.addEventListener('grid:auth-expired', onStop)
  void begin()

  return () => {
    cancelled = true
    clearWatch()
    window.removeEventListener('grid:tracking-stop', onStop)
    window.removeEventListener('grid:auth-expired', onStop)
  }
}
