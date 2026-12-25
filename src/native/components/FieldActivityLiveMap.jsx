import { useEffect, useRef, useState } from 'react'

const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
let mapsPromise = null

function loadGoogleMaps() {
  if (!mapsKey) return Promise.reject(new Error('Google Maps API key is not configured'))
  if (globalThis.google?.maps) return Promise.resolve(globalThis.google.maps)
  if (!mapsPromise) {
    mapsPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapsKey)}`
      script.async = true
      script.onload = () => resolve(globalThis.google.maps)
      script.onerror = () => reject(new Error('Google Maps failed to load'))
      document.head.appendChild(script)
    })
  }
  return mapsPromise
}

const isValidCoord = (p) =>
  p &&
  p.latitude != null &&
  p.longitude != null &&
  Number.isFinite(Number(p.latitude)) &&
  Number.isFinite(Number(p.longitude)) &&
  Number(p.latitude) >= -90 &&
  Number(p.latitude) <= 90 &&
  Number(p.longitude) >= -180 &&
  Number(p.longitude) <= 180

const STATUS_COLORS = {
  live: '#1B5E3F',
  stationary: '#2F5D8A',
  stale: '#C08A1E',
  offline: '#6B7280',
}

export default function FieldActivityLiveMap({
  locations = [],
  selectedEmployeeId = '',
  routeData = null,
  replayProgress = 1000,
  isReplaying = false,
  loading = false,
  error = '',
  socketState = 'Connecting',
  zoomSignal = 0,
  onSelectEmployee,
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef(new Map())
  const routeLineRef = useRef(null)
  const replayMarkerRef = useRef(null)
  const stopMarkersRef = useRef([])
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState('')
  const lastZoomSignalRef = useRef(zoomSignal)

  useEffect(() => {
    let active = true
    loadGoogleMaps()
      .then((maps) => {
        if (!active || !containerRef.current) return
        if (!mapRef.current) {
          mapRef.current = new maps.Map(containerRef.current, {
            center: { lat: 17.385, lng: 78.4867 },
            zoom: 11,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
          })
        }
        setMapReady(true)
        setMapError('')
      })
      .catch((err) => {
        if (active) setMapError(err?.message || 'Map unavailable')
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!mapRef.current || zoomSignal === lastZoomSignalRef.current) return
    const delta = zoomSignal > lastZoomSignalRef.current ? 1 : -1
    lastZoomSignalRef.current = zoomSignal
    const currentZoom = Number(mapRef.current.getZoom() || 11)
    mapRef.current.setZoom(Math.max(2, Math.min(20, currentZoom + delta)))
  }, [zoomSignal])

  useEffect(() => {
    if (!mapReady || !mapRef.current || !globalThis.google?.maps) return
    const maps = globalThis.google.maps
    const activeIds = new Set()
    const validLocations = (locations || []).filter(isValidCoord)

    for (const loc of validLocations) {
      activeIds.add(loc.employeeId)
      const position = { lat: Number(loc.latitude), lng: Number(loc.longitude) }
      const status = loc.status || 'offline'
      const labelText = (loc.name || 'E')
        .split(/\s+/)
        .filter(Boolean)
        .map((s) => s[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
      const updatedStr = loc.capturedAt ? new Date(loc.capturedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'No update'
      const title = `${loc.name || 'Employee'} · ${status} · ${updatedStr}`

      let marker = markersRef.current.get(loc.employeeId)
      const icon = {
        path: maps.SymbolPath.CIRCLE,
        scale: loc.employeeId === selectedEmployeeId ? 11 : 9,
        fillColor: STATUS_COLORS[status] || STATUS_COLORS.offline,
        fillOpacity: 1,
        strokeColor: loc.employeeId === selectedEmployeeId ? '#111827' : '#FFFFFF',
        strokeWeight: loc.employeeId === selectedEmployeeId ? 3 : 2,
      }
      if (!marker) {
        marker = new maps.Marker({
          map: mapRef.current,
          position,
          title,
          label: { text: labelText, color: '#FFFFFF', fontSize: '10px', fontWeight: '700' },
          icon,
        })
        marker.addListener('click', () => onSelectEmployee?.(loc.employeeId))
        markersRef.current.set(loc.employeeId, marker)
      } else {
        marker.setPosition(position)
        marker.setTitle(title)
        marker.setIcon(icon)
      }
    }

    for (const [empId, marker] of markersRef.current.entries()) {
      if (!activeIds.has(empId)) {
        marker.setMap(null)
        markersRef.current.delete(empId)
      }
    }

    if (validLocations.length > 0 && !selectedEmployeeId && markersRef.current.size === validLocations.length) {
      const bounds = new maps.LatLngBounds()
      validLocations.forEach((loc) => bounds.extend({ lat: Number(loc.latitude), lng: Number(loc.longitude) }))
      if (validLocations.length === 1) {
        mapRef.current.setCenter(bounds.getCenter())
        mapRef.current.setZoom(13)
      } else {
        mapRef.current.fitBounds(bounds)
      }
    }
  }, [mapReady, locations, selectedEmployeeId, onSelectEmployee])

  useEffect(() => {
    if (!mapReady || !mapRef.current || !globalThis.google?.maps) return
    const maps = globalThis.google.maps
    routeLineRef.current?.setMap(null)
    routeLineRef.current = null
    stopMarkersRef.current.forEach((m) => m.setMap(null))
    stopMarkersRef.current = []

    const pts = (routeData?.points || []).filter(isValidCoord)
    if (pts.length > 0) {
      const fullPath = pts.map((p) => ({ lat: Number(p.latitude), lng: Number(p.longitude) }))
      const bounds = new maps.LatLngBounds()
      fullPath.forEach((pt) => bounds.extend(pt))
      if (fullPath.length === 1) {
        mapRef.current.setCenter(fullPath[0])
        mapRef.current.setZoom(14)
      } else {
        mapRef.current.fitBounds(bounds)
      }
    }

    for (const stop of routeData?.stops || []) {
      if (!isValidCoord(stop)) continue
      stopMarkersRef.current.push(
        new maps.Marker({
          map: mapRef.current,
          position: { lat: Number(stop.latitude), lng: Number(stop.longitude) },
          title: `Unplanned stop · ${Math.round(Number(stop.minutes || 0))} min`,
          icon: {
            path: maps.SymbolPath.CIRCLE,
            scale: 6,
            fillColor: '#C08A1E',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 1.5,
          },
        }),
      )
    }
  }, [mapReady, routeData])

  useEffect(() => {
    const maps = globalThis.google?.maps
    if (!mapReady || !mapRef.current || !maps) return
    routeLineRef.current?.setMap(null)
    routeLineRef.current = null
    replayMarkerRef.current?.setMap(null)
    replayMarkerRef.current = null

    const pts = (routeData?.points || []).filter(isValidCoord)
    if (!pts.length) return
    const ratio = Math.max(0, Math.min(1, Number(replayProgress ?? 1000) / 1000))
    const endIdx = Math.min(pts.length - 1, Math.max(0, Math.round(ratio * (pts.length - 1))))
    const visiblePts = pts.slice(0, endIdx + 1)
    const path = visiblePts.map((p) => ({ lat: Number(p.latitude), lng: Number(p.longitude) }))
    routeLineRef.current = new maps.Polyline({
      map: mapRef.current,
      path,
      strokeColor: '#1B5E3F',
      strokeWeight: 4,
      strokeOpacity: 0.9,
    })
    if (isReplaying || ratio < 1) {
      const head = path[path.length - 1]
      const headPoint = visiblePts[visiblePts.length - 1]
      replayMarkerRef.current = new maps.Marker({
        map: mapRef.current,
        position: head,
        title: `Replay · ${headPoint?.timestamp || headPoint?.capturedAt ? new Date(headPoint.timestamp || headPoint.capturedAt).toLocaleTimeString() : ''}`,
        icon: {
          path: maps.SymbolPath.CIRCLE,
          scale: 9,
          fillColor: '#1B5E3F',
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 3,
        },
        zIndex: 999,
      })
    }
  }, [mapReady, routeData, replayProgress, isReplaying])

  const validCount = (locations || []).filter(isValidCoord).length

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 420 }}>
      <div
        ref={containerRef}
        role="application"
        aria-label="Field activity live map"
        style={{ width: '100%', height: '100%', minHeight: 420, background: '#E7ECE8' }}
      />
      {(mapError || error) && (
        <div
          role="alert"
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            right: 56,
            background: '#FEF2F2',
            color: '#991B1B',
            border: '1px solid #FECACA',
            borderRadius: 8,
            padding: '8px 12px',
            fontSize: 12,
          }}
        >
          {mapError || error}
        </div>
      )}
      {!loading && !mapError && !error && validCount === 0 && (
        <div
          style={{
            position: 'absolute',
            bottom: 14,
            left: 14,
            background: 'rgba(255,255,255,0.94)',
            color: '#374151',
            border: '1px solid #D1D5DB',
            borderRadius: 8,
            padding: '6px 10px',
            fontSize: 12,
          }}
        >
          No permitted live GPS locations for the current filters · Socket: {socketState}
        </div>
      )}
    </div>
  )
}
