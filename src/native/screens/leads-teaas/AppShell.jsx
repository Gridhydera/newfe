import AppSide from "./AppSide"
import AppMain from "./AppMain"

export default function AppShell({ ui }) {
  return (
    <div className={ui.className("leads-teaas-3", "app-shell")} data-native-key="leads-teaas-3">
      <AppSide ui={ui} />
      <AppMain ui={ui} />
    </div>
  )
}
