import { renderOption5, renderOption6, renderListItem7 } from "./rows"
import data from "./data.json"

export default function Pick({ ui }) {
  return (
    <div className={ui.className("vendor-form-355", "pick")} data-native-key="vendor-form-355">
      <div className={ui.className("vendor-form-356", "pk-top")} data-native-key="vendor-form-356">
        {ui.text("vendor-form-357", "\n            ")}
        <div data-native-key="vendor-form-358">
          <label className={ui.className("vendor-form-359", "pk-l")} data-native-key="vendor-form-359">
            {ui.text("vendor-form-360", "Category")}
          </label>
          <select
            className={ui.className("vendor-form-361", "select")}
            id={"pkCat"}
            data-native-key="vendor-form-361"
            value={ui.value("vendor-form-361", "Cylinders & LPG")}
            onChange={(event) => ui.change("vendor-form-361", event.target.value, event)}
          >
            {ui.rows("vendor-form-361", <>{data.option5.map((row) => renderOption5[row[0]](ui, row))}</>)}
          </select>
        </div>
        {ui.text("vendor-form-396", "\n            ")}
        <div data-native-key="vendor-form-397">
          <label className={ui.className("vendor-form-398", "pk-l")} data-native-key="vendor-form-398">
            {ui.text("vendor-form-399", "Sub-category")}
          </label>
          <select
            className={ui.className("vendor-form-400", "select")}
            id={"pkSub"}
            data-native-key="vendor-form-400"
            value={ui.value("vendor-form-400", "0")}
            onChange={(event) => ui.change("vendor-form-400", event.target.value, event)}
          >
            {ui.rows("vendor-form-400", <>{data.option6.map((row) => renderOption6[row[0]](ui, row))}</>)}
          </select>
        </div>
        {ui.text("vendor-form-419", "\n            ")}
        <div data-native-key="vendor-form-420">
          <label className={ui.className("vendor-form-421", "pk-l")} data-native-key="vendor-form-421">
            {ui.text("vendor-form-422", "Search item")}
          </label>
          <input
            className={ui.className("vendor-form-423", "input")}
            id={"pkQ"}
            placeholder={"Search all 928 items by name…"}
            data-native-key="vendor-form-423"
            value={ui.value("vendor-form-423", "")}
            onChange={(event) => ui.change("vendor-form-423", event.target.value, event)}
          />
        </div>
        {ui.text("vendor-form-424", "\n          ")}
      </div>
      {ui.text("vendor-form-425", "\n          ")}
      <div className={ui.className("vendor-form-426", "pk-h")} data-native-key="vendor-form-426">
        <span
          id={"pkItL"}
          style={{
            margin: "0",
            fontWeight: "700",
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: "var(--primary)",
          }}
          data-native-key="vendor-form-427"
        >
          {ui.text("vendor-form-428", "Items")}
        </span>
        <span id={"pkItN"} data-native-key="vendor-form-429">
          {ui.text("vendor-form-430", "19 in LPG cylinders (filled &amp; empty, 2–47.5 kg, 425 kg)")}
        </span>
      </div>
      {ui.text("vendor-form-431", "\n          ")}
      <ul id={"pkItems"} data-native-key="vendor-form-432">
        {ui.rows("vendor-form-432", <>{data.listItem7.map((row) => renderListItem7[row[0]](ui, row))}</>)}
      </ul>
      <div className={ui.className("vendor-form-514", "v8other-item")} data-native-key="vendor-form-514">
        <span className={ui.className("vendor-form-515", "muted")} data-native-key="vendor-form-515">
          {ui.text("vendor-form-516", "Other — item not in the list?")}
        </span>
        <input
          className={ui.className("vendor-form-517", "input")}
          placeholder={"Type the new item name"}
          data-native-key="vendor-form-517"
          value={ui.value("vendor-form-517", "")}
          onChange={(event) => ui.change("vendor-form-517", event.target.value, event)}
        />
        <button
          type={"button"}
          className={ui.className("vendor-form-518", "btn sm")}
          data-native-key="vendor-form-518"
          onClick={(event) => ui.activate("vendor-form-518", event)}
        >
          {ui.text("vendor-form-519", "+ Create new item")}
        </button>
      </div>
    </div>
  )
}
