import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell8 } from "./rows"
import data from "./data.json"

export default function V101tbl({ ui }) {
  return (
    <table className={ui.className("inventory-283", "v101tbl")} data-native-key="inventory-283">
      <thead data-native-key="inventory-284">
        <tr data-native-key="inventory-285" onClick={(event) => ui.activate("inventory-285", event)}>
          {data.headerCell8.map((row) => renderHeaderCell8[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
