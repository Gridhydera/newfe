import SvgBlock from "./SvgBlock"

export default function RvCard({ ui }) {
  return (
    <div
      className={ui.className("report-13-2660", "rv-card")}
      style={{ "--a": "#1B5E3F" }}
      data-native-key="report-13-2660"
    >
      <h4 data-native-key="report-13-2661" onClick={(event) => ui.fold("report-13-2661", event)}>
        {ui.text("report-13-2662", "Records by type")}
      </h4>
      <div className={ui.className("report-13-2663", "sub")} data-native-key="report-13-2663">
        {ui.text("report-13-2664", "Count of rows")}
      </div>
      <SvgBlock ui={ui} />
    </div>
  )
}
