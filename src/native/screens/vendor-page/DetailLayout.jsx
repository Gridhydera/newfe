import Stack from "./Stack"
import Stack2 from "./Stack2"

export default function DetailLayout({ ui }) {
  return (
    <div className={ui.className("vendor-page-268", "detail-layout")} data-native-key="vendor-page-268">
      {ui.text("vendor-page-269", "\n    ")}
      <Stack ui={ui} />
      {ui.text("vendor-page-588", "\n    ")}
      <Stack2 ui={ui} />
      {ui.text("vendor-page-775", "\n  ")}
    </div>
  )
}
