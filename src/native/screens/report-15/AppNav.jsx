import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("report-15-8", "app-nav")} data-native-key="report-15-8">
      {ui.text("report-15-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("report-15-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("report-15-135", "\n  ")}
    </nav>
  )
}
