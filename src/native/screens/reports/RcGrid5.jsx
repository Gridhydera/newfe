import RcCardV11box12 from "./RcCardV11box12"
import RcCardV11box13 from "./RcCardV11box13"

export default function RcGrid5({ ui }) {
  return (
    <div className={ui.className("reports-2189", "rc-grid")} data-native-key="reports-2189">
      {ui.text("reports-2190", "\n    ")}
      <RcCardV11box12 ui={ui} />
      {ui.text("reports-2342", "\n    ")}
      <RcCardV11box13 ui={ui} />
      {ui.text("reports-2399", "\n  ")}
    </div>
  )
}
