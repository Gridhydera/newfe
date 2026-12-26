import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box3 from "./RcCardV11box3"
import RcCardV11box4 from "./RcCardV11box4"

export default function RcGrid2({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-776", "rc-grid")} data-native-key="reports-776">
        <RcCardV11box3 ui={ui} />
        <RcCardV11box4 ui={ui} />
      </div>
    )
  }
  return (
    <div className={ui.className("reports-776", "rc-grid")} data-native-key="reports-776">
      <DynamicReportCard
        title="Current fuel"
        badge="4"
        subtitle="Fuels plants currently burn across filtered leads"
        rows={a.byFuel}
        columns={["Current fuel", "Leads"]}
        color="#C08A1E"
      />
      <DynamicReportCard
        title="Plant type"
        badge="4"
        subtitle="Industries and plant types in the pipeline"
        rows={a.byPlant}
        columns={["Plant type", "Leads"]}
        color="#2F5D8A"
      />
    </div>
  )
}
