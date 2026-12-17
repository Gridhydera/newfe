import V4ph2 from "./V4ph2"
import { renderAItem7 } from "./rows"
import data from "./data.json"

export default function V4prof2({ ui }) {
  return (
    <div className={ui.className("people-detail-175", "v4prof")} data-native-key="people-detail-175">
      <V4ph2 ui={ui} />
      <nav className={ui.className("people-detail-222", "snav")} data-native-key="people-detail-222">
        {data.aItem7.map((row) => renderAItem7[row[0]](ui, row))}
      </nav>
    </div>
  )
}
