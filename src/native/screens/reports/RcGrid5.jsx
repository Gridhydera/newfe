import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box12 from "./RcCardV11box12"
import RcCardV11box13 from "./RcCardV11box13"

export default function RcGrid5({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-2189", "rc-grid")} data-native-key="reports-2189">
        <RcCardV11box12 ui={ui} />
        <RcCardV11box13 ui={ui} />
      </div>
    )
  }
  const boq = a.boqCoverage || { covered: 0, total: 0, pct: 0, missing: [] }
  const boqRows = [
    { label: "Categories with active vendor", value: boq.covered },
    { label: "Categories missing vendor", value: Math.max(0, boq.total - boq.covered) },
  ]
  return (
    <div className={ui.className("reports-2189", "rc-grid")} data-native-key="reports-2189">
      <DynamicReportCard
        title="Vendors by category"
        badge="7"
        subtitle="Active vendors and quoted items per category"
        rows={a.vendorsByCategory}
        columns={["Category", "Count"]}
        color="#2F5D8A"
      />
      <DynamicReportCard
        title="BOQ head coverage"
        badge="7"
        subtitle="Item categories that currently have at least one active vendor"
        rows={boqRows}
        columns={["Status", "Categories"]}
      >
        <div style={{ padding: "8px 0" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 10 }}>
            <strong style={{ fontSize: 28, color: "#1B5E3F" }}>{boq.pct}%</strong>
            <span style={{ fontSize: 13, color: "#6E7470" }}>
              {boq.covered} of {boq.total} categories have an active vendor
            </span>
          </div>
          {boq.missing.length > 0 ? (
            <div style={{ fontSize: 12.5, color: "#6E7470", background: "#F9F6EE", border: "1px solid #E5E0D5", borderRadius: 8, padding: "10px 12px" }}>
              <strong>Without an active vendor:</strong> {boq.missing.slice(0, 8).join(" · ")}
              {boq.missing.length > 8 ? ` (+${boq.missing.length - 8} more)` : ""}
            </div>
          ) : (
            <div style={{ fontSize: 12.5, color: "#1B5E3F" }}>All item categories have active vendor coverage.</div>
          )}
        </div>
      </DynamicReportCard>
    </div>
  )
}
