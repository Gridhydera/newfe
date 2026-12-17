import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("lead-form-9", "app-nav")} data-native-key="lead-form-9">
      {ui.text("lead-form-10", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("lead-form-88", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("lead-form-136", "\n  ")}
    </nav>
  )
}
