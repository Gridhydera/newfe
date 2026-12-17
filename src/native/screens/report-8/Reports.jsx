import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-8-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-8-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-8-4577", "\n")}
      <div className={ui.className("report-8-4578", "rc-tip")} hidden={true} data-native-key="report-8-4578"></div>
    </section>
  )
}
