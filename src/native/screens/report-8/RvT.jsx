import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell51 } from "./rows"
import data from "./data.json"

export default function RvT({ ui }) {
  return (
    <table className={ui.className("report-8-4112", "rv-t")} data-native-key="report-8-4112">
      <thead data-native-key="report-8-4113">
        <tr data-native-key="report-8-4114" onClick={(event) => ui.activate("report-8-4114", event)}>
          {data.headerCell51.map((row) => renderHeaderCell51[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
