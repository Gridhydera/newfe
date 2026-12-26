import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box from "./RcCardV11box"
import RcCardV11box2 from "./RcCardV11box2"

export default function RcGrid({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-531", "rc-grid")} data-native-key="reports-531">
        <RcCardV11box ui={ui} />
        <RcCardV11box2 ui={ui} />
      </div>
    )
  }
  return (
    <div className={ui.className("reports-531", "rc-grid")} data-native-key="reports-531">
      <DynamicReportCard
        title="Leads created & won"
        badge="2"
        subtitle="Leads created vs won by month in the selected range"
        rows={a.createdVsWon}
        columns={["Month", "Created", "Won"]}
        primaryLabel="Leads created"
        secondaryKey="won"
        secondaryLabel="Won"
        color="#2F5D8A"
        secondaryColor="#1B5E3F"
      />
      <DynamicReportCard
        title="Pipeline funnel"
        badge="3"
        subtitle="Leads by current stage and share of previous stage"
        rows={a.funnel}
        columns={["Stage", "Leads"]}
        renderRowSub={(r) => `${r.pctPrev}% of previous`}
        color="#1B5E3F"
      />
    </div>
  )
}
