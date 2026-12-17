import Tablewrap from "./Tablewrap"
import { renderOption7 } from "./rows"
import data from "./data.json"

export default function V101body({ ui }) {
  return (
    <div className={ui.className("inventory-243", "v101body")} data-native-key="inventory-243">
      <div className={ui.className("inventory-244", "v101f")} data-native-key="inventory-244">
        <input
          className={ui.className("inventory-245", "input v101q")}
          placeholder={"Search items or SKU…"}
          data-native-key="inventory-245"
          value={ui.value("inventory-245", "")}
          onChange={(event) => ui.change("inventory-245", event.target.value, event)}
        />
        <select
          className={ui.className("inventory-246", "select v101wh")}
          data-native-key="inventory-246"
          value={ui.value("inventory-246", "")}
          onChange={(event) => ui.change("inventory-246", event.target.value, event)}
        >
          <option data-native-key="inventory-247">{ui.text("inventory-248", "Both warehouses")}</option>
          <option data-native-key="inventory-249">{ui.text("inventory-250", "LB Nagar warehouse")}</option>
          <option data-native-key="inventory-251">{ui.text("inventory-252", "Dulapally warehouse")}</option>
        </select>
        <select
          className={ui.className("inventory-253", "select v101cat")}
          data-native-key="inventory-253"
          value={ui.value("inventory-253", "")}
          onChange={(event) => ui.change("inventory-253", event.target.value, event)}
        >
          {data.option7.map((row) => renderOption7[row[0]](ui, row))}
        </select>
        <label className={ui.className("inventory-274", "v101chk")} data-native-key="inventory-274">
          <input
            type={"checkbox"}
            className={ui.className("inventory-275", "v101low")}
            data-native-key="inventory-275"
            checked={ui.checked("inventory-275", false)}
            onChange={(event) => ui.change("inventory-275", event.target.checked, event)}
          />
          {ui.text("inventory-276", " Below reorder level")}
        </label>
        <label className={ui.className("inventory-277", "v101chk")} data-native-key="inventory-277">
          <input
            type={"checkbox"}
            className={ui.className("inventory-278", "v101all")}
            data-native-key="inventory-278"
            checked={ui.checked("inventory-278", false)}
            onChange={(event) => ui.change("inventory-278", event.target.checked, event)}
          />
          {ui.text("inventory-279", " Show all 928 master items")}
        </label>
        <span className={ui.className("inventory-280", "muted v101cnt")} data-native-key="inventory-280">
          {ui.text("inventory-281", "15 items")}
        </span>
      </div>
      <Tablewrap ui={ui} />
    </div>
  )
}
