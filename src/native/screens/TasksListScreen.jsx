import Side from "./tasks-list/Side"
import Vt from "./tasks-list/Vt"
import Fbar from "./tasks-list/Fbar"
import { renderTableRow6 } from "./tasks-list/rows"
import data from "./tasks-list/data.json"
import SendReminderModal from "../components/SendReminderModal"
import TaskFilterChips from "../components/TaskFilterChips"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksListScreen({ ui, shell = false }) {
  if (shell) return <TasksListContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="tasks-list">
      <Side ui={ui} />
      {ui.text("tasks-list-137", "\n")}
      <div className={ui.className("tasks-list-138", "main")} data-native-key="tasks-list-138">
        {ui.text("tasks-list-139", "\n  ")}
        <header className={ui.className("tasks-list-140", "top")} data-native-key="tasks-list-140">
          {ui.text("tasks-list-141", "\n    ")}
          <div className={ui.className("tasks-list-142", "crumb")} id={"crumb"} data-native-key="tasks-list-142">
            {ui.text("tasks-list-143", "Workspace › ")}
            <b data-native-key="tasks-list-144">{ui.text("tasks-list-145", "Tasks")}</b>
          </div>
          {ui.text("tasks-list-146", "\n    ")}
          <div
            className={ui.className("tasks-list-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-list-147"
            onClick={(event) => ui.activate("tasks-list-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-list-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-list-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-list-150"></path>
            </svg>
            {ui.text("tasks-list-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-list-152", "\n    ")}
          {ui.text("tasks-list-153", "\n    ")}
          <div
            className={ui.className("tasks-list-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-list-154"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="tasks-list-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-list-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-list-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-list-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-list-159">
              <b data-native-key="tasks-list-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-list-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-list-164", "\n  ")}
        </header>
        {ui.text("tasks-list-165", "\n  ")}
        <TasksListContent ui={ui} />
        {ui.text("tasks-list-2160", "\n")}
      </div>
      {ui.text("tasks-list-2161", "\n")}
      <div className={ui.className("tasks-list-2162", "toast")} id={"toast"} data-native-key="tasks-list-2162"></div>
      {ui.text("tasks-list-2163", "\n\n\n\n")}
    </div>
  )
}
function TasksListContent({ ui }) {
  return (
    <div className={ui.className("tasks-list-166", "wrap")} id={"view"} data-native-key="tasks-list-166">
      <button
        className={ui.className("tasks-list-167", "back")}
        id={"tback"}
        type={"button"}
        data-native-key="tasks-list-167"
        onClick={(event) => ui.activate("tasks-list-167", event)}
      >
        <svg
          width={"14"}
          height={"14"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-list-168"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-list-169"></path>
        </svg>
        {ui.text("tasks-list-170", " Back to Today")}
      </button>
      <Vt ui={ui} />
      <Fbar ui={ui} />
      <div id={"tres"} data-native-key="tasks-list-276">
        <div className={ui.className("tasks-list-277", "afl")} data-native-key="tasks-list-277" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span data-native-key="tasks-list-278">
            {ui.text("tasks-list-279", "Showing ")}
            <b style={{ color: "var(--ink)" }} data-native-key="tasks-list-280">
              {ui.text("tasks-list-281", "55")}
            </b>
            {ui.text("tasks-list-282", " of 55 tasks")}
          </span>
          <TaskFilterChips ui={ui} />
          {Array.isArray(ui.selectedTaskIds) && ui.selectedTaskIds.length > 0 && (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "#0F4A3A" }}>
                {ui.selectedTaskIds.length} selected
              </span>
              {["admin", "manager"].includes(String(ui.currentUser?.roleCode || "").toLowerCase()) && (
                <button
                  type="button"
                  className="btn pri sm"
                  onClick={() => ui.openBulkTaskReminder?.()}
                >
                  Send reminder
                </button>
              )}
              <button type="button" className="btn sm" onClick={() => ui.clearSelectedTasks?.()}>
                Clear
              </button>
            </div>
          )}
        </div>
        <div className={ui.className("tasks-list-283", "tw")} data-native-key="tasks-list-283">
          <table className={ui.className("tasks-list-284", "at")} data-native-key="tasks-list-284">
            <tbody data-native-key="tasks-list-285">
              {ui.rows("tasks-list-285", <>{data.tableRow6.map((row) => renderTableRow6[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <SendReminderModal
        open={Boolean(ui.reminderModal?.open)}
        onClose={ui.closeReminderModal}
        entityType={ui.reminderModal?.entityType || "tasks"}
        items={ui.reminderModal?.items || []}
        employees={ui.taskEmployees || []}
        user={ui.currentUser}
        notify={ui.notify}
        onSent={() => { ui.clearSelectedTasks?.(); ui.refreshTasks?.() }}
      />
    </div>
  )
}
