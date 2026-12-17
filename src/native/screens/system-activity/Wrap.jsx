import Mainview from "./Mainview"

export default function Wrap({ ui }) {
  return (
    <div className={ui.className("system-activity-165", "wrap")} data-native-key="system-activity-165">
      {ui.text("system-activity-166", "\n   ")}
      <Mainview ui={ui} />
      {ui.text("system-activity-1021", "\n   ")}
      <div id={"dayview"} hidden={true} data-native-key="system-activity-1022"></div>
      {ui.text("system-activity-1023", "\n  ")}
    </div>
  )
}
