import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-1-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-1-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-1-6114", "\n")}
      <div className={ui.className("report-1-6115", "rc-tip")} hidden={true} data-native-key="report-1-6115"></div>
    </section>
  )
}
