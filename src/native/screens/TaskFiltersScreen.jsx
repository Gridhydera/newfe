import Side from "./task-filters/Side"
import Vt from "./task-filters/Vt"
import Fbar from "./task-filters/Fbar"
import Board from "./task-filters/Board"
import SendReminderModal from "../components/SendReminderModal"
import TaskFilterChips from "../components/TaskFilterChips"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TaskFiltersScreen({ ui, shell = false }) {
  if (shell) return <TaskFiltersContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="task-filters">
      <Side ui={ui} />
      {ui.text("task-filters-137", "\n")}
      <div className={ui.className("task-filters-138", "main")} data-native-key="task-filters-138">
        {ui.text("task-filters-139", "\n  ")}
        <header className={ui.className("task-filters-140", "top")} data-native-key="task-filters-140">
          {ui.text("task-filters-141", "\n    ")}
          <div className={ui.className("task-filters-142", "crumb")} id={"crumb"} data-native-key="task-filters-142">
            {ui.text("task-filters-143", "Workspace › ")}
            <b data-native-key="task-filters-144">{ui.text("task-filters-145", "Tasks")}</b>
          </div>
          {ui.text("task-filters-146", "\n    ")}
          <div
            className={ui.className("task-filters-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="task-filters-147"
            onClick={(event) => ui.activate("task-filters-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="task-filters-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="task-filters-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="task-filters-150"></path>
            </svg>
            {ui.text("task-filters-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("task-filters-152", "\n    ")}
          {ui.text("task-filters-153", "\n    ")}
          <div
            className={ui.className("task-filters-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="task-filters-154"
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
              data-native-key="task-filters-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="task-filters-156"
              ></path>
            </svg>
            <span
              className={ui.className("task-filters-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="task-filters-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="task-filters-159">
              <b data-native-key="task-filters-160">{ui.identity("name")}</b>
              <small data-native-key="task-filters-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("task-filters-164", "\n  ")}
        </header>
        {ui.text("task-filters-165", "\n  ")}
        <TaskFiltersContent ui={ui} />
        {ui.text("task-filters-1631", "\n")}
      </div>
      {ui.text("task-filters-1632", "\n")}
      <div
        className={ui.className("task-filters-1633", "toast")}
        id={"toast"}
        data-native-key="task-filters-1633"
      ></div>
      {ui.text("task-filters-1634", "\n\n\n\n")}
    </div>
  )
}
function TaskFiltersContent({ ui }) {
  return (
    <div className={ui.className("task-filters-166", "wrap")} id={"view"} data-native-key="task-filters-166">
      <button
        className={ui.className("task-filters-167", "back")}
        id={"tback"}
        type={"button"}
        data-native-key="task-filters-167"
        onClick={(event) => ui.activate("task-filters-167", event)}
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
          data-native-key="task-filters-168"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="task-filters-169"></path>
        </svg>
        {ui.text("task-filters-170", " Back to Today")}
      </button>
      <Vt ui={ui} />
      <Fbar ui={ui} />
      <div id={"tres"} data-native-key="task-filters-276">
        <div className={ui.className("task-filters-277", "afl")} data-native-key="task-filters-277" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
          <span data-native-key="task-filters-278">
            {ui.text("task-filters-279", "Showing ")}
            <b style={{ color: "var(--ink)" }} data-native-key="task-filters-280">
              {ui.text("task-filters-281", "55")}
            </b>
            {ui.text("task-filters-282", " of 55 tasks")}
          </span>
          <TaskFilterChips ui={ui} />
        </div>
        {ui.taskTrashOpen ? ui.renderTaskTrash() : <Board ui={ui} />}
      </div>
      <SendReminderModal
        open={Boolean(ui.reminderModal?.open)}
        onClose={ui.closeReminderModal}
        entityType={ui.reminderModal?.entityType || "tasks"}
        items={ui.reminderModal?.items || []}
        employees={ui.taskEmployees || []}
        user={ui.currentUser}
        notify={ui.notify}
        onSent={() => ui.refreshTasks?.()}
      />
    </div>
  )
}
