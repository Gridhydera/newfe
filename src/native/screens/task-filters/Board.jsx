import Colm from "./Colm"
import { renderH4Item6, renderH4Item7, renderH4Item8 } from "./rows"
import data from "./data.json"

export default function Board({ ui }) {
  return (
    <div className={ui.className("task-filters-283", "board")} data-native-key="task-filters-283">
      <div className={ui.className("task-filters-284", "colm")} data-native-key="task-filters-284">
        {ui.boardColumn(
          "task-filters-284",
          "To-Do23",
          <>{data.h4Item6.map((row) => renderH4Item6[row[0]](ui, row))}</>,
        )}
      </div>
      <div className={ui.className("task-filters-862", "colm")} data-native-key="task-filters-862">
        {ui.boardColumn(
          "task-filters-862",
          "This Week24",
          <>{data.h4Item7.map((row) => renderH4Item7[row[0]](ui, row))}</>,
        )}
      </div>
      <Colm ui={ui} />
      <div className={ui.className("task-filters-1530", "colm")} data-native-key="task-filters-1530">
        {ui.boardColumn("task-filters-1530", "Done5", <>{data.h4Item8.map((row) => renderH4Item8[row[0]](ui, row))}</>)}
      </div>
    </div>
  )
}
