import { renderTrBlock, renderTrBlock2, renderTrBlock3, renderTrBlock4, renderTrBlock5, renderTrBlock6 } from "./blocks"
import { renderHeaderCell5 } from "./rows"
import data from "./data.json"

export default function TbodyBlock({ ui }) {
  return (
    <tbody data-native-key="tasks-trash-233">
      {ui.rows(
        "tasks-trash-233",
        <>
          <tr data-native-key="tasks-trash-234" onClick={(event) => ui.activate("tasks-trash-234", event)}>
            {data.headerCell5.map((row) => renderHeaderCell5[row[0]](ui, row))}
          </tr>
          {ui.visible("tasks-trash-248") && renderTrBlock(ui)}
          {ui.visible("tasks-trash-284") && renderTrBlock2(ui)}
          {ui.visible("tasks-trash-320") && renderTrBlock3(ui)}
          {ui.visible("tasks-trash-356") && renderTrBlock4(ui)}
          {ui.visible("tasks-trash-393") && renderTrBlock5(ui)}
          {ui.visible("tasks-trash-428") && renderTrBlock6(ui)}
        </>,
      )}
    </tbody>
  )
}
