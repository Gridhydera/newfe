import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell8 } from "./rows"
import data from "./data.json"

export default function TableBlock({ ui }) {
  return (
    <table style={{ minWidth: "1100px", fontSize: "12px" }} data-native-key="compare-525">
      <thead data-native-key="compare-526">
        <tr data-native-key="compare-527" onClick={(event) => ui.activate("compare-527", event)}>
          {data.headerCell8.map((row) => renderHeaderCell8[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
