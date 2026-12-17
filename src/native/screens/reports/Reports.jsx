import AppShell from "./AppShell"

export default function Reports({ ui }) {
  return (
    <section className={ui.className("reports-1", "mockup-section active")} id={"reports"} data-native-key="reports-1">
      <AppShell ui={ui} />
      {ui.text("reports-2575", "\n")}
      <div className={ui.className("reports-2576", "rc-tip")} hidden={true} data-native-key="reports-2576"></div>
    </section>
  )
}
