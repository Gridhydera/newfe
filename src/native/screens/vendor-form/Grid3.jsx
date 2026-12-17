import FieldWide from "./FieldWide"
import { renderOption8 } from "./rows"
import data from "./data.json"

export default function Grid3({ ui }) {
  return (
    <div className={ui.className("vendor-form-345", "grid3")} data-native-key="vendor-form-345">
      {ui.text("vendor-form-346", "\n      ")}
      <FieldWide ui={ui} />
      {ui.text("vendor-form-545", "\n      ")}
      <div
        className={ui.className("vendor-form-546", "field wide")}
        style={{ gridColumn: "1/-1" }}
        data-native-key="vendor-form-546"
      >
        <label data-native-key="vendor-form-547">
          {ui.text("vendor-form-548", "Item price, quotation and note ")}
          <span className={ui.className("vendor-form-549", "muted")} data-native-key="vendor-form-549">
            {ui.text("vendor-form-550", "— per item picked above")}
          </span>
        </label>
        <div
          className={ui.className("vendor-form-551", "grid3")}
          style={{ gap: "8px" }}
          data-native-key="vendor-form-551"
        >
          <input
            className={ui.className("vendor-form-552", "input mono")}
            placeholder={"Item price ₹ / unit"}
            data-native-key="vendor-form-552"
            value={ui.value("vendor-form-552", "")}
            onChange={(event) => ui.change("vendor-form-552", event.target.value, event)}
          />
          <label
            className={ui.className("vendor-form-553", "btn")}
            style={{ cursor: "pointer", justifyContent: "center" }}
            data-native-key="vendor-form-553"
          >
            <svg
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="vendor-form-554"
            >
              <path d={"M12 21V9M6 13l6-6 6 6M4 3h16"} data-native-key="vendor-form-555"></path>
            </svg>
            {ui.text("vendor-form-556", " Upload quotation (PDF / photo)")}
            <input
              type={"file"}
              style={{ display: "none" }}
              data-native-key="vendor-form-557"
              onChange={(event) => ui.file("vendor-form-557", event.target.files)}
            />
          </label>
          <input
            className={ui.className("vendor-form-558", "input")}
            placeholder={"Note about the product"}
            data-native-key="vendor-form-558"
            value={ui.value("vendor-form-558", "")}
            onChange={(event) => ui.change("vendor-form-558", event.target.value, event)}
          />
        </div>
      </div>
      {ui.text("vendor-form-559", "\n      ")}
      <div className={ui.className("vendor-form-560", "field")} data-native-key="vendor-form-560">
        <label data-native-key="vendor-form-561">{ui.text("vendor-form-562", "Credit limit (₹)")}</label>
        <input
          className={ui.className("vendor-form-563", "input mono")}
          placeholder={"0"}
          data-native-key="vendor-form-563"
          value={ui.value("vendor-form-563", "")}
          onChange={(event) => ui.change("vendor-form-563", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-564", "\n      ")}
      <div className={ui.className("vendor-form-565", "field")} data-native-key="vendor-form-565">
        <label data-native-key="vendor-form-566">{ui.text("vendor-form-567", "Price validity")}</label>
        <input
          className={ui.className("vendor-form-568", "input")}
          placeholder={"e.g. 30 days"}
          data-native-key="vendor-form-568"
          value={ui.value("vendor-form-568", "")}
          onChange={(event) => ui.change("vendor-form-568", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-569", "\n      ")}
      <div className={ui.className("vendor-form-570", "field")} data-native-key="vendor-form-570">
        <label data-native-key="vendor-form-571">{ui.text("vendor-form-572", "MOQ / freight")}</label>
        <input
          className={ui.className("vendor-form-573", "input")}
          placeholder={"e.g. MOQ 1 · freight extra"}
          data-native-key="vendor-form-573"
          value={ui.value("vendor-form-573", "")}
          onChange={(event) => ui.change("vendor-form-573", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-574", "\n      ")}
      <div className={ui.className("vendor-form-575", "field")} data-native-key="vendor-form-575">
        <label data-native-key="vendor-form-576">{ui.text("vendor-form-577", "Warranty / after-sales")}</label>
        <input
          className={ui.className("vendor-form-578", "input")}
          placeholder={"e.g. 12 months · OEM service via dealer"}
          data-native-key="vendor-form-578"
          value={ui.value("vendor-form-578", "")}
          onChange={(event) => ui.change("vendor-form-578", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-579", "\n      ")}
      <div className={ui.className("vendor-form-580", "field")} data-native-key="vendor-form-580">
        <label data-native-key="vendor-form-581">{ui.text("vendor-form-582", "Returns / rejection policy")}</label>
        <input
          className={ui.className("vendor-form-583", "input")}
          placeholder={"e.g. replacement within 7 days"}
          data-native-key="vendor-form-583"
          value={ui.value("vendor-form-583", "")}
          onChange={(event) => ui.change("vendor-form-583", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-584", "\n      ")}
      <div className={ui.className("vendor-form-585", "field")} data-native-key="vendor-form-585">
        <label data-native-key="vendor-form-586">{ui.text("vendor-form-587", "Typical lead time")}</label>
        <input
          className={ui.className("vendor-form-588", "input")}
          placeholder={"e.g. 2 weeks"}
          data-native-key="vendor-form-588"
          value={ui.value("vendor-form-588", "")}
          onChange={(event) => ui.change("vendor-form-588", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-589", "\n      ")}
      <div className={ui.className("vendor-form-590", "field")} data-native-key="vendor-form-590">
        <label data-native-key="vendor-form-591">{ui.text("vendor-form-592", "Payment terms")}</label>
        <select
          className={ui.className("vendor-form-593", "select")}
          data-native-key="vendor-form-593"
          value={ui.value("vendor-form-593", "Against PI")}
          onChange={(event) => ui.change("vendor-form-593", event.target.value, event)}
        >
          {data.option8.map((row) => renderOption8[row[0]](ui, row))}
        </select>
      </div>
      {ui.text("vendor-form-604", "\n            ")}
      <div className={ui.className("vendor-form-605", "field")} data-native-key="vendor-form-605">
        <label data-native-key="vendor-form-606">{ui.text("vendor-form-607", "Status")}</label>
        <select
          className={ui.className("vendor-form-608", "select")}
          data-native-key="vendor-form-608"
          value={ui.value("vendor-form-608", "Active")}
          onChange={(event) => ui.change("vendor-form-608", event.target.value, event)}
        >
          <option data-native-key="vendor-form-609">{ui.text("vendor-form-610", "Active")}</option>
          <option data-native-key="vendor-form-611">{ui.text("vendor-form-612", "On Hold")}</option>
          <option data-native-key="vendor-form-613">{ui.text("vendor-form-614", "Blacklisted")}</option>
        </select>
        <span className={ui.className("vendor-form-615", "hint")} data-native-key="vendor-form-615">
          {ui.text("vendor-form-616", "Blacklisting needs a reason and an Admin")}
          <span className={ui.className("vendor-form-617", "mk")} data-native-key="vendor-form-617">
            {ui.text("vendor-form-618", "4")}
          </span>
        </span>
      </div>
      {ui.text("vendor-form-619", "\n      ")}
      <div className={ui.className("vendor-form-620", "field")} data-native-key="vendor-form-620">
        <label data-native-key="vendor-form-621">{ui.text("vendor-form-622", "Bank (for payments)")}</label>
        <input
          className={ui.className("vendor-form-623", "input")}
          placeholder={"Bank · A/c · IFSC — Admin only"}
          data-native-key="vendor-form-623"
          value={ui.value("vendor-form-623", "")}
          onChange={(event) => ui.change("vendor-form-623", event.target.value, event)}
        />
        <span className={ui.className("vendor-form-624", "mk")} data-native-key="vendor-form-624">
          {ui.text("vendor-form-625", "11")}
        </span>
      </div>
      {ui.text("vendor-form-626", "\n      ")}
      <div className={ui.className("vendor-form-627", "field")} data-native-key="vendor-form-627">
        <label data-native-key="vendor-form-628">{ui.text("vendor-form-629", "Last PO")}</label>
        <input
          className={ui.className("vendor-form-630", "input mono")}
          placeholder={"dd-mm-yyyy"}
          data-native-key="vendor-form-630"
          value={ui.value("vendor-form-630", "")}
          onChange={(event) => ui.change("vendor-form-630", event.target.value, event)}
        />
      </div>
      {ui.text("vendor-form-631", "\n      ")}
      <div
        className={ui.className("vendor-form-632", "field wide")}
        style={{ gridColumn: "1/-1" }}
        data-native-key="vendor-form-632"
      >
        <label data-native-key="vendor-form-633">{ui.text("vendor-form-634", "Notes")}</label>
        <textarea
          className={ui.className("vendor-form-635", "input")}
          style={{ minHeight: "60px" }}
          placeholder={"Quality history, site behaviour, price basis…"}
          data-native-key="vendor-form-635"
          value={ui.value("vendor-form-635", "")}
          onChange={(event) => ui.change("vendor-form-635", event.target.value, event)}
        ></textarea>
      </div>
      {ui.text("vendor-form-636", "\n    ")}
    </div>
  )
}
