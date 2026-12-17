import TbodyBlock from "./TbodyBlock"
import { renderHeaderCell2 } from "./rows"
import data from "./data.json"

export default function GridTEqt({ ui }) {
  return (
    <table
      className={ui.className("proposal-saved-279", "grid-t eqt")}
      id={"eqTable"}
      data-native-key="proposal-saved-279"
    >
      {ui.text("proposal-saved-280", "\n                    ")}
      <thead data-native-key="proposal-saved-281">
        <tr data-native-key="proposal-saved-282" onClick={(event) => ui.activate("proposal-saved-282", event)}>
          {data.headerCell2.map((row) => renderHeaderCell2[row[0]](ui, row))}
        </tr>
      </thead>
      {ui.text("proposal-saved-296", "\n                    ")}
      <TbodyBlock ui={ui} />
      {ui.text("proposal-saved-397", "\n                  ")}
    </table>
  )
}
