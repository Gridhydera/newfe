import { renderGItem29, renderTableRow30 } from "./rows"
import data from "./data.json"

export default function RcCardV11box10({ ui }) {
  return (
    <div
      className={ui.className("reports-1779", "rc-card v11box")}
      data-chart={"engineer"}
      style={{}}
      data-native-key="reports-1779"
      onClick={(event) => ui.activate("reports-1779", event)}
    >
      {ui.text("reports-1780", "\n  ")}
      <div
        className={ui.className("reports-1781", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1781"
        onClick={(event) => ui.fold("reports-1781", event)}
      >
        <div data-native-key="reports-1782">
          <h4 data-native-key="reports-1783" onClick={(event) => ui.fold("reports-1783", event)}>
            {ui.text("reports-1784", "Visits by engineer")}
            <span className={ui.className("reports-1785", "mk")} data-native-key="reports-1785">
              {ui.text("reports-1786", "6")}
            </span>
          </h4>
          <div className={ui.className("reports-1787", "sub")} data-native-key="reports-1787">
            {ui.text("reports-1788", "With the share of check-ins made inside the 200 m site radius")}
          </div>
        </div>
        {ui.text("reports-1789", "\n    ")}
        <div className={ui.className("reports-1790", "rc-tools")} data-native-key="reports-1790">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1791", "on")}
            data-native-key="reports-1791"
            onClick={(event) => ui.activate("reports-1791", event)}
          >
            {ui.text("reports-1792", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1793"
            onClick={(event) => ui.activate("reports-1793", event)}
          >
            {ui.text("reports-1794", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1795"
            onClick={(event) => ui.activate("reports-1795", event)}
          >
            {ui.text("reports-1796", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1797", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1797"
          onClick={(event) => ui.activate("reports-1797", event)}
        ></button>
      </div>
      {ui.text("reports-1798", "\n  ")}
      <div className={ui.className("reports-1799", "rc-plot")} data-native-key="reports-1799">
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1800"
          onClick={(event) => ui.activate("reports-1800", event)}
        >
          {data.gItem29.map((row) => renderGItem29[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-1855", "rc-table")} hidden={true} data-native-key="reports-1855">
        <table data-native-key="reports-1856">
          <thead data-native-key="reports-1857">
            <tr data-native-key="reports-1858" onClick={(event) => ui.activate("reports-1858", event)}>
              <th
                className={ui.className("reports-1859", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Engineer"}
                aria-sort={"none"}
                data-native-key="reports-1859"
                onClick={(event) => ui.activate("reports-1859", event)}
              >
                {ui.text("reports-1860", "Engineer")}
              </th>
              <th
                className={ui.className("reports-1861", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visits"}
                aria-sort={"none"}
                data-native-key="reports-1861"
                onClick={(event) => ui.activate("reports-1861", event)}
              >
                {ui.text("reports-1862", "Visits")}
              </th>
              <th
                className={ui.className("reports-1863", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Site check-ins inside 200 m"}
                aria-sort={"none"}
                data-native-key="reports-1863"
                onClick={(event) => ui.activate("reports-1863", event)}
              >
                {ui.text("reports-1864", "Site check-ins inside 200 m")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-1865">
            {ui.rows("reports-1865", <>{data.tableRow30.map((row) => renderTableRow30[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
