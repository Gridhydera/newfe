const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'..')
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)])}
test('all active screens use native JSX without embedded documents or HTML runtime evaluation',()=>{
 const sources=files(path.join(root,'src')).filter(f=>/\.(jsx?|tsx?)$/.test(f))
 for(const f of sources){const s=fs.readFileSync(f,'utf8');for(const token of [/dangerouslySetInnerHTML/,/new Function\s*\(/,/\beval\s*\(/,/html-react-parser/,/\/runtime\/\d+\.js/,/\.srcdoc\b/,/new MutationObserver/])assert.equal(token.test(s),false,path.relative(root,f)+' contains '+token)}
 const ui=fs.readFileSync(path.join(root,'src/native/hooks/useScreenUI.jsx'),'utf8')
 const frames=ui.match(/<iframe\b[^>]*>/gi)||[]
 assert.equal(frames.length,1,'the lead site map is the only embedded frame')
 assert.match(ui,/const mapUrl = `https:\/\/maps\.google\.com\/maps\?q=/,'the embedded frame URL is built with the fixed Google Maps origin')
 assert.match(frames[0],/loading="lazy"/)
 assert.match(frames[0],/referrerPolicy="no-referrer"/)
 assert.match(frames[0],/sandbox="allow-scripts allow-same-origin allow-forms allow-popups"/)
 assert.equal(fs.existsSync(path.join(root,'public/runtime')),false)
})
test('all 25 original modules have dedicated native JSX components',()=>{
 const coverage=JSON.parse(fs.readFileSync(path.join(root,'migration-coverage.json'))).screens
 for(const name of ['announcements','compare','dashboard','field-activity','inventory','items','lead-detail','lead-followups','lead-form','leads','leave-appeals','masters','overview','people','priority','proposal','reminders-comments','reporting-timings','reports','system-activity','task-filters','today','vendor-form','vendor-page','vendors'])assert.ok(coverage[name],name)
 assert.ok(Object.keys(coverage).length>=68)
})
test('all original page routes remain present',()=>{
 const routes=JSON.parse(fs.readFileSync(path.join(root,'src/native/routes.json')))
 for(const route of Object.keys(routes)){const f=route?route+'.jsx':'index.jsx';assert.ok(fs.existsSync(path.join(root,'src/pages',f)),route)}
})
test('native routing keeps settings tabs and detail/new views in the original screen family',async()=>{
 const {screenFor}=await import('../src/native/screenRouting.js')
 assert.equal(screenFor('overview','/'),'today')
 assert.equal(screenFor('reporting-timings:roles','/admin/users-permissions'),'settings-roles')
 assert.equal(screenFor('reporting-timings:offices','/admin/offices'),'settings-offices')
 assert.equal(screenFor('task-filters:tasknew','/task/new'),'tasks-new')
 assert.equal(screenFor('task-filters','/task/TSK-1'),'tasks-detail')
 assert.equal(screenFor('people','/people/name'),'people-detail')
 assert.equal(screenFor('people','/people','people-cards'),'people-cards')
})
test('React reducer preserves immutable drafts, records, deletion/restoration and folding',async()=>{
 const {workspaceReducer,initialWorkspace}=await import('../src/native/hooks/useWorkspaceState.js')
 const changed=workspaceReducer(initialWorkspace,{type:'field',screen:'lead-form',key:'name',value:'Test'})
 assert.equal(changed.forms['lead-form'].name,'Test');assert.deepEqual(initialWorkspace.forms,{})
 const saved=workspaceReducer(changed,{type:'record',module:'leads',record:{id:'one',name:'Test'}})
 assert.equal(saved.records.leads.length,1)
 assert.equal(workspaceReducer(saved,{type:'record',module:'leads',record:{id:'one',name:'Edited'}}).records.leads.length,1)
 assert.equal(workspaceReducer(saved,{type:'remove',key:'one'}).deleted.one,true)
 assert.equal(workspaceReducer(saved,{type:'recover',key:'one'}).deleted.one,false)
 assert.equal(workspaceReducer(saved,{type:'fold',key:'card'}).folded.card,true)
})
test('permission labels distinguish explicit grants from defaults and custom permissions',async()=>{
 const {permissionLevel,PERMISSION_PRESETS}=await import('../src/native/accessLevels.js')
 assert.equal(permissionLevel(null),'Use backend default')
 assert.equal(permissionLevel({actions:[],scope:'own'}),'No access')
 assert.equal(permissionLevel({actions:['read'],scope:'team'}),'View team')
 assert.equal(permissionLevel({actions:['read','write'],scope:'all'}),'Custom')
 assert.equal(permissionLevel(PERMISSION_PRESETS['Full access']),'Full access')
})
test('existing authentication, user-role API client and proxy integration are retained',()=>{
 const api=fs.readFileSync(path.join(root,'src/lib/api.js'),'utf8')
 assert.match(api,/credentials:\s*['"]include['"]/);
 for(const term of ["X-CSRF-Token","/auth/me","/auth/login","/auth/logout"])assert.ok(api.includes(term),term)
 const config=fs.readFileSync(path.join(root,'next.config.mjs'),'utf8');assert.ok(config.includes('GRID_API_ORIGIN'));assert.ok(config.includes('/api/v1/:path*'))
 const roles=fs.readFileSync(path.join(root,'src/lib/userRoleApi.js'),'utf8');assert.ok(roles.includes('/permissions/catalog'));assert.ok(roles.includes('/revoke-sessions'))
})
