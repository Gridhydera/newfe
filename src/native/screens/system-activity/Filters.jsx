import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderButtonItem4, renderOption5, renderOption6, renderOption7, renderOption8 } from "./rows"
import data from "./data.json"

export default function Filters({ ui }) {
  return (
    <div className={ui.className("system-activity-284", "filters")} data-native-key="system-activity-284">
      {ui.text("system-activity-285", "\n        ")}
      <div className={ui.className("system-activity-286", "fl")} data-native-key="system-activity-286">
        <label data-native-key="system-activity-287">{ui.text("system-activity-288", "Date")}</label>
        <DateTimeFilterInput
          defaultTime={"00:00"}
          id={"fdate"}
          data-native-key="system-activity-289"
          value={ui.value("system-activity-289", "2026-12-03")}
          onChange={(event) => ui.change("system-activity-289", event.target.value, event)}
        />
      </div>
      {ui.text("system-activity-290", "\n        ")}
      <div className={ui.className("system-activity-291", "fl")} data-native-key="system-activity-291">
        <label data-native-key="system-activity-292">{ui.text("system-activity-293", "Role")}</label>
        <div
          className={ui.className("system-activity-294", "chips")}
          id={"roleChips"}
          data-native-key="system-activity-294"
        >
          {ui.text("system-activity-295", "\n          ")}
          {data.buttonItem4.map((row) => renderButtonItem4[row[0]](ui, row))}
        </div>
      </div>
      {ui.text("system-activity-304", "\n        ")}
      <div className={ui.className("system-activity-305", "fl")} data-native-key="system-activity-305">
        <label data-native-key="system-activity-306">{ui.text("system-activity-307", "Person")}</label>
        <select
          id={"fuser"}
          data-native-key="system-activity-308"
          value={ui.value("system-activity-308", "All")}
          onChange={(event) => ui.change("system-activity-308", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
      </div>
      {ui.text("system-activity-327", "\n        ")}
      <div className={ui.className("system-activity-328", "fl")} data-native-key="system-activity-328">
        <label data-native-key="system-activity-329">{ui.text("system-activity-330", "Module")}</label>
        <select
          id={"fmod"}
          data-native-key="system-activity-331"
          value={ui.value("system-activity-331", "All")}
          onChange={(event) => ui.change("system-activity-331", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
      </div>
      {ui.text("system-activity-354", "\n        ")}
      <div className={ui.className("system-activity-355", "fl")} data-native-key="system-activity-355">
        <label data-native-key="system-activity-356">{ui.text("system-activity-357", "Action")}</label>
        <select
          id={"fact"}
          data-native-key="system-activity-358"
          value={ui.value("system-activity-358", "All")}
          onChange={(event) => ui.change("system-activity-358", event.target.value, event)}
        >
          {data.option7.map((row) => renderOption7[row[0]](ui, row))}
        </select>
      </div>
      {ui.text("system-activity-387", "\n        ")}
      <div className={ui.className("system-activity-388", "fl")} data-native-key="system-activity-388">
        <label data-native-key="system-activity-389">{ui.text("system-activity-390", "Time")}</label>
        <select
          id={"ftime"}
          data-native-key="system-activity-391"
          value={ui.value("system-activity-391", "all")}
          onChange={(event) => ui.change("system-activity-391", event.target.value, event)}
        >
          {data.option8.map((row) => renderOption8[row[0]](ui, row))}
        </select>
      </div>
      {ui.text("system-activity-400", "\n        ")}
      <div className={ui.className("system-activity-401", "fspace")} data-native-key="system-activity-401">
        <button
          className={ui.className("system-activity-402", "btn")}
          id={"reset"}
          type={"button"}
          data-native-key="system-activity-402"
          onClick={(event) => ui.activate("system-activity-402", event)}
        >
          {ui.text("system-activity-403", "Reset filters")}
        </button>
      </div>
      {ui.text("system-activity-404", "\n      ")}
    </div>
  )
}
