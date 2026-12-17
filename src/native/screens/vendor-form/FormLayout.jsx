import Stack from "./Stack"
import Stack2 from "./Stack2"

export default function FormLayout({ ui }) {
  return (
    <div className={ui.className("vendor-form-175", "form-layout")} data-native-key="vendor-form-175">
      {ui.text("vendor-form-176", "\n  ")}
      <Stack ui={ui} />
      {ui.text("vendor-form-638", "\n  ")}
      <Stack2 ui={ui} />
      {ui.text("vendor-form-785", "\n")}
    </div>
  )
}
