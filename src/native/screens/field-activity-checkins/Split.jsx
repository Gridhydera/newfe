import MappanelV11box from "./MappanelV11box"
import DayV11box from "./DayV11box"

export default function Split({ ui }) {
  return (
    <div className={ui.className("field-activity-checkins-439", "split")} data-native-key="field-activity-checkins-439">
      {ui.text("field-activity-checkins-440", "\n          ")}
      <MappanelV11box ui={ui} />
      {ui.text("field-activity-checkins-660", "\n          ")}
      <DayV11box ui={ui} />
      {ui.text("field-activity-checkins-834", "\n        ")}
    </div>
  )
}
