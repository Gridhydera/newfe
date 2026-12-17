import Topbar2 from "./Topbar2"
import Content2 from "./Content2"

export default function Pane2({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-840", "pane active")}
      id={"p-checkins"}
      data-native-key="field-activity-checkins-840"
    >
      {ui.text("field-activity-checkins-841", "\n      ")}
      <Topbar2 ui={ui} />
      {ui.text("field-activity-checkins-890", "\n      ")}
      <Content2 ui={ui} />
      {ui.text("field-activity-checkins-1195", "\n    ")}
    </div>
  )
}
