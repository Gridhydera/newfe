import { renderLineItem8, renderTableRow9 } from "./rows"
import data from "./data.json"

export default function RcCardV11box({ ui }) {
  return (
    <div
      className={ui.className("report-4-530", "rc-card v11box")}
      data-chart={"trend"}
      style={{}}
      data-native-key="report-4-530"
      onClick={(event) => ui.activate("report-4-530", event)}
    >
      {ui.text("report-4-531", "\n  ")}
      <div
        className={ui.className("report-4-532", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-4-532"
        onClick={(event) => ui.fold("report-4-532", event)}
      >
        <div data-native-key="report-4-533">
          <h4 data-native-key="report-4-534" onClick={(event) => ui.fold("report-4-534", event)}>
            {ui.text("report-4-535", "Leads created and won, by month")}
            <span className={ui.className("report-4-536", "mk")} data-native-key="report-4-536">
              {ui.text("report-4-537", "2")}
            </span>
          </h4>
          <div className={ui.className("report-4-538", "sub")} data-native-key="report-4-538">
            {ui.text("report-4-539", "Won leads are the accent; leads created is the context line")}
          </div>
        </div>
        {ui.text("report-4-540", "\n    ")}
        <div className={ui.className("report-4-541", "rc-tools")} data-native-key="report-4-541">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-4-542", "on")}
            data-native-key="report-4-542"
            onClick={(event) => ui.activate("report-4-542", event)}
          >
            {ui.text("report-4-543", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-4-544"
            onClick={(event) => ui.activate("report-4-544", event)}
          >
            {ui.text("report-4-545", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-4-546"
            onClick={(event) => ui.activate("report-4-546", event)}
          >
            {ui.text("report-4-547", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-4-548", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-4-548"
          onClick={(event) => ui.activate("report-4-548", event)}
        ></button>
      </div>
      {ui.text("report-4-549", "\n  ")}
      <div className={ui.className("report-4-550", "rc-plot")} data-native-key="report-4-550">
        <div className={ui.className("report-4-551", "rc-legend")} data-native-key="report-4-551">
          <span data-native-key="report-4-552">
            <i
              style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
              data-native-key="report-4-553"
            ></i>
            {ui.text("report-4-554", "Leads created")}
          </span>
          <span data-native-key="report-4-555">
            <i
              style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
              data-native-key="report-4-556"
            ></i>
            {ui.text("report-4-557", "Won")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 236"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-4-558"
          onClick={(event) => ui.activate("report-4-558", event)}
        >
          {data.lineItem8.map((row) => renderLineItem8[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-4-597", "rc-table")} hidden={true} data-native-key="report-4-597">
        <table data-native-key="report-4-598">
          <thead data-native-key="report-4-599">
            <tr data-native-key="report-4-600" onClick={(event) => ui.activate("report-4-600", event)}>
              <th
                className={ui.className("report-4-601", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Month"}
                aria-sort={"none"}
                data-native-key="report-4-601"
                onClick={(event) => ui.activate("report-4-601", event)}
              >
                {ui.text("report-4-602", "Month")}
              </th>
              <th
                className={ui.className("report-4-603", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads created"}
                aria-sort={"none"}
                data-native-key="report-4-603"
                onClick={(event) => ui.activate("report-4-603", event)}
              >
                {ui.text("report-4-604", "Leads created")}
              </th>
              <th
                className={ui.className("report-4-605", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Won"}
                aria-sort={"none"}
                data-native-key="report-4-605"
                onClick={(event) => ui.activate("report-4-605", event)}
              >
                {ui.text("report-4-606", "Won")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-4-607">
            {ui.rows("report-4-607", <>{data.tableRow9.map((row) => renderTableRow9[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
