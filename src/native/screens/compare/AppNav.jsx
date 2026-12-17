import NavGroup from "./NavGroup"
import NavGroup2 from "./NavGroup2"

export default function AppNav({ ui }) {
  return (
    <nav className={ui.className("compare-8", "app-nav")} data-native-key="compare-8">
      {ui.text("compare-9", "\n    ")}
      <NavGroup ui={ui} />
      {ui.text("compare-87", "\n    ")}
      <NavGroup2 ui={ui} />
      {ui.text("compare-135", "\n  ")}
    </nav>
  )
}
