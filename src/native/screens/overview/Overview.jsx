import Grid2 from "./Grid2"

export default function Overview({ ui }) {
  return (
    <section
      className={ui.className("overview-1", "mockup-section active")}
      id={"overview"}
      data-native-key="overview-1"
    >
      {ui.text("overview-2", "\n  \n  ")}
      <Grid2 ui={ui} />
      {ui.text("overview-661", "\n")}
    </section>
  )
}
