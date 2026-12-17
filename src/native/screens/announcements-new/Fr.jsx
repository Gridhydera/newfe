import Chcard from "./Chcard"

export default function Fr({ ui }) {
  return (
    <div className={ui.className("announcements-new-225", "fr")} data-native-key="announcements-new-225">
      <label data-native-key="announcements-new-226">{ui.text("announcements-new-227", "Send on")}</label>
      <Chcard ui={ui} />
    </div>
  )
}
