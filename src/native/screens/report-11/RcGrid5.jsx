import RcCardV11box12 from "./RcCardV11box12"
import RcCardV11box13 from "./RcCardV11box13"

export default function RcGrid5({ ui }) {
  return (
    <div
      className={ui.className("report-11-2186", "rc-grid")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-11-2186"
      onClick={(event) => ui.activate("report-11-2186", event)}
    >
      {ui.text("report-11-2187", "\n    ")}
      <RcCardV11box12 ui={ui} />
      {ui.text("report-11-2339", "\n    ")}
      <RcCardV11box13 ui={ui} />
      {ui.text("report-11-2396", "\n  ")}
    </div>
  )
}
