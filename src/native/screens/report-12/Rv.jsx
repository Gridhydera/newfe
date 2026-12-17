import RvBd from "./RvBd"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderHeaderCell49,
  renderTableRow50,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-12-2570", "rv")} data-native-key="report-12-2570">
      <div className={ui.className("report-12-2571", "rv-hero")} data-native-key="report-12-2571">
        <button
          type={"button"}
          className={ui.className("report-12-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-12-2572"
          onClick={(event) => ui.activate("report-12-2572", event)}
        >
          {ui.text("report-12-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-12-2574", "rv-hrow")} data-native-key="report-12-2574">
          <div className={ui.className("report-12-2575", "rv-htxt")} data-native-key="report-12-2575">
            <span className={ui.className("report-12-2576", "rv-no")} data-native-key="report-12-2576">
              {ui.text("report-12-2577", "REPORT 12")}
            </span>
            <h2 data-native-key="report-12-2578" onClick={(event) => ui.fold("report-12-2578", event)}>
              {ui.text("report-12-2579", "System activity")}
            </h2>
            <p data-native-key="report-12-2580">
              {ui.text(
                "report-12-2581",
                "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
              )}
            </p>
          </div>
          <div className={ui.className("report-12-2582", "rv-dl")} data-native-key="report-12-2582">
            <button
              type={"button"}
              className={ui.className("report-12-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-12-2583"
              onClick={(event) => ui.activate("report-12-2583", event)}
            >
              {ui.text("report-12-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-12-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-12-2585"
              onClick={(event) => ui.activate("report-12-2585", event)}
            >
              {ui.text("report-12-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-12-2587", "card rv-ctl")} data-native-key="report-12-2587">
        <label data-native-key="report-12-2588">
          {ui.text("report-12-2589", "Period")}
          <select
            className={ui.className("report-12-2590", "select")}
            data-rv={"p"}
            data-native-key="report-12-2590"
            value={ui.value("report-12-2590", "all")}
            onChange={(event) => ui.change("report-12-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-12-2609">
          {ui.text("report-12-2610", "User")}
          <select
            className={ui.className("report-12-2611", "select")}
            data-rvf={"u"}
            data-native-key="report-12-2611"
            value={ui.value("report-12-2611", "")}
            onChange={(event) => ui.change("report-12-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-12-2638">
          {ui.text("report-12-2639", "Module")}
          <select
            className={ui.className("report-12-2640", "select")}
            data-rvf={"mod"}
            data-native-key="report-12-2640"
            value={ui.value("report-12-2640", "")}
            onChange={(event) => ui.change("report-12-2640", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-12-2661">
          {ui.text("report-12-2662", "Action")}
          <select
            className={ui.className("report-12-2663", "select")}
            data-rvf={"a"}
            data-native-key="report-12-2663"
            value={ui.value("report-12-2663", "")}
            onChange={(event) => ui.change("report-12-2663", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-12-2696", "btn")}
          data-rv={"reset"}
          data-native-key="report-12-2696"
          onClick={(event) => ui.activate("report-12-2696", event)}
        >
          {ui.text("report-12-2697", "Reset")}
        </button>
        <div className={ui.className("report-12-2698", "rv-scope")} data-native-key="report-12-2698">
          <b data-native-key="report-12-2699">{ui.text("report-12-2700", "01-Nov-2026 to 03-Dec-2026")}</b>
          {ui.text("report-12-2701", " · No filters (everything) · 1335 of 1335 rows")}
          <span className={ui.className("report-12-2702", "rv-hint")} data-native-key="report-12-2702">
            {ui.text("report-12-2703", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-12-2704", "rv-tiles")} data-native-key="report-12-2704">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-12-3353", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-12-3353"
      >
        <h4 data-native-key="report-12-3354" onClick={(event) => ui.fold("report-12-3354", event)}>
          {ui.text("report-12-3355", "All rows")}
        </h4>
        <div className={ui.className("report-12-3356", "sub")} data-native-key="report-12-3356">
          {ui.text(
            "report-12-3357",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: System activity (admin) — the audit log written by every module",
          )}
        </div>
        <div className={ui.className("report-12-3358", "rv-tbl")} data-native-key="report-12-3358">
          <table className={ui.className("report-12-3359", "rv-t")} data-native-key="report-12-3359">
            <thead data-native-key="report-12-3360">
              <tr data-native-key="report-12-3361" onClick={(event) => ui.activate("report-12-3361", event)}>
                {data.headerCell49.map((row) => renderHeaderCell49[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-12-3384">
              {ui.rows("report-12-3384", <>{data.tableRow50.map((row) => renderTableRow50[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <div className={ui.className("report-12-7985", "rv-more")} data-native-key="report-12-7985">
          {ui.text("report-12-7986", "Showing 200 of 1335 rows")}
          <button
            type={"button"}
            className={ui.className("report-12-7987", "btn sm")}
            data-rv={"all"}
            data-native-key="report-12-7987"
            onClick={(event) => ui.activate("report-12-7987", event)}
          >
            {ui.text("report-12-7988", "Show all rows")}
          </button>
        </div>
      </div>
    </div>
  )
}
