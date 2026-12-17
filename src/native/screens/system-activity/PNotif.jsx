import Nlist from "./Nlist"

export default function PNotif({ ui }) {
  return (
    <section id={"p-notif"} hidden={true} data-native-key="system-activity-937">
      {ui.text("system-activity-938", "\n      ")}
      <Nlist ui={ui} />
      {ui.text("system-activity-1019", "\n    ")}
    </section>
  )
}
