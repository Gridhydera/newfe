import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box5 from "./RcCardV11box5"

export default function RcGridOne({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-1035", "rc-grid one")} data-native-key="reports-1035">
        <RcCardV11box5 ui={ui} />
      </div>
    )
  }
  return (
    <div className={ui.className("reports-1035", "rc-grid one")} data-native-key="reports-1035">
      <DynamicReportCard
        title="Lead source"
        badge="4"
        subtitle="Which channels bring leads into Grid"
        rows={a.bySource}
        columns={["Lead source", "Leads"]}
        color="#1B5E3F"
      />
    </div>
  )
}
