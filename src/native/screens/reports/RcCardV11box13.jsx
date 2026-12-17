export default function RcCardV11box13({ ui }) {
  return (
    <div
      className={ui.className("reports-2343", "rc-card v11box")}
      data-chart={"cover"}
      style={{}}
      data-native-key="reports-2343"
      onClick={(event) => ui.activate("reports-2343", event)}
    >
      {ui.text("reports-2344", "\n  ")}
      <div
        className={ui.className("reports-2345", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-2345"
        onClick={(event) => ui.fold("reports-2345", event)}
      >
        <div data-native-key="reports-2346">
          <h4 data-native-key="reports-2347" onClick={(event) => ui.fold("reports-2347", event)}>
            {ui.text("reports-2348", "BOQ coverage")}
            <span className={ui.className("reports-2349", "mk")} data-native-key="reports-2349">
              {ui.text("reports-2350", "7")}
            </span>
          </h4>
          <div className={ui.className("reports-2351", "sub")} data-native-key="reports-2351">
            {ui.text("reports-2352", "Heads of the standard installation BOQ that have an active vendor")}
          </div>
        </div>
        {ui.text("reports-2353", "\n    ")}
        <div className={ui.className("reports-2354", "rc-tools")} data-native-key="reports-2354">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-2355", "on")}
            data-native-key="reports-2355"
            onClick={(event) => ui.activate("reports-2355", event)}
          >
            {ui.text("reports-2356", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-2357"
            onClick={(event) => ui.activate("reports-2357", event)}
          >
            {ui.text("reports-2358", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-2359"
            onClick={(event) => ui.activate("reports-2359", event)}
          >
            {ui.text("reports-2360", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-2361", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-2361"
          onClick={(event) => ui.activate("reports-2361", event)}
        ></button>
      </div>
      {ui.text("reports-2362", "\n  ")}
      <div className={ui.className("reports-2363", "rc-plot")} data-native-key="reports-2363">
        <div className={ui.className("reports-2364", "rc-meter")} data-native-key="reports-2364">
          <div className={ui.className("reports-2365", "m-top")} data-native-key="reports-2365">
            <b data-native-key="reports-2366">{ui.text("reports-2367", "9 of 13")}</b>
            {ui.text("reports-2368", " heads have an active vendor")}
            <span data-native-key="reports-2369">{ui.text("reports-2370", "69 %")}</span>
          </div>
          <div className={ui.className("reports-2371", "m-track")} data-native-key="reports-2371">
            <i style={{ width: "69.23076923076923%" }} data-native-key="reports-2372"></i>
          </div>
          <div className={ui.className("reports-2373", "m-note")} data-native-key="reports-2373">
            {ui.text(
              "reports-2374",
              "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
            )}
          </div>
        </div>
      </div>
      <div className={ui.className("reports-2375", "rc-table")} hidden={true} data-native-key="reports-2375">
        <table data-native-key="reports-2376">
          <thead data-native-key="reports-2377">
            <tr data-native-key="reports-2378" onClick={(event) => ui.activate("reports-2378", event)}>
              <th
                className={ui.className("reports-2379", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Measure"}
                aria-sort={"none"}
                data-native-key="reports-2379"
                onClick={(event) => ui.activate("reports-2379", event)}
              >
                {ui.text("reports-2380", "Measure")}
              </th>
              <th
                className={ui.className("reports-2381", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Value"}
                aria-sort={"none"}
                data-native-key="reports-2381"
                onClick={(event) => ui.activate("reports-2381", event)}
              >
                {ui.text("reports-2382", "Value")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-2383">
            {ui.rows(
              "reports-2383",
              <>
                {ui.visible("reports-2384") && (
                  <tr data-native-key="reports-2384" onClick={(event) => ui.activate("reports-2384", event)}>
                    <td data-native-key="reports-2385">{ui.text("reports-2386", "Heads with an active vendor")}</td>
                    <td data-native-key="reports-2387">{ui.text("reports-2388", "9")}</td>
                  </tr>
                )}
                {ui.visible("reports-2389") && (
                  <tr data-native-key="reports-2389" onClick={(event) => ui.activate("reports-2389", event)}>
                    <td data-native-key="reports-2390">{ui.text("reports-2391", "Heads in the BOQ")}</td>
                    <td data-native-key="reports-2392">{ui.text("reports-2393", "13")}</td>
                  </tr>
                )}
                {ui.visible("reports-2394") && (
                  <tr data-native-key="reports-2394" onClick={(event) => ui.activate("reports-2394", event)}>
                    <td data-native-key="reports-2395">{ui.text("reports-2396", "Coverage")}</td>
                    <td data-native-key="reports-2397">{ui.text("reports-2398", "69 %")}</td>
                  </tr>
                )}
              </>,
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
