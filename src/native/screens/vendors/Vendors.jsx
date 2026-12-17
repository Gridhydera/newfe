import AppShell from "./AppShell"

export default function Vendors({ ui }) {
  return (
    <section className={ui.className("vendors-1", "mockup-section active")} id={"vendors"} data-native-key="vendors-1">
      <AppShell ui={ui} />
    </section>
  )
}
