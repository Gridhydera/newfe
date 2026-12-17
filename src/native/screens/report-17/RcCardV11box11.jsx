import { renderTextItem31, renderSpanItem32, renderHeaderCell33, renderTableRow34 } from "./rows"
import data from "./data.json"

export default function RcCardV11box11({ ui }) {
  return (
    <div
      className={ui.className("report-17-1906", "rc-card v11box")}
      data-chart={"heat"}
      style={{}}
      data-native-key="report-17-1906"
      onClick={(event) => ui.activate("report-17-1906", event)}
    >
      {ui.text("report-17-1907", "\n  ")}
      <div
        className={ui.className("report-17-1908", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-17-1908"
        onClick={(event) => ui.fold("report-17-1908", event)}
      >
        <div data-native-key="report-17-1909">
          <h4 data-native-key="report-17-1910" onClick={(event) => ui.fold("report-17-1910", event)}>
            {ui.text("report-17-1911", "When visits happen")}
            <span className={ui.className("report-17-1912", "mk")} data-native-key="report-17-1912">
              {ui.text("report-17-1913", "6")}
            </span>
          </h4>
          <div className={ui.className("report-17-1914", "sub")} data-native-key="report-17-1914">
            {ui.text("report-17-1915", "Visits by weekday and time of day")}
          </div>
        </div>
        {ui.text("report-17-1916", "\n    ")}
        <div className={ui.className("report-17-1917", "rc-tools")} data-native-key="report-17-1917">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-17-1918", "on")}
            data-native-key="report-17-1918"
            onClick={(event) => ui.activate("report-17-1918", event)}
          >
            {ui.text("report-17-1919", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-17-1920"
            onClick={(event) => ui.activate("report-17-1920", event)}
          >
            {ui.text("report-17-1921", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-17-1922"
            onClick={(event) => ui.activate("report-17-1922", event)}
          >
            {ui.text("report-17-1923", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-17-1924", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-17-1924"
          onClick={(event) => ui.activate("report-17-1924", event)}
        ></button>
      </div>
      {ui.text("report-17-1925", "\n  ")}
      <div className={ui.className("report-17-1926", "rc-plot")} data-native-key="report-17-1926">
        <svg
          viewBox={"0 0 560 220"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-17-1927"
          onClick={(event) => ui.activate("report-17-1927", event)}
        >
          {data.textItem31.map((row) => renderTextItem31[row[0]](ui, row))}
        </svg>
        <div className={ui.className("report-17-2070", "rc-scale")} data-native-key="report-17-2070">
          {data.spanItem32.map((row) => renderSpanItem32[row[0]](ui, row))}
        </div>
      </div>
      <div className={ui.className("report-17-2082", "rc-table")} hidden={true} data-native-key="report-17-2082">
        <table data-native-key="report-17-2083">
          <thead data-native-key="report-17-2084">
            <tr data-native-key="report-17-2085" onClick={(event) => ui.activate("report-17-2085", event)}>
              {data.headerCell33.map((row) => renderHeaderCell33[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="report-17-2098">
            {ui.rows("report-17-2098", <>{data.tableRow34.map((row) => renderTableRow34[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
