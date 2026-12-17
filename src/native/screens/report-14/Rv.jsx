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
    <div className={ui.className("report-14-2570", "rv")} data-native-key="report-14-2570">
      <div className={ui.className("report-14-2571", "rv-hero")} data-native-key="report-14-2571">
        <button
          type={"button"}
          className={ui.className("report-14-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-14-2572"
          onClick={(event) => ui.activate("report-14-2572", event)}
        >
          {ui.text("report-14-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-14-2574", "rv-hrow")} data-native-key="report-14-2574">
          <div className={ui.className("report-14-2575", "rv-htxt")} data-native-key="report-14-2575">
            <span className={ui.className("report-14-2576", "rv-no")} data-native-key="report-14-2576">
              {ui.text("report-14-2577", "REPORT 14")}
            </span>
            <h2 data-native-key="report-14-2578" onClick={(event) => ui.fold("report-14-2578", event)}>
              {ui.text("report-14-2579", "Retail Business refills")}
            </h2>
            <p data-native-key="report-14-2580">
              {ui.text(
                "report-14-2581",
                "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
              )}
            </p>
          </div>
          <div className={ui.className("report-14-2582", "rv-dl")} data-native-key="report-14-2582">
            <button
              type={"button"}
              className={ui.className("report-14-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-14-2583"
              onClick={(event) => ui.activate("report-14-2583", event)}
            >
              {ui.text("report-14-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-14-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-14-2585"
              onClick={(event) => ui.activate("report-14-2585", event)}
            >
              {ui.text("report-14-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-14-2587", "card rv-ctl")} data-native-key="report-14-2587">
        <label data-native-key="report-14-2588">
          {ui.text("report-14-2589", "Period")}
          <select
            className={ui.className("report-14-2590", "select")}
            data-rv={"p"}
            data-native-key="report-14-2590"
            value={ui.value("report-14-2590", "all")}
            onChange={(event) => ui.change("report-14-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-14-2609">
          {ui.text("report-14-2610", "Customer")}
          <select
            className={ui.className("report-14-2611", "select")}
            data-rvf={"n"}
            data-native-key="report-14-2611"
            value={ui.value("report-14-2611", "")}
            onChange={(event) => ui.change("report-14-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-14-2630">
          {ui.text("report-14-2631", "Cylinder")}
          <select
            className={ui.className("report-14-2632", "select")}
            data-rvf={"cyl"}
            data-native-key="report-14-2632"
            value={ui.value("report-14-2632", "")}
            onChange={(event) => ui.change("report-14-2632", event.target.value, event)}
          >
            <option data-native-key="report-14-2633">{ui.text("report-14-2634", "All")}</option>
            <option data-native-key="report-14-2635">{ui.text("report-14-2636", "19 kg")}</option>
            <option data-native-key="report-14-2637">{ui.text("report-14-2638", "47.5 kg")}</option>
          </select>
        </label>
        <label data-native-key="report-14-2639">
          {ui.text("report-14-2640", "Month")}
          <select
            className={ui.className("report-14-2641", "select")}
            data-rvf={"m"}
            data-native-key="report-14-2641"
            value={ui.value("report-14-2641", "")}
            onChange={(event) => ui.change("report-14-2641", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-14-2656", "btn")}
          data-rv={"reset"}
          data-native-key="report-14-2656"
          onClick={(event) => ui.activate("report-14-2656", event)}
        >
          {ui.text("report-14-2657", "Reset")}
        </button>
        <div className={ui.className("report-14-2658", "rv-scope")} data-native-key="report-14-2658">
          <b data-native-key="report-14-2659">{ui.text("report-14-2660", "Deliveries 01-Jul-2026 to 03-Dec-2026")}</b>
          {ui.text("report-14-2661", " · No filters (everything) · 181 of 181 rows")}
          <span className={ui.className("report-14-2662", "rv-hint")} data-native-key="report-14-2662">
            {ui.text("report-14-2663", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-14-2664", "rv-tiles")} data-native-key="report-14-2664">
        {data.divItem43.map((row) => renderDivItem43[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-14-3019", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-14-3019"
      >
        <h4 data-native-key="report-14-3020" onClick={(event) => ui.fold("report-14-3020", event)}>
          {ui.text("report-14-3021", "All rows")}
        </h4>
        <div className={ui.className("report-14-3022", "sub")} data-native-key="report-14-3022">
          {ui.text(
            "report-14-3023",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › Retail Business (supplying customers) and the refill log",
          )}
        </div>
        <div className={ui.className("report-14-3024", "rv-tbl")} data-native-key="report-14-3024">
          <table className={ui.className("report-14-3025", "rv-t")} data-native-key="report-14-3025">
            <thead data-native-key="report-14-3026">
              <tr data-native-key="report-14-3027" onClick={(event) => ui.activate("report-14-3027", event)}>
                {data.headerCell48.map((row) => renderHeaderCell48[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-14-3066">
              {ui.rows("report-14-3066", <>{data.tableRow49.map((row) => renderTableRow49[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-14-10118", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-14-10118"
      >
        <h4 data-native-key="report-14-10119" onClick={(event) => ui.fold("report-14-10119", event)}>
          {ui.text("report-14-10120", "Notes")}
        </h4>
        <ul className={ui.className("report-14-10121", "rv-note")} data-native-key="report-14-10121">
          <li data-native-key="report-14-10122">
            {ui.text(
              "report-14-10123",
              "Each invoice is priced from the price basis and the Admin retail price list in force on the delivery date. Margin is not shown in this report — it is Admin-only (Report 17).",
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}
