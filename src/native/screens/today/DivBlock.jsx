import V4card from "./V4card"
import { renderDivItem4, renderDivItem5 } from "./rows"
import data from "./data.json"

export default function DivBlock({ ui }) {
  return (
    <div data-native-key="today-236">
      <V4card ui={ui} />
      <section className={ui.className("today-404", "v4card")} id={"td-tasks"} data-native-key="today-404">
        {data.divItem4.map((row) => renderDivItem4[row[0]](ui, row))}
      </section>
      <section className={ui.className("today-475", "v4card")} id={"td-follow"} data-native-key="today-475">
        {data.divItem5.map((row) => renderDivItem5[row[0]](ui, row))}
      </section>
    </div>
  )
}
