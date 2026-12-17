import { renderGItem27, renderTableRow28 } from "./rows"
import data from "./data.json"

export default function RcCardV11box9({ ui }) {
  return (
    <div
      className={ui.className("report-10-1612", "rc-card v11box")}
      data-chart={"outcome"}
      style={{}}
      data-native-key="report-10-1612"
      onClick={(event) => ui.activate("report-10-1612", event)}
    >
      {ui.text("report-10-1613", "\n  ")}
      <div
        className={ui.className("report-10-1614", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-10-1614"
        onClick={(event) => ui.fold("report-10-1614", event)}
      >
        <div data-native-key="report-10-1615">
          <h4 data-native-key="report-10-1616" onClick={(event) => ui.fold("report-10-1616", event)}>
            {ui.text("report-10-1617", "Visit outcomes")}
            <span className={ui.className("report-10-1618", "mk")} data-native-key="report-10-1618">
              {ui.text("report-10-1619", "6")}
            </span>
          </h4>
          <div className={ui.className("report-10-1620", "sub")} data-native-key="report-10-1620">
            {ui.text("report-10-1621", "What engineers recorded at check-out")}
          </div>
        </div>
        {ui.text("report-10-1622", "\n    ")}
        <div className={ui.className("report-10-1623", "rc-tools")} data-native-key="report-10-1623">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-10-1624", "on")}
            data-native-key="report-10-1624"
            onClick={(event) => ui.activate("report-10-1624", event)}
          >
            {ui.text("report-10-1625", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-10-1626"
            onClick={(event) => ui.activate("report-10-1626", event)}
          >
            {ui.text("report-10-1627", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-10-1628"
            onClick={(event) => ui.activate("report-10-1628", event)}
          >
            {ui.text("report-10-1629", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-10-1630", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-10-1630"
          onClick={(event) => ui.activate("report-10-1630", event)}
        ></button>
      </div>
      {ui.text("report-10-1631", "\n  ")}
      <div className={ui.className("report-10-1632", "rc-plot")} data-native-key="report-10-1632">
        <svg
          viewBox={"0 0 560 336"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-10-1633"
          onClick={(event) => ui.activate("report-10-1633", event)}
        >
          {data.gItem27.map((row) => renderGItem27[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-10-1711", "rc-table")} hidden={true} data-native-key="report-10-1711">
        <table data-native-key="report-10-1712">
          <thead data-native-key="report-10-1713">
            <tr data-native-key="report-10-1714" onClick={(event) => ui.activate("report-10-1714", event)}>
              <th
                className={ui.className("report-10-1715", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visit outcome"}
                aria-sort={"none"}
                data-native-key="report-10-1715"
                onClick={(event) => ui.activate("report-10-1715", event)}
              >
                {ui.text("report-10-1716", "Visit outcome")}
              </th>
              <th
                className={ui.className("report-10-1717", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visits"}
                aria-sort={"none"}
                data-native-key="report-10-1717"
                onClick={(event) => ui.activate("report-10-1717", event)}
              >
                {ui.text("report-10-1718", "Visits")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-10-1719">
            {ui.rows("report-10-1719", <>{data.tableRow28.map((row) => renderTableRow28[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
