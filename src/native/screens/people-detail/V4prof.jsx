import V4ph from "./V4ph"
import { renderAItem1 } from "./rows"
import data from "./data.json"

export default function V4prof({ ui }) {
  return (
    <div className={ui.className("people-detail-175", "v4prof")} data-native-key="people-detail-175">
      <V4ph ui={ui} />
      <nav className={ui.className("people-detail-222", "snav")} data-native-key="people-detail-222">
        {data.aItem1.map((row) => renderAItem1[row[0]](ui, row))}
      </nav>
    </div>
  )
}
