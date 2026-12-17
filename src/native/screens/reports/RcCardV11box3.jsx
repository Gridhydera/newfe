import { renderGItem12, renderTableRow13 } from "./rows"
import data from "./data.json"

export default function RcCardV11box3({ ui }) {
  return (
    <div
      className={ui.className("reports-778", "rc-card v11box")}
      data-chart={"fuel"}
      style={{}}
      data-native-key="reports-778"
      onClick={(event) => ui.activate("reports-778", event)}
    >
      {ui.text("reports-779", "\n  ")}
      <div
        className={ui.className("reports-780", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-780"
        onClick={(event) => ui.fold("reports-780", event)}
      >
        <div data-native-key="reports-781">
          <h4 data-native-key="reports-782" onClick={(event) => ui.fold("reports-782", event)}>
            {ui.text("reports-783", "Leads by current fuel")}
            <span className={ui.className("reports-784", "mk")} data-native-key="reports-784">
              {ui.text("reports-785", "4")}
            </span>
          </h4>
          <div className={ui.className("reports-786", "sub")} data-native-key="reports-786">
            {ui.text("reports-787", "Tells sales which fuel switch is most common")}
          </div>
        </div>
        {ui.text("reports-788", "\n    ")}
        <div className={ui.className("reports-789", "rc-tools")} data-native-key="reports-789">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-790", "on")}
            data-native-key="reports-790"
            onClick={(event) => ui.activate("reports-790", event)}
          >
            {ui.text("reports-791", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-792"
            onClick={(event) => ui.activate("reports-792", event)}
          >
            {ui.text("reports-793", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-794"
            onClick={(event) => ui.activate("reports-794", event)}
          >
            {ui.text("reports-795", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-796", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-796"
          onClick={(event) => ui.activate("reports-796", event)}
        ></button>
      </div>
      {ui.text("reports-797", "\n  ")}
      <div className={ui.className("reports-798", "rc-plot")} data-native-key="reports-798">
        <svg
          viewBox={"0 0 560 216"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-799"
          onClick={(event) => ui.activate("reports-799", event)}
        >
          {data.gItem12.map((row) => renderGItem12[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-849", "rc-table")} hidden={true} data-native-key="reports-849">
        <table data-native-key="reports-850">
          <thead data-native-key="reports-851">
            <tr data-native-key="reports-852" onClick={(event) => ui.activate("reports-852", event)}>
              <th
                className={ui.className("reports-853", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Current fuel"}
                aria-sort={"none"}
                data-native-key="reports-853"
                onClick={(event) => ui.activate("reports-853", event)}
              >
                {ui.text("reports-854", "Current fuel")}
              </th>
              <th
                className={ui.className("reports-855", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="reports-855"
                onClick={(event) => ui.activate("reports-855", event)}
              >
                {ui.text("reports-856", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-857">
            {ui.rows("reports-857", <>{data.tableRow13.map((row) => renderTableRow13[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
