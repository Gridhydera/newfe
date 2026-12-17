import Panel from "./Panel"
import { renderH3Item3 } from "./rows"
import data from "./data.json"

export default function DivBlock({ ui }) {
  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: "16px" }}
      data-native-key="reporting-timings-799"
    >
      <div
        className={ui.className("reporting-timings-800", "panel glance")}
        style={{ padding: "16px 18px" }}
        data-native-key="reporting-timings-800"
      >
        {data.h3Item3.map((row) => renderH3Item3[row[0]](ui, row))}
      </div>
      <Panel ui={ui} />
    </div>
  )
}
