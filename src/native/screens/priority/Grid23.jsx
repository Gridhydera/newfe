import V11box2 from "./V11box2"
import V11box3 from "./V11box3"

export default function Grid23({ ui }) {
  return (
    <div
      className={ui.className("priority-852", "grid2")}
      style={{ alignItems: "start", marginTop: "16px" }}
      data-native-key="priority-852"
    >
      <V11box2 ui={ui} />
      <V11box3 ui={ui} />
    </div>
  )
}
