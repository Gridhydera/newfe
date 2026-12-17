import AsideBlock from "./AsideBlock"
import { renderDivItem9 } from "./rows"
import data from "./data.json"

export default function Cols({ ui }) {
  return (
    <div className={ui.className("system-activity-406", "cols")} data-native-key="system-activity-406">
      {ui.text("system-activity-407", "\n        ")}
      <div data-native-key="system-activity-408">
        {ui.text("system-activity-409", "\n          ")}
        <div id={"feed"} data-native-key="system-activity-410">
          {data.divItem9.map((row) => renderDivItem9[row[0]](ui, row))}
        </div>
        {ui.text("system-activity-714", "\n          ")}
        <div className={ui.className("system-activity-715", "more")} data-native-key="system-activity-715">
          <button
            className={ui.className("system-activity-716", "btn")}
            id={"more"}
            type={"button"}
            data-native-key="system-activity-716"
            onClick={(event) => ui.activate("system-activity-716", event)}
          >
            {ui.text("system-activity-717", "Load earlier activity (39 more)")}
          </button>
        </div>
        {ui.text("system-activity-718", "\n        ")}
      </div>
      {ui.text("system-activity-719", "\n        ")}
      <AsideBlock ui={ui} />
      {ui.text("system-activity-912", "\n      ")}
    </div>
  )
}
