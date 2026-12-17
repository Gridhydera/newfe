import Side from "./tasks-cal/Side"
import Vt from "./tasks-cal/Vt"
import Fbar from "./tasks-cal/Fbar"
import { renderDivItem6 } from "./tasks-cal/rows"
import data from "./tasks-cal/data.json"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksCalScreen({ ui, shell = false }) {
  if (shell) return <TasksCalContent ui={ui} />
  return (
    <div className="native-document native-shared" data-native-screen="tasks-cal">
      <Side ui={ui} />
      {ui.text("tasks-cal-137", "\n")}
      <div className={ui.className("tasks-cal-138", "main")} data-native-key="tasks-cal-138">
        {ui.text("tasks-cal-139", "\n  ")}
        <header className={ui.className("tasks-cal-140", "top")} data-native-key="tasks-cal-140">
          {ui.text("tasks-cal-141", "\n    ")}
          <div className={ui.className("tasks-cal-142", "crumb")} id={"crumb"} data-native-key="tasks-cal-142">
            {ui.text("tasks-cal-143", "Workspace › ")}
            <b data-native-key="tasks-cal-144">{ui.text("tasks-cal-145", "Tasks")}</b>
          </div>
          {ui.text("tasks-cal-146", "\n    ")}
          <div
            className={ui.className("tasks-cal-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-cal-147"
            onClick={(event) => ui.activate("tasks-cal-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-cal-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-cal-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-cal-150"></path>
            </svg>
            {ui.text("tasks-cal-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-cal-152", "\n    ")}
          {ui.text("tasks-cal-153", "\n    ")}
          <div
            className={ui.className("tasks-cal-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-cal-154"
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
              data-native-key="tasks-cal-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-cal-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-cal-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-cal-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-cal-159">
              <b data-native-key="tasks-cal-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-cal-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-cal-164", "\n  ")}
        </header>
        {ui.text("tasks-cal-165", "\n  ")}
        <TasksCalContent ui={ui} />
        {ui.text("tasks-cal-476", "\n")}
      </div>
      {ui.text("tasks-cal-477", "\n")}
      <div className={ui.className("tasks-cal-478", "toast")} id={"toast"} data-native-key="tasks-cal-478"></div>
      {ui.text("tasks-cal-479", "\n\n\n\n")}
    </div>
  )
}
function TasksCalContent({ ui }) {
  return (
    <div className={ui.className("tasks-cal-166", "wrap")} id={"view"} data-native-key="tasks-cal-166">
      <button
        className={ui.className("tasks-cal-167", "back")}
        id={"tback"}
        type={"button"}
        data-native-key="tasks-cal-167"
        onClick={(event) => ui.activate("tasks-cal-167", event)}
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
          data-native-key="tasks-cal-168"
        >
          <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-cal-169"></path>
        </svg>
        {ui.text("tasks-cal-170", " Back to Today")}
      </button>
      <Vt ui={ui} />
      <Fbar ui={ui} />
      <div id={"tres"} data-native-key="tasks-cal-276">
        <div className={ui.className("tasks-cal-277", "afl")} data-native-key="tasks-cal-277">
          <span data-native-key="tasks-cal-278">
            {ui.text("tasks-cal-279", "Showing ")}
            <b style={{ color: "var(--ink)" }} data-native-key="tasks-cal-280">
              {ui.text("tasks-cal-281", String(ui.taskCalendar?.filteredCount ?? 0))}
            </b>
            {ui.text("tasks-cal-282", ` of ${ui.taskCalendar?.totalCount ?? 0} tasks`)}
          </span>
        </div>
        <div className={ui.className("tasks-cal-283", "fbar v4fb")} data-native-key="tasks-cal-283">
          <button
            className={ui.className("tasks-cal-284", "btn sm")}
            data-tcm={"-1"}
            aria-label={"Previous month"}
            type={"button"}
            data-native-key="tasks-cal-284"
            onClick={(event) => ui.activate("tasks-cal-284", event)}
          >
            {ui.text("tasks-cal-285", "‹")}
          </button>
          <b style={{ minWidth: "130px", textAlign: "center" }} data-native-key="tasks-cal-286">
            {ui.text("tasks-cal-287", ui.taskCalendar?.monthLabel || "Calendar")}
          </b>
          <button
            className={ui.className("tasks-cal-288", "btn sm")}
            data-tcm={"1"}
            aria-label={"Next month"}
            type={"button"}
            data-native-key="tasks-cal-288"
            onClick={(event) => ui.activate("tasks-cal-288", event)}
          >
            {ui.text("tasks-cal-289", "›")}
          </button>
          <span className={ui.className("tasks-cal-290", "note")} data-native-key="tasks-cal-290">
            {ui.text("tasks-cal-291", "Tasks placed on their due date")}
          </span>
        </div>
        <div className="v4cal tasks-calendar-live">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <div className="v4cw" key={day}>
              {day}
            </div>
          ))}
          {(ui.taskCalendar?.cells || []).map((cell) => (
            <div
              className={`v4cd${cell.inMonth ? "" : " x"}${cell.date === ui.taskCalendar?.today ? " today" : ""}`}
              key={cell.date}
            >
              <b>{cell.day}</b>
              {cell.tasks.slice(0, 3).map((task) => (
                <a
                  href="#"
                  className={`v4ce${task.done ? " done" : ""}`}
                  key={task.id}
                  title={`${task.displayTitle} · ${task.priority || "No priority"}${task.assigneeNames ? ` · ${task.assigneeNames}` : ""}`}
                  onClick={(event) => {
                    event.preventDefault()
                    ui.openTask(task.id)
                  }}
                >
                  {task.displayTitle}
                </a>
              ))}
              {cell.tasks.length > 3 && (
                <span
                  className="v4more"
                  title={cell.tasks
                    .slice(3)
                    .map((task) => task.displayTitle)
                    .join("\n")}
                >
                  +{cell.tasks.length - 3} more
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="tasks-calendar-static" aria-hidden="true">
          <div className={ui.className("tasks-cal-292", "v4cal")} data-native-key="tasks-cal-292">
            {data.divItem6.map((row) => renderDivItem6[row[0]](ui, row))}
          </div>
        </div>
      </div>
    </div>
  )
}
