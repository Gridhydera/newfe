import Filters from "./Filters"
import Cols from "./Cols"
import { renderDivItem3 } from "./rows"
import data from "./data.json"

export default function PLog({ ui }) {
  return (
    <section id={"p-log"} data-native-key="system-activity-238">
      {ui.text("system-activity-239", "\n      ")}
      <div className={ui.className("system-activity-240", "kpis")} id={"kpis"} data-native-key="system-activity-240">
        {data.divItem3.map((row) => renderDivItem3[row[0]](ui, row))}
      </div>
      {ui.text("system-activity-283", "\n\n      ")}
      <Filters ui={ui} />
      {ui.text("system-activity-405", "\n\n      ")}
      <Cols ui={ui} />
      {ui.text("system-activity-913", "\n    ")}
    </section>
  )
}
