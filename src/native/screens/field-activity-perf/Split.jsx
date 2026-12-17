import MappanelV11box from "./MappanelV11box"
import DayV11box from "./DayV11box"

export default function Split({ ui }) {
  return (
    <div className={ui.className("field-activity-perf-439", "split")} data-native-key="field-activity-perf-439">
      {ui.text("field-activity-perf-440", "\n          ")}
      <MappanelV11box ui={ui} />
      {ui.text("field-activity-perf-660", "\n          ")}
      <DayV11box ui={ui} />
      {ui.text("field-activity-perf-834", "\n        ")}
    </div>
  )
}
