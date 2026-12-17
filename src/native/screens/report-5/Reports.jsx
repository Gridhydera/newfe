import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-5-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-5-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-5-8518", "\n")}
      <div className={ui.className("report-5-8519", "rc-tip")} hidden={true} data-native-key="report-5-8519"></div>
    </section>
  )
}
