import RvBd from "./RvBd"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderDivItem43,
  renderHeaderCell48,
  renderTableRow49,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-3-2570", "rv")} data-native-key="report-3-2570">
      <div className={ui.className("report-3-2571", "rv-hero")} data-native-key="report-3-2571">
        <button
          type={"button"}
          className={ui.className("report-3-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-3-2572"
          onClick={(event) => ui.activate("report-3-2572", event)}
        >
          {ui.text("report-3-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-3-2574", "rv-hrow")} data-native-key="report-3-2574">
          <div className={ui.className("report-3-2575", "rv-htxt")} data-native-key="report-3-2575">
            <span className={ui.className("report-3-2576", "rv-no")} data-native-key="report-3-2576">
              {ui.text("report-3-2577", "REPORT 03")}
            </span>
            <h2 data-native-key="report-3-2578" onClick={(event) => ui.fold("report-3-2578", event)}>
              {ui.text("report-3-2579", "Tasks")}
            </h2>
            <p data-native-key="report-3-2580">
              {ui.text(
                "report-3-2581",
                "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
              )}
            </p>
          </div>
          <div className={ui.className("report-3-2582", "rv-dl")} data-native-key="report-3-2582">
            <button
              type={"button"}
              className={ui.className("report-3-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-3-2583"
              onClick={(event) => ui.activate("report-3-2583", event)}
            >
              {ui.text("report-3-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-3-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-3-2585"
              onClick={(event) => ui.activate("report-3-2585", event)}
            >
              {ui.text("report-3-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-3-2587", "card rv-ctl")} data-native-key="report-3-2587">
        <label data-native-key="report-3-2588">
          {ui.text("report-3-2589", "Period")}
          <select
            className={ui.className("report-3-2590", "select")}
            data-rv={"p"}
            data-native-key="report-3-2590"
            value={ui.value("report-3-2590", "all")}
            onChange={(event) => ui.change("report-3-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-3-2609">
          {ui.text("report-3-2610", "Assignee (first)")}
          <select
            className={ui.className("report-3-2611", "select")}
            data-rvf={"a"}
            data-native-key="report-3-2611"
            value={ui.value("report-3-2611", "")}
            onChange={(event) => ui.change("report-3-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-3-2634">
          {ui.text("report-3-2635", "Priority")}
          <select
            className={ui.className("report-3-2636", "select")}
            data-rvf={"p"}
            data-native-key="report-3-2636"
            value={ui.value("report-3-2636", "")}
            onChange={(event) => ui.change("report-3-2636", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-3-2647">
          {ui.text("report-3-2648", "Type")}
          <select
            className={ui.className("report-3-2649", "select")}
            data-rvf={"auto"}
            data-native-key="report-3-2649"
            value={ui.value("report-3-2649", "")}
            onChange={(event) => ui.change("report-3-2649", event.target.value, event)}
          >
            <option data-native-key="report-3-2650">{ui.text("report-3-2651", "All")}</option>
            <option data-native-key="report-3-2652">{ui.text("report-3-2653", "Follow-up (auto)")}</option>
            <option data-native-key="report-3-2654">{ui.text("report-3-2655", "Manual")}</option>
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-3-2656", "btn")}
          data-rv={"reset"}
          data-native-key="report-3-2656"
          onClick={(event) => ui.activate("report-3-2656", event)}
        >
          {ui.text("report-3-2657", "Reset")}
        </button>
        <div className={ui.className("report-3-2658", "rv-scope")} data-native-key="report-3-2658">
          <b data-native-key="report-3-2659">{ui.text("report-3-2660", "All tasks in Grid as on 03-Dec-2026")}</b>
          {ui.text("report-3-2661", " · No filters (everything) · 56 of 56 rows")}
          <span className={ui.className("report-3-2662", "rv-hint")} data-native-key="report-3-2662">
            {ui.text("report-3-2663", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-3-2664", "rv-tiles")} data-native-key="report-3-2664">
        {data.divItem43.map((row) => renderDivItem43[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-3-2966", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-3-2966"
      >
        <h4 data-native-key="report-3-2967" onClick={(event) => ui.fold("report-3-2967", event)}>
          {ui.text("report-3-2968", "All rows")}
        </h4>
        <div className={ui.className("report-3-2969", "sub")} data-native-key="report-3-2969">
          {ui.text(
            "report-3-2970",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Tasks board (To-Do · This Week · In Progress · Done), including the follow-up tasks created from leads",
          )}
        </div>
        <div className={ui.className("report-3-2971", "rv-tbl")} data-native-key="report-3-2971">
          <table className={ui.className("report-3-2972", "rv-t")} data-native-key="report-3-2972">
            <thead data-native-key="report-3-2973">
              <tr data-native-key="report-3-2974" onClick={(event) => ui.activate("report-3-2974", event)}>
                {data.headerCell48.map((row) => renderHeaderCell48[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-3-3005">
              {ui.rows("report-3-3005", <>{data.tableRow49.map((row) => renderTableRow49[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-3-4810", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-3-4810"
      >
        <h4 data-native-key="report-3-4811" onClick={(event) => ui.fold("report-3-4811", event)}>
          {ui.text("report-3-4812", "Notes")}
        </h4>
        <ul className={ui.className("report-3-4813", "rv-note")} data-native-key="report-3-4813">
          <li data-native-key="report-3-4814">
            {ui.text("report-3-4815", "A task assigned to two or more people closes when any one of them finishes it.")}
          </li>
        </ul>
      </div>
    </div>
  )
}
