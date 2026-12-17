import RcCardV11box6 from "./RcCardV11box6"
import RcCardV11box7 from "./RcCardV11box7"

export default function RcGrid3({ ui }) {
  return (
    <div className={ui.className("reports-1154", "rc-grid")} data-native-key="reports-1154">
      {ui.text("reports-1155", "\n    ")}
      <RcCardV11box6 ui={ui} />
      {ui.text("reports-1266", "\n    ")}
      <RcCardV11box7 ui={ui} />
      {ui.text("reports-1363", "\n  ")}
    </div>
  )
}
