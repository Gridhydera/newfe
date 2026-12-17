import { renderGItem29, renderTableRow30 } from "./rows"
import data from "./data.json"

export default function RcCardV11box10({ ui }) {
  return (
    <div
      className={ui.className("report-13-1776", "rc-card v11box")}
      data-chart={"engineer"}
      style={{}}
      data-native-key="report-13-1776"
      onClick={(event) => ui.activate("report-13-1776", event)}
    >
      {ui.text("report-13-1777", "\n  ")}
      <div
        className={ui.className("report-13-1778", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-13-1778"
        onClick={(event) => ui.fold("report-13-1778", event)}
      >
        <div data-native-key="report-13-1779">
          <h4 data-native-key="report-13-1780" onClick={(event) => ui.fold("report-13-1780", event)}>
            {ui.text("report-13-1781", "Visits by engineer")}
            <span className={ui.className("report-13-1782", "mk")} data-native-key="report-13-1782">
              {ui.text("report-13-1783", "6")}
            </span>
          </h4>
          <div className={ui.className("report-13-1784", "sub")} data-native-key="report-13-1784">
            {ui.text("report-13-1785", "With the share of check-ins made inside the 200 m site radius")}
          </div>
        </div>
        {ui.text("report-13-1786", "\n    ")}
        <div className={ui.className("report-13-1787", "rc-tools")} data-native-key="report-13-1787">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-13-1788", "on")}
            data-native-key="report-13-1788"
            onClick={(event) => ui.activate("report-13-1788", event)}
          >
            {ui.text("report-13-1789", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-13-1790"
            onClick={(event) => ui.activate("report-13-1790", event)}
          >
            {ui.text("report-13-1791", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-13-1792"
            onClick={(event) => ui.activate("report-13-1792", event)}
          >
            {ui.text("report-13-1793", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-13-1794", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-13-1794"
          onClick={(event) => ui.activate("report-13-1794", event)}
        ></button>
      </div>
      {ui.text("report-13-1795", "\n  ")}
      <div className={ui.className("report-13-1796", "rc-plot")} data-native-key="report-13-1796">
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-13-1797"
          onClick={(event) => ui.activate("report-13-1797", event)}
        >
          {data.gItem29.map((row) => renderGItem29[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-13-1852", "rc-table")} hidden={true} data-native-key="report-13-1852">
        <table data-native-key="report-13-1853">
          <thead data-native-key="report-13-1854">
            <tr data-native-key="report-13-1855" onClick={(event) => ui.activate("report-13-1855", event)}>
              <th
                className={ui.className("report-13-1856", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Engineer"}
                aria-sort={"none"}
                data-native-key="report-13-1856"
                onClick={(event) => ui.activate("report-13-1856", event)}
              >
                {ui.text("report-13-1857", "Engineer")}
              </th>
              <th
                className={ui.className("report-13-1858", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Visits"}
                aria-sort={"none"}
                data-native-key="report-13-1858"
                onClick={(event) => ui.activate("report-13-1858", event)}
              >
                {ui.text("report-13-1859", "Visits")}
              </th>
              <th
                className={ui.className("report-13-1860", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Site check-ins inside 200 m"}
                aria-sort={"none"}
                data-native-key="report-13-1860"
                onClick={(event) => ui.activate("report-13-1860", event)}
              >
                {ui.text("report-13-1861", "Site check-ins inside 200 m")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-13-1862">
            {ui.rows("report-13-1862", <>{data.tableRow30.map((row) => renderTableRow30[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
