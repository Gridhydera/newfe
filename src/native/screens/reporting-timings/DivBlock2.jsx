import Panel3 from "./Panel3"
import { renderH3Item9 } from "./rows"
import data from "./data.json"

export default function DivBlock2({ ui }) {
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
        {data.h3Item9.map((row) => renderH3Item9[row[0]](ui, row))}
      </div>
      <Panel3 ui={ui} />
    </div>
  )
}
