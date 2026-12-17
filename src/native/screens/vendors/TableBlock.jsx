import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell6 } from "./rows"
import data from "./data.json"

export default function TableBlock({ ui }) {
  return (
    <table style={{ minWidth: "1720px", fontSize: "11.5px" }} data-native-key="vendors-298">
      {ui.text("vendors-299", "\n    ")}
      <thead data-native-key="vendors-300">
        <tr data-native-key="vendors-301" onClick={(event) => ui.activate("vendors-301", event)}>
          {data.headerCell6.map((row) => renderHeaderCell6[row[0]](ui, row))}
        </tr>
      </thead>
      {ui.text("vendors-341", "\n    ")}
      <TbodyBlock ui={ui} />
    </table>
  )
}
