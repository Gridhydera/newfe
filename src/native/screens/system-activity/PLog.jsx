import Filters from "./Filters"
import Cols from "./Cols"

export default function PLog({ ui }) {
  const summary = ui.sysActivityModel?.summary || {
    total: 0,
    activeActors: 0,
    signInsAndOuts: 0,
    failedSignIns: 0,
    recordsChanged: 0,
    fieldActivity: 0,
    exports: 0,
    needsLook: 0,
  }
  const loading = ui.sysActivityLoading
  const activeKpi = ui.value("system-activity-kpi", "")

  const kpis = [
    { key: "", label: "TOTAL ACTIVITIES", value: loading ? "…" : String(summary.total), sub: `${summary.activeActors || 0} people active` },
    { key: "auth", label: "SIGN-INS & OUTS", value: loading ? "…" : String(summary.signInsAndOuts || 0), sub: `${summary.failedSignIns || 0} failed` },
    { key: "changes", label: "RECORDS CHANGED", value: loading ? "…" : String(summary.recordsChanged || 0), sub: "create · edit · delete" },
    { key: "field", label: "FIELD ACTIVITY", value: loading ? "…" : String(summary.fieldActivity || 0), sub: "check-ins & outs" },
    { key: "exports", label: "EXPORTS", value: loading ? "…" : String(summary.exports || 0), sub: "reports & data" },
    { key: "look", label: "NEEDS A LOOK", value: loading ? "…" : String(summary.needsLook || 0), sub: "failed · deleted · settings" },
  ]

  return (
    <section id={"p-log"} data-native-key="system-activity-238">
      <div
        className={ui.className("system-activity-240", "kpis")}
        id={"kpis"}
        data-native-key="system-activity-240"
        style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "12px" }}
      >
        {kpis.map((k) => {
          const selected = activeKpi === k.key
          return (
            <button
              key={k.label}
              type="button"
              className="kpi"
              onClick={() => ui.change("system-activity-kpi", selected && k.key ? "" : k.key)}
              style={{
                textAlign: "left",
                cursor: "pointer",
                borderColor: selected ? "#1B5E3F" : undefined,
                boxShadow: selected ? "0 0 0 1px #1B5E3F inset" : undefined,
              }}
            >
              <div className="l" style={{ fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.04em" }}>{k.label}</div>
              <div className="v">{k.value}</div>
              <div className="s">{k.sub}</div>
            </button>
          )
        })}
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
