import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section
      className={ui.className("report-10-1", "mockup-section active")}
      id={"reports"}
      data-native-key="report-10-1"
    >
      <AppShell ui={ui} />
      {ui.text("report-10-6174", "\n")}
      <div className={ui.className("report-10-6175", "rc-tip")} hidden={true} data-native-key="report-10-6175"></div>
    </section>
  )
}
