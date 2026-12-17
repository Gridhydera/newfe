import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-15-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-15-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-15-4110", "\n")}
      <div className={ui.className("report-15-4111", "rc-tip")} hidden={true} data-native-key="report-15-4111"></div>
    </section>
  )
}
