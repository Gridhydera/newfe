import RcCardV11box14 from "./RcCardV11box14"

export default function RcGridOne2({ ui }) {
  return (
    <div
      className={ui.className("report-16-2398", "rc-grid one")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-16-2398"
      onClick={(event) => ui.activate("report-16-2398", event)}
    >
      {ui.text("report-16-2399", "\n    ")}
      <RcCardV11box14 ui={ui} />
      {ui.text("report-16-2568", "\n  ")}
    </div>
  )
}
