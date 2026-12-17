import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("vendor-page-8", "app-nav")} data-native-key="vendor-page-8">
      {ui.text("vendor-page-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("vendor-page-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("vendor-page-135", "\n  ")}
    </nav>
  )
}
