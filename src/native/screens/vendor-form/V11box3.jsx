import Grid3 from "./Grid3"

export default function V11box3({ ui }) {
  return (
    <div className={ui.className("vendor-form-341", "card v11box")} data-native-key="vendor-form-341">
      <h3
        className={ui.className("vendor-form-342", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="vendor-form-342"
        onClick={(event) => ui.fold("vendor-form-342", event)}
      >
        {ui.text("vendor-form-343", "Supply & commercial")}
        <button
          type={"button"}
          className={ui.className("vendor-form-344", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="vendor-form-344"
          onClick={(event) => ui.activate("vendor-form-344", event)}
        ></button>
      </h3>
      <Grid3 ui={ui} />
    </div>
  )
}
