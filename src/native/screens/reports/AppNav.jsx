import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("reports-8", "app-nav")} data-native-key="reports-8">
      {ui.text("reports-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("reports-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("reports-135", "\n  ")}
    </nav>
  )
}
