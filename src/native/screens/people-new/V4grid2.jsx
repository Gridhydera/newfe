import DivBlock from "./DivBlock"
import DivBlock2 from "./DivBlock2"

export default function V4grid2({ ui }) {
  return (
    <div className={ui.className("people-new-183", "v4grid2")} data-native-key="people-new-183">
      <DivBlock ui={ui} />
      <DivBlock2 ui={ui} />
    </div>
  )
}
