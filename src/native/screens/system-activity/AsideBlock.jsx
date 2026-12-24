export default function AsideBlock({ ui }) {
  const summary = ui.sysActivityModel?.summary || { topActors: [], modules: [] }

  return (
    <aside data-native-key="system-activity-720">
      <div className={ui.className("system-activity-751", "panel v11box")} data-native-key="system-activity-751">
        <h3
          className={ui.className("system-activity-752", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="system-activity-752"
          onClick={(event) => ui.fold("system-activity-752", event)}
        >
          {ui.text("system-activity-753", "Most active")}
        </h3>
        <div id={"top"} data-native-key="system-activity-755">
          {summary.topActors.length === 0 ? (
            <div style={{ padding: "8px 0", fontSize: "12.5px", color: "var(--muted)" }}>No activity recorded</div>
          ) : (
            summary.topActors.map((a) => (
              <div key={a.name} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: "12.5px" }}>
                <span>{a.name}</span>
                <b>{a.count}</b>
              </div>
            ))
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
          {ui.text("system-activity-794", "By module")}
        </h3>
        <div id={"bymod"} data-native-key="system-activity-796">
          {summary.modules.length === 0 ? (
            <div style={{ padding: "8px 0", fontSize: "12.5px", color: "var(--muted)" }}>No modules recorded</div>
          ) : (
            summary.modules.map((m) => (
              <div key={m.name} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: "12.5px" }}>
                <span>{m.name}</span>
                <b>{m.count}</b>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  )
}
