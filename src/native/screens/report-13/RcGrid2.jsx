import RcCardV11box3 from "./RcCardV11box3"
import RcCardV11box4 from "./RcCardV11box4"

export default function RcGrid2({ ui }) {
  return (
    <div
      className={ui.className("report-13-773", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-13-773"
      onClick={(event) => ui.activate("report-13-773", event)}
    >
      {ui.text("report-13-774", "\n    ")}
      <RcCardV11box3 ui={ui} />
      {ui.text("report-13-890", "\n    ")}
      <RcCardV11box4 ui={ui} />
      {ui.text("report-13-1030", "\n  ")}
    </div>
  )
}
