const test=require('node:test'),assert=require('node:assert/strict')
const {reportingManagers,monthlyConsumption,stageOfficeRemoval}=require('../src/native/lib/crmRecords.cjs')
const {csv,estimateRows}=require('../src/native/lib/structuredExport.cjs')
test('Reporting hierarchy accepts active Member peers and excludes self and descendants',()=>{
 const rows=[{id:'a',active:true},{id:'b',active:true},{id:'c',reportingManagerId:'a',active:true},{id:'d',active:false}]
 assert.deepEqual(reportingManagers(rows,'a').map(r=>r.id),['b'])
})
test('Office removal stages a draft without changing the original or permitting assigned offices',()=>{
 const before=[{id:'office',name:'Head',version:1}],after=stageOfficeRemoval(before,'office',0)
 assert.equal(before[0]._removed,undefined);assert.equal(after[0]._removed,true);assert.equal(after[0]._dirty,true);assert.throws(()=>stageOfficeRemoval(before,'office',1))
})
test('Canonical monthly consumption takes precedence over entered KL and exports preserve distinct columns',()=>{
 assert.equal(monthlyConsumption({monthlyConsumption:52,calculation:{monthlyConsumptionBase:52000}}),52000)
 const text=csv([{key:'name',label:'Name'},{key:'value',label:'Value'}],[{name:'A,"B"\nC',value:-12.25},{name:' =SUM(1,2)',value:0}])
 assert.ok(text.startsWith('\ufeff"Name","Value"\r\n'));assert.ok(text.includes('"A,""B""\nC",-12.25'));assert.ok(text.includes('"\' =SUM(1,2)"'))
})
test('Estimate export uses only the selected lead and its actual calculation',()=>{
 const row=estimateRows({id:'selected',companyName:'Selected company'},{monthlyConsumptionBase:52000,lpgKgPerMonth:31200,monthlySavings:'-1203509'})[0]
 assert.equal(row.Company,'Selected company');assert.equal(row.MonthlyConsumption,52000);assert.equal(row.LPGKgPerMonth,31200);assert.equal(row.MonthlySavings,'-1203509');assert.throws(()=>estimateRows({id:'missing'}))
})
test('Trash invalidation reaches Tasks, and invalidation subscribers see cleared cache data',async()=>{
 const cache=await import('../src/lib/apiCache.js');cache.setCacheScope({id:'user',organizationId:'org'});let calls=0
 const get=()=>cache.cachedGet('/tasks',async()=>{calls++;return [{id:String(calls)}]})
 await get();let notification=false;const stop=cache.subscribeApiInvalidation(paths=>{notification=paths.includes('/tasks')})
 cache.invalidateApiCache(cache.invalidationPrefixesForMutation('/trash/task/restore'));await get();assert.equal(calls,2);assert.equal(notification,true);stop();cache.clearApiCache()
})
test('Uncached authenticated GETs reuse in-flight requests without retaining an unbounded cache',async()=>{
 const cache=await import('../src/lib/apiCache.js');cache.setCacheScope({id:'user',organizationId:'org'});let count=0,resolve
 const deferred=new Promise(r=>resolve=r),fetcher=()=>{count++;return deferred}
 const a=cache.cachedGet('/no-cache-policy',fetcher),b=cache.cachedGet('/no-cache-policy',fetcher);await Promise.resolve();assert.equal(count,1);resolve([]);await Promise.all([a,b]);cache.clearApiCache()
})
