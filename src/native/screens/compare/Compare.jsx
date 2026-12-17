import AppShell from "./AppShell"

export default function Compare({ ui }) {
  return (
    <section className={ui.className("compare-1", "mockup-section active")} id={"compare"} data-native-key="compare-1">
      <AppShell ui={ui} />
    </section>
  )
}
