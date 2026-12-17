import { renderOption7 } from "./rows"
import data from "./data.json"

export default function Grid22({ ui }) {
  return (
    <div className={ui.className("compare-452", "grid2")} style={{ gap: "8px" }} data-native-key="compare-452">
      {ui.text("compare-453", "\n        ")}
      <div className={ui.className("compare-454", "field wide")} data-native-key="compare-454">
        <label data-native-key="compare-455">{ui.text("compare-456", "Vendor")}</label>
        <select
          className={ui.className("compare-457", "select")}
          data-native-key="compare-457"
          value={ui.value("compare-457", "Select vendor…")}
          onChange={(event) => ui.change("compare-457", event.target.value, event)}
        >
          {data.option7.map((row) => renderOption7[row[0]](ui, row))}
        </select>
      </div>
      {ui.text("compare-470", "\n        ")}
      <div className={ui.className("compare-471", "field")} data-native-key="compare-471">
        <label data-native-key="compare-472">{ui.text("compare-473", "Price (₹ / No.)")}</label>
        <input
          className={ui.className("compare-474", "input mono")}
          placeholder={"0.00"}
          data-native-key="compare-474"
          value={ui.value("compare-474", "")}
          onChange={(event) => ui.change("compare-474", event.target.value, event)}
        />
      </div>
      <div className={ui.className("compare-475", "field")} data-native-key="compare-475">
        <label data-native-key="compare-476">{ui.text("compare-477", "GST %")}</label>
        <input
          className={ui.className("compare-478", "input mono")}
          data-native-key="compare-478"
          value={ui.value("compare-478", "18")}
          onChange={(event) => ui.change("compare-478", event.target.value, event)}
        />
      </div>
      {ui.text("compare-479", "\n        ")}
      <div className={ui.className("compare-480", "field")} data-native-key="compare-480">
        <label data-native-key="compare-481">{ui.text("compare-482", "MOQ")}</label>
        <input
          className={ui.className("compare-483", "input mono")}
          placeholder={"1"}
          data-native-key="compare-483"
          value={ui.value("compare-483", "")}
          onChange={(event) => ui.change("compare-483", event.target.value, event)}
        />
      </div>
      <div className={ui.className("compare-484", "field")} data-native-key="compare-484">
        <label data-native-key="compare-485">{ui.text("compare-486", "Lead time")}</label>
        <input
          className={ui.className("compare-487", "input")}
          placeholder={"days / ex-stock"}
          data-native-key="compare-487"
          value={ui.value("compare-487", "")}
          onChange={(event) => ui.change("compare-487", event.target.value, event)}
        />
      </div>
      {ui.text("compare-488", "\n        ")}
      <div className={ui.className("compare-489", "field")} data-native-key="compare-489">
        <label data-native-key="compare-490">{ui.text("compare-491", "Valid till")}</label>
        <input
          className={ui.className("compare-492", "input mono")}
          placeholder={"dd-mm-yyyy"}
          data-native-key="compare-492"
          value={ui.value("compare-492", "")}
          onChange={(event) => ui.change("compare-492", event.target.value, event)}
        />
      </div>
      <div className={ui.className("compare-493", "field")} data-native-key="compare-493">
        <label data-native-key="compare-494">{ui.text("compare-495", "Terms")}</label>
        <select
          className={ui.className("compare-496", "select")}
          data-native-key="compare-496"
          value={ui.value("compare-496", "Against PI")}
          onChange={(event) => ui.change("compare-496", event.target.value, event)}
        >
          <option data-native-key="compare-497">{ui.text("compare-498", "Against PI")}</option>
          <option data-native-key="compare-499">{ui.text("compare-500", "15 days")}</option>
          <option data-native-key="compare-501">{ui.text("compare-502", "30 days")}</option>
        </select>
      </div>
      {ui.text("compare-503", "\n        ")}
      <div className={ui.className("compare-504", "field wide")} data-native-key="compare-504">
        <label data-native-key="compare-505">{ui.text("compare-506", "Quotation file / photo")}</label>
        <input
          className={ui.className("compare-507", "input")}
          type={"file"}
          data-native-key="compare-507"
          onChange={(event) => ui.file("compare-507", event.target.files)}
        />
      </div>
      {ui.text("compare-508", "\n      ")}
    </div>
  )
}
