export default function V11box3({ ui }) {
  return (
    <div
      className={ui.className("lead-form-441", "card v11box")}
      hidden={ui.hidden("lead-form-441", true)}
      data-native-key="lead-form-441"
    >
      <h3
        className={ui.className("lead-form-442", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-form-442"
        onClick={(event) => ui.fold("lead-form-442", event)}
      >
        {ui.text("lead-form-443", "Retail details ")}
        <small data-native-key="lead-form-444">
          {ui.text("lead-form-445", "one line per brand and cylinder type")}
        </small>
        <button
          type={"button"}
          className={ui.className("lead-form-446", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-form-446"
          onClick={(event) => ui.activate("lead-form-446", event)}
        ></button>
      </h3>
      <div className={ui.className("lead-form-447", "grid3")} data-native-key="lead-form-447">
        <div className={ui.className("lead-form-448", "field")} data-native-key="lead-form-448">
          <label data-native-key="lead-form-449">
            {ui.text("lead-form-450", "Business type ")}
            <span className={ui.className("lead-form-451", "req")} data-native-key="lead-form-451">
              {ui.text("lead-form-452", "*")}
            </span>
          </label>
          <select
            className={ui.className("lead-form-453", "select")}
            id={"v12biz"}
            data-native-key="lead-form-453"
            value={ui.leadOptionValue("retail-business-types", ui.value("lead-form-453", "Hotel"))}
            onChange={(event) => ui.change("lead-form-453", event.target.value, event)}
          >
            {ui.leadOptions("retail-business-types", "Select business type")}
          </select>
        </div>
        <div className={ui.className("lead-form-476", "field")} data-native-key="lead-form-476">
          <label data-native-key="lead-form-477">{ui.text("lead-form-478", "If Other — type of business")}</label>
          <input
            className={ui.className("lead-form-479", "input")}
            id={"v12bizO"}
            placeholder={"Write the business type"}
            disabled={ui.disabled("lead-form-479", true)}
            data-native-key="lead-form-479"
            value={ui.value("lead-form-479", "")}
            onChange={(event) => ui.change("lead-form-479", event.target.value, event)}
          />
        </div>
        <div className={ui.className("lead-form-480", "field")} data-native-key="lead-form-480">
          <label data-native-key="lead-form-481">{ui.text("lead-form-482", "Existing vendor name")}</label>
          <input
            className={ui.className("lead-form-483", "input")}
            id={"v12vend"}
            placeholder={"Enter vendor or ‘New connection’"}
            data-native-key="lead-form-483"
            value={ui.value("lead-form-483", "")}
            onChange={(event) => ui.change("lead-form-483", event.target.value, event)}
          />
        </div>
      </div>
      <div
        className={ui.className("lead-form-484", "tablewrap")}
        style={{ border: "0", marginTop: "10px", overflow: "auto" }}
        data-native-key="lead-form-484"
      >
        <table className={ui.className("lead-form-485", "v12lines")} data-native-key="lead-form-485">
          <thead id={"v12lh2"} data-native-key="lead-form-486">
            <tr className="grp">
              <th colSpan={5}>What they buy today</th>
              <th colSpan={3}>Our offer</th>
            </tr>
            <tr>
              <th>Existing brand</th>
              <th>Cylinder type</th>
              <th>Qty / month</th>
              <th>Their price ₹ incl. GST</th>
              <th>Their discount ₹ / cyl</th>
              <th>Our price ₹ incl. GST</th>
              <th>Discount we offer ₹ / cyl</th>
              <th></th>
            </tr>
          </thead>
          <tbody id={"v12lb"} data-native-key="lead-form-487">
            {ui.rows("lead-form-487", <></>)}
          </tbody>
        </table>
      </div>
      <div
        style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "8px" }}
        data-native-key="lead-form-488"
      >
        <button
          type={"button"}
          className={ui.className("lead-form-489", "btn sm")}
          id={"v12addl"}
          data-native-key="lead-form-489"
          onClick={(event) => ui.activate("lead-form-489", event)}
        >
          {ui.text("lead-form-490", "+ Add cylinder line")}
        </button>
        <span className={ui.className("lead-form-491", "hint")} id={"v12lh"} data-native-key="lead-form-491">
          {ui.text(
            "lead-form-492",
            "Our price fills from the Admin price list (Dec-2026) — change it if you quoted something else.",
          )}
        </span>
      </div>
    </div>
  )
}
