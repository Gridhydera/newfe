import Filters from "./Filters"
import Cols from "./Cols"

export default function PLog({ ui }) {
  const summary = ui.sysActivityModel?.summary || { total: 0, creates: 0, updates: 0, deletes: 0 }
  const loading = ui.sysActivityLoading

  const kpis = [
    { label: "Total events", value: loading ? "…" : String(summary.total), sub: "matching current filters" },
    { label: "Creates / Check-ins", value: loading ? "…" : String(summary.creates), sub: "new records & starts" },
    { label: "Updates / Outcomes", value: loading ? "…" : String(summary.updates), sub: "edits & completions" },
    { label: "Deletes / Stops", value: loading ? "…" : String(summary.deletes), sub: "removals & stops" },
  ]

  return (
    <section id={"p-log"} data-native-key="system-activity-238">
      <div className={ui.className("system-activity-240", "kpis")} id={"kpis"} data-native-key="system-activity-240">
        {kpis.map((k) => (
          <div key={k.label} className="kpi">
            <div className="v">{k.value}</div>
            <div className="l">{k.label}</div>
            <div className="s">{k.sub}</div>
          </div>
        ))}
      </div>
      {ui.sysActivityError && (
        <div role="alert" style={{ marginBottom: "12px", padding: "10px 14px", borderRadius: "10px", background: "#FEF2F2", color: "#991B1B", border: "1px solid #FECACA", fontSize: "13px" }}>
          {ui.sysActivityError}
        </div>
      )}
      <Filters ui={ui} />
      <Cols ui={ui} />
    </section>
  )
}
