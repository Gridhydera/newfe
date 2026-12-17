import AppShell from "./AppShell"

export default function Items({ ui }) {
  return (
    <section className={ui.className("items-1", "mockup-section active")} id={"items"} data-native-key="items-1">
      <AppShell ui={ui} />
    </section>
  )
}
