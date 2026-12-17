import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("inventory-sn-9", "app-nav")} data-native-key="inventory-sn-9">
      {ui.text("inventory-sn-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("inventory-sn-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("inventory-sn-136", "\n  ")}
    </nav>
  )
}
