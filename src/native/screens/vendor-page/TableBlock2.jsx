import TbodyBlock2 from "./TbodyBlock2"
import { renderHeaderCell9 } from "./rows"
import data from "./data.json"

export default function TableBlock2({ ui }) {
  return (
    <table style={{ minWidth: "0", fontSize: "12.5px" }} data-native-key="vendor-page-506">
      <thead data-native-key="vendor-page-507">
        <tr data-native-key="vendor-page-508" onClick={(event) => ui.activate("vendor-page-508", event)}>
          {data.headerCell9.map((row) => renderHeaderCell9[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock2 ui={ui} />
    </table>
  )
}
