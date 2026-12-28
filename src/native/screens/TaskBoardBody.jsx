import Board from "./task-filters/Board"
import TaskFilterChips from "../components/TaskFilterChips"
export default function TaskBoardBody({ ui }) { return (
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
) }
