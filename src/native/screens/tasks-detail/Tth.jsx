import NextGenCommentBox from "../../components/NextGenCommentBox"

export default function Tth({ ui }) {
  const task = ui.taskRecord?.()
  const taskId = task?.id || ""
  const taskReminders = typeof ui.taskReminderRows === "function" ? ui.taskReminderRows() : []
  return (
    <div id="tth" data-native-key="tasks-detail-248">
      <NextGenCommentBox
        entityType="tasks"
        entityId={taskId}
        employees={ui.taskEmployees || []}
        reminders={taskReminders}
        user={ui.currentUser}
        notify={ui.notify}
        title="Comments"
        subtitle={task?.code || ""}
        onCommentsChanged={() => { ui.refreshTaskDetail?.() }}
      />
    </div>
  )
}
