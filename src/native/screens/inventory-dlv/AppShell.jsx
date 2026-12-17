import AppSide from "./AppSide"
import AppMain from "./AppMain"

export default function AppShell({ ui }) {
  return (
    <div className={ui.className("inventory-dlv-3", "app-shell")} data-native-key="inventory-dlv-3">
      <AppSide ui={ui} />
      <AppMain ui={ui} />
    </div>
  )
}
