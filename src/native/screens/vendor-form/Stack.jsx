import V11box from "./V11box"
import V11box2 from "./V11box2"
import V11box3 from "./V11box3"

export default function Stack({ ui }) {
  return (
    <div className={ui.className("vendor-form-177", "stack")} data-native-key="vendor-form-177">
      {ui.text("vendor-form-178", "\n    ")}
      <V11box ui={ui} />
      {ui.text("vendor-form-307", "\n    ")}
      <V11box2 ui={ui} />
      {ui.text("vendor-form-340", "\n    ")}
      <V11box3 ui={ui} />
      {ui.text("vendor-form-637", "\n  ")}
    </div>
  )
}
