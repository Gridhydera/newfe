import Grid2 from "./Grid2"
import V11box3 from "./V11box3"

export default function Content({ ui }) {
  return (
    <div className={ui.className("compare-184", "content")} data-native-key="compare-184">
      {ui.text("compare-185", "\n  ")}
      <Grid2 ui={ui} />
      {ui.text("compare-514", "\n  ")}
      <V11box3 ui={ui} />
      {ui.text("compare-714", "\n")}
    </div>
  )
}
