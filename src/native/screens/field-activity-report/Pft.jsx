import PfBody from "./PfBody"
import { renderHeaderCell22 } from "./rows"
import data from "./data.json"

export default function Pft({ ui }) {
  return (
    <table className={ui.className("field-activity-report-1866", "pft")} data-native-key="field-activity-report-1866">
      <thead id={"pfHead"} data-native-key="field-activity-report-1867">
        <tr
          data-native-key="field-activity-report-1868"
          onClick={(event) => ui.activate("field-activity-report-1868", event)}
        >
          {data.headerCell22.map((row) => renderHeaderCell22[row[0]](ui, row))}
        </tr>
      </thead>
      <PfBody ui={ui} />
    </table>
  )
}
