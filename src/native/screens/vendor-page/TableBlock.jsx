import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell5 } from "./rows"
import data from "./data.json"

export default function TableBlock({ ui }) {
  return (
    <table style={{ minWidth: "0", fontSize: "12.5px" }} data-native-key="vendor-page-364">
      <thead data-native-key="vendor-page-365">
        <tr data-native-key="vendor-page-366" onClick={(event) => ui.activate("vendor-page-366", event)}>
          {data.headerCell5.map((row) => renderHeaderCell5[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
