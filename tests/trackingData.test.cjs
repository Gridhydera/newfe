const test=require('node:test'),assert=require('node:assert/strict')
const {applyLocation}=require('../src/native/lib/trackingData.cjs')
test('socket GPS event moves only the matching employee marker data',()=>{const rows=[{employeeId:'a',latitude:1,longitude:2},{employeeId:'b',latitude:3,longitude:4}];const next=applyLocation(rows,{employeeId:'a',latitude:5,longitude:6,speedMetresPerSecond:2});assert.deepEqual([next[0].latitude,next[0].longitude,next[0].status],[5,6,'live']);assert.deepEqual(next[1],rows[1])})
