import { renderLineItem37, renderHeaderCell38, renderTableRow39 } from "./rows"
import data from "./data.json"

export default function RcCardV11box14({ ui }) {
  return (
    <div
      className={ui.className("reports-2403", "rc-card v11box")}
      data-chart={"spread"}
      style={{}}
      data-native-key="reports-2403"
      onClick={(event) => ui.activate("reports-2403", event)}
    >
      {ui.text("reports-2404", "\n  ")}
      <div
        className={ui.className("reports-2405", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-2405"
        onClick={(event) => ui.fold("reports-2405", event)}
      >
        <div data-native-key="reports-2406">
          <h4 data-native-key="reports-2407" onClick={(event) => ui.fold("reports-2407", event)}>
            {ui.text("reports-2408", "Price spread between quotes")}
            <span className={ui.className("reports-2409", "mk")} data-native-key="reports-2409">
              {ui.text("reports-2410", "7")}
            </span>
          </h4>
          <div className={ui.className("reports-2411", "sub")} data-native-key="reports-2411">
            {ui.text("reports-2412", "How far the highest quote sits above L1 — the saving from picking L1")}
          </div>
        </div>
        {ui.text("reports-2413", "\n    ")}
        <div className={ui.className("reports-2414", "rc-tools")} data-native-key="reports-2414">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-2415", "on")}
            data-native-key="reports-2415"
            onClick={(event) => ui.activate("reports-2415", event)}
          >
            {ui.text("reports-2416", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-2417"
            onClick={(event) => ui.activate("reports-2417", event)}
          >
            {ui.text("reports-2418", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-2419"
            onClick={(event) => ui.activate("reports-2419", event)}
          >
            {ui.text("reports-2420", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-2421", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-2421"
          onClick={(event) => ui.activate("reports-2421", event)}
        ></button>
      </div>
      {ui.text("reports-2422", "\n  ")}
      <div className={ui.className("reports-2423", "rc-plot")} data-native-key="reports-2423">
        <div className={ui.className("reports-2424", "rc-legend")} data-native-key="reports-2424">
          <span data-native-key="reports-2425">
            <i style={{ background: "#1B5E3F" }} data-native-key="reports-2426"></i>
            {ui.text("reports-2427", "L1 (lowest quote)")}
          </span>
          <span data-native-key="reports-2428">
            <i style={{ background: "#86b59c" }} data-native-key="reports-2429"></i>
            {ui.text("reports-2430", "Highest quote")}
          </span>
        </div>
        <svg
          viewBox={"0 0 1000 234"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-2431"
          onClick={(event) => ui.activate("reports-2431", event)}
        >
          {data.lineItem37.map((row) => renderLineItem37[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-2504", "rc-table")} hidden={true} data-native-key="reports-2504">
        <table data-native-key="reports-2505">
          <thead data-native-key="reports-2506">
            <tr data-native-key="reports-2507" onClick={(event) => ui.activate("reports-2507", event)}>
              {data.headerCell38.map((row) => renderHeaderCell38[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="reports-2516">
            {ui.rows("reports-2516", <>{data.tableRow39.map((row) => renderTableRow39[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
