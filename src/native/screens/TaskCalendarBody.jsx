import { renderDivItem6 } from "./tasks-cal/rows"
import data from "./tasks-cal/data.json"
import TaskFilterChips from "../components/TaskFilterChips"
export default function TaskCalendarBody({ ui }) { return (
<div id={"tres"} data-native-key="tasks-cal-276">
        <div className={ui.className("tasks-cal-277", "afl")} data-native-key="tasks-cal-277" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
          <span data-native-key="tasks-cal-278">
            {ui.text("tasks-cal-279", "Showing ")}
            <b style={{ color: "var(--ink)" }} data-native-key="tasks-cal-280">
              {ui.text("tasks-cal-281", String(ui.taskCalendar?.filteredCount ?? 0))}
            </b>
            {ui.text("tasks-cal-282", ` of ${ui.taskCalendar?.totalCount ?? 0} tasks`)}
          </span>
          <TaskFilterChips ui={ui} />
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
) }
