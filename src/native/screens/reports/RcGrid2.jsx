import RcCardV11box3 from "./RcCardV11box3"
import RcCardV11box4 from "./RcCardV11box4"

export default function RcGrid2({ ui }) {
  return (
    <div className={ui.className("reports-776", "rc-grid")} data-native-key="reports-776">
      {ui.text("reports-777", "\n    ")}
      <RcCardV11box3 ui={ui} />
      {ui.text("reports-893", "\n    ")}
      <RcCardV11box4 ui={ui} />
      {ui.text("reports-1033", "\n  ")}
    </div>
  )
}
