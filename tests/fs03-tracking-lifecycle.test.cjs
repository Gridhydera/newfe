const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const trackingData = require('../src/native/lib/trackingData.cjs')

const root = path.resolve(__dirname, '..')

test('FS03 tracking.jsx recovers active sessions, preserves session across unmount, handles logout stop, and handles socket errors', () => {
  const src = fs.readFileSync(path.join(root, 'src/pages/tracking.jsx'), 'utf8')
  const apiSrc = fs.readFileSync(path.join(root, 'src/lib/api.js'), 'utf8')
  assert.match(src, /apiRequest\('\/tracking\/status'\)/)
  assert.match(src, /attachWatch\(\)/)
  assert.match(src, /socket\.on\('tracking:error'/)
  assert.match(src, /window\.addEventListener\('grid:tracking-stop'/)
  assert.match(apiSrc, /window\.dispatchEvent\(new CustomEvent\('grid:tracking-stop'\)\)/)
  assert.match(src, /navigator\.geolocation\.clearWatch\(watch\.current\);watch\.current=null/)
  const cleanupMatch = src.match(/return\(\)=>\{[\s\S]*?\},\[\]\)/)
  assert.ok(cleanupMatch && !/\/tracking\/stop/.test(cleanupMatch[0]), 'Unmounting /tracking must not stop active server tracking session')
})

test('FS03 trackingData normalizes statuses and rejects stale/invalid GPS updates cleanly', () => {
  assert.equal(trackingData.normalizeTrackingStatus('active', 0.1), 'stationary')
  assert.equal(trackingData.normalizeTrackingStatus('active', 2.4), 'live')
  assert.equal(trackingData.normalizeTrackingStatus('stale', 0), 'stale')
  assert.equal(trackingData.normalizeTrackingStatus('offline', 0), 'offline')

  const base = [{ employeeId: 'e1', name: 'Rep', latitude: 17.4, longitude: 78.4, capturedAt: '2026-12-25T10:00:00.000Z', status: 'live' }]
  const staleIgnored = trackingData.applyLocation(base, { employeeId: 'e1', latitude: 17.5, longitude: 78.5, capturedAt: '2026-12-25T09:59:00.000Z', status: 'live' })
  assert.equal(staleIgnored[0].latitude, 17.4)

  const invalidIgnored = trackingData.applyLocation(base, { employeeId: 'e1', latitude: 999, longitude: 78.5, capturedAt: '2026-12-25T10:01:00.000Z', status: 'live' })
  assert.equal(invalidIgnored[0].latitude, 17.4)

  const updated = trackingData.applyLocation(base, { employeeId: 'e1', latitude: 17.42, longitude: 78.43, capturedAt: '2026-12-25T10:02:00.000Z', speedMetresPerSecond: 0.2, status: 'active' })
  assert.equal(updated[0].latitude, 17.42)
  assert.equal(updated[0].status, 'stationary')
})
