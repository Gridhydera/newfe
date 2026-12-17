import DivBlock2 from "./DivBlock2"
import { renderHeaderCell16, renderTableRow17 } from "./rows"
import data from "./data.json"

export default function Split2({ ui }) {
  return (
    <div className={ui.className("field-activity-perf-1446", "split")} data-native-key="field-activity-perf-1446">
      {ui.text("field-activity-perf-1447", "\n      ")}
      <section
        className={ui.className("field-activity-perf-1448", "card v11box")}
        style={{ flex: "999 1 640px", minWidth: "0" }}
        data-native-key="field-activity-perf-1448"
      >
        <div
          className={ui.className("field-activity-perf-1449", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-perf-1449"
        >
          <h2
            data-native-key="field-activity-perf-1450"
            onClick={(event) => ui.fold("field-activity-perf-1450", event)}
          >
            {ui.text("field-activity-perf-1451", "Visit log · every customer stop")}
          </h2>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }} data-native-key="field-activity-perf-1452">
            {ui.text("field-activity-perf-1453", "10 visits · sorted by arrival")}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-perf-1454", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-perf-1454"
            onClick={(event) => ui.activate("field-activity-perf-1454", event)}
          ></button>
        </div>
        {ui.text("field-activity-perf-1455", "\n        ")}
        <div className={ui.className("field-activity-perf-1456", "scroll")} data-native-key="field-activity-perf-1456">
          <table style={{ minWidth: "760px" }} data-native-key="field-activity-perf-1457">
            <thead data-native-key="field-activity-perf-1458">
              <tr
                data-native-key="field-activity-perf-1459"
                onClick={(event) => ui.activate("field-activity-perf-1459", event)}
              >
                {data.headerCell16.map((row) => renderHeaderCell16[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="field-activity-perf-1472">
              {ui.rows(
                "field-activity-perf-1472",
                <>{data.tableRow17.map((row) => renderTableRow17[row[0]](ui, row))}</>,
              )}
            </tbody>
          </table>
        </div>
      </section>
      {ui.text("field-activity-perf-1603", "\n      ")}
      <DivBlock2 ui={ui} />
      {ui.text("field-activity-perf-1676", "\n    ")}
    </div>
  )
}
