import { renderGItem10, renderTableRow11 } from "./rows"
import data from "./data.json"

export default function RcCardV11box2({ ui }) {
  return (
    <div
      className={ui.className("report-14-651", "rc-card v11box")}
      data-chart={"funnel"}
      style={{}}
      data-native-key="report-14-651"
      onClick={(event) => ui.activate("report-14-651", event)}
    >
      {ui.text("report-14-652", "\n  ")}
      <div
        className={ui.className("report-14-653", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="report-14-653"
        onClick={(event) => ui.fold("report-14-653", event)}
      >
        <div data-native-key="report-14-654">
          <h4 data-native-key="report-14-655" onClick={(event) => ui.fold("report-14-655", event)}>
            {ui.text("report-14-656", "Pipeline funnel")}
            <span className={ui.className("report-14-657", "mk")} data-native-key="report-14-657">
              {ui.text("report-14-658", "3")}
            </span>
          </h4>
          <div className={ui.className("report-14-659", "sub")} data-native-key="report-14-659">
            {ui.text("report-14-660", "Leads that reached each stage, and the drop from the stage before")}
          </div>
        </div>
        {ui.text("report-14-661", "\n    ")}
        <div className={ui.className("report-14-662", "rc-tools")} data-native-key="report-14-662">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("report-14-663", "on")}
            data-native-key="report-14-663"
            onClick={(event) => ui.activate("report-14-663", event)}
          >
            {ui.text("report-14-664", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="report-14-665"
            onClick={(event) => ui.activate("report-14-665", event)}
          >
            {ui.text("report-14-666", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="report-14-667"
            onClick={(event) => ui.activate("report-14-667", event)}
          >
            {ui.text("report-14-668", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("report-14-669", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="report-14-669"
          onClick={(event) => ui.activate("report-14-669", event)}
        ></button>
      </div>
      {ui.text("report-14-670", "\n  ")}
      <div className={ui.className("report-14-671", "rc-plot")} data-native-key="report-14-671">
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="report-14-672"
          onClick={(event) => ui.activate("report-14-672", event)}
        >
          {data.gItem10.map((row) => renderGItem10[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("report-14-725", "rc-table")} hidden={true} data-native-key="report-14-725">
        <table data-native-key="report-14-726">
          <thead data-native-key="report-14-727">
            <tr data-native-key="report-14-728" onClick={(event) => ui.activate("report-14-728", event)}>
              <th
                className={ui.className("report-14-729", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Stage reached"}
                aria-sort={"none"}
                data-native-key="report-14-729"
                onClick={(event) => ui.activate("report-14-729", event)}
              >
                {ui.text("report-14-730", "Stage reached")}
              </th>
              <th
                className={ui.className("report-14-731", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="report-14-731"
                onClick={(event) => ui.activate("report-14-731", event)}
              >
                {ui.text("report-14-732", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="report-14-733">
            {ui.rows("report-14-733", <>{data.tableRow11.map((row) => renderTableRow11[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
