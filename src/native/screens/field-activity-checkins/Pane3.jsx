import Topbar3 from "./Topbar3"
import Content3 from "./Content3"

export default function Pane3({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-1199", "pane")}
      id={"p-report"}
      data-native-key="field-activity-checkins-1199"
    >
      {ui.text("field-activity-checkins-1200", "\n      ")}
      <Topbar3 ui={ui} />
      {ui.text("field-activity-checkins-1249", "\n      ")}
      <Content3 ui={ui} />
      {ui.text("field-activity-checkins-1677", "\n    ")}
    </div>
  )
}
