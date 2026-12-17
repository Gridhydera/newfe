import Topbar from "./Topbar"
import Content from "./Content"

export default function Pane({ ui }) {
  return (
    <div
      className={ui.className("field-activity-perf-167", "pane")}
      id={"p-live"}
      data-native-key="field-activity-perf-167"
    >
      {ui.text("field-activity-perf-168", "\n      ")}
      <Topbar ui={ui} />
      {ui.text("field-activity-perf-220", "\n      ")}
      <Content ui={ui} />
      {ui.text("field-activity-perf-836", "\n    ")}
    </div>
  )
}
