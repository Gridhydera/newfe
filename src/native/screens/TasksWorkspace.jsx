import { useRouter } from 'next/router'
import Vt from './task-filters/Vt'
import Fbar from './task-filters/Fbar'
import Board from './TaskBoardBody'
import List from './TaskListBody'
import Calendar from './TaskCalendarBody'
import Timeline from './TaskTimelineBody'
import DynamicTrashPanel from '../components/DynamicTrashPanel'
import SendReminderModal from '../components/SendReminderModal'
import boardMetadata from '../metadata/task-filters.json'
import listMetadata from '../metadata/tasks-list.json'
import calendarMetadata from '../metadata/tasks-cal.json'
import timelineMetadata from '../metadata/tasks-tl.json'
import trashMetadata from '../metadata/tasks-trash.json'
const documents=[boardMetadata,listMetadata,calendarMetadata,timelineMetadata,trashMetadata]
export const TASK_WORKSPACE_SCREENS=new Set(['task-filters','tasks-list','tasks-cal','tasks-tl','tasks-trash'])
export const taskWorkspaceMetadata={...boardMetadata,entries:Object.assign({},...documents.map((value)=>value.entries)),fields:documents.flatMap((value)=>value.fields||[]),tables:documents.flatMap((value)=>value.tables||[])}
export default function TasksWorkspace({ui,name}) {
  const router = useRouter()
  const fromToday = router?.query?.from === 'today' || String(router?.asPath || '').includes('from=today')
  const backButton = fromToday ? (
    <button
      className="back"
      id="tback"
      type="button"
      data-native-key="task-filters-167"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 10,
        cursor: 'pointer',
      }}
      onClick={() => (ui.navigate ? ui.navigate('/today') : router.push('/today'))}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M11 18l-6-6 6-6" />
      </svg>
      Back to Today
    </button>
  ) : null
  if (name === 'tasks-trash') return <div className="wrap" id="view"><DynamicTrashPanel /></div>
  const Content=({'task-filters':Board,'tasks-list':List,'tasks-cal':Calendar,'tasks-tl':Timeline})[name]
  return <div className="wrap" id="view">{backButton}<Vt ui={ui}/><Fbar ui={ui}/>{Content ? <Content ui={ui}/> : ui.renderTaskTrash()}<SendReminderModal open={Boolean(ui.reminderModal?.open)} onClose={ui.closeReminderModal} entityType={ui.reminderModal?.entityType || 'tasks'} items={ui.reminderModal?.items || []} employees={ui.taskEmployees || []} user={ui.currentUser} notify={ui.notify} onSent={() => ui.refreshTasks?.()} /></div>
}
