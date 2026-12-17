import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-3-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-3-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-3-4817", "\n")}
      <div className={ui.className("report-3-4818", "rc-tip")} hidden={true} data-native-key="report-3-4818"></div>
    </section>
  )
}
