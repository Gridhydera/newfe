import { renderLineItem19, renderTableRow20 } from "./rows"
import data from "./data.json"

export default function RcCardV11box6({ ui }) {
  return (
    <div
      className={ui.className("reports-1156", "rc-card v11box")}
      data-chart={"saveStage"}
      style={{}}
      data-native-key="reports-1156"
      onClick={(event) => ui.activate("reports-1156", event)}
    >
      {ui.text("reports-1157", "\n  ")}
      <div
        className={ui.className("reports-1158", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-1158"
        onClick={(event) => ui.fold("reports-1158", event)}
      >
        <div data-native-key="reports-1159">
          <h4 data-native-key="reports-1160" onClick={(event) => ui.fold("reports-1160", event)}>
            {ui.text("reports-1161", "Customer saving by stage")}
            <span className={ui.className("reports-1162", "mk")} data-native-key="reports-1162">
              {ui.text("reports-1163", "5")}
            </span>
          </h4>
          <div className={ui.className("reports-1164", "sub")} data-native-key="reports-1164">
            {ui.text(
              "reports-1165",
              "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
            )}
          </div>
        </div>
        {ui.text("reports-1166", "\n    ")}
        <div className={ui.className("reports-1167", "rc-tools")} data-native-key="reports-1167">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-1168", "on")}
            data-native-key="reports-1168"
            onClick={(event) => ui.activate("reports-1168", event)}
          >
            {ui.text("reports-1169", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-1170"
            onClick={(event) => ui.activate("reports-1170", event)}
          >
            {ui.text("reports-1171", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-1172"
            onClick={(event) => ui.activate("reports-1172", event)}
          >
            {ui.text("reports-1173", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-1174", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-1174"
          onClick={(event) => ui.activate("reports-1174", event)}
        ></button>
      </div>
      {ui.text("reports-1175", "\n  ")}
      <div className={ui.className("reports-1176", "rc-plot")} data-native-key="reports-1176">
        <svg
          viewBox={"0 0 560 224"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-1177"
          onClick={(event) => ui.activate("reports-1177", event)}
        >
          {data.lineItem19.map((row) => renderLineItem19[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-1227", "rc-table")} hidden={true} data-native-key="reports-1227">
        <table data-native-key="reports-1228">
          <thead data-native-key="reports-1229">
            <tr data-native-key="reports-1230" onClick={(event) => ui.activate("reports-1230", event)}>
              <th
                className={ui.className("reports-1231", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Stage today"}
                aria-sort={"none"}
                data-native-key="reports-1231"
                onClick={(event) => ui.activate("reports-1231", event)}
              >
                {ui.text("reports-1232", "Stage today")}
              </th>
              <th
                className={ui.className("reports-1233", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Saving ₹ Cr / year"}
                aria-sort={"none"}
                data-native-key="reports-1233"
                onClick={(event) => ui.activate("reports-1233", event)}
              >
                {ui.text("reports-1234", "Saving ₹ Cr / year")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-1235">
            {ui.rows("reports-1235", <>{data.tableRow20.map((row) => renderTableRow20[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
