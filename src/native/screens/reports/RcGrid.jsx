import RcCardV11box from "./RcCardV11box"
import RcCardV11box2 from "./RcCardV11box2"

export default function RcGrid({ ui }) {
  return (
    <div className={ui.className("reports-531", "rc-grid")} data-native-key="reports-531">
      {ui.text("reports-532", "\n    ")}
      <RcCardV11box ui={ui} />
      {ui.text("reports-653", "\n    ")}
      <RcCardV11box2 ui={ui} />
      {ui.text("reports-767", "\n  ")}
    </div>
  )
}
