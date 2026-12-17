import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell8 } from "./rows"
import data from "./data.json"

export default function V101tbl({ ui }) {
  return (
    <table className={ui.className("inventory-mv-269", "v101tbl")} data-native-key="inventory-mv-269">
      <thead data-native-key="inventory-mv-270">
        <tr data-native-key="inventory-mv-271" onClick={(event) => ui.activate("inventory-mv-271", event)}>
          {data.headerCell8.map((row) => renderHeaderCell8[row[0]](ui, row))}
        </tr>
      </thead>
      <TbodyBlock ui={ui} />
    </table>
  )
}
