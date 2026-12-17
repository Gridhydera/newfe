import RcCardV11box6 from "./RcCardV11box6"
import RcCardV11box7 from "./RcCardV11box7"

export default function RcGrid3({ ui }) {
  return (
    <div
      className={ui.className("report-15-1151", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-15-1151"
      onClick={(event) => ui.activate("report-15-1151", event)}
    >
      {ui.text("report-15-1152", "\n    ")}
      <RcCardV11box6 ui={ui} />
      {ui.text("report-15-1263", "\n    ")}
      <RcCardV11box7 ui={ui} />
      {ui.text("report-15-1360", "\n  ")}
    </div>
  )
}
