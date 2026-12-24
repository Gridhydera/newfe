import AsideBlock from "./AsideBlock"

export default function Cols({ ui }) {
  const model = ui.sysActivityModel || { visible: [], remaining: 0 }
  const loading = ui.sysActivityLoading

  return (
    <div className={ui.className("system-activity-406", "cols")} data-native-key="system-activity-406">
      <div data-native-key="system-activity-408">
        <div id={"feed"} data-native-key="system-activity-410">
          {!ui.canViewSysActivity ? (
            <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
              You do not have permission to view organization audit logs.
            </div>
          ) : loading && !model.visible.length ? (
            <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
              Loading system activity…
            </div>
          ) : model.visible.length === 0 ? (
            <div style={{ padding: "16px", fontSize: "13px", color: "var(--muted)" }}>
              No audit events match the selected filters.
            </div>
          ) : (
            model.visible.map((ev) => (
              <div key={ev.id} className="row" style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                    <b>{ev.actorName}</b>
                    <span className="pill">{ev.moduleLabel}</span>
                    <span className="pill">{ev.actionCode}</span>
                    {ev.officeName && ev.officeName !== "—" && (
                      <span style={{ fontSize: "11.5px", color: "var(--muted)" }}>· {ev.officeName}</span>
                    )}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "var(--charcoal)", marginTop: "4px" }}>
                    {ev.description}
                  </div>
                  <div style={{ fontSize: "11.5px", color: "var(--muted)", marginTop: "4px", display: "flex", gap: "10px", alignItems: "center" }}>
                    <span>{new Date(ev.createdAt).toLocaleString()}</span>
                    {ev.relatedRoute && (
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() => ui.openActivityRecord?.(ev.relatedRoute)}
                      >
                        Open record
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {model.remaining > 0 && (
          <div className={ui.className("system-activity-715", "more")} data-native-key="system-activity-715">
            <button
              className={ui.className("system-activity-716", "btn")}
              id={"more"}
              type={"button"}
              data-native-key="system-activity-716"
              onClick={(event) => ui.activate("system-activity-716", event)}
            >
              {`Load earlier activity (${model.remaining} more)`}
            </button>
          </div>
        )}
      </div>
      <AsideBlock ui={ui} />
    </div>
  )
}
