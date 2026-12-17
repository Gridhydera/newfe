import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-16-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-16-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-16-3524", "\n")}
      <div className={ui.className("report-16-3525", "rc-tip")} hidden={true} data-native-key="report-16-3525"></div>
    </section>
  )
}
