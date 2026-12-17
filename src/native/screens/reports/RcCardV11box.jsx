import { renderLineItem8, renderTableRow9 } from "./rows"
import data from "./data.json"

export default function RcCardV11box({ ui }) {
  return (
    <div
      className={ui.className("reports-533", "rc-card v11box")}
      data-chart={"trend"}
      style={{}}
      data-native-key="reports-533"
      onClick={(event) => ui.activate("reports-533", event)}
    >
      {ui.text("reports-534", "\n  ")}
      <div
        className={ui.className("reports-535", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-535"
        onClick={(event) => ui.fold("reports-535", event)}
      >
        <div data-native-key="reports-536">
          <h4 data-native-key="reports-537" onClick={(event) => ui.fold("reports-537", event)}>
            {ui.text("reports-538", "Leads created and won, by month")}
            <span className={ui.className("reports-539", "mk")} data-native-key="reports-539">
              {ui.text("reports-540", "2")}
            </span>
          </h4>
          <div className={ui.className("reports-541", "sub")} data-native-key="reports-541">
            {ui.text("reports-542", "Won leads are the accent; leads created is the context line")}
          </div>
        </div>
        {ui.text("reports-543", "\n    ")}
        <div className={ui.className("reports-544", "rc-tools")} data-native-key="reports-544">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-545", "on")}
            data-native-key="reports-545"
            onClick={(event) => ui.activate("reports-545", event)}
          >
            {ui.text("reports-546", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-547"
            onClick={(event) => ui.activate("reports-547", event)}
          >
            {ui.text("reports-548", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-549"
            onClick={(event) => ui.activate("reports-549", event)}
          >
            {ui.text("reports-550", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-551", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-551"
          onClick={(event) => ui.activate("reports-551", event)}
        ></button>
      </div>
      {ui.text("reports-552", "\n  ")}
      <div className={ui.className("reports-553", "rc-plot")} data-native-key="reports-553">
        <div className={ui.className("reports-554", "rc-legend")} data-native-key="reports-554">
          <span data-native-key="reports-555">
            <i
              style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
              data-native-key="reports-556"
            ></i>
            {ui.text("reports-557", "Leads created")}
          </span>
          <span data-native-key="reports-558">
            <i
              style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
              data-native-key="reports-559"
            ></i>
            {ui.text("reports-560", "Won")}
          </span>
        </div>
        <svg
          viewBox={"0 0 560 236"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-561"
          onClick={(event) => ui.activate("reports-561", event)}
        >
          {data.lineItem8.map((row) => renderLineItem8[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-600", "rc-table")} hidden={true} data-native-key="reports-600">
        <table data-native-key="reports-601">
          <thead data-native-key="reports-602">
            <tr data-native-key="reports-603" onClick={(event) => ui.activate("reports-603", event)}>
              <th
                className={ui.className("reports-604", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Month"}
                aria-sort={"none"}
                data-native-key="reports-604"
                onClick={(event) => ui.activate("reports-604", event)}
              >
                {ui.text("reports-605", "Month")}
              </th>
              <th
                className={ui.className("reports-606", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads created"}
                aria-sort={"none"}
                data-native-key="reports-606"
                onClick={(event) => ui.activate("reports-606", event)}
              >
                {ui.text("reports-607", "Leads created")}
              </th>
              <th
                className={ui.className("reports-608", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Won"}
                aria-sort={"none"}
                data-native-key="reports-608"
                onClick={(event) => ui.activate("reports-608", event)}
              >
                {ui.text("reports-609", "Won")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-610">
            {ui.rows("reports-610", <>{data.tableRow9.map((row) => renderTableRow9[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
