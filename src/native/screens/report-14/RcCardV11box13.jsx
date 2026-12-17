export default function RcCardV11box13({ ui }) {
  return (
    <div
      className={ui.className("report-14-2340", "rc-card v11box")}
      data-chart={"cover"}
      style={{}}
      data-native-key="report-14-2340"
      onClick={(event) => ui.activate("report-14-2340", event)}
    >
      {ui.text("report-14-2341", "\n  ")}
      <div
        className={ui.className("report-14-2342", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-14-2342"
        onClick={(event) => ui.fold("report-14-2342", event)}
      >
        <div data-native-key="report-14-2343">
          <h4 data-native-key="report-14-2344" onClick={(event) => ui.fold("report-14-2344", event)}>
            {ui.text("report-14-2345", "BOQ coverage")}
            <span className={ui.className("report-14-2346", "mk")} data-native-key="report-14-2346">
              {ui.text("report-14-2347", "7")}
            </span>
          </h4>
          <div className={ui.className("report-14-2348", "sub")} data-native-key="report-14-2348">
            {ui.text("report-14-2349", "Heads of the standard installation BOQ that have an active vendor")}
          </div>
        </div>
        {ui.text("report-14-2350", "\n    ")}
        <div className={ui.className("report-14-2351", "rc-tools")} data-native-key="report-14-2351">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-14-2352", "on")}
            data-native-key="report-14-2352"
            onClick={(event) => ui.activate("report-14-2352", event)}
          >
            {ui.text("report-14-2353", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-14-2354"
            onClick={(event) => ui.activate("report-14-2354", event)}
          >
            {ui.text("report-14-2355", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-14-2356"
            onClick={(event) => ui.activate("report-14-2356", event)}
          >
            {ui.text("report-14-2357", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-14-2358", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-14-2358"
          onClick={(event) => ui.activate("report-14-2358", event)}
        ></button>
      </div>
      {ui.text("report-14-2359", "\n  ")}
      <div className={ui.className("report-14-2360", "rc-plot")} data-native-key="report-14-2360">
        <div className={ui.className("report-14-2361", "rc-meter")} data-native-key="report-14-2361">
          <div className={ui.className("report-14-2362", "m-top")} data-native-key="report-14-2362">
            <b data-native-key="report-14-2363">{ui.text("report-14-2364", "9 of 13")}</b>
            {ui.text("report-14-2365", " heads have an active vendor")}
            <span data-native-key="report-14-2366">{ui.text("report-14-2367", "69 %")}</span>
          </div>
          <div className={ui.className("report-14-2368", "m-track")} data-native-key="report-14-2368">
            <i style={{ width: "69.23076923076923%" }} data-native-key="report-14-2369"></i>
          </div>
          <div className={ui.className("report-14-2370", "m-note")} data-native-key="report-14-2370">
            {ui.text(
              "report-14-2371",
              "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
            )}
          </div>
        </div>
      </div>
      <div className={ui.className("report-14-2372", "rc-table")} hidden={true} data-native-key="report-14-2372">
        <table data-native-key="report-14-2373">
          <thead data-native-key="report-14-2374">
            <tr data-native-key="report-14-2375" onClick={(event) => ui.activate("report-14-2375", event)}>
              <th
                className={ui.className("report-14-2376", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Measure"}
                aria-sort={"none"}
                data-native-key="report-14-2376"
                onClick={(event) => ui.activate("report-14-2376", event)}
              >
                {ui.text("report-14-2377", "Measure")}
              </th>
              <th
                className={ui.className("report-14-2378", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Value"}
                aria-sort={"none"}
                data-native-key="report-14-2378"
                onClick={(event) => ui.activate("report-14-2378", event)}
              >
                {ui.text("report-14-2379", "Value")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-14-2380">
            {ui.rows(
              "report-14-2380",
              <>
                {ui.visible("report-14-2381") && (
                  <tr data-native-key="report-14-2381" onClick={(event) => ui.activate("report-14-2381", event)}>
                    <td data-native-key="report-14-2382">{ui.text("report-14-2383", "Heads with an active vendor")}</td>
                    <td data-native-key="report-14-2384">{ui.text("report-14-2385", "9")}</td>
                  </tr>
                )}
                {ui.visible("report-14-2386") && (
                  <tr data-native-key="report-14-2386" onClick={(event) => ui.activate("report-14-2386", event)}>
                    <td data-native-key="report-14-2387">{ui.text("report-14-2388", "Heads in the BOQ")}</td>
                    <td data-native-key="report-14-2389">{ui.text("report-14-2390", "13")}</td>
                  </tr>
                )}
                {ui.visible("report-14-2391") && (
                  <tr data-native-key="report-14-2391" onClick={(event) => ui.activate("report-14-2391", event)}>
                    <td data-native-key="report-14-2392">{ui.text("report-14-2393", "Coverage")}</td>
                    <td data-native-key="report-14-2394">{ui.text("report-14-2395", "69 %")}</td>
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
