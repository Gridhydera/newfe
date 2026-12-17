import { renderSpanItem16, renderGItem17, renderTableRow18 } from "./rows"
import data from "./data.json"

export default function RcCardV11box5({ ui }) {
  return (
    <div
      className={ui.className("report-14-1034", "rc-card v11box")}
      data-chart={"source"}
      style={{}}
      data-native-key="report-14-1034"
      onClick={(event) => ui.activate("report-14-1034", event)}
    >
      {ui.text("report-14-1035", "\n  ")}
      <div
        className={ui.className("report-14-1036", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-14-1036"
        onClick={(event) => ui.fold("report-14-1036", event)}
      >
        <div data-native-key="report-14-1037">
          <h4 data-native-key="report-14-1038" onClick={(event) => ui.fold("report-14-1038", event)}>
            {ui.text("report-14-1039", "Leads by source")}
            <span className={ui.className("report-14-1040", "mk")} data-native-key="report-14-1040">
              {ui.text("report-14-1041", "4")}
            </span>
          </h4>
          <div className={ui.className("report-14-1042", "sub")} data-native-key="report-14-1042">
            {ui.text("report-14-1043", "Share of all leads created in the range")}
          </div>
        </div>
        {ui.text("report-14-1044", "\n    ")}
        <div className={ui.className("report-14-1045", "rc-tools")} data-native-key="report-14-1045">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-14-1046", "on")}
            data-native-key="report-14-1046"
            onClick={(event) => ui.activate("report-14-1046", event)}
          >
            {ui.text("report-14-1047", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-14-1048"
            onClick={(event) => ui.activate("report-14-1048", event)}
          >
            {ui.text("report-14-1049", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-14-1050"
            onClick={(event) => ui.activate("report-14-1050", event)}
          >
            {ui.text("report-14-1051", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-14-1052", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-14-1052"
          onClick={(event) => ui.activate("report-14-1052", event)}
        ></button>
      </div>
      {ui.text("report-14-1053", "\n  ")}
      <div className={ui.className("report-14-1054", "rc-plot")} data-native-key="report-14-1054">
        <div className={ui.className("report-14-1055", "rc-legend")} data-native-key="report-14-1055">
          {data.spanItem16.map((row) => renderSpanItem16[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 1000 62"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-14-1071"
          onClick={(event) => ui.activate("report-14-1071", event)}
        >
          {data.gItem17.map((row) => renderGItem17[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-14-1096", "rc-table")} hidden={true} data-native-key="report-14-1096">
        <table data-native-key="report-14-1097">
          <thead data-native-key="report-14-1098">
            <tr data-native-key="report-14-1099" onClick={(event) => ui.activate("report-14-1099", event)}>
              <th
                className={ui.className("report-14-1100", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Lead source"}
                aria-sort={"none"}
                data-native-key="report-14-1100"
                onClick={(event) => ui.activate("report-14-1100", event)}
              >
                {ui.text("report-14-1101", "Lead source")}
              </th>
              <th
                className={ui.className("report-14-1102", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="report-14-1102"
                onClick={(event) => ui.activate("report-14-1102", event)}
              >
                {ui.text("report-14-1103", "Leads")}
              </th>
              <th
                className={ui.className("report-14-1104", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Share"}
                aria-sort={"none"}
                data-native-key="report-14-1104"
                onClick={(event) => ui.activate("report-14-1104", event)}
              >
                {ui.text("report-14-1105", "Share")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-14-1106">
            {ui.rows("report-14-1106", <>{data.tableRow18.map((row) => renderTableRow18[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
