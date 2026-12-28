import { renderTableRow6 } from "./tasks-list/rows"
import data from "./tasks-list/data.json"
import TaskFilterChips from "../components/TaskFilterChips"
export default function TaskListBody({ ui }) { return (
<div id={"tres"} data-native-key="tasks-list-276">
        <div className={ui.className("tasks-list-277", "afl")} data-native-key="tasks-list-277" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
          <span data-native-key="tasks-list-278">
            {ui.text("tasks-list-279", "Showing ")}
            <b style={{ color: "var(--ink)" }} data-native-key="tasks-list-280">
              {ui.text("tasks-list-281", "55")}
            </b>
            {ui.text("tasks-list-282", " of 55 tasks")}
          </span>
          <TaskFilterChips ui={ui} />
        </div>
        <div className={ui.className("tasks-list-283", "tw")} data-native-key="tasks-list-283">
          <table className={ui.className("tasks-list-284", "at")} data-native-key="tasks-list-284">
            <tbody data-native-key="tasks-list-285">
              {ui.rows("tasks-list-285", <>{data.tableRow6.map((row) => renderTableRow6[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
) }
