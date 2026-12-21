import Vt from './task-filters/Vt'
import Fbar from './task-filters/Fbar'
import Board from './TaskBoardBody'
import List from './TaskListBody'
import Calendar from './TaskCalendarBody'
import Timeline from './TaskTimelineBody'
import DynamicTrashPanel from '../components/DynamicTrashPanel'
import boardMetadata from '../metadata/task-filters.json'
import listMetadata from '../metadata/tasks-list.json'
import calendarMetadata from '../metadata/tasks-cal.json'
import timelineMetadata from '../metadata/tasks-tl.json'
import trashMetadata from '../metadata/tasks-trash.json'
const documents=[boardMetadata,listMetadata,calendarMetadata,timelineMetadata,trashMetadata]
export const TASK_WORKSPACE_SCREENS=new Set(['task-filters','tasks-list','tasks-cal','tasks-tl','tasks-trash'])
export const taskWorkspaceMetadata={...boardMetadata,entries:Object.assign({},...documents.map((value)=>value.entries)),fields:documents.flatMap((value)=>value.fields||[]),tables:documents.flatMap((value)=>value.tables||[])}
export default function TasksWorkspace({ui,name}) {
  if (name === 'tasks-trash') return <div className="wrap" id="view"><DynamicTrashPanel /></div>
  const Content=({'task-filters':Board,'tasks-list':List,'tasks-cal':Calendar,'tasks-tl':Timeline})[name]
  return <div className="wrap" id="view"><Vt ui={ui}/><Fbar ui={ui}/>{Content ? <Content ui={ui}/> : ui.renderTaskTrash()}</div>
}
