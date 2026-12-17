import Topbar from "./Topbar"
import Content from "./Content"

export default function Pane({ ui }) {
  return (
    <div
      className={ui.className("field-activity-report-167", "pane")}
      id={"p-live"}
      data-native-key="field-activity-report-167"
    >
      {ui.text("field-activity-report-168", "\n      ")}
      <Topbar ui={ui} />
      {ui.text("field-activity-report-220", "\n      ")}
      <Content ui={ui} />
      {ui.text("field-activity-report-836", "\n    ")}
    </div>
  )
}
