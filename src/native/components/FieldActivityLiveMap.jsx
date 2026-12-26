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
  offices = [],
  selectedEmployeeId = '',
  routeData = null,
  siteRadiusMetres = 200,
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
  const officeMarkersRef = useRef([])
  const customerOverlaysRef = useRef([])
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

  // Office markers
  useEffect(() => {
    if (!mapReady || !mapRef.current || !globalThis.google?.maps) return
    const maps = globalThis.google.maps
    officeMarkersRef.current.forEach((m) => m.setMap(null))
    officeMarkersRef.current = []

    for (const office of offices || []) {
      if (!isValidCoord(office)) continue
      const pos = { lat: Number(office.latitude), lng: Number(office.longitude) }
      officeMarkersRef.current.push(
        new maps.Marker({
          map: mapRef.current,
          position: pos,
          title: `Office · ${office.name || office.code || 'Office'} (${Number(office.geofenceRadiusMetres || 120)} m radius)`,
          label: { text: 'O', color: '#FFFFFF', fontSize: '10px', fontWeight: '700' },
          icon: {
            path: maps.SymbolPath.CIRCLE,
            scale: 9,
            fillColor: '#0E4A3B',
            fillOpacity: 1,
            strokeColor: '#C9A14A',
            strokeWeight: 2,
          },
          zIndex: 20,
        }),
      )
    }
  }, [mapReady, offices])

  // Employee live pins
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
      const isSelected = loc.employeeId === selectedEmployeeId
      const icon = {
        path: maps.SymbolPath.CIRCLE,
        scale: isSelected ? 12 : 9,
        fillColor: STATUS_COLORS[status] || STATUS_COLORS.offline,
        fillOpacity: 1,
        strokeColor: isSelected ? '#111827' : '#FFFFFF',
        strokeWeight: isSelected ? 3 : 2,
      }
      if (!marker) {
        marker = new maps.Marker({
          map: mapRef.current,
          position,
          title,
          label: { text: labelText, color: '#FFFFFF', fontSize: '10px', fontWeight: '700' },
          icon,
          zIndex: isSelected ? 200 : 100,
        })
        marker.addListener('click', () => onSelectEmployee?.(loc.employeeId))
        markersRef.current.set(loc.employeeId, marker)
      } else {
        marker.setPosition(position)
        marker.setTitle(title)
        marker.setIcon(icon)
        marker.setZIndex(isSelected ? 200 : 100)
      }
    }

    for (const [empId, marker] of markersRef.current.entries()) {
      if (!activeIds.has(empId)) {
        marker.setMap(null)
        markersRef.current.delete(empId)
      }
    }

    const selectedLoc = selectedEmployeeId ? validLocations.find((l) => l.employeeId === selectedEmployeeId) : null
    const hasRoutePoints = (routeData?.points || []).filter(isValidCoord).length > 0
    if (selectedLoc && !hasRoutePoints) {
      mapRef.current.panTo({ lat: Number(selectedLoc.latitude), lng: Number(selectedLoc.longitude) })
      if ((mapRef.current.getZoom() || 11) < 13) mapRef.current.setZoom(13)
    } else if (validLocations.length > 0 && !selectedEmployeeId && markersRef.current.size === validLocations.length) {
      const bounds = new maps.LatLngBounds()
      validLocations.forEach((loc) => bounds.extend({ lat: Number(loc.latitude), lng: Number(loc.longitude) }))
      if (validLocations.length === 1) {
        mapRef.current.setCenter(bounds.getCenter())
        mapRef.current.setZoom(13)
      } else {
        mapRef.current.fitBounds(bounds)
      }
    }
  }, [mapReady, locations, selectedEmployeeId, routeData, onSelectEmployee])

  // Numbered customer stops, 200 m radius circles, and unplanned stop markers
  useEffect(() => {
    if (!mapReady || !mapRef.current || !globalThis.google?.maps) return
    const maps = globalThis.google.maps
    routeLineRef.current?.setMap(null)
    routeLineRef.current = null
    stopMarkersRef.current.forEach((m) => m.setMap(null))
    stopMarkersRef.current = []
    customerOverlaysRef.current.forEach((o) => o.setMap(null))
    customerOverlaysRef.current = []

    const pts = (routeData?.points || []).filter(isValidCoord)
    const rawStops = Array.isArray(routeData?.customerStops) && routeData.customerStops.length
      ? routeData.customerStops
      : (routeData?.visits || []).map((v, idx) => ({
          number: idx + 1,
          customerName: v.customerName || v.leadId || `Stop ${idx + 1}`,
          latitude: v.siteLatitude ?? v.latitude,
          longitude: v.siteLongitude ?? v.longitude,
          radiusMetres: routeData?.siteRadiusMetres || siteRadiusMetres || 200,
          inProgress: !v.checkOutAt && v.status === 'active',
        }))
    const validCustomerStops = rawStops.filter(isValidCoord)

    const bounds = new maps.LatLngBounds()
    let boundCount = 0
    pts.forEach((p) => { bounds.extend({ lat: Number(p.latitude), lng: Number(p.longitude) }); boundCount += 1 })
    validCustomerStops.forEach((s) => { bounds.extend({ lat: Number(s.latitude), lng: Number(s.longitude) }); boundCount += 1 })

    if (boundCount > 0) {
      if (boundCount === 1) {
        mapRef.current.setCenter(bounds.getCenter())
        mapRef.current.setZoom(14)
      } else {
        mapRef.current.fitBounds(bounds)
      }
    }

    for (const stop of validCustomerStops) {
      const center = { lat: Number(stop.latitude), lng: Number(stop.longitude) }
      const radius = Number(stop.radiusMetres || siteRadiusMetres || 200)
      if (typeof maps.Circle === 'function') {
        customerOverlaysRef.current.push(
          new maps.Circle({
            map: mapRef.current,
            center,
            radius,
            strokeColor: '#1B5E3F',
            strokeOpacity: 0.75,
            strokeWeight: 1.5,
            fillColor: '#1B5E3F',
            fillOpacity: 0.08,
            clickable: false,
          }),
        )
      }
      customerOverlaysRef.current.push(
        new maps.Marker({
          map: mapRef.current,
          position: center,
          title: `#${stop.number} ${stop.customerName || 'Customer'} (${radius} m radius)${stop.inProgress ? ' · On site now' : ''}`,
          label: { text: String(stop.number), color: '#FFFFFF', fontSize: '10px', fontWeight: '700' },
          icon: {
            path: maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: stop.inProgress ? '#0F3D27' : '#1B5E3F',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 2,
          },
          zIndex: 150,
        }),
      )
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
            scale: 7,
            fillColor: '#C08A1E',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 2,
          },
          zIndex: 140,
        }),
      )
    }
  }, [mapReady, routeData, siteRadiusMetres])

  // Route polyline and replay marker (time-proportional so dot pauses at stationary stops)
  const pts = (routeData?.points || []).filter(isValidCoord)
  const ratio = Math.max(0, Math.min(1, Number(replayProgress ?? 1000) / 1000))
  let activeReplayPoint = null
  let visiblePts = pts
  if (pts.length >= 2 && (isReplaying || ratio < 1)) {
    const firstMs = Date.parse(pts[0].timestamp || pts[0].capturedAt)
    const lastMs = Date.parse(pts[pts.length - 1].timestamp || pts[pts.length - 1].capturedAt)
    if (Number.isFinite(firstMs) && Number.isFinite(lastMs) && lastMs > firstMs) {
      const targetMs = firstMs + ratio * (lastMs - firstMs)
      let idx = 0
      for (let i = 0; i < pts.length; i += 1) {
        const ms = Date.parse(pts[i].timestamp || pts[i].capturedAt)
        if (ms <= targetMs) idx = i
        else break
      }
      visiblePts = pts.slice(0, idx + 1)
      activeReplayPoint = pts[idx]
    } else {
      const endIdx = Math.min(pts.length - 1, Math.max(0, Math.round(ratio * (pts.length - 1))))
      visiblePts = pts.slice(0, endIdx + 1)
      activeReplayPoint = pts[endIdx]
    }
  } else if (pts.length === 1) {
    activeReplayPoint = pts[0]
  }

  useEffect(() => {
    const maps = globalThis.google?.maps
    if (!mapReady || !mapRef.current || !maps) return
    routeLineRef.current?.setMap(null)
    routeLineRef.current = null
    replayMarkerRef.current?.setMap(null)
    replayMarkerRef.current = null

    if (!visiblePts.length) return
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
        title: `Replay · ${headPoint?.timestamp || headPoint?.capturedAt ? new Date(headPoint.timestamp || headPoint.capturedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}`,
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
  const replayClockLabel = (isReplaying || ratio < 1) && activeReplayPoint
    ? new Date(activeReplayPoint.timestamp || activeReplayPoint.capturedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : ''

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 420 }}>
      <div
        ref={containerRef}
        role="application"
        aria-label="Field activity live map"
        style={{ width: '100%', height: '100%', minHeight: 420, background: '#E7ECE8' }}
      />
      {replayClockLabel && (
        <div
          className="replaytime"
          style={{ display: 'block' }}
        >
          Replay · {replayClockLabel}
        </div>
      )}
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
