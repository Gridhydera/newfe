import Qgrid from "./Qgrid"

export default function V11box({ ui }) {
  return (
    <div className={ui.className("compare-188", "card v11box")} data-native-key="compare-188">
      <h3
        className={ui.className("compare-189", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="compare-189"
        onClick={(event) => ui.fold("compare-189", event)}
      >
        {ui.text("compare-190", "Vendor quotes — side by side ")}
        <small data-native-key="compare-191">{ui.text("compare-192", "lowest first")}</small>
        <span className={ui.className("compare-193", "mk")} data-native-key="compare-193">
          {ui.text("compare-194", "1")}
        </span>
        <button
          type={"button"}
          className={ui.className("compare-195", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="compare-195"
          onClick={(event) => ui.activate("compare-195", event)}
        ></button>
      </h3>
      {ui.text("compare-196", "\n      ")}
      <Qgrid ui={ui} />
      {ui.text("compare-403", "\n      ")}
      <div
        className={ui.className("compare-404", "callout")}
        style={{ marginTop: "10px" }}
        data-native-key="compare-404"
      >
        {ui.text(
          "compare-405",
          "Spread between L1 and L3 is ₹350.35 (11.5 %). Zoho holds this filter twice — ₹3,049.65 and ₹3,400 — one per vendor; both IDs are linked to this item.",
        )}
        <span className={ui.className("compare-406", "mk")} data-native-key="compare-406">
          {ui.text("compare-407", "2")}
        </span>
      </div>
      {ui.text("compare-408", "\n    ")}
    </div>
  )
}
