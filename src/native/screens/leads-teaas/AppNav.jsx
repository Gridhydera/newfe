import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("leads-teaas-9", "app-nav")} data-native-key="leads-teaas-9">
      {ui.text("leads-teaas-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("leads-teaas-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("leads-teaas-136", "\n  ")}
    </nav>
  )
}
