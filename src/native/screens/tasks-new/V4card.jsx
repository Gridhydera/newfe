import V4fg from "./V4fg"

export default function V4card({ ui }) {
  return (
    <section className={ui.className("tasks-new-183", "v4card")} id={"nt"} data-native-key="tasks-new-183">
      <div className={ui.className("tasks-new-184", "v4ch")} data-native-key="tasks-new-184">
        <h3 data-native-key="tasks-new-185">{ui.text("tasks-new-186", "Task")}</h3>
      </div>
      <V4fg ui={ui} />
    </section>
  )
}
