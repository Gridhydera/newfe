import Split2 from "./Split2"
import { renderHeaderCell14, renderTableRow15 } from "./rows"
import data from "./data.json"

export default function Content3({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-1250", "content")}
      id={"repBody"}
      data-native-key="field-activity-checkins-1250"
    >
      {ui.text("field-activity-checkins-1251", "\n    ")}
      <section
        className={ui.className("field-activity-checkins-1252", "card v11box")}
        data-native-key="field-activity-checkins-1252"
      >
        <div
          className={ui.className("field-activity-checkins-1253", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-checkins-1253"
        >
          <h2
            data-native-key="field-activity-checkins-1254"
            onClick={(event) => ui.fold("field-activity-checkins-1254", event)}
          >
            {ui.text("field-activity-checkins-1255", "Summary by person")}
          </h2>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }} data-native-key="field-activity-checkins-1256">
            {ui.text(
              "field-activity-checkins-1257",
              "Travel time = moving between stops · Time at customers = inside a customer's 200 m radius",
            )}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-checkins-1258", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-checkins-1258"
            onClick={(event) => ui.activate("field-activity-checkins-1258", event)}
          ></button>
        </div>
        {ui.text("field-activity-checkins-1259", "\n      ")}
        <div
          className={ui.className("field-activity-checkins-1260", "scroll")}
          data-native-key="field-activity-checkins-1260"
        >
          <table style={{ minWidth: "940px" }} data-native-key="field-activity-checkins-1261">
            <thead data-native-key="field-activity-checkins-1262">
              <tr
                data-native-key="field-activity-checkins-1263"
                onClick={(event) => ui.activate("field-activity-checkins-1263", event)}
              >
                {data.headerCell14.map((row) => renderHeaderCell14[row[0]](ui, row))}
              </tr>
            </thead>
            {ui.text("field-activity-checkins-1282", "\n      ")}
            <tbody data-native-key="field-activity-checkins-1283">
              {ui.rows(
                "field-activity-checkins-1283",
                <>{data.tableRow15.map((row) => renderTableRow15[row[0]](ui, row))}</>,
              )}
            </tbody>
          </table>
        </div>
      </section>
      {ui.text("field-activity-checkins-1445", "\n    ")}
      <Split2 ui={ui} />
    </div>
  )
}
