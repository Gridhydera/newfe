import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-13-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-13-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-13-3280", "\n")}
      <div className={ui.className("report-13-3281", "rc-tip")} hidden={true} data-native-key="report-13-3281"></div>
    </section>
  )
}
