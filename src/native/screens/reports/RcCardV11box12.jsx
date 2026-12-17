import { renderGItem35, renderTableRow36 } from "./rows"
import data from "./data.json"

export default function RcCardV11box12({ ui }) {
  return (
    <div
      className={ui.className("reports-2191", "rc-card v11box")}
      data-chart={"vcat"}
      style={{}}
      data-native-key="reports-2191"
      onClick={(event) => ui.activate("reports-2191", event)}
    >
      {ui.text("reports-2192", "\n  ")}
      <div
        className={ui.className("reports-2193", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-2193"
        onClick={(event) => ui.fold("reports-2193", event)}
      >
        <div data-native-key="reports-2194">
          <h4 data-native-key="reports-2195" onClick={(event) => ui.fold("reports-2195", event)}>
            {ui.text("reports-2196", "Vendors by item category")}
            <span className={ui.className("reports-2197", "mk")} data-native-key="reports-2197">
              {ui.text("reports-2198", "7")}
            </span>
          </h4>
          <div className={ui.className("reports-2199", "sub")} data-native-key="reports-2199">
            {ui.text("reports-2200", "Active vendors that supply each category — top 10")}
          </div>
        </div>
        {ui.text("reports-2201", "\n    ")}
        <div className={ui.className("reports-2202", "rc-tools")} data-native-key="reports-2202">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-2203", "on")}
            data-native-key="reports-2203"
            onClick={(event) => ui.activate("reports-2203", event)}
          >
            {ui.text("reports-2204", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-2205"
            onClick={(event) => ui.activate("reports-2205", event)}
          >
            {ui.text("reports-2206", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-2207"
            onClick={(event) => ui.activate("reports-2207", event)}
          >
            {ui.text("reports-2208", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-2209", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-2209"
          onClick={(event) => ui.activate("reports-2209", event)}
        ></button>
      </div>
      {ui.text("reports-2210", "\n  ")}
      <div className={ui.className("reports-2211", "rc-plot")} data-native-key="reports-2211">
        <svg
          viewBox={"0 0 560 306"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-2212"
          onClick={(event) => ui.activate("reports-2212", event)}
        >
          {data.gItem35.map((row) => renderGItem35[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-2283", "rc-table")} hidden={true} data-native-key="reports-2283">
        <table data-native-key="reports-2284">
          <thead data-native-key="reports-2285">
            <tr data-native-key="reports-2286" onClick={(event) => ui.activate("reports-2286", event)}>
              <th
                className={ui.className("reports-2287", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Category"}
                aria-sort={"none"}
                data-native-key="reports-2287"
                onClick={(event) => ui.activate("reports-2287", event)}
              >
                {ui.text("reports-2288", "Category")}
              </th>
              <th
                className={ui.className("reports-2289", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Vendors"}
                aria-sort={"none"}
                data-native-key="reports-2289"
                onClick={(event) => ui.activate("reports-2289", event)}
              >
                {ui.text("reports-2290", "Vendors")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-2291">
            {ui.rows("reports-2291", <>{data.tableRow36.map((row) => renderTableRow36[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
