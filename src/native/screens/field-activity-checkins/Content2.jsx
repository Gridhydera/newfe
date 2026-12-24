import Two from "./Two"

export default function Content2({ ui }) {
  const model = ui.fieldCheckinsModel || { counts: {}, alerts: [] }
  const counts = model.counts || {}
  const loading = ui.fieldActivityLiveMapProps?.loading
  const error = ui.fieldActivityLiveMapProps?.error
  const chip = ui.fieldCheckinsChip || "all"

  const kpis = [
    { key: "all", value: loading ? "…" : `${counts.checkedIn ?? 0} / ${counts.total ?? 0}`, label: "Checked in today", sub: "of permitted staff" },
    { key: "late", value: loading ? "…" : String(counts.late ?? 0), label: "Late check-in", sub: "after reporting grace", color: "var(--amber)" },
    { key: "not_in", value: loading ? "…" : String(counts.notCheckedIn ?? 0), label: "Not checked in", sub: "pending or absent", color: "var(--red)" },
    { key: "all", value: loading ? "…" : String(counts.leave ?? 0), label: "On leave", sub: "approved leave", color: "var(--grey)" },
    { key: "field", value: loading ? "…" : String(counts.activeVisits ?? 0), label: "Active field visits", sub: "currently on site", color: "var(--primary)" },
  ]

  const chips = [
    { id: "all", label: "Everyone", count: counts.total ?? 0 },
    { id: "checked", label: "Checked in", count: counts.checkedIn ?? 0 },
    { id: "late", label: "Late", count: counts.late ?? 0 },
    { id: "not_in", label: "Not in", count: counts.notCheckedIn ?? 0 },
    { id: "field", label: "Field staff", count: counts.fieldStaff ?? 0 },
  ]

  return (
    <div
      className={ui.className("field-activity-checkins-891", "content")}
      data-native-key="field-activity-checkins-891"
    >
      <section
        className={ui.className("field-activity-checkins-893", "kpis")}
        id={"ciKpis"}
        aria-label={"Attendance today"}
        data-native-key="field-activity-checkins-893"
      >
        {kpis.map((item, idx) => (
          <button
            key={`${item.key}-${idx}`}
            className="kpi"
            type="button"
            onClick={() => ui.setFieldCheckinsChip?.(item.key)}
          >
            <div className="v" style={item.color ? { color: item.color } : undefined}>{item.value}</div>
            <div className="l">{item.label}</div>
            <div className="s">{item.sub}</div>
          </button>
        ))}
      </section>

      {error && (
        <div role="alert" style={{ padding: "10px 14px", borderRadius: "10px", background: "#FEF2F2", color: "#991B1B", border: "1px solid #FECACA", fontSize: "13px" }}>
          {error}
        </div>
      )}

      {ui.fieldActionNotice && (
        <div role="status" style={{ padding: "10px 14px", borderRadius: "10px", background: "#F0FDF4", color: "#166534", border: "1px solid #BBF7D0", fontSize: "13px" }}>
          {ui.fieldActionNotice}
        </div>
      )}

      <section
        className={ui.className("field-activity-checkins-942", "alerts")}
        id={"ciAlerts"}
        aria-label={"Attendance alerts"}
        data-native-key="field-activity-checkins-942"
      >
        <div className="ttl">Attendance alerts</div>
        {(model.alerts || []).length === 0 ? (
          <span className="ab" style={{ cursor: "default" }}>{loading ? "Loading attendance…" : "No attendance alerts for the selected date."}</span>
        ) : (
          model.alerts.map((alert) => (
            <span key={`${alert.employeeId}-${alert.kind}`} className="ab" style={{ cursor: "default" }}>
              {alert.text}
            </span>
          ))
        )}
      </section>

      <div
        className={ui.className("field-activity-checkins-958", "filters")}
        style={{ justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}
        data-native-key="field-activity-checkins-958"
      >
        <div
          className={ui.className("field-activity-checkins-960", "filters")}
          id={"ciFilters"}
          data-native-key="field-activity-checkins-960"
        >
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              className={chip === c.id ? "chip on" : "chip"}
              aria-pressed={chip === c.id ? "true" : "false"}
              onClick={() => ui.setFieldCheckinsChip?.(c.id)}
            >
              {c.label} <span className="cnt">{c.count}</span>
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          <select
            aria-label="Filter by office"
            value={ui.value("field-activity-1761", "")}
            onChange={(e) => ui.change("field-activity-1761", e.target.value, e)}
            style={{ height: "34px", padding: "0 8px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "12px", background: "#fff" }}
          >
            <option value="">All offices</option>
            {(ui.fieldActivityFilterOptions?.offices || []).map((o) => (
              <option key={o.id} value={o.id}>{o.name || o.code || o.id}</option>
            ))}
          </select>
          <select
            aria-label="Filter by manager"
            value={ui.value("field-activity-1773", "")}
            onChange={(e) => ui.change("field-activity-1773", e.target.value, e)}
            style={{ height: "34px", padding: "0 8px", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "12px", background: "#fff" }}
          >
            <option value="">All managers</option>
            {(ui.fieldActivityFilterOptions?.managers || []).map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
          <input
            className={ui.className("field-activity-checkins-980", "input")}
            id={"ciSearch"}
            type={"search"}
            placeholder={"Search name or role…"}
            aria-label={"Search people"}
            data-native-key="field-activity-checkins-980"
            value={ui.value("field-activity-checkins-980", "")}
            onChange={(event) => ui.change("field-activity-checkins-980", event.target.value, event)}
          />
        </div>
      </div>

      <Two ui={ui} />

      <section
        className={ui.className("field-activity-checkins-1175", "rules")}
        data-native-key="field-activity-checkins-1175"
      >
        <h2
          style={{ fontSize: "14px", color: "var(--charcoal)" }}
          data-native-key="field-activity-checkins-1176"
          onClick={(event) => ui.fold("field-activity-checkins-1176", event)}
        >
          {ui.text("field-activity-checkins-1177", "How check-in works")}
        </h2>
        <div data-native-key="field-activity-checkins-1179">
          <b style={{ color: "var(--primary)" }} data-native-key="field-activity-checkins-1180">
            {ui.text("field-activity-checkins-1181", "Office staff:")}
          </b>
          {ui.text(
            "field-activity-checkins-1182",
            " check in from inside the office's configured geofence radius.",
          )}
        </div>
        <div data-native-key="field-activity-checkins-1184">
          <b style={{ color: "var(--blue)" }} data-native-key="field-activity-checkins-1185">
            {ui.text("field-activity-checkins-1186", "Field staff:")}
          </b>
          {ui.text(
            "field-activity-checkins-1187",
            " tap Start my day at the office or at the first customer. Grid shares their location until End my day; visits are logged at each customer.",
          )}
        </div>
      </section>
    </div>
  )
}
