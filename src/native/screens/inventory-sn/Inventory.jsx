import AppShell from "./AppShell"

export default function Inventory({ ui }) {
  return (
    <section
      className={ui.className("inventory-sn-1", "mockup-section active")}
      id={"inventory"}
      data-native-key="inventory-sn-1"
    >
      {ui.text("inventory-sn-2", "\n\n")}
      <AppShell ui={ui} />
      {ui.text("inventory-sn-654", "\n")}
    </section>
  )
}
