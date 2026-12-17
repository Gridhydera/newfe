import AppSide from "./AppSide"
import AppMain from "./AppMain"

export default function AppShell({ ui }) {
  return (
    <div className={ui.className("leads-retail-3", "app-shell")} data-native-key="leads-retail-3">
      <AppSide ui={ui} />
      <AppMain ui={ui} />
    </div>
  )
}
