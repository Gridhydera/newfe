import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("leads-retail-9", "app-nav")} data-native-key="leads-retail-9">
      {ui.text("leads-retail-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("leads-retail-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("leads-retail-136", "\n  ")}
    </nav>
  )
}
