import AppShell from "./AppShell"

export default function Leads({ ui }) {
  return (
    <section
      className={ui.className("leads-teaas-1", "mockup-section active")}
      id={"leads"}
      data-native-key="leads-teaas-1"
    >
      {ui.text("leads-teaas-2", "\n  \n  ")}
      <AppShell ui={ui} />
      {ui.text("leads-teaas-4164", "\n  \n\n")}
      {ui.text("leads-teaas-4166", "\n\n  \n")}
    </section>
  )
}
