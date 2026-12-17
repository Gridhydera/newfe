import { renderLineItem25, renderTableRow26 } from "./rows"
import data from "./data.json"

export default function RcCardV11box8({ ui }) {
  return (
    <div
      className={ui.className("report-11-1501", "rc-card v11box")}
      data-chart={"visits"}
      style={{}}
      data-native-key="report-11-1501"
      onClick={(event) => ui.activate("report-11-1501", event)}
    >
      {ui.text("report-11-1502", "\n  ")}
      <div
        className={ui.className("report-11-1503", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-11-1503"
        onClick={(event) => ui.fold("report-11-1503", event)}
      >
        <div data-native-key="report-11-1504">
          <h4 data-native-key="report-11-1505" onClick={(event) => ui.fold("report-11-1505", event)}>
            {ui.text("report-11-1506", "Visits per month")}
            <span className={ui.className("report-11-1507", "mk")} data-native-key="report-11-1507">
              {ui.text("report-11-1508", "6")}
            </span>
          </h4>
          <div className={ui.className("report-11-1509", "sub")} data-native-key="report-11-1509">
            {ui.text("report-11-1510", "Site visits and online meetings recorded in Field Activity")}
          </div>
        </div>
        {ui.text("report-11-1511", "\n    ")}
        <div className={ui.className("report-11-1512", "rc-tools")} data-native-key="report-11-1512">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-11-1513", "on")}
            data-native-key="report-11-1513"
            onClick={(event) => ui.activate("report-11-1513", event)}
          >
            {ui.text("report-11-1514", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-11-1515"
            onClick={(event) => ui.activate("report-11-1515", event)}
          >
            {ui.text("report-11-1516", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-11-1517"
            onClick={(event) => ui.activate("report-11-1517", event)}
          >
            {ui.text("report-11-1518", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-11-1519", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-11-1519"
          onClick={(event) => ui.activate("report-11-1519", event)}
        ></button>
      </div>
      {ui.text("report-11-1520", "\n  ")}
      <div className={ui.className("report-11-1521", "rc-plot")} data-native-key="report-11-1521">
        <svg
          viewBox={"0 0 560 224"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-11-1522"
          onClick={(event) => ui.activate("report-11-1522", event)}
        >
          {data.lineItem25.map((row) => renderLineItem25[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-11-1572", "rc-table")} hidden={true} data-native-key="report-11-1572">
        <table data-native-key="report-11-1573">
          <thead data-native-key="report-11-1574">
            <tr data-native-key="report-11-1575" onClick={(event) => ui.activate("report-11-1575", event)}>
              <th
                className={ui.className("report-11-1576", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Month"}
                aria-sort={"none"}
                data-native-key="report-11-1576"
                onClick={(event) => ui.activate("report-11-1576", event)}
              >
                {ui.text("report-11-1577", "Month")}
              </th>
              <th
                className={ui.className("report-11-1578", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visits"}
                aria-sort={"none"}
                data-native-key="report-11-1578"
                onClick={(event) => ui.activate("report-11-1578", event)}
              >
                {ui.text("report-11-1579", "Visits")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-11-1580">
            {ui.rows("report-11-1580", <>{data.tableRow26.map((row) => renderTableRow26[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
