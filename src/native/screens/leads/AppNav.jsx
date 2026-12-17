import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("leads-9", "app-nav")} data-native-key="leads-9">
      {ui.text("leads-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("leads-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("leads-136", "\n  ")}
    </nav>
  )
}
