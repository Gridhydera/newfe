const {test}=require('node:test')
const assert=require('node:assert/strict')
const {listFromResponse,normalizeContactChannel,contactChannelCount,filterContactHistory,filterFieldEmployees,visitDurationLabel,projectFieldMapLocations}=require('../src/native/lib/fieldActivityData.cjs')

test('field activity responses accept both list and paginated API envelopes',()=>{
 const rows=[{id:'visit-1'}]
 assert.deepEqual(listFromResponse({data:rows}),rows)
 assert.deepEqual(listFromResponse({data:{data:rows,meta:{total:1}}}),rows)
 assert.deepEqual(listFromResponse(rows),rows)
 assert.deepEqual(listFromResponse({data:null}),[])
 assert.deepEqual(listFromResponse({data:{items:rows,meta:{total:1}}}),rows)
 assert.deepEqual(listFromResponse({data:{data:{items:rows}}}),rows)
})

test('contact history channel counts and filters use persisted records with normalized channel names',()=>{
 const logs=[{channel:'Call'},{channel:'whatsapp'},{channel:'Email'},{channel:'Meeting'},{channel:' WhatsApp '}]
 assert.equal(contactChannelCount(logs,'All'),5)
 assert.equal(contactChannelCount(logs,'Call'),1)
 assert.equal(contactChannelCount(logs,'WhatsApp'),2)
 assert.equal(contactChannelCount(logs,'Email'),1)
 assert.equal(contactChannelCount(logs,'Meeting'),1)
 assert.equal(normalizeContactChannel('wa'),'WhatsApp')
 assert.deepEqual(filterContactHistory(logs,'email'),[logs[2]])
})

test('field employee filters search names and apply the existing status options',()=>{
 const rows=[
  {employeeId:'e1',name:'Asha Rao',roleName:'Sales',attendance:{status:'present',checkInAt:'2026-12-15T03:00:00Z'}},
  {employeeId:'e2',name:'Bilal Khan',roleName:'Sales',attendance:{status:'absent'},missingSignal:true},
 ]
 assert.deepEqual(filterFieldEmployees(rows,{search:'asha'}).map((row)=>row.employeeId),['e1'])
 assert.deepEqual(filterFieldEmployees(rows,{status:'Checked in'}).map((row)=>row.employeeId),['e1'])
 assert.deepEqual(filterFieldEmployees(rows,{status:'Needs attention'}).map((row)=>row.employeeId),['e2'])
 assert.equal(filterFieldEmployees(rows,{employeeSelection:'Manager name',employeeSelectionMatches:false}).length,2)
})

test('visit duration is derived from persisted server timestamps',()=>{
 assert.equal(visitDurationLabel({checkInAt:'2026-12-15T04:00:00Z'}),'In progress')
 assert.equal(visitDurationLabel({checkInAt:'2026-12-15T04:00:00Z',checkOutAt:'2026-12-15T05:37:00Z'}),'1 h 37 m')
 assert.equal(visitDurationLabel({checkInAt:'2026-12-15T05:00:00Z',checkOutAt:'2026-12-15T04:00:00Z'}),'0 h 0 m')
})

test('map pins use each permitted employee latest valid GPS sample and coordinate positions',()=>{
 const projected=projectFieldMapLocations([
  {employeeId:'e1',timestamp:'2026-12-15T08:00:00Z',latitude:10,longitude:20},
  {employeeId:'e1',timestamp:'2026-12-15T09:00:00Z',latitude:11,longitude:21},
  {employeeId:'e2',timestamp:'2026-12-15T08:30:00Z',latitude:12,longitude:22},
  {employeeId:'bad',timestamp:'2026-12-15T09:30:00Z',latitude:91,longitude:22},
 ])
 assert.deepEqual(projected.map(({point})=>point.employeeId),['e1','e2'])
 assert.deepEqual(projected.map(({style})=>style),[{left:'8%',top:'92%'},{left:'92%',top:'8%'}])
 assert.equal(projectFieldMapLocations([],5).length,0)
})
