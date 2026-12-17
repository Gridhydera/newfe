import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("inventory-dlv-9", "app-nav")} data-native-key="inventory-dlv-9">
      {ui.text("inventory-dlv-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("inventory-dlv-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("inventory-dlv-136", "\n  ")}
    </nav>
  )
}
