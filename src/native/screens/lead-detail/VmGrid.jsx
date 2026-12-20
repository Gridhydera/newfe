import DivBlock from "./DivBlock"
import VmSide from "./VmSide"

export default function VmGrid({ ui }) {
  return (
    <div className={ui.className("lead-detail-402", "vm-grid")} data-native-key="lead-detail-402">
      {ui.text("lead-detail-403", "\n    ")}
      <DivBlock ui={ui} />
      {ui.text("lead-detail-454", "\n    ")}
      {ui.hasLiveLead ? <div data-native-key="lead-site-location-live">{ui.leadSiteLocation()}</div> : null}
      <VmSide ui={ui} />
      {ui.hasLiveLead ? <div id="lead-site-visit-live" style={{ scrollMarginTop: 20 }}>{ui.leadVisitPanel()}</div> : null}
      {ui.text("lead-detail-648", "\n  ")}
    </div>
  )
}
