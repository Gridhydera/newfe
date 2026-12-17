import SvgBlock from "./SvgBlock"

export default function RvCard({ ui }) {
  return (
    <div
      className={ui.className("report-3-2938", "rv-card")}
      style={{ "--a": "#2F5D8A" }}
      data-native-key="report-3-2938"
    >
      <h4 data-native-key="report-3-2939" onClick={(event) => ui.fold("report-3-2939", event)}>
        {ui.text("report-3-2940", "Manual vs follow-up tasks")}
      </h4>
      <div className={ui.className("report-3-2941", "sub")} data-native-key="report-3-2941">
        {ui.text("report-3-2942", "Count of rows")}
      </div>
      <SvgBlock ui={ui} />
    </div>
  )
}
