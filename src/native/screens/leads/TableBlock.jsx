import LdBody from "./LdBody"
import { renderHeaderCell4 } from "./rows"
import data from "./data.json"

export default function TableBlock({ ui }) {
  return (
    <table data-native-key="leads-553">
      <thead data-native-key="leads-555">
        <tr data-native-key="leads-556" onClick={(event) => ui.activate("leads-556", event)}>
          {data.headerCell4.map((row) => renderHeaderCell4[row[0]](ui, row))}
        </tr>
      </thead>
      <LdBody ui={ui} />
    </table>
  )
}
