import { renderGItem35, renderTableRow36 } from "./rows"
import data from "./data.json"

export default function RcCardV11box12({ ui }) {
  return (
    <div
      className={ui.className("report-10-2188", "rc-card v11box")}
      data-chart={"vcat"}
      style={{}}
      data-native-key="report-10-2188"
      onClick={(event) => ui.activate("report-10-2188", event)}
    >
      {ui.text("report-10-2189", "\n  ")}
      <div
        className={ui.className("report-10-2190", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-10-2190"
        onClick={(event) => ui.fold("report-10-2190", event)}
      >
        <div data-native-key="report-10-2191">
          <h4 data-native-key="report-10-2192" onClick={(event) => ui.fold("report-10-2192", event)}>
            {ui.text("report-10-2193", "Vendors by item category")}
            <span className={ui.className("report-10-2194", "mk")} data-native-key="report-10-2194">
              {ui.text("report-10-2195", "7")}
            </span>
          </h4>
          <div className={ui.className("report-10-2196", "sub")} data-native-key="report-10-2196">
            {ui.text("report-10-2197", "Active vendors that supply each category — top 10")}
          </div>
        </div>
        {ui.text("report-10-2198", "\n    ")}
        <div className={ui.className("report-10-2199", "rc-tools")} data-native-key="report-10-2199">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-10-2200", "on")}
            data-native-key="report-10-2200"
            onClick={(event) => ui.activate("report-10-2200", event)}
          >
            {ui.text("report-10-2201", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-10-2202"
            onClick={(event) => ui.activate("report-10-2202", event)}
          >
            {ui.text("report-10-2203", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-10-2204"
            onClick={(event) => ui.activate("report-10-2204", event)}
          >
            {ui.text("report-10-2205", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-10-2206", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-10-2206"
          onClick={(event) => ui.activate("report-10-2206", event)}
        ></button>
      </div>
      {ui.text("report-10-2207", "\n  ")}
      <div className={ui.className("report-10-2208", "rc-plot")} data-native-key="report-10-2208">
        <svg
          viewBox={"0 0 560 306"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-10-2209"
          onClick={(event) => ui.activate("report-10-2209", event)}
        >
          {data.gItem35.map((row) => renderGItem35[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-10-2280", "rc-table")} hidden={true} data-native-key="report-10-2280">
        <table data-native-key="report-10-2281">
          <thead data-native-key="report-10-2282">
            <tr data-native-key="report-10-2283" onClick={(event) => ui.activate("report-10-2283", event)}>
              <th
                className={ui.className("report-10-2284", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Category"}
                aria-sort={"none"}
                data-native-key="report-10-2284"
                onClick={(event) => ui.activate("report-10-2284", event)}
              >
                {ui.text("report-10-2285", "Category")}
              </th>
              <th
                className={ui.className("report-10-2286", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Vendors"}
                aria-sort={"none"}
                data-native-key="report-10-2286"
                onClick={(event) => ui.activate("report-10-2286", event)}
              >
                {ui.text("report-10-2287", "Vendors")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-10-2288">
            {ui.rows("report-10-2288", <>{data.tableRow36.map((row) => renderTableRow36[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
