import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-4-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-4-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-4-4531", "\n")}
      <div className={ui.className("report-4-4532", "rc-tip")} hidden={true} data-native-key="report-4-4532"></div>
    </section>
  )
}
