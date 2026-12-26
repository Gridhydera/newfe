export default function AsideBlock({ ui }) {
  const summary = ui.sysActivityModel?.summary || { byHour: [], topActors: [], modules: [] }
  const byHour = Array.isArray(summary.byHour) ? summary.byHour : []
  const maxHour = Math.max(1, ...byHour.map((h) => Number(h.count || 0)))
  const maxActor = Math.max(1, ...(summary.topActors || []).map((a) => Number(a.count || 0)))
  const maxMod = Math.max(1, ...(summary.modules || []).map((m) => Number(m.count || 0)))

  return (
    <aside data-native-key="system-activity-720" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div className="panel v11box">
        <h3 className="v11h" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>ACTIVITY BY HOUR</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "64px", paddingTop: "10px" }}>
          {(byHour.length ? byHour : Array.from({ length: 14 }, (_, i) => ({ hour: i + 8, count: 0 }))).map((h) => {
            const pct = Math.max(h.count > 0 ? 12 : 4, Math.round((Number(h.count || 0) / maxHour) * 100))
            return (
              <div
                key={h.hour}
                title={`${h.label || `${h.hour}:00`}: ${h.count} events`}
                style={{
                  flex: 1,
                  height: `${pct}%`,
                  borderRadius: "3px 3px 0 0",
                  background: h.count > 0 ? "#2E6F51" : "#E8E4DA",
                }}
              />
            )
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "var(--muted)", marginTop: "6px" }}>
          <span>8 am</span>
          <span>12 pm</span>
          <span>4 pm</span>
          <span>9 pm</span>
        </div>
      </div>

      <div className={ui.className("system-activity-751", "panel v11box")} data-native-key="system-activity-751">
        <h3
          className={ui.className("system-activity-752", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-752"
          onClick={(event) => ui.fold("system-activity-752", event)}
        >
          {ui.text("system-activity-753", "MOST ACTIVE TODAY")}
        </h3>
        <div id={"top"} data-native-key="system-activity-755">
          {summary.topActors.length === 0 ? (
            <div style={{ padding: "8px 0", fontSize: "12.5px", color: "var(--muted)" }}>No activity recorded</div>
          ) : (
            summary.topActors.map((a) => {
              const matched = (ui.sysActivityModel?.filtered || []).find((e) => e.actorName === a.name && e.actorId)
              const selectedDate = ui.value("system-activity-289", "") || new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())
              return (
                <div
                  key={a.name}
                  style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 28px", alignItems: "center", gap: "8px", padding: "5px 0", fontSize: "12px", cursor: matched?.actorId ? "pointer" : undefined }}
                  title={matched?.actorId ? `Open full-day activity for ${a.name}` : undefined}
                  onClick={() => matched?.actorId && ui.openActivityRecord?.(`/activity/system/person/${encodeURIComponent(matched.actorId)}?date=${encodeURIComponent(selectedDate)}`)}
                >
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: matched?.actorId ? "#0F4A3A" : undefined, fontWeight: matched?.actorId ? 600 : undefined }}>{a.name}</span>
                  <div style={{ height: "6px", borderRadius: "999px", background: "#EEEAE0", overflow: "hidden" }}>
                    <div style={{ width: `${Math.round((a.count / maxActor) * 100)}%`, height: "100%", borderRadius: "999px", background: "#1B5E3F" }} />
                  </div>
                  <b style={{ textAlign: "right" }}>{a.count}</b>
                </div>
              )
            })
          )}
        </div>
      </div>

      <div className={ui.className("system-activity-792", "panel v11box")} data-native-key="system-activity-792">
        <h3
          className={ui.className("system-activity-793", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-793"
          onClick={(event) => ui.fold("system-activity-793", event)}
        >
          {ui.text("system-activity-794", "BY MODULE")}
        </h3>
        <div id={"bymod"} data-native-key="system-activity-796">
          {summary.modules.length === 0 ? (
            <div style={{ padding: "8px 0", fontSize: "12.5px", color: "var(--muted)" }}>No modules recorded</div>
          ) : (
            summary.modules.map((m) => (
              <div key={m.name} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 76px 28px", alignItems: "center", gap: "8px", padding: "5px 0", fontSize: "12px" }}>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name}</span>
                <div style={{ height: "6px", borderRadius: "999px", background: "#EEEAE0", overflow: "hidden" }}>
                  <div style={{ width: `${Math.round((m.count / maxMod) * 100)}%`, height: "100%", borderRadius: "999px", background: "#C89B4B" }} />
                </div>
                <b style={{ textAlign: "right" }}>{m.count}</b>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  )
}
