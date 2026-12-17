import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("report-11-8", "app-nav")} data-native-key="report-11-8">
      {ui.text("report-11-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("report-11-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("report-11-135", "\n  ")}
    </nav>
  )
}
