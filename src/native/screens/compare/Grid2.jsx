import V11box from "./V11box"
import Stack from "./Stack"

export default function Grid2({ ui }) {
  return (
    <div
      className={ui.className("compare-186", "grid2")}
      style={{ gridTemplateColumns: "minmax(0,1fr) 300px", alignItems: "start" }}
      data-native-key="compare-186"
    >
      {ui.text("compare-187", "\n    ")}
      <V11box ui={ui} />
      {ui.text("compare-409", "\n    ")}
      <Stack ui={ui} />
      {ui.text("compare-513", "\n  ")}
    </div>
  )
}
