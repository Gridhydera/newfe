import { renderOption12, renderOption13, renderOption14 } from "./rows"
import data from "./data.json"

export default function V12pane2({ ui }) {
  return (
    <div
      className={ui.className("leads-retail-3700", "v12pane")}
      data-seg={"teaas"}
      style={{ display: "none" }}
      data-native-key="leads-retail-3700"
      onClick={(event) => ui.activate("leads-retail-3700", event)}
    >
      <div className={ui.className("leads-retail-3701", "kpis")} data-native-key="leads-retail-3701"></div>
      <div className={ui.className("leads-retail-3702", "toolbar")} data-native-key="leads-retail-3702">
        <div className={ui.className("leads-retail-3703", "grow")} data-native-key="leads-retail-3703">
          <input
            className={ui.className("leads-retail-3704", "input")}
            data-f={"q"}
            placeholder={"Search company, city, industry, equipment, fuel…"}
            data-native-key="leads-retail-3704"
            value={ui.value("leads-retail-3704", "")}
            onChange={(event) => ui.change("leads-retail-3704", event.target.value, event)}
          />
        </div>
        <select
          className={ui.className("leads-retail-3705", "select")}
          data-f={"stage"}
          style={{ width: "150px" }}
          data-native-key="leads-retail-3705"
          value={ui.value("leads-retail-3705", "")}
          onChange={(event) => ui.change("leads-retail-3705", event.target.value, event)}
        >
          {data.option12.map((row) => renderOption12[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-retail-3726", "select")}
          data-f={"prio"}
          style={{ width: "140px" }}
          data-native-key="leads-retail-3726"
          value={ui.value("leads-retail-3726", "")}
          onChange={(event) => ui.change("leads-retail-3726", event.target.value, event)}
        >
          {data.option13.map((row) => renderOption13[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-retail-3735", "select")}
          data-f={"owner"}
          style={{ width: "190px" }}
          data-native-key="leads-retail-3735"
          value={ui.value("leads-retail-3735", "")}
          onChange={(event) => ui.change("leads-retail-3735", event.target.value, event)}
        >
          {data.option14.map((row) => renderOption14[row[0]](ui, row))}
        </select>
        <span
          className={ui.className("leads-retail-3756", "muted v12cnt")}
          style={{ marginLeft: "auto" }}
          data-native-key="leads-retail-3756"
        ></span>
        <button
          className={ui.className("leads-retail-3757", "btn primary")}
          data-a={"new"}
          type={"button"}
          data-native-key="leads-retail-3757"
          onClick={(event) => ui.activate("leads-retail-3757", event)}
        >
          {ui.text("leads-retail-3758", "+ New TEaaS lead")}
        </button>
      </div>
      <div
        className={ui.className("leads-retail-3759", "v12note note")}
        style={{ margin: "0 0 8px" }}
        data-native-key="leads-retail-3759"
      ></div>
      <div className={ui.className("leads-retail-3760", "tablewrap")} data-native-key="leads-retail-3760">
        <table style={{ minWidth: "1300px" }} data-native-key="leads-retail-3761">
          <thead data-native-key="leads-retail-3762"></thead>
          <tbody data-native-key="leads-retail-3763">{ui.rows("leads-retail-3763", <></>)}</tbody>
        </table>
        <div
          className={ui.className("leads-retail-3764", "v12empty muted")}
          hidden={true}
          style={{ padding: "24px", textAlign: "center" }}
          data-native-key="leads-retail-3764"
        >
          {ui.text("leads-retail-3765", "No leads match these filters.")}
        </div>
      </div>
      <div
        className={ui.className("leads-retail-3766", "note v12foot")}
        style={{ marginTop: "10px" }}
        data-native-key="leads-retail-3766"
      ></div>
    </div>
  )
}
