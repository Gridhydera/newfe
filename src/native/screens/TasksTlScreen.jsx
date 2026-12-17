import Side from "./tasks-tl/Side"
import Vt from "./tasks-tl/Vt"
import Fbar from "./tasks-tl/Fbar"
import { renderDivItem6 } from "./tasks-tl/rows"
import data from "./tasks-tl/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksTlScreen({ ui, shell = false }) {
  if (shell) return <TasksTlContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="tasks-tl">
      <Side ui={ui} />
      {ui.text("tasks-tl-137", "\n")}
      <div className={ui.className("tasks-tl-138", "main")} data-native-key="tasks-tl-138">
        {ui.text("tasks-tl-139", "\n  ")}
        <header className={ui.className("tasks-tl-140", "top")} data-native-key="tasks-tl-140">
          {ui.text("tasks-tl-141", "\n    ")}
          <div className={ui.className("tasks-tl-142", "crumb")} id={"crumb"} data-native-key="tasks-tl-142">
            {ui.text("tasks-tl-143", "Workspace › ")}
            <b data-native-key="tasks-tl-144">{ui.text("tasks-tl-145", "Tasks")}</b>
          </div>
          {ui.text("tasks-tl-146", "\n    ")}
          <div
            className={ui.className("tasks-tl-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-tl-147"
            onClick={(event) => ui.activate("tasks-tl-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-tl-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-tl-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-tl-150"></path>
            </svg>
            {ui.text("tasks-tl-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-tl-152", "\n    ")}
          {ui.text("tasks-tl-153", "\n    ")}
          <div
            className={ui.className("tasks-tl-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-tl-154"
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
              data-native-key="tasks-tl-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-tl-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-tl-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-tl-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-tl-159">
              <b data-native-key="tasks-tl-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-tl-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-tl-164", "\n  ")}
        </header>
        {ui.text("tasks-tl-165", "\n  ")}
        <TasksTlContent ui={ui} />
        {ui.text("tasks-tl-757", "\n")}
      </div>
      {ui.text("tasks-tl-758", "\n")}
      <div className={ui.className("tasks-tl-759", "toast")} id={"toast"} data-native-key="tasks-tl-759"></div>
      {ui.text("tasks-tl-760", "\n\n\n\n")}
    </div>
  )
}
function TasksTlContent({ ui }) {
  return (
    <div className={ui.className("tasks-tl-166", "wrap")} id={"view"} data-native-key="tasks-tl-166">
      <button
        className={ui.className("tasks-tl-167", "back")}
        id={"tback"}
        type={"button"}
        data-native-key="tasks-tl-167"
        onClick={(event) => ui.activate("tasks-tl-167", event)}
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
          data-native-key="tasks-tl-168"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-tl-169"></path>
        </svg>
        {ui.text("tasks-tl-170", " Back to Today")}
      </button>
      <Vt ui={ui} />
      <Fbar ui={ui} />
      <div id={"tres"} data-native-key="tasks-tl-276">
        <div className={ui.className("tasks-tl-277", "afl")} data-native-key="tasks-tl-277">
          <span data-native-key="tasks-tl-278">
            {ui.text("tasks-tl-279", "Showing ")}
            <b style={{ color: "var(--ink)" }} data-native-key="tasks-tl-280">
              {ui.text("tasks-tl-281", String(ui.taskTimeline?.filteredCount ?? 0))}
            </b>
            {ui.text("tasks-tl-282", ` of ${ui.taskTimeline?.totalCount ?? 0} tasks`)}
          </span>
        </div>
        <div
          className={ui.className("tasks-tl-283", "note")}
          style={{ margin: "4px 0 8px" }}
          data-native-key="tasks-tl-283"
        >
          {ui.text(
            "tasks-tl-284",
            `Each bar runs from creation to due date · ${ui.taskTimeline?.rangeLabel || "No task dates"}`,
          )}
        </div>
        <div className="v4tl tasks-timeline-live">
          <div className="v4tlh">
            <span />
            <div>
              {ui.taskTimeline?.ticks.map((tick) => (
                <span key={tick.date} style={{ left: `${tick.left}%` }}>
                  {tick.label}
                </span>
              ))}
              {ui.taskTimeline?.todayLeft != null && (
                <i className="v4now" style={{ left: `${ui.taskTimeline.todayLeft}%` }} />
              )}
            </div>
          </div>
          {ui.taskTimeline?.rows.map((task) => (
            <a
              href="#"
              className="v4tlr"
              key={task.id}
              title={`${task.displayTitle} · ${task.startDate} to ${task.endDate}`}
              onClick={(event) => {
                event.preventDefault()
                ui.openTask(task.id)
              }}
            >
              <span>
                <b>{task.displayTitle}</b>
                <small>{[task.assigneeNames || "Unassigned", task.priority || "No priority"].join(" · ")}</small>
              </span>
              <div>
                <i
                  className={`${task.done ? "done" : task.overdue ? "over" : ""}`}
                  style={{ left: `${task.left}%`, width: `${task.width}%` }}
                />
                {ui.taskTimeline?.todayLeft != null && (
                  <em className="v4now" style={{ left: `${ui.taskTimeline.todayLeft}%` }} />
                )}
              </div>
            </a>
          ))}
          {!ui.taskTimeline?.rows.length && (
            <div className="tasks-timeline-empty">
              {ui.taskTimeline?.loading ? "Loading tasks…" : "No tasks match these filters."}
            </div>
          )}
        </div>
        <div className="tasks-timeline-static" aria-hidden="true">
          <div className={ui.className("tasks-tl-285", "v4tl")} data-native-key="tasks-tl-285">
            {data.divItem6.map((row) => renderDivItem6[row[0]](ui, row))}
          </div>
        </div>
      </div>
    </div>
  )
}
