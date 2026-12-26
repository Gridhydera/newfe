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
        {ui.rows(
          "vendor-page-725",
          <>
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
          </>,
        )}
      </div>
      {ui.text("vendor-page-759", "\n      ")}
    </div>
  )
}
