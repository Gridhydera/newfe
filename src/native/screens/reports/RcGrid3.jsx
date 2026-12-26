import DynamicReportCard from "./DynamicReportCard"
import RcCardV11box6 from "./RcCardV11box6"
import RcCardV11box7 from "./RcCardV11box7"

export default function RcGrid3({ ui }) {
  const a = ui.reportsLive?.analytics
  if (!a) {
    return (
      <div className={ui.className("reports-1154", "rc-grid")} data-native-key="reports-1154">
        <RcCardV11box6 ui={ui} />
        <RcCardV11box7 ui={ui} />
      </div>
    )
  }
  return (
    <div className={ui.className("reports-1154", "rc-grid")} data-native-key="reports-1154">
      <DynamicReportCard
        title="Customer saving by stage"
        badge="5"
        subtitle="Estimated annual customer saving (₹ Cr / yr) by stage"
        rows={a.savingByStage}
        columns={["Stage", "Saving (₹ Cr/yr)"]}
        valuePrefix="₹"
        valueSuffix=" Cr"
        color="#1B5E3F"
      />
      <DynamicReportCard
        title="LPG volume from won leads"
        badge="5"
        subtitle="Committed LPG supply volume (MT / month) for won leads"
        rows={a.lpgWonByMonth}
        columns={["Month", "Volume (MT/mo)"]}
        valueSuffix=" MT"
        color="#2F5D8A"
      />
    </div>
  )
}
