import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("vendors-8", "app-nav")} data-native-key="vendors-8">
      {ui.text("vendors-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("vendors-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("vendors-135", "\n  ")}
    </nav>
  )
}
