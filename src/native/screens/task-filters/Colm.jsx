import { renderTc, renderTc2, renderTc3 } from "./blocks"

export default function Colm({ ui }) {
  return (
    <div className={ui.className("task-filters-1444", "colm")} data-native-key="task-filters-1444">
      {ui.boardColumn(
        "task-filters-1444",
        "In Progress3",
        <>
          <h4 data-native-key="task-filters-1445" onClick={(event) => ui.fold("task-filters-1445", event)}>
            <i style={{ background: "#0F4A3A" }} data-native-key="task-filters-1446"></i>
            {ui.text("task-filters-1447", "In Progress")}
            <small data-native-key="task-filters-1448">{ui.text("task-filters-1449", "3")}</small>
          </h4>
          {ui.visible("task-filters-1450") && renderTc(ui)}
          {ui.visible("task-filters-1482") && renderTc2(ui)}
          {ui.visible("task-filters-1506") && renderTc3(ui)}
        </>,
      )}
    </div>
  )
}
