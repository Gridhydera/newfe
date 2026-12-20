import { useRef } from 'react'
import Header from './SettingsWorkspaceHeader'
import general from '../metadata/settings-general.json'
import roles from '../metadata/settings-roles.json'
import timings from '../metadata/settings-timings.json'
import leave from '../metadata/settings-leave.json'
import notif from '../metadata/settings-notif.json'
import channels from '../metadata/settings-channels.json'
import offices from '../metadata/settings-offices.json'
const docs=[general,roles,timings,leave,notif,channels,offices]
export const SETTINGS_SCREENS=new Set(['settings-general','settings-roles','settings-timings','settings-leave','settings-notif','settings-channels','settings-offices'])
export const settingsWorkspaceMetadata={...general,entries:Object.assign({},...docs.map(d=>d.entries)),fields:docs.flatMap(d=>d.fields||[]),tables:docs.flatMap(d=>d.tables||[])}
export default function SettingsWorkspace({name,ui,renderContent}) {
 const visited=useRef(new Set());visited.current.add(name)
 return <div className="wrap settings-workspace"><Header ui={ui}/>{[...visited.current].map(screen=><div hidden={name!==screen} key={screen} className="settings-workspace-content">{renderContent(screen,name===screen)}</div>)}</div>
}
