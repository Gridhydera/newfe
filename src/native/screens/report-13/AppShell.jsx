import AppSide from "./AppSide"
import AppMain from "./AppMain"

export default function AppShell({ ui }) {
  return (
    <div className={ui.className("report-13-2", "app-shell")} data-native-key="report-13-2">
      <AppSide ui={ui} />
      <AppMain ui={ui} />
    </div>
  )
}
