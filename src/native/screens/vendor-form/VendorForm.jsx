import AppShell from "./AppShell"
import Card from "./Card"

export default function VendorForm({ ui }) {
  return (
    <section
      className={ui.className("vendor-form-1", "mockup-section active")}
      id={"vendor-form"}
      data-native-key="vendor-form-1"
    >
      <AppShell ui={ui} />
      {ui.text("vendor-form-794", "\n")}
      <Card ui={ui} />
    </section>
  )
}
