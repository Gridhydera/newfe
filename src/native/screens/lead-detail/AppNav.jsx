import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("lead-detail-9", "app-nav")} data-native-key="lead-detail-9">
      {ui.text("lead-detail-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("lead-detail-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("lead-detail-136", "\n  ")}
    </nav>
  )
}
