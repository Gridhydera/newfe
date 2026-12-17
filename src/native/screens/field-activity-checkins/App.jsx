import Side from "./Side"
import Main from "./Main"

export default function App({ ui }) {
  return (
    <div className={ui.className("field-activity-checkins-1", "app")} data-native-key="field-activity-checkins-1">
      {ui.text("field-activity-checkins-2", "\n  ")}
      <Side ui={ui} />
      {ui.text("field-activity-checkins-162", "\n\n  ")}
      <Main ui={ui} />
      {ui.text("field-activity-checkins-2328", "\n")}
    </div>
  )
}
