import Tablewrap from "./Tablewrap"
import { renderDivItem12, renderOption13, renderOption14, renderOption15 } from "./rows"
import data from "./data.json"

export default function V12pane2({ ui }) {
  return (
    <div
      className={ui.className("leads-teaas-3700", "v12pane")}
      data-seg={"teaas"}
      style={{}}
      data-native-key="leads-teaas-3700"
      onClick={(event) => ui.activate("leads-teaas-3700", event)}
    >
      <div className={ui.className("leads-teaas-3701", "kpis")} data-native-key="leads-teaas-3701">
        {data.divItem12.map((row) => renderDivItem12[row[0]](ui, row))}
      </div>
      <div className={ui.className("leads-teaas-3744", "toolbar")} data-native-key="leads-teaas-3744">
        <div className={ui.className("leads-teaas-3745", "grow")} data-native-key="leads-teaas-3745">
          <input
            className={ui.className("leads-teaas-3746", "input")}
            data-f={"q"}
            placeholder={"Search company, city, industry, equipment, fuel…"}
            data-native-key="leads-teaas-3746"
            value={ui.value("leads-teaas-3746", "")}
            onChange={(event) => ui.change("leads-teaas-3746", event.target.value, event)}
          />
        </div>
        <select
          className={ui.className("leads-teaas-3747", "select")}
          data-f={"stage"}
          style={{ width: "150px" }}
          data-native-key="leads-teaas-3747"
          value={ui.value("leads-teaas-3747", "")}
          onChange={(event) => ui.change("leads-teaas-3747", event.target.value, event)}
        >
          {data.option13.map((row) => renderOption13[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-teaas-3768", "select")}
          data-f={"prio"}
          style={{ width: "140px" }}
          data-native-key="leads-teaas-3768"
          value={ui.value("leads-teaas-3768", "")}
          onChange={(event) => ui.change("leads-teaas-3768", event.target.value, event)}
        >
          {data.option14.map((row) => renderOption14[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-teaas-3777", "select")}
          data-f={"owner"}
          style={{ width: "190px" }}
          data-native-key="leads-teaas-3777"
          value={ui.value("leads-teaas-3777", "")}
          onChange={(event) => ui.change("leads-teaas-3777", event.target.value, event)}
        >
          {data.option15.map((row) => renderOption15[row[0]](ui, row))}
        </select>
        <span
          className={ui.className("leads-teaas-3798", "muted v12cnt")}
          style={{ marginLeft: "auto" }}
          data-native-key="leads-teaas-3798"
        >
          {ui.text("leads-teaas-3799", "6 of 6")}
        </span>
        <button
          className={ui.className("leads-teaas-3800", "btn primary")}
          data-a={"new"}
          type={"button"}
          data-native-key="leads-teaas-3800"
          onClick={(event) => ui.activate("leads-teaas-3800", event)}
        >
          {ui.text("leads-teaas-3801", "+ New TEaaS lead")}
        </button>
      </div>
      <div
        className={ui.className("leads-teaas-3802", "v12note note")}
        style={{ margin: "0 0 8px" }}
        data-native-key="leads-teaas-3802"
      >
        {ui.text("leads-teaas-3803", "Sorted by ")}
        <b data-native-key="leads-teaas-3804">{ui.text("leads-teaas-3805", "Score")}</b>
        {ui.text(
          "leads-teaas-3806",
          ", high to low / Z to A. Click any column heading to sort; click again to reverse.",
        )}
      </div>
      <Tablewrap ui={ui} />
      <div
        className={ui.className("leads-teaas-4162", "note v12foot")}
        style={{ marginTop: "10px" }}
        data-native-key="leads-teaas-4162"
      >
        {ui.text(
          "leads-teaas-4163",
          "Heat load counts a boiler at 600 kcal per kg of steam. Saving = their fuel bill today − the TEaaS bill at the tariffs on the lead. Scored with the Industrial rubric: heat load 30 · saving 20 · current fuel 15 · contact 15 · stage 20. The equipment list follows the industry (Admin › Masters).",
        )}
      </div>
    </div>
  )
}
