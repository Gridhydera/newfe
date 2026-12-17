import { renderLineItem19, renderTableRow20 } from "./rows"
import data from "./data.json"

export default function RcCardV11box6({ ui }) {
  return (
    <div
      className={ui.className("report-14-1153", "rc-card v11box")}
      data-chart={"saveStage"}
      style={{}}
      data-native-key="report-14-1153"
      onClick={(event) => ui.activate("report-14-1153", event)}
    >
      {ui.text("report-14-1154", "\n  ")}
      <div
        className={ui.className("report-14-1155", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-14-1155"
        onClick={(event) => ui.fold("report-14-1155", event)}
      >
        <div data-native-key="report-14-1156">
          <h4 data-native-key="report-14-1157" onClick={(event) => ui.fold("report-14-1157", event)}>
            {ui.text("report-14-1158", "Customer saving by stage")}
            <span className={ui.className("report-14-1159", "mk")} data-native-key="report-14-1159">
              {ui.text("report-14-1160", "5")}
            </span>
          </h4>
          <div className={ui.className("report-14-1161", "sub")} data-native-key="report-14-1161">
            {ui.text(
              "report-14-1162",
              "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
            )}
          </div>
        </div>
        {ui.text("report-14-1163", "\n    ")}
        <div className={ui.className("report-14-1164", "rc-tools")} data-native-key="report-14-1164">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-14-1165", "on")}
            data-native-key="report-14-1165"
            onClick={(event) => ui.activate("report-14-1165", event)}
          >
            {ui.text("report-14-1166", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-14-1167"
            onClick={(event) => ui.activate("report-14-1167", event)}
          >
            {ui.text("report-14-1168", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-14-1169"
            onClick={(event) => ui.activate("report-14-1169", event)}
          >
            {ui.text("report-14-1170", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-14-1171", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-14-1171"
          onClick={(event) => ui.activate("report-14-1171", event)}
        ></button>
      </div>
      {ui.text("report-14-1172", "\n  ")}
      <div className={ui.className("report-14-1173", "rc-plot")} data-native-key="report-14-1173">
        <svg
          viewBox={"0 0 560 224"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-14-1174"
          onClick={(event) => ui.activate("report-14-1174", event)}
        >
          {data.lineItem19.map((row) => renderLineItem19[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-14-1224", "rc-table")} hidden={true} data-native-key="report-14-1224">
        <table data-native-key="report-14-1225">
          <thead data-native-key="report-14-1226">
            <tr data-native-key="report-14-1227" onClick={(event) => ui.activate("report-14-1227", event)}>
              <th
                className={ui.className("report-14-1228", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Stage today"}
                aria-sort={"none"}
                data-native-key="report-14-1228"
                onClick={(event) => ui.activate("report-14-1228", event)}
              >
                {ui.text("report-14-1229", "Stage today")}
              </th>
              <th
                className={ui.className("report-14-1230", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Saving ₹ Cr / year"}
                aria-sort={"none"}
                data-native-key="report-14-1230"
                onClick={(event) => ui.activate("report-14-1230", event)}
              >
                {ui.text("report-14-1231", "Saving ₹ Cr / year")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-14-1232">
            {ui.rows("report-14-1232", <>{data.tableRow20.map((row) => renderTableRow20[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
