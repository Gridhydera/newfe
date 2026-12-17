import AppShell from "./AppShell"

export default function Inventory({ ui }) {
  return (
    <section
      className={ui.className("inventory-1", "mockup-section active")}
      id={"inventory"}
      data-native-key="inventory-1"
    >
      {ui.text("inventory-2", "\n\n")}
      <AppShell ui={ui} />
      {ui.text("inventory-720", "\n")}
    </section>
  )
}
