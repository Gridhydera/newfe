import Topbar from "./Topbar"
import Content from "./Content"

export default function Pane({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-167", "pane")}
      id={"p-live"}
      data-native-key="field-activity-checkins-167"
    >
      {ui.text("field-activity-checkins-168", "\n      ")}
      <Topbar ui={ui} />
      {ui.text("field-activity-checkins-220", "\n      ")}
      <Content ui={ui} />
      {ui.text("field-activity-checkins-836", "\n    ")}
    </div>
  )
}
