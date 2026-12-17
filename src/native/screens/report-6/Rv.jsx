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
    <div className={ui.className("report-6-2570", "rv")} data-native-key="report-6-2570">
      <div className={ui.className("report-6-2571", "rv-hero")} data-native-key="report-6-2571">
        <button
          type={"button"}
          className={ui.className("report-6-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-6-2572"
          onClick={(event) => ui.activate("report-6-2572", event)}
        >
          {ui.text("report-6-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-6-2574", "rv-hrow")} data-native-key="report-6-2574">
          <div className={ui.className("report-6-2575", "rv-htxt")} data-native-key="report-6-2575">
            <span className={ui.className("report-6-2576", "rv-no")} data-native-key="report-6-2576">
              {ui.text("report-6-2577", "REPORT 06")}
            </span>
            <h2 data-native-key="report-6-2578" onClick={(event) => ui.fold("report-6-2578", event)}>
              {ui.text("report-6-2579", "Site check-ins")}
            </h2>
            <p data-native-key="report-6-2580">
              {ui.text(
                "report-6-2581",
                "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
              )}
            </p>
          </div>
          <div className={ui.className("report-6-2582", "rv-dl")} data-native-key="report-6-2582">
            <button
              type={"button"}
              className={ui.className("report-6-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-6-2583"
              onClick={(event) => ui.activate("report-6-2583", event)}
            >
              {ui.text("report-6-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-6-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-6-2585"
              onClick={(event) => ui.activate("report-6-2585", event)}
            >
              {ui.text("report-6-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-6-2587", "card rv-ctl")} data-native-key="report-6-2587">
        <label data-native-key="report-6-2588">
          {ui.text("report-6-2589", "Period")}
          <select
            className={ui.className("report-6-2590", "select")}
            data-rv={"p"}
            data-native-key="report-6-2590"
            value={ui.value("report-6-2590", "all")}
            onChange={(event) => ui.change("report-6-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-6-2609">
          {ui.text("report-6-2610", "Member")}
          <select
            className={ui.className("report-6-2611", "select")}
            data-rvf={"p"}
            data-native-key="report-6-2611"
            value={ui.value("report-6-2611", "")}
            onChange={(event) => ui.change("report-6-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-6-2628">
          {ui.text("report-6-2629", "Outcome")}
          <select
            className={ui.className("report-6-2630", "select")}
            data-rvf={"o"}
            data-native-key="report-6-2630"
            value={ui.value("report-6-2630", "")}
            onChange={(event) => ui.change("report-6-2630", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-6-2639">
          {ui.text("report-6-2640", "Inside 200 m")}
          <select
            className={ui.className("report-6-2641", "select")}
            data-rvf={"inside"}
            data-native-key="report-6-2641"
            value={ui.value("report-6-2641", "")}
            onChange={(event) => ui.change("report-6-2641", event.target.value, event)}
          >
            <option data-native-key="report-6-2642">{ui.text("report-6-2643", "All")}</option>
            <option data-native-key="report-6-2644">{ui.text("report-6-2645", "No")}</option>
            <option data-native-key="report-6-2646">{ui.text("report-6-2647", "Yes")}</option>
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-6-2648", "btn")}
          data-rv={"reset"}
          data-native-key="report-6-2648"
          onClick={(event) => ui.activate("report-6-2648", event)}
        >
          {ui.text("report-6-2649", "Reset")}
        </button>
        <div className={ui.className("report-6-2650", "rv-scope")} data-native-key="report-6-2650">
          <b data-native-key="report-6-2651">{ui.text("report-6-2652", "01-Nov-2026 to 03-Dec-2026")}</b>
          {ui.text("report-6-2653", " · No filters (everything) · 466 of 466 rows")}
          <span className={ui.className("report-6-2654", "rv-hint")} data-native-key="report-6-2654">
            {ui.text("report-6-2655", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-6-2656", "rv-tiles")} data-native-key="report-6-2656">
        {data.divItem43.map((row) => renderDivItem43[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-6-3017", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-6-3017"
      >
        <h4 data-native-key="report-6-3018" onClick={(event) => ui.fold("report-6-3018", event)}>
          {ui.text("report-6-3019", "All rows")}
        </h4>
        <div className={ui.className("report-6-3020", "sub")} data-native-key="report-6-3020">
          {ui.text(
            "report-6-3021",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Lead page › Site visit check-in / check-out (200 m radius) and Field Activity › Today’s check-ins",
          )}
        </div>
        <div className={ui.className("report-6-3022", "rv-tbl")} data-native-key="report-6-3022">
          <table className={ui.className("report-6-3023", "rv-t")} data-native-key="report-6-3023">
            <thead data-native-key="report-6-3024">
              <tr data-native-key="report-6-3025" onClick={(event) => ui.activate("report-6-3025", event)}>
                {data.headerCell48.map((row) => renderHeaderCell48[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-6-3056">
              {ui.rows("report-6-3056", <>{data.tableRow49.map((row) => renderTableRow49[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <div className={ui.className("report-6-9486", "rv-more")} data-native-key="report-6-9486">
          {ui.text("report-6-9487", "Showing 200 of 466 rows")}
          <button
            type={"button"}
            className={ui.className("report-6-9488", "btn sm")}
            data-rv={"all"}
            data-native-key="report-6-9488"
            onClick={(event) => ui.activate("report-6-9488", event)}
          >
            {ui.text("report-6-9489", "Show all rows")}
          </button>
        </div>
      </div>
    </div>
  )
}
