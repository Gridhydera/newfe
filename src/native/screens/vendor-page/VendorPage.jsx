import AppShell from "./AppShell"

export default function VendorPage({ ui }) {
  return (
    <section
      className={ui.className("vendor-page-1", "mockup-section active")}
      id={"vendor-page"}
      data-native-key="vendor-page-1"
    >
      <AppShell ui={ui} />
    </section>
  )
}
