import { renderOption3, renderDivItem4 } from "./rows"
import data from "./data.json"

export default function Grid3({ ui }) {
  return (
    <div
      className={ui.className("lead-form-513", "grid3")}
      style={{ marginTop: "14px" }}
      data-native-key="lead-form-513"
    >
      <div className={ui.className("lead-form-514", "field")} data-native-key="lead-form-514">
        <label data-native-key="lead-form-515">{ui.text("lead-form-516", "Fuel we would supply")}</label>
        <div className={ui.className("lead-form-517", "v12checks")} data-native-key="lead-form-517">
          <label data-native-key="lead-form-518">
            <input
              type={"checkbox"}
              id={"v12gas"}
              data-native-key="lead-form-519"
              checked={ui.checked("lead-form-519", true)}
              onChange={(event) => ui.change("lead-form-519", event.target.checked, event)}
            />
            {ui.text("lead-form-520", " Gas")}
          </label>
          <label data-native-key="lead-form-521">
            <input
              type={"checkbox"}
              id={"v12bio"}
              data-native-key="lead-form-522"
              checked={ui.checked("lead-form-522", false)}
              onChange={(event) => ui.change("lead-form-522", event.target.checked, event)}
            />
            {ui.text("lead-form-523", " Biomass")}
          </label>
        </div>
      </div>
      <div className={ui.className("lead-form-524", "field")} data-native-key="lead-form-524">
        <label data-native-key="lead-form-525">{ui.text("lead-form-526", "Biomass type")}</label>
        <select
          className={ui.className("lead-form-527", "select")}
          id={"v12biot"}
          disabled={ui.disabled("lead-form-527", true)}
          data-native-key="lead-form-527"
          value={ui.leadOptionValue("biomass-types", ui.value("lead-form-527", ""))}
          onChange={(event) => ui.change("lead-form-527", event.target.value, event)}
        >
          {ui.leadOptions("biomass-types", "Select biomass type")}
        </select>
      </div>
      <div className={ui.className("lead-form-540", "field")} data-native-key="lead-form-540">
        <label data-native-key="lead-form-541">{ui.text("lead-form-542", "Contract tenure")}</label>
        <select
          className={ui.className("lead-form-543", "select")}
          id={"v12ten"}
          data-native-key="lead-form-543"
          value={ui.value("lead-form-543", "10")}
          onChange={(event) => ui.change("lead-form-543", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
      </div>
      <div className={ui.className("lead-form-552", "field")} data-native-key="lead-form-552">
        <label data-native-key="lead-form-553">{ui.text("lead-form-554", "Current fuel")}</label>
        <select
          className={ui.className("lead-form-555", "select")}
          id={"v12cfuel"}
          data-native-key="lead-form-555"
          value={ui.leadOptionValue("fuels", ui.value("lead-form-555", "Furnace oil (FO)"))}
          onChange={(event) => ui.change("lead-form-555", event.target.value, event)}
        >
          {ui.leadOptions("fuels", "Select current fuel", true)}
        </select>
      </div>
      <div className={ui.className("lead-form-613", "field")} data-native-key="lead-form-613">
        <label data-native-key="lead-form-614">{ui.text("lead-form-615", "Monthly quantity")}</label>
        <div className={ui.className("lead-form-616", "qty")} data-native-key="lead-form-616">
          <input
            className={ui.className("lead-form-617", "input mono")}
            id={"v12cqty"}
            placeholder={"e.g. 60,000"}
            data-native-key="lead-form-617"
            value={ui.value("lead-form-617", "")}
            onChange={(event) => ui.change("lead-form-617", event.target.value, event)}
          />
          <select
            className={ui.className("lead-form-618", "select")}
            id={"v12cunit"}
            style={{ width: "80px" }}
            data-native-key="lead-form-618"
            value={ui.leadOptionValue("units", ui.value("lead-form-618", "L"))}
            onChange={(event) => ui.change("lead-form-618", event.target.value, event)}
          >
            {ui.leadOptions("units", "Select unit")}
          </select>
        </div>
      </div>
      {data.divItem4.map((row) => renderDivItem4[row[0]](ui, row))}
    </div>
  )
}
