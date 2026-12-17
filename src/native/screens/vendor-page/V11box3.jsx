export default function V11box3({ ui }) {
  return (
    <div className={ui.className("vendor-page-718", "card v11box")} data-native-key="vendor-page-718">
      <h3
        className={ui.className("vendor-page-719", "v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="vendor-page-719"
        onClick={(event) => ui.fold("vendor-page-719", event)}
      >
        {ui.text("vendor-page-720", "PO history ")}
        <small data-native-key="vendor-page-721">{ui.text("vendor-page-722", "6 POs")}</small>
        <button
          type={"button"}
          className={ui.className("vendor-page-723", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="vendor-page-723"
          onClick={(event) => ui.activate("vendor-page-723", event)}
        ></button>
      </h3>
      {ui.text("vendor-page-724", "\n        ")}
      <div className={ui.className("vendor-page-725", "timeline")} data-native-key="vendor-page-725">
        {ui.text("vendor-page-726", "\n          ")}
        <div className={ui.className("vendor-page-727", "tl")} data-native-key="vendor-page-727">
          <div className={ui.className("vendor-page-728", "dot task")} data-native-key="vendor-page-728"></div>
          <div data-native-key="vendor-page-729">
            <div className={ui.className("vendor-page-730", "t")} data-native-key="vendor-page-730">
              <b data-native-key="vendor-page-731">{ui.text("vendor-page-732", "PO-2026-044")}</b>
              {ui.text("vendor-page-733", " · KNR — 2 × DN20 filters, gauges · ₹9,140 ")}
              <span className={ui.className("vendor-page-734", "pill hold")} data-native-key="vendor-page-734">
                {ui.text("vendor-page-735", "Open")}
              </span>
            </div>
            <div className={ui.className("vendor-page-736", "m")} data-native-key="vendor-page-736">
              {ui.text("vendor-page-737", "due 08-Dec-2026")}
            </div>
          </div>
        </div>
        {ui.text("vendor-page-738", "\n          ")}
        <div className={ui.className("vendor-page-739", "tl")} data-native-key="vendor-page-739">
          <div className={ui.className("vendor-page-740", "dot done")} data-native-key="vendor-page-740"></div>
          <div data-native-key="vendor-page-741">
            <div className={ui.className("vendor-page-742", "t")} data-native-key="vendor-page-742">
              <b data-native-key="vendor-page-743">{ui.text("vendor-page-744", "PO-2026-039")}</b>
              {ui.text("vendor-page-745", " · K2 Infragen — gas train items · ₹1,84,300 · delivered 4 days")}
            </div>
            <div className={ui.className("vendor-page-746", "m")} data-native-key="vendor-page-746">
              {ui.text("vendor-page-747", "Aug-2026 · rated 5★")}
            </div>
          </div>
        </div>
        {ui.text("vendor-page-748", "\n          ")}
        <div className={ui.className("vendor-page-749", "tl")} data-native-key="vendor-page-749">
          <div className={ui.className("vendor-page-750", "dot done")} data-native-key="vendor-page-750"></div>
          <div data-native-key="vendor-page-751">
            <div className={ui.className("vendor-page-752", "t")} data-native-key="vendor-page-752">
              <b data-native-key="vendor-page-753">{ui.text("vendor-page-754", "PO-2026-021")}</b>
              {ui.text(
                "vendor-page-755",
                " · Tripura Bio-Tech — solenoid valve, filters · ₹62,900 · delivered 6 days (late by 1)",
              )}
            </div>
            <div className={ui.className("vendor-page-756", "m")} data-native-key="vendor-page-756">
              {ui.text("vendor-page-757", "Jun-2026 · rated 4★")}
            </div>
          </div>
        </div>
        {ui.text("vendor-page-758", "\n        ")}
      </div>
      {ui.text("vendor-page-759", "\n      ")}
    </div>
  )
}
