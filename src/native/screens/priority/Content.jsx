import Grid2 from "./Grid2"
import Grid23 from "./Grid23"
import { renderHeaderCell10, renderTableRow11 } from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div className={ui.className("priority-170", "content")} data-native-key="priority-170">
      {ui.text("priority-171", "\n  ")}
      <div className={ui.className("priority-172", "tiers")} data-native-key="priority-172">
        {ui.text("priority-173", "\n    ")}
        <div className={ui.className("priority-174", "tier hot")} data-native-key="priority-174">
          <b data-native-key="priority-175">{ui.text("priority-176", "High · score ≥ 70")}</b>
          {ui.text("priority-177", "Work daily. Site survey or proposal within the week.")}
          <span className={ui.className("priority-178", "mk")} data-native-key="priority-178">
            {ui.text("priority-179", "1")}
          </span>
        </div>
        {ui.text("priority-180", "\n    ")}
        <div className={ui.className("priority-181", "tier warm")} data-native-key="priority-181">
          <b data-native-key="priority-182">{ui.text("priority-183", "Medium · 45–69")}</b>
          {ui.text("priority-184", "Weekly cadence; qualify consumption and decision-maker.")}
        </div>
        {ui.text("priority-185", "\n    ")}
        <div className={ui.className("priority-186", "tier cold")} data-native-key="priority-186">
          <b data-native-key="priority-187">{ui.text("priority-188", "Low · < 45")}</b>
          {ui.text("priority-189", "Nurture monthly or park On Hold.")}
        </div>
        {ui.text("priority-190", "\n  ")}
      </div>
      {ui.text("priority-191", "\n  ")}
      <Grid2 ui={ui} />
      <Grid23 ui={ui} />
      <div
        className={ui.className("priority-1002", "card v7pb v11box")}
        style={{ marginTop: "16px" }}
        data-native-key="priority-1002"
      >
        <h3
          className={ui.className("priority-1003", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="priority-1003"
          onClick={(event) => ui.fold("priority-1003", event)}
        >
          {ui.text("priority-1004", "Price basis history ")}
          <small data-native-key="priority-1005">{ui.text("priority-1006", "7 records · used by every report")}</small>
          <button
            type={"button"}
            className={ui.className("priority-1007", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="priority-1007"
            onClick={(event) => ui.activate("priority-1007", event)}
          ></button>
        </h3>
        <div
          className={ui.className("priority-1008", "note")}
          style={{ margin: "0 0 10px" }}
          data-native-key="priority-1008"
        >
          {ui.text(
            "priority-1009",
            "A record is kept on the 1st of every month and whenever an admin changes a price. Each record applies ",
          )}
          <b data-native-key="priority-1010">{ui.text("priority-1011", "from")}</b>
          {ui.text("priority-1012", " its start date ")}
          <b data-native-key="priority-1013">{ui.text("priority-1014", "until")}</b>
          {ui.text(
            "priority-1015",
            " the date you set — or, if none, until the next record starts. Estimates, scores and every report use the record in force on that date. Next monthly record: ",
          )}
          <b data-native-key="priority-1016">{ui.text("priority-1017", "01-Jan-2027")}</b>
          {ui.text("priority-1018", ".")}
        </div>
        <div className={ui.className("priority-1019", "tablewrap")} data-native-key="priority-1019">
          <table className={ui.className("priority-1020", "v7pbt")} data-native-key="priority-1020">
            <thead data-native-key="priority-1021">
              <tr data-native-key="priority-1022" onClick={(event) => ui.activate("priority-1022", event)}>
                {data.headerCell10.map((row) => renderHeaderCell10[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="priority-1048">
              {ui.rows("priority-1048", <>{data.tableRow11.map((row) => renderTableRow11[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <div
          className={ui.className("priority-1304", "toolbar")}
          style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}
          data-native-key="priority-1304"
        >
          <button
            type={"button"}
            className={ui.className("priority-1305", "btn v7pbm")}
            data-native-key="priority-1305"
            onClick={(event) => ui.activate("priority-1305", event)}
          >
            {ui.text("priority-1306", "+ New record (choose dates)")}
          </button>
          <button
            type={"button"}
            className={ui.className("priority-1307", "btn v7pbc")}
            data-native-key="priority-1307"
            onClick={(event) => ui.activate("priority-1307", event)}
          >
            {ui.text("priority-1308", "Download history (CSV)")}
          </button>
          <span
            className={ui.className("priority-1309", "muted")}
            style={{ fontSize: "12px", alignSelf: "center" }}
            data-native-key="priority-1309"
          >
            {ui.text("priority-1310", "Changing a price above and pressing ")}
            <b data-native-key="priority-1311">{ui.text("priority-1312", "Save parameters")}</b>
            {ui.text("priority-1313", " also adds a record, from today.")}
          </span>
        </div>
        {ui.priorityNewRecord?.active ? (
          <div className="toolbar" style={{ marginTop: "10px", gap: "8px", flexWrap: "wrap", alignItems: "flex-end" }}>
            <div className="field" style={{ maxWidth: "160px" }}>
              <label>Effective from</label>
              <input
                type="date"
                className="input mono"
                value={ui.priorityNewRecord.effectiveFrom || ""}
                onChange={(e) => ui.updatePriorityNewRecord?.({ effectiveFrom: e.target.value })}
              />
            </div>
            <div className="field" style={{ maxWidth: "160px" }}>
              <label>Effective until (optional)</label>
              <input
                type="date"
                className="input mono"
                value={ui.priorityNewRecord.effectiveUntil || ""}
                onChange={(e) => ui.updatePriorityNewRecord?.({ effectiveUntil: e.target.value })}
              />
            </div>
            <div className="field" style={{ maxWidth: "140px" }}>
              <label>Price month</label>
              <input
                type="text"
                className="input mono"
                placeholder="e.g. Jan-2027"
                value={ui.priorityNewRecord.priceMonth || ""}
                onChange={(e) => ui.updatePriorityNewRecord?.({ priceMonth: e.target.value })}
              />
            </div>
            <button type="button" className="btn primary sm" onClick={() => ui.savePriority?.()}>Save new record</button>
            <button type="button" className="btn sm" onClick={() => ui.cancelPriorityNewRecord?.()}>Cancel</button>
          </div>
        ) : null}
      </div>
      {ui.text("priority-1314", "\n")}
    </div>
  )
}
