import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderDivItem43,
  renderDivItem44,
  renderHeaderCell45,
  renderTableRow46,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-4-2570", "rv")} data-native-key="report-4-2570">
      <div className={ui.className("report-4-2571", "rv-hero")} data-native-key="report-4-2571">
        <button
          type={"button"}
          className={ui.className("report-4-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-4-2572"
          onClick={(event) => ui.activate("report-4-2572", event)}
        >
          {ui.text("report-4-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-4-2574", "rv-hrow")} data-native-key="report-4-2574">
          <div className={ui.className("report-4-2575", "rv-htxt")} data-native-key="report-4-2575">
            <span className={ui.className("report-4-2576", "rv-no")} data-native-key="report-4-2576">
              {ui.text("report-4-2577", "REPORT 04")}
            </span>
            <h2 data-native-key="report-4-2578" onClick={(event) => ui.fold("report-4-2578", event)}>
              {ui.text("report-4-2579", "Team performance")}
            </h2>
            <p data-native-key="report-4-2580">
              {ui.text(
                "report-4-2581",
                "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
              )}
            </p>
          </div>
          <div className={ui.className("report-4-2582", "rv-dl")} data-native-key="report-4-2582">
            <button
              type={"button"}
              className={ui.className("report-4-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-4-2583"
              onClick={(event) => ui.activate("report-4-2583", event)}
            >
              {ui.text("report-4-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-4-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-4-2585"
              onClick={(event) => ui.activate("report-4-2585", event)}
            >
              {ui.text("report-4-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-4-2587", "card rv-ctl")} data-native-key="report-4-2587">
        <label data-native-key="report-4-2588">
          {ui.text("report-4-2589", "Period")}
          <select
            className={ui.className("report-4-2590", "select")}
            data-rv={"p"}
            data-native-key="report-4-2590"
            value={ui.value("report-4-2590", "all")}
            onChange={(event) => ui.change("report-4-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-4-2609">
          {ui.text("report-4-2610", "Member")}
          <select
            className={ui.className("report-4-2611", "select")}
            data-rvf={"p"}
            data-native-key="report-4-2611"
            value={ui.value("report-4-2611", "")}
            onChange={(event) => ui.change("report-4-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-4-2628">
          {ui.text("report-4-2629", "Manager")}
          <select
            className={ui.className("report-4-2630", "select")}
            data-rvf={"mgr"}
            data-native-key="report-4-2630"
            value={ui.value("report-4-2630", "")}
            onChange={(event) => ui.change("report-4-2630", event.target.value, event)}
          >
            <option data-native-key="report-4-2631">{ui.text("report-4-2632", "All")}</option>
            <option data-native-key="report-4-2633">{ui.text("report-4-2634", "Dhiraj")}</option>
            <option data-native-key="report-4-2635">{ui.text("report-4-2636", "Priya")}</option>
          </select>
        </label>
        <label data-native-key="report-4-2637">
          {ui.text("report-4-2638", "Month")}
          <select
            className={ui.className("report-4-2639", "select")}
            data-rvf={"m"}
            data-native-key="report-4-2639"
            value={ui.value("report-4-2639", "")}
            onChange={(event) => ui.change("report-4-2639", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-4-2654", "btn")}
          data-rv={"reset"}
          data-native-key="report-4-2654"
          onClick={(event) => ui.activate("report-4-2654", event)}
        >
          {ui.text("report-4-2655", "Reset")}
        </button>
        <div className={ui.className("report-4-2656", "rv-scope")} data-native-key="report-4-2656">
          <b data-native-key="report-4-2657">{ui.text("report-4-2658", "Jul-2026 to Dec-2026 (December = 1–3 Dec)")}</b>
          {ui.text("report-4-2659", " · No filters (everything) · 42 of 42 rows")}
          <span className={ui.className("report-4-2660", "rv-hint")} data-native-key="report-4-2660">
            {ui.text("report-4-2661", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-4-2662", "rv-tiles")} data-native-key="report-4-2662">
        {data.divItem43.map((row) => renderDivItem43[row[0]](ui, row))}
      </div>
      <div className={ui.className("report-4-2701", "rv-bd")} data-native-key="report-4-2701">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <div
        className={ui.className("report-4-3096", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-4-3096"
      >
        <h4 data-native-key="report-4-3097" onClick={(event) => ui.fold("report-4-3097", event)}>
          {ui.text("report-4-3098", "All rows")}
        </h4>
        <div className={ui.className("report-4-3099", "sub")} data-native-key="report-4-3099">
          {ui.text(
            "report-4-3100",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads, Field Activity, Tasks, Attendance and the Grid score from the performance model",
          )}
        </div>
        <div className={ui.className("report-4-3101", "rv-tbl")} data-native-key="report-4-3101">
          <table className={ui.className("report-4-3102", "rv-t")} data-native-key="report-4-3102">
            <thead data-native-key="report-4-3103">
              <tr data-native-key="report-4-3104" onClick={(event) => ui.activate("report-4-3104", event)}>
                {data.headerCell45.map((row) => renderHeaderCell45[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-4-3137">
              {ui.rows("report-4-3137", <>{data.tableRow46.map((row) => renderTableRow46[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-4-4524", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-4-4524"
      >
        <h4 data-native-key="report-4-4525" onClick={(event) => ui.fold("report-4-4525", event)}>
          {ui.text("report-4-4526", "Notes")}
        </h4>
        <ul className={ui.className("report-4-4527", "rv-note")} data-native-key="report-4-4527">
          <li data-native-key="report-4-4528">
            {ui.text(
              "report-4-4529",
              "Grid score follows the locked performance model (volume, conversion, discipline and field work). Sample values.",
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}
