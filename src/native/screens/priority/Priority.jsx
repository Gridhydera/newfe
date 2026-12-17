import AppShell from "./AppShell"

export default function Priority({ ui }) {
  return (
    <section
      className={ui.className("priority-1", "mockup-section active")}
      id={"priority"}
      data-native-key="priority-1"
    >
      <AppShell ui={ui} />
    </section>
  )
}
