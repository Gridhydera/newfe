import AppShell from "./AppShell"

export default function Leads({ ui }) {
  return (
    <section
      className={ui.className("leads-retail-1", "mockup-section active")}
      id={"leads"}
      data-native-key="leads-retail-1"
    >
      {ui.text("leads-retail-2", "\n  \n  ")}
      <AppShell ui={ui} />
      {ui.text("leads-retail-3767", "\n  \n\n")}
      {ui.text("leads-retail-3769", "\n\n  \n")}
    </section>
  )
}
