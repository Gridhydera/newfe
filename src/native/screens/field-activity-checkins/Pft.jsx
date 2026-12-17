import PfBody from "./PfBody"
import { renderHeaderCell24 } from "./rows"
import data from "./data.json"

export default function Pft({ ui }) {
  return (
    <table
      className={ui.className("field-activity-checkins-1866", "pft")}
      data-native-key="field-activity-checkins-1866"
    >
      <thead id={"pfHead"} data-native-key="field-activity-checkins-1867">
        <tr
          data-native-key="field-activity-checkins-1868"
          onClick={(event) => ui.activate("field-activity-checkins-1868", event)}
        >
          {data.headerCell24.map((row) => renderHeaderCell24[row[0]](ui, row))}
        </tr>
      </thead>
      <PfBody ui={ui} />
    </table>
  )
}
