import { renderSpanItem16, renderGItem17, renderTableRow18 } from "./rows"
import data from "./data.json"

export default function RcCardV11box5({ ui }) {
  return (
    <div
      className={ui.className("reports-1037", "rc-card v11box")}
      data-chart={"source"}
      style={{}}
      data-native-key="reports-1037"
      onClick={(event) => ui.activate("reports-1037", event)}
    >
      {ui.text("reports-1038", "\n  ")}
      <div
        className={ui.className("reports-1039", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1039"
        onClick={(event) => ui.fold("reports-1039", event)}
      >
        <div data-native-key="reports-1040">
          <h4 data-native-key="reports-1041" onClick={(event) => ui.fold("reports-1041", event)}>
            {ui.text("reports-1042", "Leads by source")}
            <span className={ui.className("reports-1043", "mk")} data-native-key="reports-1043">
              {ui.text("reports-1044", "4")}
            </span>
          </h4>
          <div className={ui.className("reports-1045", "sub")} data-native-key="reports-1045">
            {ui.text("reports-1046", "Share of all leads created in the range")}
          </div>
        </div>
        {ui.text("reports-1047", "\n    ")}
        <div className={ui.className("reports-1048", "rc-tools")} data-native-key="reports-1048">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1049", "on")}
            data-native-key="reports-1049"
            onClick={(event) => ui.activate("reports-1049", event)}
          >
            {ui.text("reports-1050", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1051"
            onClick={(event) => ui.activate("reports-1051", event)}
          >
            {ui.text("reports-1052", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1053"
            onClick={(event) => ui.activate("reports-1053", event)}
          >
            {ui.text("reports-1054", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1055", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1055"
          onClick={(event) => ui.activate("reports-1055", event)}
        ></button>
      </div>
      {ui.text("reports-1056", "\n  ")}
      <div className={ui.className("reports-1057", "rc-plot")} data-native-key="reports-1057">
        <div className={ui.className("reports-1058", "rc-legend")} data-native-key="reports-1058">
          {data.spanItem16.map((row) => renderSpanItem16[row[0]](ui, row))}
        </div>
        <svg
          viewBox={"0 0 1000 62"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1074"
          onClick={(event) => ui.activate("reports-1074", event)}
        >
          {data.gItem17.map((row) => renderGItem17[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-1099", "rc-table")} hidden={true} data-native-key="reports-1099">
        <table data-native-key="reports-1100">
          <thead data-native-key="reports-1101">
            <tr data-native-key="reports-1102" onClick={(event) => ui.activate("reports-1102", event)}>
              <th
                className={ui.className("reports-1103", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Lead source"}
                aria-sort={"none"}
                data-native-key="reports-1103"
                onClick={(event) => ui.activate("reports-1103", event)}
              >
                {ui.text("reports-1104", "Lead source")}
              </th>
              <th
                className={ui.className("reports-1105", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="reports-1105"
                onClick={(event) => ui.activate("reports-1105", event)}
              >
                {ui.text("reports-1106", "Leads")}
              </th>
              <th
                className={ui.className("reports-1107", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Share"}
                aria-sort={"none"}
                data-native-key="reports-1107"
                onClick={(event) => ui.activate("reports-1107", event)}
              >
                {ui.text("reports-1108", "Share")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-1109">
            {ui.rows("reports-1109", <>{data.tableRow18.map((row) => renderTableRow18[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
