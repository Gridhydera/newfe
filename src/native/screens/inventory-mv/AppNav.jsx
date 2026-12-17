import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("inventory-mv-9", "app-nav")} data-native-key="inventory-mv-9">
      {ui.text("inventory-mv-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("inventory-mv-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("inventory-mv-136", "\n  ")}
    </nav>
  )
}
