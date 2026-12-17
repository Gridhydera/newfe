import { renderGItem10, renderTableRow11 } from "./rows"
import data from "./data.json"

export default function RcCardV11box2({ ui }) {
  return (
    <div
      className={ui.className("report-12-651", "rc-card v11box")}
      data-chart={"funnel"}
      style={{}}
      data-native-key="report-12-651"
      onClick={(event) => ui.activate("report-12-651", event)}
    >
      {ui.text("report-12-652", "\n  ")}
      <div
        className={ui.className("report-12-653", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-12-653"
        onClick={(event) => ui.fold("report-12-653", event)}
      >
        <div data-native-key="report-12-654">
          <h4 data-native-key="report-12-655" onClick={(event) => ui.fold("report-12-655", event)}>
            {ui.text("report-12-656", "Pipeline funnel")}
            <span className={ui.className("report-12-657", "mk")} data-native-key="report-12-657">
              {ui.text("report-12-658", "3")}
            </span>
          </h4>
          <div className={ui.className("report-12-659", "sub")} data-native-key="report-12-659">
            {ui.text("report-12-660", "Leads that reached each stage, and the drop from the stage before")}
          </div>
        </div>
        {ui.text("report-12-661", "\n    ")}
        <div className={ui.className("report-12-662", "rc-tools")} data-native-key="report-12-662">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-12-663", "on")}
            data-native-key="report-12-663"
            onClick={(event) => ui.activate("report-12-663", event)}
          >
            {ui.text("report-12-664", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-12-665"
            onClick={(event) => ui.activate("report-12-665", event)}
          >
            {ui.text("report-12-666", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-12-667"
            onClick={(event) => ui.activate("report-12-667", event)}
          >
            {ui.text("report-12-668", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-12-669", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-12-669"
          onClick={(event) => ui.activate("report-12-669", event)}
        ></button>
      </div>
      {ui.text("report-12-670", "\n  ")}
      <div className={ui.className("report-12-671", "rc-plot")} data-native-key="report-12-671">
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-12-672"
          onClick={(event) => ui.activate("report-12-672", event)}
        >
          {data.gItem10.map((row) => renderGItem10[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-12-725", "rc-table")} hidden={true} data-native-key="report-12-725">
        <table data-native-key="report-12-726">
          <thead data-native-key="report-12-727">
            <tr data-native-key="report-12-728" onClick={(event) => ui.activate("report-12-728", event)}>
              <th
                className={ui.className("report-12-729", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Stage reached"}
                aria-sort={"none"}
                data-native-key="report-12-729"
                onClick={(event) => ui.activate("report-12-729", event)}
              >
                {ui.text("report-12-730", "Stage reached")}
              </th>
              <th
                className={ui.className("report-12-731", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="report-12-731"
                onClick={(event) => ui.activate("report-12-731", event)}
              >
                {ui.text("report-12-732", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-12-733">
            {ui.rows("report-12-733", <>{data.tableRow11.map((row) => renderTableRow11[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
