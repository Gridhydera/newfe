import RcCardV11box3 from "./RcCardV11box3"
import RcCardV11box4 from "./RcCardV11box4"

export default function RcGrid2({ ui }) {
  return (
    <div
      className={ui.className("report-17-773", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-17-773"
      onClick={(event) => ui.activate("report-17-773", event)}
    >
      {ui.text("report-17-774", "\n    ")}
      <RcCardV11box3 ui={ui} />
      {ui.text("report-17-890", "\n    ")}
      <RcCardV11box4 ui={ui} />
      {ui.text("report-17-1030", "\n  ")}
    </div>
  )
}
