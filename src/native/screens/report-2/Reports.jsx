import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-2-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-2-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-2-7935", "\n")}
      <div className={ui.className("report-2-7936", "rc-tip")} hidden={true} data-native-key="report-2-7936"></div>
    </section>
  )
}
