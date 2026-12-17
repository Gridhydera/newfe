import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-11-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-11-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-11-4164", "\n")}
      <div className={ui.className("report-11-4165", "rc-tip")} hidden={true} data-native-key="report-11-4165"></div>
    </section>
  )
}
