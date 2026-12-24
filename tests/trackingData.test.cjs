const test=require('node:test'),assert=require('node:assert/strict')
const {applyLocation,normalizeTrackingStatus}=require('../src/native/lib/trackingData.cjs')
test('socket GPS event moves only the matching employee marker data',()=>{const rows=[{employeeId:'a',latitude:1,longitude:2},{employeeId:'b',latitude:3,longitude:4}];const next=applyLocation(rows,{employeeId:'a',latitude:5,longitude:6,speedMetresPerSecond:2});assert.deepEqual([next[0].latitude,next[0].longitude,next[0].status],[5,6,'live']);assert.deepEqual(next[1],rows[1])})
test('applyLocation ignores stale out-of-order GPS timestamps and invalid coordinates, and normalizes statuses',()=>{
  const rows=[{employeeId:'a',latitude:17.4,longitude:78.4,capturedAt:'2026-12-20T10:00:00.000Z',status:'live'}]
  const stale=applyLocation(rows,{employeeId:'a',latitude:18.0,longitude:79.0,capturedAt:'2026-12-20T09:55:00.000Z',speedMetresPerSecond:2})
  assert.equal(stale[0].latitude,17.4)
  const invalid=applyLocation(rows,{employeeId:'a',latitude:999,longitude:78.4,capturedAt:'2026-12-20T10:05:00.000Z'})
  assert.equal(invalid[0].latitude,17.4)
  assert.equal(normalizeTrackingStatus('active',0),'stationary')
  assert.equal(normalizeTrackingStatus('stale',0),'stale')
  assert.equal(normalizeTrackingStatus('offline',0),'offline')
})
