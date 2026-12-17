import Pane from "./Pane"
import Pane2 from "./Pane2"
import Pane3 from "./Pane3"
import Pane4 from "./Pane4"

export default function Main({ ui }) {
  return (
    <div className={ui.className("field-activity-checkins-163", "main")} data-native-key="field-activity-checkins-163">
      {ui.text("field-activity-checkins-164", "\n    ")}
      {ui.text("field-activity-checkins-166", "\n    ")}
      <Pane ui={ui} />
      {ui.text("field-activity-checkins-837", "\n\n    ")}
      {ui.text("field-activity-checkins-839", "\n    ")}
      <Pane2 ui={ui} />
      {ui.text("field-activity-checkins-1196", "\n\n    ")}
      {ui.text("field-activity-checkins-1198", "\n    ")}
      <Pane3 ui={ui} />
      <Pane4 ui={ui} />
      {ui.text("field-activity-checkins-2327", "\n  ")}
    </div>
  )
}
