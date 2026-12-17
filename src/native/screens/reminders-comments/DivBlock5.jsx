import Tth from "./Tth"
import Trem2 from "./Trem2"
import { renderDtItem10 } from "./rows"
import data from "./data.json"

export default function DivBlock5({ ui }) {
  return (
    <div data-native-key="reminders-comments-215">
      <Trem2 ui={ui} />
      <div
        className={ui.className("reminders-comments-307", "panel")}
        style={{ padding: "16px 18px" }}
        data-native-key="reminders-comments-307"
      >
        <h3 data-native-key="reminders-comments-308" onClick={(event) => ui.fold("reminders-comments-308", event)}>
          {ui.text("reminders-comments-309", "Details")}
        </h3>
        <dl className={ui.className("reminders-comments-310", "kv2")} data-native-key="reminders-comments-310">
          {data.dtItem10.map((row) => renderDtItem10[row[0]](ui, row))}
        </dl>
      </div>
      <Tth ui={ui} />
    </div>
  )
}
