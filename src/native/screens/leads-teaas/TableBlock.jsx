import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell16 } from "./rows"
import data from "./data.json"

export default function TableBlock({ ui }) {
  return (
    <table style={{ minWidth: "1300px" }} data-native-key="leads-teaas-3808">
      <thead data-native-key="leads-teaas-3809">
        <tr data-native-key="leads-teaas-3810" onClick={(event) => ui.activate("leads-teaas-3810", event)}>
          {data.headerCell16.map((row) => renderHeaderCell16[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
