import AppShell from "./AppShell"

export default function Inventory({ ui }) {
  return (
    <section
      className={ui.className("inventory-dlv-1", "mockup-section active")}
      id={"inventory"}
      data-native-key="inventory-dlv-1"
    >
      {ui.text("inventory-dlv-2", "\n\n")}
      <AppShell ui={ui} />
      {ui.text("inventory-dlv-321", "\n")}
    </section>
  )
}
