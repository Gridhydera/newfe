import AppShell from "./AppShell"

export default function Inventory({ ui }) {
  return (
    <section
      className={ui.className("inventory-mv-1", "mockup-section active")}
      id={"inventory"}
      data-native-key="inventory-mv-1"
    >
      {ui.text("inventory-mv-2", "\n\n")}
      <AppShell ui={ui} />
      {ui.text("inventory-mv-611", "\n")}
    </section>
  )
}
