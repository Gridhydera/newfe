import PfBody from "./PfBody"
import { renderHeaderCell23 } from "./rows"
import data from "./data.json"

export default function Pft({ ui }) {
  return (
    <table className={ui.className("field-activity-perf-1866", "pft")} data-native-key="field-activity-perf-1866">
      <thead id={"pfHead"} data-native-key="field-activity-perf-1867">
        <tr
          data-native-key="field-activity-perf-1868"
          onClick={(event) => ui.activate("field-activity-perf-1868", event)}
        >
          {data.headerCell23.map((row) => renderHeaderCell23[row[0]](ui, row))}
        </tr>
      </thead>
      <PfBody ui={ui} />
    </table>
  )
}
