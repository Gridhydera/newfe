import Prevs from "./Prevs"
import Aform2 from "./Aform2"

export default function Cols22({ ui }) {
  return (
    <div
      className={ui.className("announcements-new-180", "cols2")}
      style={{ gridTemplateColumns: "minmax(0,1fr) 340px" }}
      data-native-key="announcements-new-180"
    >
      <Aform2 ui={ui} />
      <Prevs ui={ui} />
    </div>
  )
}
