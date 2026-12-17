import RcCardV11box from "./RcCardV11box"
import RcCardV11box2 from "./RcCardV11box2"

export default function RcGrid({ ui }) {
  return (
    <div
      className={ui.className("report-16-528", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-16-528"
      onClick={(event) => ui.activate("report-16-528", event)}
    >
      {ui.text("report-16-529", "\n    ")}
      <RcCardV11box ui={ui} />
      {ui.text("report-16-650", "\n    ")}
      <RcCardV11box2 ui={ui} />
      {ui.text("report-16-764", "\n  ")}
    </div>
  )
}
