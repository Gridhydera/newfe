import Side from "./Side"
import Main from "./Main"

export default function App({ ui }) {
  return (
    <div className={ui.className("field-activity-perf-1", "app")} data-native-key="field-activity-perf-1">
      {ui.text("field-activity-perf-2", "\n  ")}
      <Side ui={ui} />
      {ui.text("field-activity-perf-162", "\n\n  ")}
      <Main ui={ui} />
      {ui.text("field-activity-perf-2328", "\n")}
    </div>
  )
}
