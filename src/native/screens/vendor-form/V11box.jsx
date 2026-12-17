import Grid2 from "./Grid2"

export default function V11box({ ui }) {
  return (
    <div className={ui.className("vendor-form-179", "card v11box")} data-native-key="vendor-form-179">
      <h3
        className={ui.className("vendor-form-180", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="vendor-form-180"
        onClick={(event) => ui.fold("vendor-form-180", event)}
      >
        {ui.text("vendor-form-181", "Vendor ")}
        <small data-native-key="vendor-form-182">{ui.text("vendor-form-183", "registration")}</small>
        <button
          type={"button"}
          className={ui.className("vendor-form-184", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="vendor-form-184"
          onClick={(event) => ui.activate("vendor-form-184", event)}
        ></button>
      </h3>
      <Grid2 ui={ui} />
    </div>
  )
}
