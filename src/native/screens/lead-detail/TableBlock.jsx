import VmLog from "./VmLog"
import { renderHeaderCell10 } from "./rows"
import data from "./data.json"

export default function TableBlock({ ui }) {
  return (
    <table style={{ minWidth: "760px", width: "100%", fontSize: "12px" }} data-native-key="lead-detail-651">
      <thead data-native-key="lead-detail-652">
        <tr data-native-key="lead-detail-653" onClick={(event) => ui.activate("lead-detail-653", event)}>
          {data.headerCell10.map((row) => renderHeaderCell10[row[0]](ui, row))}
        </tr>
      </thead>
      <VmLog ui={ui} />
    </table>
  )
}
