import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-6-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-6-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-6-9491", "\n")}
      <div className={ui.className("report-6-9492", "rc-tip")} hidden={true} data-native-key="report-6-9492"></div>
    </section>
  )
}
