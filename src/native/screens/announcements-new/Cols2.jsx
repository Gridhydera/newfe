import Aform from "./Aform"
import Prevs from "./Prevs"

export default function Cols2({ ui }) {
  return (
    <div
      className={ui.className("announcements-new-180", "cols2")}
      style={{ gridTemplateColumns: "minmax(0,1fr) 340px" }}
      data-native-key="announcements-new-180"
    >
      <Aform ui={ui} />
      <Prevs ui={ui} />
    </div>
  )
}
