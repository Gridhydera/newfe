import Side from "./Side"
import Main from "./Main"

export default function App({ ui }) {
  return (
    <div className={ui.className("field-activity-report-1", "app")} data-native-key="field-activity-report-1">
      {ui.text("field-activity-report-2", "\n  ")}
      <Side ui={ui} />
      {ui.text("field-activity-report-162", "\n\n  ")}
      <Main ui={ui} />
      {ui.text("field-activity-report-2328", "\n")}
    </div>
  )
}
