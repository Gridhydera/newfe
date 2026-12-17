export default function V11box({ ui }) {
  return (
    <div className={ui.className("lead-form-184", "card v11box")} data-native-key="lead-form-184">
      <h3
        className={ui.className("lead-form-185", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-form-185"
        onClick={(event) => ui.fold("lead-form-185", event)}
      >
        {ui.text("lead-form-186", "Lead type ")}
        <small data-native-key="lead-form-187">
          {ui.text("lead-form-188", "decides which sections the form shows")}
        </small>
        <button
          type={"button"}
          className={ui.className("lead-form-189", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-form-189"
          onClick={(event) => ui.activate("lead-form-189", event)}
        ></button>
      </h3>
      <div
        className={ui.className("lead-form-190", "v12type")}
        role={"group"}
        aria-label={"Lead type"}
        data-native-key="lead-form-190"
        onClick={(event) => ui.activate("lead-form-190", event)}
      >
        <button
          type={"button"}
          data-m={"ind"}
          className={ui.className("lead-form-191", "")}
          aria-pressed={ui.value("lead-form-type", "ind") === "ind"}
          data-native-key="lead-form-191"
          onClick={(event) => ui.activate("lead-form-191", event)}
        >
          <b data-native-key="lead-form-192">{ui.text("lead-form-193", "Industrial")}</b>
          <span data-native-key="lead-form-194">
            {ui.text("lead-form-195", "LPG conversion of a plant — fuel, equipment, consumption, estimate")}
          </span>
        </button>
        <button
          type={"button"}
          data-m={"retail"}
          className={ui.className("lead-form-196", "")}
          aria-pressed={ui.value("lead-form-type", "ind") === "retail"}
          data-native-key="lead-form-196"
          onClick={(event) => ui.activate("lead-form-196", event)}
        >
          <b data-native-key="lead-form-197">{ui.text("lead-form-198", "Retail Business")}</b>
          <span data-native-key="lead-form-199">
            {ui.text("lead-form-200", "Cylinders for hotels, restaurants, canteens, hostels, hospitals")}
          </span>
        </button>
        <button
          type={"button"}
          data-m={"teaas"}
          className={ui.className("lead-form-201", "")}
          aria-pressed={ui.value("lead-form-type", "ind") === "teaas"}
          data-native-key="lead-form-201"
          onClick={(event) => ui.activate("lead-form-201", event)}
        >
          <b data-native-key="lead-form-202">{ui.text("lead-form-203", "SAAS / TEaaS")}</b>
          <span data-native-key="lead-form-204">
            {ui.text("lead-form-205", "We run the boiler or heater and bill steam or heat by tariff")}
          </span>
        </button>
      </div>
      <div
        className={ui.className("lead-form-206", "grid3")}
        style={{ marginTop: "12px" }}
        data-native-key="lead-form-206"
      >
        <div className={ui.className("lead-form-207", "field")} data-native-key="lead-form-207">
          <label htmlFor={"v12src"} data-native-key="lead-form-208">
            {ui.text("lead-form-209", "Lead source ")}
            <span className={ui.className("lead-form-210", "req")} data-native-key="lead-form-210">
              {ui.text("lead-form-211", "*")}
            </span>
          </label>
          <select
            className={ui.className("lead-form-212", "select")}
            id={"v12src"}
            data-native-key="lead-form-212"
            value={ui.value("lead-form-212", "")}
            onChange={(event) => ui.change("lead-form-212", event.target.value, event)}
          >
            {ui.leadOptions("lead-sources", "Pick where the lead came from")}
          </select>
        </div>
      </div>
    </div>
  )
}
