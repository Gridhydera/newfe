import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("priority-8", "app-nav")} data-native-key="priority-8">
      {ui.text("priority-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("priority-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("priority-135", "\n  ")}
    </nav>
  )
}
