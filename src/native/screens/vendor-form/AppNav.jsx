import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("vendor-form-8", "app-nav")} data-native-key="vendor-form-8">
      {ui.text("vendor-form-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("vendor-form-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("vendor-form-135", "\n  ")}
    </nav>
  )
}
