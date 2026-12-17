import VmMap2 from "./VmMap2"

export default function VmMap({ ui }) {
  return (
    <div className={ui.className("lead-detail-405", "vm-map")} data-native-key="lead-detail-405">
      <VmMap2 ui={ui} />
      <span className={ui.className("lead-detail-437", "vm-badge")} data-native-key="lead-detail-437">
        {ui.text("lead-detail-438", "Google Maps")}
      </span>
      <span className={ui.className("lead-detail-439", "vm-leg")} data-native-key="lead-detail-439">
        <i style={{ background: "#C8183A" }} data-native-key="lead-detail-440"></i>
        {ui.text("lead-detail-441", "Lead site pin ")}
        <i style={{ background: "#2F5D8A" }} data-native-key="lead-detail-442"></i>
        {ui.text("lead-detail-443", "You ")}
        <i className={ui.className("lead-detail-444", "ring")} data-native-key="lead-detail-444"></i>
        {ui.text("lead-detail-445", "Check-in radius 200 m")}
      </span>
    </div>
  )
}
