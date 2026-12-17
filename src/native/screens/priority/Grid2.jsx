import Stack from "./Stack"
import { renderTableRow3 } from "./rows"
import data from "./data.json"

export default function Grid2({ ui }) {
  return (
    <div
      className={ui.className("priority-192", "grid2")}
      style={{ alignItems: "start" }}
      data-native-key="priority-192"
    >
      {ui.text("priority-193", "\n    ")}
      <div className={ui.className("priority-194", "card v11box")} data-native-key="priority-194">
        <h3
          className={ui.className("priority-195", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="priority-195"
          onClick={(event) => ui.fold("priority-195", event)}
        >
          {ui.text("priority-196", "Score rubric ")}
          <small data-native-key="priority-197">{ui.text("priority-198", "100 points")}</small>
          <span className={ui.className("priority-199", "mk")} data-native-key="priority-199">
            {ui.text("priority-200", "2")}
          </span>
          <button
            type={"button"}
            className={ui.className("priority-201", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="priority-201"
            onClick={(event) => ui.activate("priority-201", event)}
          ></button>
        </h3>
        {ui.text("priority-202", "\n      ")}
        <div
          className={ui.className("priority-203", "tablewrap")}
          style={{ border: "0" }}
          data-native-key="priority-203"
        >
          <table
            className={ui.className("priority-204", "rubric")}
            style={{ minWidth: "0" }}
            data-native-key="priority-204"
          >
            <thead data-native-key="priority-206">
              <tr data-native-key="priority-207" onClick={(event) => ui.activate("priority-207", event)}>
                <th
                  className={ui.className("priority-208", "gs-h")}
                  tabIndex={"0"}
                  title={"Sort by Factor"}
                  aria-sort={"none"}
                  data-native-key="priority-208"
                  onClick={(event) => ui.activate("priority-208", event)}
                >
                  {ui.text("priority-209", "Factor")}
                </th>
                <th
                  className={ui.className("priority-210", "r gs-h")}
                  tabIndex={"0"}
                  title={"Sort by Max"}
                  aria-sort={"none"}
                  data-native-key="priority-210"
                  onClick={(event) => ui.activate("priority-210", event)}
                >
                  {ui.text("priority-211", "Max")}
                </th>
                <th
                  className={ui.className("priority-212", "gs-h")}
                  tabIndex={"0"}
                  title={"Sort by Rule"}
                  aria-sort={"none"}
                  data-native-key="priority-212"
                  onClick={(event) => ui.activate("priority-212", event)}
                >
                  {ui.text("priority-213", "Rule")}
                </th>
              </tr>
            </thead>
            <tbody data-native-key="priority-214">
              {ui.rows("priority-214", <>{data.tableRow3.map((row) => renderTableRow3[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        {ui.text("priority-256", "\n      ")}
        <div
          className={ui.className("priority-257", "note")}
          style={{ marginTop: "8px" }}
          data-native-key="priority-257"
        >
          {ui.text(
            "priority-258",
            "Thresholds and points are editable here by Admin; every lead is re-scored on save. ",
          )}
          <b data-native-key="priority-259">{ui.text("priority-260", "Retail Business")}</b>
          {ui.text("priority-261", " and ")}
          <b data-native-key="priority-262">{ui.text("priority-263", "SAAS / TEaaS")}</b>
          {ui.text("priority-264", " leads are scored by the cards below.")}
        </div>
        {ui.text("priority-265", "\n    ")}
      </div>
      {ui.text("priority-266", "\n    ")}
      <Stack ui={ui} />
      {ui.text("priority-851", "\n  ")}
    </div>
  )
}
