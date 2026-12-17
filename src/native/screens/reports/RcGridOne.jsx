import RcCardV11box5 from "./RcCardV11box5"

export default function RcGridOne({ ui }) {
  return (
    <div className={ui.className("reports-1035", "rc-grid one")} data-native-key="reports-1035">
      {ui.text("reports-1036", "\n    ")}
      <RcCardV11box5 ui={ui} />
      {ui.text("reports-1145", "\n  ")}
    </div>
  )
}
