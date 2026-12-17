import { renderGItem12, renderTableRow13 } from "./rows"
import data from "./data.json"

export default function RcCardV11box3({ ui }) {
  return (
    <div
      className={ui.className("report-9-775", "rc-card v11box")}
      data-chart={"fuel"}
      style={{}}
      data-native-key="report-9-775"
      onClick={(event) => ui.activate("report-9-775", event)}
    >
      {ui.text("report-9-776", "\n  ")}
      <div
        className={ui.className("report-9-777", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-9-777"
        onClick={(event) => ui.fold("report-9-777", event)}
      >
        <div data-native-key="report-9-778">
          <h4 data-native-key="report-9-779" onClick={(event) => ui.fold("report-9-779", event)}>
            {ui.text("report-9-780", "Leads by current fuel")}
            <span className={ui.className("report-9-781", "mk")} data-native-key="report-9-781">
              {ui.text("report-9-782", "4")}
            </span>
          </h4>
          <div className={ui.className("report-9-783", "sub")} data-native-key="report-9-783">
            {ui.text("report-9-784", "Tells sales which fuel switch is most common")}
          </div>
        </div>
        {ui.text("report-9-785", "\n    ")}
        <div className={ui.className("report-9-786", "rc-tools")} data-native-key="report-9-786">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-9-787", "on")}
            data-native-key="report-9-787"
            onClick={(event) => ui.activate("report-9-787", event)}
          >
            {ui.text("report-9-788", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-9-789"
            onClick={(event) => ui.activate("report-9-789", event)}
          >
            {ui.text("report-9-790", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-9-791"
            onClick={(event) => ui.activate("report-9-791", event)}
          >
            {ui.text("report-9-792", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-9-793", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-9-793"
          onClick={(event) => ui.activate("report-9-793", event)}
        ></button>
      </div>
      {ui.text("report-9-794", "\n  ")}
      <div className={ui.className("report-9-795", "rc-plot")} data-native-key="report-9-795">
        <svg
          viewBox={"0 0 560 216"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-9-796"
          onClick={(event) => ui.activate("report-9-796", event)}
        >
          {data.gItem12.map((row) => renderGItem12[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-9-846", "rc-table")} hidden={true} data-native-key="report-9-846">
        <table data-native-key="report-9-847">
          <thead data-native-key="report-9-848">
            <tr data-native-key="report-9-849" onClick={(event) => ui.activate("report-9-849", event)}>
              <th
                className={ui.className("report-9-850", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Current fuel"}
                aria-sort={"none"}
                data-native-key="report-9-850"
                onClick={(event) => ui.activate("report-9-850", event)}
              >
                {ui.text("report-9-851", "Current fuel")}
              </th>
              <th
                className={ui.className("report-9-852", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="report-9-852"
                onClick={(event) => ui.activate("report-9-852", event)}
              >
                {ui.text("report-9-853", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-9-854">
            {ui.rows("report-9-854", <>{data.tableRow13.map((row) => renderTableRow13[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
