import DivBlock from "./DivBlock"

export default function Cols2({ ui }) {
  return (
    <div className={ui.className("tasks-detail-214", "cols2")} data-native-key="tasks-detail-214">
      <DivBlock ui={ui} />
      <aside data-native-key="tasks-detail-345">
        <div className={ui.className("tasks-detail-346", "panel")} data-native-key="tasks-detail-346">
          <h3 data-native-key="tasks-detail-347" onClick={(event) => ui.fold("tasks-detail-347", event)}>
            {ui.text("tasks-detail-348", "Reminders sent")}
          </h3>
          <div id={"trh"} data-native-key="tasks-detail-349">
            {ui.taskReminderRows().length ? (
              <div className={ui.className("tasks-detail-350", "hist")}>
                {ui.taskReminderRows().map((reminder) => (
                  <div className={ui.className("tasks-detail-351", "hi")} key={reminder.id}>
                    <span className={ui.className("tasks-detail-352", "bi")}>
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                      >
                        <path d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}></path>
                      </svg>
                    </span>
                    <div>
                      <b>{reminder.createdByName || ui.taskEmployeeName(reminder.createdBy) || "Team member"}</b>
                      {` → ${ui.taskReminderRecipients(reminder)}`}
                      <small>
                        {ui.taskCommentDate(reminder.sentAt || reminder.createdAt || reminder.scheduledAt)} ·{" "}
                        {ui.taskReminderChannels(reminder).join(", ")} · {reminder.status || "Sent"}
                      </small>
                      {reminder.message ? (
                        <small style={{ color: "#444", fontStyle: "italic" }}>{reminder.message}</small>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={ui.className("tasks-detail-350", "note")}>
                {ui.taskLoading() ? "Loading reminders…" : "No reminders sent."}
              </div>
            )}
          </div>
        </div>
        <div className={ui.className("tasks-detail-369", "panel")} data-native-key="tasks-detail-369">
          <h3 data-native-key="tasks-detail-370" onClick={(event) => ui.fold("tasks-detail-370", event)}>
            {ui.text("tasks-detail-371", "Last modified")}
          </h3>
          <div className={ui.className("tasks-detail-372", "note")} data-native-key="tasks-detail-372">
            {ui.taskLastModified()}
          </div>
        </div>
      </aside>
    </div>
  )
}
