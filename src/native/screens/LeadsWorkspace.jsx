import Industrial from './leads/Content'
import Retail from './leads-retail/Content'
import TEaaS from './leads-teaas/Content'
import Followups from './LeadFollowupsScreen'
import Kpis from './leads/Kpis'
import industrial from '../metadata/leads.json'
import retail from '../metadata/leads-retail.json'
import teaas from '../metadata/leads-teaas.json'
import followups from '../metadata/lead-followups.json'
const docs=[industrial,retail,teaas,followups]
export const LEAD_WORKSPACE_SCREENS=new Set(['leads','leads-retail','leads-teaas','lead-followups'])
export const leadWorkspaceMetadata={...industrial,entries:Object.assign({},...docs.map(d=>d.entries)),fields:docs.flatMap(d=>d.fields||[]),tables:docs.flatMap(d=>d.tables||[])}
export default function LeadsWorkspace({ui,name}) {
 const Content=({leads:Industrial,'leads-retail':Retail,'leads-teaas':TEaaS,'lead-followups':Followups})[name]
 return <div className="wrap native-outer native-leads-content"><div className="hd"><h1>Leads.</h1></div>{name !== 'lead-followups' ? <Kpis ui={ui}/> : null}<nav className="snav">{[['leads','Industrial'],['leads-retail','Retail'],['leads-teaas','TEaaS'],['lead-followups','Follow-ups']].map(([screen,label])=><a href={screen==='lead-followups'?'/lead/follow-ups':`/lead${screen==='leads'?'':`?segment=${screen.replace('leads-','')}`}`} key={screen} className={name===screen?'on':''} onClick={event=>{event.preventDefault();ui.goLeadView(screen)}}>{label}</a>)}</nav><Content ui={{...ui,workspaceContentOnly:true}} shell/></div>
}
