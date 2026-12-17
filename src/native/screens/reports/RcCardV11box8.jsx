import { renderLineItem25, renderTableRow26 } from "./rows"
import data from "./data.json"

export default function RcCardV11box8({ ui }) {
  return (
    <div
      className={ui.className("reports-1504", "rc-card v11box")}
      data-chart={"visits"}
      style={{}}
      data-native-key="reports-1504"
      onClick={(event) => ui.activate("reports-1504", event)}
    >
      {ui.text("reports-1505", "\n  ")}
      <div
        className={ui.className("reports-1506", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1506"
        onClick={(event) => ui.fold("reports-1506", event)}
      >
        <div data-native-key="reports-1507">
          <h4 data-native-key="reports-1508" onClick={(event) => ui.fold("reports-1508", event)}>
            {ui.text("reports-1509", "Visits per month")}
            <span className={ui.className("reports-1510", "mk")} data-native-key="reports-1510">
              {ui.text("reports-1511", "6")}
            </span>
          </h4>
          <div className={ui.className("reports-1512", "sub")} data-native-key="reports-1512">
            {ui.text("reports-1513", "Site visits and online meetings recorded in Field Activity")}
          </div>
        </div>
        {ui.text("reports-1514", "\n    ")}
        <div className={ui.className("reports-1515", "rc-tools")} data-native-key="reports-1515">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1516", "on")}
            data-native-key="reports-1516"
            onClick={(event) => ui.activate("reports-1516", event)}
          >
            {ui.text("reports-1517", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1518"
            onClick={(event) => ui.activate("reports-1518", event)}
          >
            {ui.text("reports-1519", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1520"
            onClick={(event) => ui.activate("reports-1520", event)}
          >
            {ui.text("reports-1521", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1522", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1522"
          onClick={(event) => ui.activate("reports-1522", event)}
        ></button>
      </div>
      {ui.text("reports-1523", "\n  ")}
      <div className={ui.className("reports-1524", "rc-plot")} data-native-key="reports-1524">
        <svg
          viewBox={"0 0 560 224"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1525"
          onClick={(event) => ui.activate("reports-1525", event)}
        >
          {data.lineItem25.map((row) => renderLineItem25[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-1575", "rc-table")} hidden={true} data-native-key="reports-1575">
        <table data-native-key="reports-1576">
          <thead data-native-key="reports-1577">
            <tr data-native-key="reports-1578" onClick={(event) => ui.activate("reports-1578", event)}>
              <th
                className={ui.className("reports-1579", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Month"}
                aria-sort={"none"}
                data-native-key="reports-1579"
                onClick={(event) => ui.activate("reports-1579", event)}
              >
                {ui.text("reports-1580", "Month")}
              </th>
              <th
                className={ui.className("reports-1581", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visits"}
                aria-sort={"none"}
                data-native-key="reports-1581"
                onClick={(event) => ui.activate("reports-1581", event)}
              >
                {ui.text("reports-1582", "Visits")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-1583">
            {ui.rows("reports-1583", <>{data.tableRow26.map((row) => renderTableRow26[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
