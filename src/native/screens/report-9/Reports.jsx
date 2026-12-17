import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-9-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-9-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-9-5391", "\n")}
      <div className={ui.className("report-9-5392", "rc-tip")} hidden={true} data-native-key="report-9-5392"></div>
    </section>
  )
}
