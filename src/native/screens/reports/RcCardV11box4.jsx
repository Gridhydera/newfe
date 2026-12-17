import { renderGItem14, renderTableRow15 } from "./rows"
import data from "./data.json"

export default function RcCardV11box4({ ui }) {
  return (
    <div
      className={ui.className("reports-894", "rc-card v11box")}
      data-chart={"plant"}
      style={{}}
      data-native-key="reports-894"
      onClick={(event) => ui.activate("reports-894", event)}
    >
      {ui.text("reports-895", "\n  ")}
      <div
        className={ui.className("reports-896", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-896"
        onClick={(event) => ui.fold("reports-896", event)}
      >
        <div data-native-key="reports-897">
          <h4 data-native-key="reports-898" onClick={(event) => ui.fold("reports-898", event)}>
            {ui.text("reports-899", "Leads by plant type")}
            <span className={ui.className("reports-900", "mk")} data-native-key="reports-900">
              {ui.text("reports-901", "4")}
            </span>
          </h4>
          <div className={ui.className("reports-902", "sub")} data-native-key="reports-902">
            {ui.text("reports-903", "From the plant-type master")}
          </div>
        </div>
        {ui.text("reports-904", "\n    ")}
        <div className={ui.className("reports-905", "rc-tools")} data-native-key="reports-905">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-906", "on")}
            data-native-key="reports-906"
            onClick={(event) => ui.activate("reports-906", event)}
          >
            {ui.text("reports-907", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-908"
            onClick={(event) => ui.activate("reports-908", event)}
          >
            {ui.text("reports-909", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-910"
            onClick={(event) => ui.activate("reports-910", event)}
          >
            {ui.text("reports-911", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-912", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-912"
          onClick={(event) => ui.activate("reports-912", event)}
        ></button>
      </div>
      {ui.text("reports-913", "\n  ")}
      <div className={ui.className("reports-914", "rc-plot")} data-native-key="reports-914">
        <svg
          viewBox={"0 0 560 276"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-915"
          onClick={(event) => ui.activate("reports-915", event)}
        >
          {data.gItem14.map((row) => renderGItem14[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-979", "rc-table")} hidden={true} data-native-key="reports-979">
        <table data-native-key="reports-980">
          <thead data-native-key="reports-981">
            <tr data-native-key="reports-982" onClick={(event) => ui.activate("reports-982", event)}>
              <th
                className={ui.className("reports-983", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Plant type"}
                aria-sort={"none"}
                data-native-key="reports-983"
                onClick={(event) => ui.activate("reports-983", event)}
              >
                {ui.text("reports-984", "Plant type")}
              </th>
              <th
                className={ui.className("reports-985", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="reports-985"
                onClick={(event) => ui.activate("reports-985", event)}
              >
                {ui.text("reports-986", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-987">
            {ui.rows("reports-987", <>{data.tableRow15.map((row) => renderTableRow15[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
