import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box14 from "./RcCardV11box14"

export default function RcGridOne2({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-2401", "rc-grid one")} data-native-key="reports-2401">
        <RcCardV11box14 ui={ui} />
      </div>
    )
  }
  const rows = (a.l1Spread || []).map((r) => ({
    label: r.label,
    value: r.saved,
    spreadPct: r.spreadPct,
  }))
  return (
    <div className={ui.className("reports-2401", "rc-grid one")} data-native-key="reports-2401">
      <DynamicReportCard
        title="L1 vs highest quote spread"
        badge="7"
        subtitle="Per-unit saving from picking the lowest (L1) vendor quote"
        rows={rows}
        columns={["Item", "Saved / unit"]}
        valuePrefix="₹"
        renderRowSub={(r) => `+${r.spreadPct}% highest vs L1`}
        color="#1B5E3F"
      />
    </div>
  )
}
