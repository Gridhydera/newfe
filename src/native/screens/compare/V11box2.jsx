import Grid22 from "./Grid22"

export default function V11box2({ ui }) {
  return (
    <div className={ui.className("compare-446", "card v11box")} data-native-key="compare-446">
      <h3
        className={ui.className("compare-447", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="compare-447"
        onClick={(event) => ui.fold("compare-447", event)}
      >
        {ui.text("compare-448", "Add vendor quote")}
        <span className={ui.className("compare-449", "mk")} data-native-key="compare-449">
          {ui.text("compare-450", "3")}
        </span>
        <button
          type={"button"}
          className={ui.className("compare-451", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="compare-451"
          onClick={(event) => ui.activate("compare-451", event)}
        ></button>
      </h3>
      <Grid22 ui={ui} />
      <div
        className={ui.className("compare-509", "toolbar")}
        style={{ marginTop: "8px" }}
        data-native-key="compare-509"
      >
        <button
          className={ui.className("compare-510", "btn primary")}
          style={{ flex: "1", justifyContent: "center" }}
          type={"button"}
          data-native-key="compare-510"
          onClick={(event) => ui.activate("compare-510", event)}
        >
          {ui.text("compare-511", "Save quote")}
        </button>
      </div>
    </div>
  )
}
