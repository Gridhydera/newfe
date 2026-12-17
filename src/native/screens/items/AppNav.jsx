import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("items-8", "app-nav")} data-native-key="items-8">
      {ui.text("items-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("items-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("items-135", "\n  ")}
    </nav>
  )
}
