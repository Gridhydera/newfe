import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-12-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-12-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-12-7990", "\n")}
      <div className={ui.className("report-12-7991", "rc-tip")} hidden={true} data-native-key="report-12-7991"></div>
    </section>
  )
}
