import RcCardV11box from "./RcCardV11box"
import RcCardV11box2 from "./RcCardV11box2"

export default function RcGrid({ ui }) {
  return (
    <div
      className={ui.className("report-13-528", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-13-528"
      onClick={(event) => ui.activate("report-13-528", event)}
    >
      {ui.text("report-13-529", "\n    ")}
      <RcCardV11box ui={ui} />
      {ui.text("report-13-650", "\n    ")}
      <RcCardV11box2 ui={ui} />
      {ui.text("report-13-764", "\n  ")}
    </div>
  )
}
