import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell48 } from "./rows"
import data from "./data.json"

export default function RvT({ ui }) {
  return (
    <table className={ui.className("report-15-3028", "rv-t")} data-native-key="report-15-3028">
      <thead data-native-key="report-15-3029">
        <tr data-native-key="report-15-3030" onClick={(event) => ui.activate("report-15-3030", event)}>
          {data.headerCell48.map((row) => renderHeaderCell48[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
