import Split2 from "./Split2"
import { renderHeaderCell13, renderTableRow14 } from "./rows"
import data from "./data.json"

export default function Content3({ ui }) {
  const weeklyOff = ui.fieldDayReportWeeklyOff
  return (
    <div
      className={ui.className("field-activity-report-1250", "content")}
      id={"repBody"}
      data-native-key="field-activity-report-1250"
    >
      {weeklyOff && (
        <section className="card">
          <div className="empty">
            <b>Weekly off · {weeklyOff.label}</b>
            No regular duty scheduled for this date. Any ad-hoc check-ins or visits logged on this day still appear below.
          </div>
        </section>
      )}
      {ui.text("field-activity-report-1251", "\n    ")}
      <section
        className={ui.className("field-activity-report-1252", "card v11box")}
        data-native-key="field-activity-report-1252"
      >
        <div
          className={ui.className("field-activity-report-1253", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-report-1253"
        >
          <h2
            data-native-key="field-activity-report-1254"
            onClick={(event) => ui.fold("field-activity-report-1254", event)}
          >
            {ui.text("field-activity-report-1255", "Summary by person")}
          </h2>
          <span style={{ fontSize: "11.5px", color: "var(--muted)" }} data-native-key="field-activity-report-1256">
            {ui.text(
              "field-activity-report-1257",
              "Travel time = moving between stops · Time at customers = inside a customer's 200 m radius",
            )}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-report-1258", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-report-1258"
            onClick={(event) => ui.activate("field-activity-report-1258", event)}
          ></button>
        </div>
        {ui.text("field-activity-report-1259", "\n      ")}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", padding: "10px 14px", borderBottom: "1px solid var(--border)", alignItems: "center" }}>
          <input
            type="search"
            placeholder="Search employee or customer…"
            aria-label="Search report"
            value={ui.value("field-activity-report-1757", "")}
            onChange={(e) => ui.change("field-activity-report-1757", e.target.value, e)}
            style={{ height: "32px", padding: "0 10px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "12px" }}
          />
          <select
            aria-label="Filter by employee"
            value={ui.value("field-activity-report-report-employee", "")}
            onChange={(e) => ui.change("field-activity-report-report-employee", e.target.value, e)}
            style={{ height: "32px", padding: "0 8px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "12px", background: "#fff" }}
          >
            <option value="">All employees</option>
            {(ui.fieldActivityFilterOptions?.employees || []).map((emp) => (
              <option key={emp.employeeId} value={emp.employeeId}>{emp.name}</option>
            ))}
          </select>
          <select
            aria-label="Filter by office"
            value={ui.value("field-activity-report-1761", "")}
            onChange={(e) => ui.change("field-activity-report-1761", e.target.value, e)}
            style={{ height: "32px", padding: "0 8px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "12px", background: "#fff" }}
          >
            <option value="">All offices</option>
            {(ui.fieldActivityFilterOptions?.offices || []).map((o) => (
              <option key={o.id} value={o.id}>{o.name || o.code || o.id}</option>
            ))}
          </select>
          <select
            aria-label="Filter by manager"
            value={ui.value("field-activity-report-1773", "")}
            onChange={(e) => ui.change("field-activity-report-1773", e.target.value, e)}
            style={{ height: "32px", padding: "0 8px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "12px", background: "#fff" }}
          >
            <option value="">All managers</option>
            {(ui.fieldActivityFilterOptions?.managers || []).map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
          <button
            type="button"
            className="btn sm"
            onClick={() => ui.refreshFieldActivity?.()}
          >
            Refresh
          </button>
        </div>
        <div
          className={ui.className("field-activity-report-1260", "scroll")}
          data-native-key="field-activity-report-1260"
        >
          <table style={{ minWidth: "940px" }} data-native-key="field-activity-report-1261">
            <thead data-native-key="field-activity-report-1262">
              <tr
                data-native-key="field-activity-report-1263"
                onClick={(event) => ui.activate("field-activity-report-1263", event)}
              >
                {data.headerCell13.map((row) => renderHeaderCell13[row[0]](ui, row))}
              </tr>
            </thead>
            {ui.text("field-activity-report-1282", "\n      ")}
            <tbody data-native-key="field-activity-report-1283">
              {ui.rows(
                "field-activity-report-1283",
                <>{data.tableRow14.map((row) => renderTableRow14[row[0]](ui, row))}</>,
              )}
            </tbody>
          </table>
        </div>
      </section>
      {ui.text("field-activity-report-1445", "\n    ")}
      <Split2 ui={ui} />
    </div>
  )
}
