import V101body from "./V101body"
import { renderOption3, renderDivItem4, renderButtonItem5, renderButtonItem6 } from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div className={ui.className("inventory-168", "content")} id={"invRoot"} data-native-key="inventory-168">
      <div className={ui.className("inventory-169", "v101who")} data-native-key="inventory-169">
        <span data-native-key="inventory-170">{ui.text("inventory-171", "Viewing as")}</span>
        <select
          className={ui.className("inventory-172", "select v101me")}
          data-native-key="inventory-172"
          value={ui.value("inventory-172", "Dhiraj")}
          onChange={(event) => ui.change("inventory-172", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
        <span className={ui.className("inventory-181", "muted")} data-native-key="inventory-181">
          {ui.text("inventory-182", "Can approve, receive, transfer, adjust and dispatch · sees stock value")}
        </span>
      </div>
      <div className={ui.className("inventory-183", "kpis v101kpis")} data-native-key="inventory-183">
        {data.divItem4.map((row) => renderDivItem4[row[0]](ui, row))}
      </div>
      <div className={ui.className("inventory-224", "v101bar")} data-native-key="inventory-224">
        <div
          className={ui.className("inventory-225", "v101tabs")}
          role={"tablist"}
          data-native-key="inventory-225"
          onClick={(event) => ui.activate("inventory-225", event)}
        >
          {data.buttonItem5.map((row) => renderButtonItem5[row[0]](ui, row))}
        </div>
        <div className={ui.className("inventory-234", "v101acts")} data-native-key="inventory-234">
          {data.buttonItem6.map((row) => renderButtonItem6[row[0]](ui, row))}
        </div>
      </div>
      <V101body ui={ui} />
    </div>
  )
}
