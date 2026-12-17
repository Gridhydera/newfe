import RcCardV11box8 from "./RcCardV11box8"
import RcCardV11box9 from "./RcCardV11box9"
import RcCardV11box10 from "./RcCardV11box10"
import RcCardV11box11 from "./RcCardV11box11"

export default function RcGrid4({ ui }) {
  return (
    <div
      className={ui.className("report-15-1499", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-15-1499"
      onClick={(event) => ui.activate("report-15-1499", event)}
    >
      {ui.text("report-15-1500", "\n    ")}
      <RcCardV11box8 ui={ui} />
      {ui.text("report-15-1611", "\n    ")}
      <RcCardV11box9 ui={ui} />
      {ui.text("report-15-1775", "\n    ")}
      <RcCardV11box10 ui={ui} />
      {ui.text("report-15-1905", "\n    ")}
      <RcCardV11box11 ui={ui} />
      {ui.text("report-15-2177", "\n  ")}
    </div>
  )
}
