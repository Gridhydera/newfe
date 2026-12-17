import RcCardV11box5 from "./RcCardV11box5"

export default function RcGridOne({ ui }) {
  return (
    <div
      className={ui.className("report-11-1032", "rc-grid one")}
      data-rvd={""}
      style={{ display: "none" }}
      data-native-key="report-11-1032"
      onClick={(event) => ui.activate("report-11-1032", event)}
    >
      {ui.text("report-11-1033", "\n    ")}
      <RcCardV11box5 ui={ui} />
      {ui.text("report-11-1142", "\n  ")}
    </div>
  )
}
