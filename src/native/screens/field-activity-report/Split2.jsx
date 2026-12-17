import DivBlock2 from "./DivBlock2"
import { renderHeaderCell15, renderTableRow16 } from "./rows"
import data from "./data.json"

export default function Split2({ ui }) {
  return (
    <div className={ui.className("field-activity-report-1446", "split")} data-native-key="field-activity-report-1446">
      {ui.text("field-activity-report-1447", "\n      ")}
      <section
        className={ui.className("field-activity-report-1448", "card v11box")}
        style={{ flex: "999 1 640px", minWidth: "0" }}
        data-native-key="field-activity-report-1448"
      >
        <div
          className={ui.className("field-activity-report-1449", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-report-1449"
        >
          <h2
            data-native-key="field-activity-report-1450"
            onClick={(event) => ui.fold("field-activity-report-1450", event)}
          >
            {ui.text("field-activity-report-1451", "Visit log · every customer stop")}
          </h2>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }} data-native-key="field-activity-report-1452">
            {ui.text("field-activity-report-1453", "10 visits · sorted by arrival")}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-report-1454", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-report-1454"
            onClick={(event) => ui.activate("field-activity-report-1454", event)}
          ></button>
        </div>
        {ui.text("field-activity-report-1455", "\n        ")}
        <div
          className={ui.className("field-activity-report-1456", "scroll")}
          data-native-key="field-activity-report-1456"
        >
          <table style={{ minWidth: "760px" }} data-native-key="field-activity-report-1457">
            <thead data-native-key="field-activity-report-1458">
              <tr
                data-native-key="field-activity-report-1459"
                onClick={(event) => ui.activate("field-activity-report-1459", event)}
              >
                {data.headerCell15.map((row) => renderHeaderCell15[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="field-activity-report-1472">
              {ui.rows(
                "field-activity-report-1472",
                <>{data.tableRow16.map((row) => renderTableRow16[row[0]](ui, row))}</>,
              )}
            </tbody>
          </table>
        </div>
      </section>
      {ui.text("field-activity-report-1603", "\n      ")}
      <DivBlock2 ui={ui} />
      {ui.text("field-activity-report-1676", "\n    ")}
    </div>
  )
}
