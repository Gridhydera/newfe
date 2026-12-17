import { renderTextItem31, renderSpanItem32, renderHeaderCell33, renderTableRow34 } from "./rows"
import data from "./data.json"

export default function RcCardV11box11({ ui }) {
  return (
    <div
      className={ui.className("reports-1909", "rc-card v11box")}
      data-chart={"heat"}
      style={{}}
      data-native-key="reports-1909"
      onClick={(event) => ui.activate("reports-1909", event)}
    >
      {ui.text("reports-1910", "\n  ")}
      <div
        className={ui.className("reports-1911", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1911"
        onClick={(event) => ui.fold("reports-1911", event)}
      >
        <div data-native-key="reports-1912">
          <h4 data-native-key="reports-1913" onClick={(event) => ui.fold("reports-1913", event)}>
            {ui.text("reports-1914", "When visits happen")}
            <span className={ui.className("reports-1915", "mk")} data-native-key="reports-1915">
              {ui.text("reports-1916", "6")}
            </span>
          </h4>
          <div className={ui.className("reports-1917", "sub")} data-native-key="reports-1917">
            {ui.text("reports-1918", "Visits by weekday and time of day")}
          </div>
        </div>
        {ui.text("reports-1919", "\n    ")}
        <div className={ui.className("reports-1920", "rc-tools")} data-native-key="reports-1920">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1921", "on")}
            data-native-key="reports-1921"
            onClick={(event) => ui.activate("reports-1921", event)}
          >
            {ui.text("reports-1922", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1923"
            onClick={(event) => ui.activate("reports-1923", event)}
          >
            {ui.text("reports-1924", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1925"
            onClick={(event) => ui.activate("reports-1925", event)}
          >
            {ui.text("reports-1926", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1927", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1927"
          onClick={(event) => ui.activate("reports-1927", event)}
        ></button>
      </div>
      {ui.text("reports-1928", "\n  ")}
      <div className={ui.className("reports-1929", "rc-plot")} data-native-key="reports-1929">
        <svg
          viewBox={"0 0 560 220"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1930"
          onClick={(event) => ui.activate("reports-1930", event)}
        >
          {data.textItem31.map((row) => renderTextItem31[row[0]](ui, row))}
        </svg>
        <div className={ui.className("reports-2073", "rc-scale")} data-native-key="reports-2073">
          {data.spanItem32.map((row) => renderSpanItem32[row[0]](ui, row))}
        </div>
      </div>
      <div className={ui.className("reports-2085", "rc-table")} hidden={true} data-native-key="reports-2085">
        <table data-native-key="reports-2086">
          <thead data-native-key="reports-2087">
            <tr data-native-key="reports-2088" onClick={(event) => ui.activate("reports-2088", event)}>
              {data.headerCell33.map((row) => renderHeaderCell33[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="reports-2101">
            {ui.rows("reports-2101", <>{data.tableRow34.map((row) => renderTableRow34[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
