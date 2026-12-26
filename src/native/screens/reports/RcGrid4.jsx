import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box8 from "./RcCardV11box8"
import RcCardV11box9 from "./RcCardV11box9"
import RcCardV11box10 from "./RcCardV11box10"
import RcCardV11box11 from "./RcCardV11box11"

export default function RcGrid4({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-1502", "rc-grid")} data-native-key="reports-1502">
        <RcCardV11box8 ui={ui} />
        <RcCardV11box9 ui={ui} />
        <RcCardV11box10 ui={ui} />
        <RcCardV11box11 ui={ui} />
      </div>
    )
  }
  const { days = [], slots = [], grid = {} } = a.weekdayTimeGrid || {}
  const heatmapRows = days.map((d) => ({
    label: d,
    value: (grid[d] || []).reduce((s, x) => s + x, 0),
    cells: grid[d] || [0, 0, 0, 0, 0],
  }))
  const maxCell = Math.max(1, ...heatmapRows.flatMap((r) => r.cells))

  return (
    <div className={ui.className("reports-1502", "rc-grid")} data-native-key="reports-1502">
      <DynamicReportCard
        title="Site visits per month"
        badge="6"
        subtitle="Check-ins at customer sites in the selected period"
        rows={a.visitsByMonth}
        columns={["Month", "Visits"]}
        color="#1B5E3F"
      />
      <DynamicReportCard
        title="Visit outcomes"
        badge="6"
        subtitle="Outcomes recorded by field staff during site check-outs"
        rows={a.visitOutcomes}
        columns={["Outcome", "Visits"]}
        color="#2F5D8A"
      />
      <DynamicReportCard
        title="Visits per engineer"
        badge="6"
        subtitle="Site visits and share of check-ins inside customer radius"
        rows={a.visitsByEngineer}
        columns={["Engineer", "Visits"]}
        renderRowSub={(r) => `${r.insidePct}% inside radius`}
        color="#1B5E3F"
      />
      <DynamicReportCard
        title="Weekday × time-of-day"
        badge="6"
        subtitle="When customer check-ins happen during the week"
        rows={heatmapRows}
        columns={["Day", "Total visits"]}
      >
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "6px 8px", color: "#6E7470" }}>Day</th>
                {slots.map((s) => (
                  <th key={s} style={{ textAlign: "center", padding: "6px 8px", color: "#6E7470" }}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapRows.map((r) => (
                <tr key={r.label}>
                  <td style={{ fontWeight: 600, padding: "6px 8px" }}>{r.label}</td>
                  {r.cells.map((c, idx) => {
                    const alpha = c > 0 ? Math.min(0.85, 0.15 + (c / maxCell) * 0.7) : 0.04
                    return (
                      <td
                        key={idx}
                        style={{
                          textAlign: "center",
                          padding: "7px 8px",
                          borderRadius: 4,
                          background: c > 0 ? `rgba(27, 94, 63, ${alpha.toFixed(2)})` : "#F7F4EE",
                          color: c > maxCell * 0.5 ? "#fff" : "#1F2421",
                          fontWeight: c > 0 ? 600 : 400,
                        }}
                      >
                        {c}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DynamicReportCard>
    </div>
  )
}
