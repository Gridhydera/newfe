import { renderLineItem37, renderHeaderCell38, renderTableRow39 } from "./rows"
import data from "./data.json"

export default function RcCardV11box14({ ui }) {
  return (
    <div
      className={ui.className("report-16-2400", "rc-card v11box")}
      data-chart={"spread"}
      style={{}}
      data-native-key="report-16-2400"
      onClick={(event) => ui.activate("report-16-2400", event)}
    >
      {ui.text("report-16-2401", "\n  ")}
      <div
        className={ui.className("report-16-2402", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-16-2402"
        onClick={(event) => ui.fold("report-16-2402", event)}
      >
        <div data-native-key="report-16-2403">
          <h4 data-native-key="report-16-2404" onClick={(event) => ui.fold("report-16-2404", event)}>
            {ui.text("report-16-2405", "Price spread between quotes")}
            <span className={ui.className("report-16-2406", "mk")} data-native-key="report-16-2406">
              {ui.text("report-16-2407", "7")}
            </span>
          </h4>
          <div className={ui.className("report-16-2408", "sub")} data-native-key="report-16-2408">
            {ui.text("report-16-2409", "How far the highest quote sits above L1 — the saving from picking L1")}
          </div>
        </div>
        {ui.text("report-16-2410", "\n    ")}
        <div className={ui.className("report-16-2411", "rc-tools")} data-native-key="report-16-2411">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-16-2412", "on")}
            data-native-key="report-16-2412"
            onClick={(event) => ui.activate("report-16-2412", event)}
          >
            {ui.text("report-16-2413", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-16-2414"
            onClick={(event) => ui.activate("report-16-2414", event)}
          >
            {ui.text("report-16-2415", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-16-2416"
            onClick={(event) => ui.activate("report-16-2416", event)}
          >
            {ui.text("report-16-2417", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-16-2418", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-16-2418"
          onClick={(event) => ui.activate("report-16-2418", event)}
        ></button>
      </div>
      {ui.text("report-16-2419", "\n  ")}
      <div className={ui.className("report-16-2420", "rc-plot")} data-native-key="report-16-2420">
        <div className={ui.className("report-16-2421", "rc-legend")} data-native-key="report-16-2421">
          <span data-native-key="report-16-2422">
            <i style={{ background: "#1B5E3F" }} data-native-key="report-16-2423"></i>
            {ui.text("report-16-2424", "L1 (lowest quote)")}
          </span>
          <span data-native-key="report-16-2425">
            <i style={{ background: "#86b59c" }} data-native-key="report-16-2426"></i>
            {ui.text("report-16-2427", "Highest quote")}
          </span>
        </div>
        <svg
          viewBox={"0 0 1000 234"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-16-2428"
          onClick={(event) => ui.activate("report-16-2428", event)}
        >
          {data.lineItem37.map((row) => renderLineItem37[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-16-2501", "rc-table")} hidden={true} data-native-key="report-16-2501">
        <table data-native-key="report-16-2502">
          <thead data-native-key="report-16-2503">
            <tr data-native-key="report-16-2504" onClick={(event) => ui.activate("report-16-2504", event)}>
              {data.headerCell38.map((row) => renderHeaderCell38[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="report-16-2513">
            {ui.rows("report-16-2513", <>{data.tableRow39.map((row) => renderTableRow39[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
