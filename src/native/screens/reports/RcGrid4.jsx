import RcCardV11box8 from "./RcCardV11box8"
import RcCardV11box9 from "./RcCardV11box9"
import RcCardV11box10 from "./RcCardV11box10"
import RcCardV11box11 from "./RcCardV11box11"

export default function RcGrid4({ ui }) {
  return (
    <div className={ui.className("reports-1502", "rc-grid")} data-native-key="reports-1502">
      {ui.text("reports-1503", "\n    ")}
      <RcCardV11box8 ui={ui} />
      {ui.text("reports-1614", "\n    ")}
      <RcCardV11box9 ui={ui} />
      {ui.text("reports-1778", "\n    ")}
      <RcCardV11box10 ui={ui} />
      {ui.text("reports-1908", "\n    ")}
      <RcCardV11box11 ui={ui} />
      {ui.text("reports-2180", "\n  ")}
    </div>
  )
}
