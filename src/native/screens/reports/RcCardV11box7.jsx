import { renderLineItem21, renderTableRow22 } from "./rows"
import data from "./data.json"

export default function RcCardV11box7({ ui }) {
  return (
    <div
      className={ui.className("reports-1267", "rc-card v11box")}
      data-chart={"lpg"}
      style={{}}
      data-native-key="reports-1267"
      onClick={(event) => ui.activate("reports-1267", event)}
    >
      {ui.text("reports-1268", "\n  ")}
      <div
        className={ui.className("reports-1269", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1269"
        onClick={(event) => ui.fold("reports-1269", event)}
      >
        <div data-native-key="reports-1270">
          <h4 data-native-key="reports-1271" onClick={(event) => ui.fold("reports-1271", event)}>
            {ui.text("reports-1272", "LPG volume committed by won leads")}
            <span className={ui.className("reports-1273", "mk")} data-native-key="reports-1273">
              {ui.text("reports-1274", "5")}
            </span>
          </h4>
          <div className={ui.className("reports-1275", "sub")} data-native-key="reports-1275">
            {ui.text("reports-1276", "Cumulative, tonnes per month · industrial bulk and retail cylinders")}
          </div>
        </div>
        {ui.text("reports-1277", "\n    ")}
        <div className={ui.className("reports-1278", "rc-tools")} data-native-key="reports-1278">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1279", "on")}
            data-native-key="reports-1279"
            onClick={(event) => ui.activate("reports-1279", event)}
          >
            {ui.text("reports-1280", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1281"
            onClick={(event) => ui.activate("reports-1281", event)}
          >
            {ui.text("reports-1282", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1283"
            onClick={(event) => ui.activate("reports-1283", event)}
          >
            {ui.text("reports-1284", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1285", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1285"
          onClick={(event) => ui.activate("reports-1285", event)}
        ></button>
      </div>
      {ui.text("reports-1286", "\n  ")}
      <div className={ui.className("reports-1287", "rc-plot")} data-native-key="reports-1287">
        <svg
          viewBox={"0 0 560 236"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1288"
          onClick={(event) => ui.activate("reports-1288", event)}
        >
          {data.lineItem21.map((row) => renderLineItem21[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-1324", "rc-table")} hidden={true} data-native-key="reports-1324">
        <table data-native-key="reports-1325">
          <thead data-native-key="reports-1326">
            <tr data-native-key="reports-1327" onClick={(event) => ui.activate("reports-1327", event)}>
              <th
                className={ui.className("reports-1328", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Month"}
                aria-sort={"none"}
                data-native-key="reports-1328"
                onClick={(event) => ui.activate("reports-1328", event)}
              >
                {ui.text("reports-1329", "Month")}
              </th>
              <th
                className={ui.className("reports-1330", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                aria-sort={"none"}
                data-native-key="reports-1330"
                onClick={(event) => ui.activate("reports-1330", event)}
              >
                {ui.text("reports-1331", "Committed LPG, tonnes / month (cumulative)")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-1332">
            {ui.rows("reports-1332", <>{data.tableRow22.map((row) => renderTableRow22[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
