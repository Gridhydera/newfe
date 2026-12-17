import Grid3 from "./Grid3"

export default function V11box4({ ui }) {
  return (
    <div
      className={ui.className("lead-form-493", "card v11box")}
      hidden={ui.hidden("lead-form-493", true)}
      data-native-key="lead-form-493"
    >
      <h3
        className={ui.className("lead-form-494", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="lead-form-494"
        onClick={(event) => ui.fold("lead-form-494", event)}
      >
        {ui.text("lead-form-495", "SAAS / TEaaS details ")}
        <small data-native-key="lead-form-496">{ui.text("lead-form-497", "equipment follows the industry")}</small>
        <button
          type={"button"}
          className={ui.className("lead-form-498", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="lead-form-498"
          onClick={(event) => ui.activate("lead-form-498", event)}
        ></button>
      </h3>
      <div className={ui.className("lead-form-499", "field")} data-native-key="lead-form-499">
        <label data-native-key="lead-form-500">
          {ui.text("lead-form-501", "Add equipment ")}
          <span className={ui.className("lead-form-502", "req")} data-native-key="lead-form-502">
            {ui.text("lead-form-503", "*")}
          </span>
          {ui.text("lead-form-504", " ")}
          <span
            className={ui.className("lead-form-505", "muted")}
            id={"v12eqfor"}
            data-native-key="lead-form-505"
          ></span>
        </label>
        <div className={ui.className("lead-form-506", "v12addeq")} data-native-key="lead-form-506">
          <select
            className={ui.className("lead-form-507", "select")}
            id={"v12eqsel"}
            data-native-key="lead-form-507"
            value={ui.leadOptionValue("equipment-types", ui.value("lead-form-507", ""))}
            onChange={(event) => ui.change("lead-form-507", event.target.value, event)}
          >
            {ui.leadOptions("equipment-types", "Add equipment")}
          </select>
          <button
            type={"button"}
            className={ui.className("lead-form-508", "btn sm primary")}
            id={"v12eqadd"}
            data-native-key="lead-form-508"
            onClick={(event) => ui.activate("lead-form-508", event)}
          >
            {ui.text("lead-form-509", "+ Add")}
          </button>
        </div>
        <span className={ui.className("lead-form-510", "hint")} data-native-key="lead-form-510">
          {ui.text("lead-form-511", "Add each boiler or heater separately — each keeps its own specs.")}
        </span>
      </div>
      <div id={"v12eqlist"} data-native-key="lead-form-512">
        {ui.thermalEquipmentRows()}
      </div>
      <Grid3 ui={ui} />
    </div>
  )
}
