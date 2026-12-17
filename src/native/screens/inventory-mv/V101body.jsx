import Tablewrap from "./Tablewrap"
import { renderOption7 } from "./rows"
import data from "./data.json"

export default function V101body({ ui }) {
  return (
    <div className={ui.className("inventory-mv-243", "v101body")} data-native-key="inventory-mv-243">
      <div className={ui.className("inventory-mv-244", "v101f")} data-native-key="inventory-mv-244">
        <input
          className={ui.className("inventory-mv-245", "input v101mq")}
          placeholder={"Search document, customer, vendor, item or serial…"}
          data-native-key="inventory-mv-245"
          value={ui.value("inventory-mv-245", "")}
          onChange={(event) => ui.change("inventory-mv-245", event.target.value, event)}
        />
        <select
          className={ui.className("inventory-mv-246", "select v101mt")}
          data-native-key="inventory-mv-246"
          value={ui.value("inventory-mv-246", "")}
          onChange={(event) => ui.change("inventory-mv-246", event.target.value, event)}
        >
          {data.option7.map((row) => renderOption7[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("inventory-mv-261", "select v101ms")}
          data-native-key="inventory-mv-261"
          value={ui.value("inventory-mv-261", "")}
          onChange={(event) => ui.change("inventory-mv-261", event.target.value, event)}
        >
          <option data-native-key="inventory-mv-262">{ui.text("inventory-mv-263", "Any status")}</option>
          <option data-native-key="inventory-mv-264">{ui.text("inventory-mv-265", "Awaiting approval")}</option>
        </select>
        <span className={ui.className("inventory-mv-266", "muted v101cnt")} data-native-key="inventory-mv-266">
          {ui.text("inventory-mv-267", "12 documents · every in and out, newest first")}
        </span>
      </div>
      <Tablewrap ui={ui} />
    </div>
  )
}
