import { renderGItem14, renderTableRow15 } from "./rows"
import data from "./data.json"

export default function RcCardV11box4({ ui }) {
  return (
    <div
      className={ui.className("report-15-891", "rc-card v11box")}
      data-chart={"plant"}
      style={{}}
      data-native-key="report-15-891"
      onClick={(event) => ui.activate("report-15-891", event)}
    >
      {ui.text("report-15-892", "\n  ")}
      <div
        className={ui.className("report-15-893", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-15-893"
        onClick={(event) => ui.fold("report-15-893", event)}
      >
        <div data-native-key="report-15-894">
          <h4 data-native-key="report-15-895" onClick={(event) => ui.fold("report-15-895", event)}>
            {ui.text("report-15-896", "Leads by plant type")}
            <span className={ui.className("report-15-897", "mk")} data-native-key="report-15-897">
              {ui.text("report-15-898", "4")}
            </span>
          </h4>
          <div className={ui.className("report-15-899", "sub")} data-native-key="report-15-899">
            {ui.text("report-15-900", "From the plant-type master")}
          </div>
        </div>
        {ui.text("report-15-901", "\n    ")}
        <div className={ui.className("report-15-902", "rc-tools")} data-native-key="report-15-902">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-15-903", "on")}
            data-native-key="report-15-903"
            onClick={(event) => ui.activate("report-15-903", event)}
          >
            {ui.text("report-15-904", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-15-905"
            onClick={(event) => ui.activate("report-15-905", event)}
          >
            {ui.text("report-15-906", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-15-907"
            onClick={(event) => ui.activate("report-15-907", event)}
          >
            {ui.text("report-15-908", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-15-909", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-15-909"
          onClick={(event) => ui.activate("report-15-909", event)}
        ></button>
      </div>
      {ui.text("report-15-910", "\n  ")}
      <div className={ui.className("report-15-911", "rc-plot")} data-native-key="report-15-911">
        <svg
          viewBox={"0 0 560 276"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-15-912"
          onClick={(event) => ui.activate("report-15-912", event)}
        >
          {data.gItem14.map((row) => renderGItem14[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-15-976", "rc-table")} hidden={true} data-native-key="report-15-976">
        <table data-native-key="report-15-977">
          <thead data-native-key="report-15-978">
            <tr data-native-key="report-15-979" onClick={(event) => ui.activate("report-15-979", event)}>
              <th
                className={ui.className("report-15-980", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Plant type"}
                aria-sort={"none"}
                data-native-key="report-15-980"
                onClick={(event) => ui.activate("report-15-980", event)}
              >
                {ui.text("report-15-981", "Plant type")}
              </th>
              <th
                className={ui.className("report-15-982", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="report-15-982"
                onClick={(event) => ui.activate("report-15-982", event)}
              >
                {ui.text("report-15-983", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-15-984">
            {ui.rows("report-15-984", <>{data.tableRow15.map((row) => renderTableRow15[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
