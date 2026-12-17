import { renderOption5, renderOption6, renderOption7 } from "./rows"
import data from "./data.json"

export default function V12pane({ ui }) {
  return (
    <div
      className={ui.className("leads-2773", "v12pane")}
      data-seg={"retail"}
      style={{ display: "none" }}
      data-native-key="leads-2773"
      onClick={(event) => ui.activate("leads-2773", event)}
    >
      <div className={ui.className("leads-2774", "kpis")} data-native-key="leads-2774"></div>
      <div className={ui.className("leads-2775", "toolbar")} data-native-key="leads-2775">
        <div className={ui.className("leads-2776", "grow")} data-native-key="leads-2776">
          <input
            className={ui.className("leads-2777", "input")}
            data-f={"q"}
            placeholder={"Search customer, area, brand, vendor, contact…"}
            data-native-key="leads-2777"
            value={ui.value("leads-2777", "")}
            onChange={(event) => ui.change("leads-2777", event.target.value, event)}
          />
        </div>
        <select
          className={ui.className("leads-2778", "select")}
          data-f={"stage"}
          style={{ width: "150px" }}
          data-native-key="leads-2778"
          value={ui.value("leads-2778", "")}
          onChange={(event) => ui.change("leads-2778", event.target.value, event)}
        >
          {data.option5.map((row) => renderOption5[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-2799", "select")}
          data-f={"prio"}
          style={{ width: "140px" }}
          data-native-key="leads-2799"
          value={ui.value("leads-2799", "")}
          onChange={(event) => ui.change("leads-2799", event.target.value, event)}
        >
          {data.option6.map((row) => renderOption6[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-2808", "select")}
          data-f={"owner"}
          style={{ width: "190px" }}
          data-native-key="leads-2808"
          value={ui.value("leads-2808", "")}
          onChange={(event) => ui.change("leads-2808", event.target.value, event)}
        >
          {data.option7.map((row) => renderOption7[row[0]](ui, row))}
        </select>
        <select
          className={ui.className("leads-2829", "select v12role")}
          style={{ width: "200px" }}
          title={"Demo only — margin figures are shown to Admin only"}
          data-native-key="leads-2829"
          value={ui.value("leads-2829", "se")}
          onChange={(event) => ui.change("leads-2829", event.target.value, event)}
        >
          <option data-native-key="leads-2830">{ui.text("leads-2831", "Viewing as Sales engineer")}</option>
          <option data-native-key="leads-2832">{ui.text("leads-2833", "Viewing as Admin")}</option>
        </select>
        <span
          className={ui.className("leads-2834", "muted v12cnt")}
          style={{ marginLeft: "auto" }}
          data-native-key="leads-2834"
        ></span>
        <button
          className={ui.className("leads-2835", "btn primary")}
          data-a={"new"}
          type={"button"}
          data-native-key="leads-2835"
          onClick={(event) => ui.activate("leads-2835", event)}
        >
          {ui.text("leads-2836", "+ New retail lead")}
        </button>
      </div>
      <div
        className={ui.className("leads-2837", "v12note note")}
        style={{ margin: "0 0 8px" }}
        data-native-key="leads-2837"
      ></div>
      <div className={ui.className("leads-2838", "tablewrap")} data-native-key="leads-2838">
        <table style={{ minWidth: "1180px" }} data-native-key="leads-2839">
          <thead data-native-key="leads-2840"></thead>
          <tbody data-native-key="leads-2841">{ui.rows("leads-2841", <></>)}</tbody>
        </table>
        <div
          className={ui.className("leads-2842", "v12empty muted")}
          hidden={true}
          style={{ padding: "24px", textAlign: "center" }}
          data-native-key="leads-2842"
        >
          {ui.text("leads-2843", "No leads match these filters.")}
        </div>
      </div>
      <div
        className={ui.className("leads-2844", "note v12foot")}
        style={{ marginTop: "10px" }}
        data-native-key="leads-2844"
      ></div>
    </div>
  )
}
