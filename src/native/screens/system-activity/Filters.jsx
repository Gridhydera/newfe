export default function Filters({ ui }) {
  const opts = ui.sysActivityModel?.filterOptions || { actors: [], modules: [], actions: [] }
  const roleValue = ui.value("system-activity-role", "All")
  const roles = [
    { label: "All", value: "All" },
    { label: "Members", value: "Member" },
    { label: "Managers", value: "Manager" },
    { label: "Admins", value: "Admin" },
  ]

  return (
    <div className={ui.className("system-activity-284", "filters")} data-native-key="system-activity-284" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "12px" }}>
      <div className={ui.className("system-activity-286", "fl")} data-native-key="system-activity-286">
        <label data-native-key="system-activity-287">{ui.text("system-activity-288", "DATE")}</label>
        <input
          type="date"
          id={"fdate"}
          data-native-key="system-activity-289"
          value={ui.value("system-activity-289", "")}
          onChange={(event) => ui.change("system-activity-289", event.target.value, event)}
          style={{ height: "34px", padding: "0 10px", borderRadius: "8px", border: "1px solid var(--border)", background: "#fff", fontSize: "12.5px" }}
        />
      </div>

      <div className="fl">
        <label>ROLE</label>
        <div style={{ display: "flex", gap: "4px", alignItems: "center", height: "34px" }}>
          {roles.map((r) => {
            const active = roleValue === r.value
            return (
              <button
                key={r.value}
                type="button"
                className={active ? "chip on" : "chip"}
                onClick={() => ui.change("system-activity-role", r.value)}
                style={{
                  padding: "6px 11px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: active ? 600 : 500,
                  border: active ? "1px solid #1B5E3F" : "1px solid var(--border)",
                  background: active ? "#EAF3EE" : "#fff",
                  color: active ? "#1B5E3F" : "var(--charcoal)",
                  cursor: "pointer",
                }}
              >
                {r.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className={ui.className("system-activity-305", "fl")} data-native-key="system-activity-305">
        <label data-native-key="system-activity-306">{ui.text("system-activity-307", "PERSON")}</label>
        <select
          id={"fuser"}
          data-native-key="system-activity-308"
          value={ui.value("system-activity-308", "All")}
          onChange={(event) => ui.change("system-activity-308", event.target.value, event)}
        >
          <option value="All">Everyone</option>
          {opts.actors.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>

      <div className={ui.className("system-activity-328", "fl")} data-native-key="system-activity-328">
        <label data-native-key="system-activity-329">{ui.text("system-activity-330", "MODULE")}</label>
        <select
          id={"fmod"}
          data-native-key="system-activity-331"
          value={ui.value("system-activity-331", "All")}
          onChange={(event) => ui.change("system-activity-331", event.target.value, event)}
        >
          <option value="All">All modules</option>
          {opts.modules.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      <div className={ui.className("system-activity-355", "fl")} data-native-key="system-activity-355">
        <label data-native-key="system-activity-356">{ui.text("system-activity-357", "ACTION")}</label>
        <select
          id={"fact"}
          data-native-key="system-activity-358"
          value={ui.value("system-activity-358", "All")}
          onChange={(event) => ui.change("system-activity-358", event.target.value, event)}
        >
          <option value="All">All actions</option>
          {opts.actions.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div className="fl">
        <label>TIME</label>
        <select
          value={ui.value("system-activity-time", "all")}
          onChange={(event) => ui.change("system-activity-time", event.target.value, event)}
        >
          <option value="all">Whole day</option>
          <option value="morning">Morning (before 12 pm)</option>
          <option value="afternoon">Afternoon (12–5 pm)</option>
          <option value="evening">Evening (5 pm+)</option>
        </select>
      </div>

      <div className={ui.className("system-activity-401", "fspace")} data-native-key="system-activity-401" style={{ marginLeft: "auto" }}>
        <button
          className={ui.className("system-activity-402", "btn")}
          id={"reset"}
          type={"button"}
          data-native-key="system-activity-402"
          onClick={(event) => ui.activate("system-activity-402", event)}
        >
          {ui.text("system-activity-403", "Reset filters")}
        </button>
      </div>
    </div>
  )
}
