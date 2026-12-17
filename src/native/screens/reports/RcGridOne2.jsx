import RcCardV11box14 from "./RcCardV11box14"

export default function RcGridOne2({ ui }) {
  return (
    <div className={ui.className("reports-2401", "rc-grid one")} data-native-key="reports-2401">
      {ui.text("reports-2402", "\n    ")}
      <RcCardV11box14 ui={ui} />
      {ui.text("reports-2571", "\n  ")}
    </div>
  )
}
