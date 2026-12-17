import { renderLineItem21, renderTableRow22 } from "./rows"
import data from "./data.json"

export default function RcCardV11box7({ ui }) {
  return (
    <div
      className={ui.className("report-11-1264", "rc-card v11box")}
      data-chart={"lpg"}
      style={{}}
      data-native-key="report-11-1264"
      onClick={(event) => ui.activate("report-11-1264", event)}
    >
      {ui.text("report-11-1265", "\n  ")}
      <div
        className={ui.className("report-11-1266", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-11-1266"
        onClick={(event) => ui.fold("report-11-1266", event)}
      >
        <div data-native-key="report-11-1267">
          <h4 data-native-key="report-11-1268" onClick={(event) => ui.fold("report-11-1268", event)}>
            {ui.text("report-11-1269", "LPG volume committed by won leads")}
            <span className={ui.className("report-11-1270", "mk")} data-native-key="report-11-1270">
              {ui.text("report-11-1271", "5")}
            </span>
          </h4>
          <div className={ui.className("report-11-1272", "sub")} data-native-key="report-11-1272">
            {ui.text("report-11-1273", "Cumulative, tonnes per month · industrial bulk and retail cylinders")}
          </div>
        </div>
        {ui.text("report-11-1274", "\n    ")}
        <div className={ui.className("report-11-1275", "rc-tools")} data-native-key="report-11-1275">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-11-1276", "on")}
            data-native-key="report-11-1276"
            onClick={(event) => ui.activate("report-11-1276", event)}
          >
            {ui.text("report-11-1277", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-11-1278"
            onClick={(event) => ui.activate("report-11-1278", event)}
          >
            {ui.text("report-11-1279", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-11-1280"
            onClick={(event) => ui.activate("report-11-1280", event)}
          >
            {ui.text("report-11-1281", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-11-1282", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-11-1282"
          onClick={(event) => ui.activate("report-11-1282", event)}
        ></button>
      </div>
      {ui.text("report-11-1283", "\n  ")}
      <div className={ui.className("report-11-1284", "rc-plot")} data-native-key="report-11-1284">
        <svg
          viewBox={"0 0 560 236"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-11-1285"
          onClick={(event) => ui.activate("report-11-1285", event)}
        >
          {data.lineItem21.map((row) => renderLineItem21[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-11-1321", "rc-table")} hidden={true} data-native-key="report-11-1321">
        <table data-native-key="report-11-1322">
          <thead data-native-key="report-11-1323">
            <tr data-native-key="report-11-1324" onClick={(event) => ui.activate("report-11-1324", event)}>
              <th
                className={ui.className("report-11-1325", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Month"}
                aria-sort={"none"}
                data-native-key="report-11-1325"
                onClick={(event) => ui.activate("report-11-1325", event)}
              >
                {ui.text("report-11-1326", "Month")}
              </th>
              <th
                className={ui.className("report-11-1327", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                aria-sort={"none"}
                data-native-key="report-11-1327"
                onClick={(event) => ui.activate("report-11-1327", event)}
              >
                {ui.text("report-11-1328", "Committed LPG, tonnes / month (cumulative)")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-11-1329">
            {ui.rows("report-11-1329", <>{data.tableRow22.map((row) => renderTableRow22[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
