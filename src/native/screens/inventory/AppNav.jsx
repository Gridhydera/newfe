import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("inventory-9", "app-nav")} data-native-key="inventory-9">
      {ui.text("inventory-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("inventory-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("inventory-136", "\n  ")}
    </nav>
  )
}
