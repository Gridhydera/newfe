import { renderGItem10, renderTableRow11 } from "./rows"
import data from "./data.json"

export default function RcCardV11box2({ ui }) {
  return (
    <div
      className={ui.className("reports-654", "rc-card v11box")}
      data-chart={"funnel"}
      style={{}}
      data-native-key="reports-654"
      onClick={(event) => ui.activate("reports-654", event)}
    >
      {ui.text("reports-655", "\n  ")}
      <div
        className={ui.className("reports-656", "rc-h v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="reports-656"
        onClick={(event) => ui.fold("reports-656", event)}
      >
        <div data-native-key="reports-657">
          <h4 data-native-key="reports-658" onClick={(event) => ui.fold("reports-658", event)}>
            {ui.text("reports-659", "Pipeline funnel")}
            <span className={ui.className("reports-660", "mk")} data-native-key="reports-660">
              {ui.text("reports-661", "3")}
            </span>
          </h4>
          <div className={ui.className("reports-662", "sub")} data-native-key="reports-662">
            {ui.text("reports-663", "Leads that reached each stage, and the drop from the stage before")}
          </div>
        </div>
        {ui.text("reports-664", "\n    ")}
        <div className={ui.className("reports-665", "rc-tools")} data-native-key="reports-665">
          <button
            type={"button"}
            data-view={"chart"}
            className={ui.className("reports-666", "on")}
            data-native-key="reports-666"
            onClick={(event) => ui.activate("reports-666", event)}
          >
            {ui.text("reports-667", "Chart")}
          </button>
          <button
            type={"button"}
            data-view={"table"}
            data-native-key="reports-668"
            onClick={(event) => ui.activate("reports-668", event)}
          >
            {ui.text("reports-669", "Table")}
          </button>
          <button
            type={"button"}
            data-csv={""}
            title={"Download this chart's data as CSV"}
            data-native-key="reports-670"
            onClick={(event) => ui.activate("reports-670", event)}
          >
            {ui.text("reports-671", "CSV")}
          </button>
        </div>
        <button
          type={"button"}
          className={ui.className("reports-672", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="reports-672"
          onClick={(event) => ui.activate("reports-672", event)}
        ></button>
      </div>
      {ui.text("reports-673", "\n  ")}
      <div className={ui.className("reports-674", "rc-plot")} data-native-key="reports-674">
        <svg
          viewBox={"0 0 560 186"}
          width={"100%"}
          role={"img"}
          style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
          data-native-key="reports-675"
          onClick={(event) => ui.activate("reports-675", event)}
        >
          {data.gItem10.map((row) => renderGItem10[row[0]](ui, row))}
        </svg>
      </div>
      <div className={ui.className("reports-728", "rc-table")} hidden={true} data-native-key="reports-728">
        <table data-native-key="reports-729">
          <thead data-native-key="reports-730">
            <tr data-native-key="reports-731" onClick={(event) => ui.activate("reports-731", event)}>
              <th
                className={ui.className("reports-732", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Stage reached"}
                aria-sort={"none"}
                data-native-key="reports-732"
                onClick={(event) => ui.activate("reports-732", event)}
              >
                {ui.text("reports-733", "Stage reached")}
              </th>
              <th
                className={ui.className("reports-734", "gs-h")}
                tabIndex={"0"}
                title={"Sort by Leads"}
                aria-sort={"none"}
                data-native-key="reports-734"
                onClick={(event) => ui.activate("reports-734", event)}
              >
                {ui.text("reports-735", "Leads")}
              </th>
            </tr>
          </thead>
          <tbody data-native-key="reports-736">
            {ui.rows("reports-736", <>{data.tableRow11.map((row) => renderTableRow11[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
