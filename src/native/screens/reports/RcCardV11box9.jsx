import { renderGItem27, renderTableRow28 } from "./rows"
import data from "./data.json"

export default function RcCardV11box9({ ui }) {
  return (
    <div
      className={ui.className("reports-1615", "rc-card v11box")}
      data-chart={"outcome"}
      style={{}}
      data-native-key="reports-1615"
      onClick={(event) => ui.activate("reports-1615", event)}
    >
      {ui.text("reports-1616", "\n  ")}
      <div
        className={ui.className("reports-1617", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1617"
        onClick={(event) => ui.fold("reports-1617", event)}
      >
        <div data-native-key="reports-1618">
          <h4 data-native-key="reports-1619" onClick={(event) => ui.fold("reports-1619", event)}>
            {ui.text("reports-1620", "Visit outcomes")}
            <span className={ui.className("reports-1621", "mk")} data-native-key="reports-1621">
              {ui.text("reports-1622", "6")}
            </span>
          </h4>
          <div className={ui.className("reports-1623", "sub")} data-native-key="reports-1623">
            {ui.text("reports-1624", "What engineers recorded at check-out")}
          </div>
        </div>
        {ui.text("reports-1625", "\n    ")}
        <div className={ui.className("reports-1626", "rc-tools")} data-native-key="reports-1626">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1627", "on")}
            data-native-key="reports-1627"
            onClick={(event) => ui.activate("reports-1627", event)}
          >
            {ui.text("reports-1628", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1629"
            onClick={(event) => ui.activate("reports-1629", event)}
          >
            {ui.text("reports-1630", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1631"
            onClick={(event) => ui.activate("reports-1631", event)}
          >
            {ui.text("reports-1632", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1633", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1633"
          onClick={(event) => ui.activate("reports-1633", event)}
        ></button>
      </div>
      {ui.text("reports-1634", "\n  ")}
      <div className={ui.className("reports-1635", "rc-plot")} data-native-key="reports-1635">
        <svg
          viewBox={"0 0 560 336"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1636"
          onClick={(event) => ui.activate("reports-1636", event)}
        >
          {data.gItem27.map((row) => renderGItem27[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-1714", "rc-table")} hidden={true} data-native-key="reports-1714">
        <table data-native-key="reports-1715">
          <thead data-native-key="reports-1716">
            <tr data-native-key="reports-1717" onClick={(event) => ui.activate("reports-1717", event)}>
              <th
                className={ui.className("reports-1718", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visit outcome"}
                aria-sort={"none"}
                data-native-key="reports-1718"
                onClick={(event) => ui.activate("reports-1718", event)}
              >
                {ui.text("reports-1719", "Visit outcome")}
              </th>
              <th
                className={ui.className("reports-1720", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visits"}
                aria-sort={"none"}
                data-native-key="reports-1720"
                onClick={(event) => ui.activate("reports-1720", event)}
              >
                {ui.text("reports-1721", "Visits")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-1722">
            {ui.rows("reports-1722", <>{data.tableRow28.map((row) => renderTableRow28[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
