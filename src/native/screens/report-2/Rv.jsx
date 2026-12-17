import RvBd from "./RvBd"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderDivItem43,
  renderHeaderCell50,
  renderTableRow51,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-2-2570", "rv")} data-native-key="report-2-2570">
      <div className={ui.className("report-2-2571", "rv-hero")} data-native-key="report-2-2571">
        <button
          type={"button"}
          className={ui.className("report-2-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-2-2572"
          onClick={(event) => ui.activate("report-2-2572", event)}
        >
          {ui.text("report-2-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-2-2574", "rv-hrow")} data-native-key="report-2-2574">
          <div className={ui.className("report-2-2575", "rv-htxt")} data-native-key="report-2-2575">
            <span className={ui.className("report-2-2576", "rv-no")} data-native-key="report-2-2576">
              {ui.text("report-2-2577", "REPORT 02")}
            </span>
            <h2 data-native-key="report-2-2578" onClick={(event) => ui.fold("report-2-2578", event)}>
              {ui.text("report-2-2579", "Lead follow-ups")}
            </h2>
            <p data-native-key="report-2-2580">
              {ui.text(
                "report-2-2581",
                "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
              )}
            </p>
          </div>
          <div className={ui.className("report-2-2582", "rv-dl")} data-native-key="report-2-2582">
            <button
              type={"button"}
              className={ui.className("report-2-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-2-2583"
              onClick={(event) => ui.activate("report-2-2583", event)}
            >
              {ui.text("report-2-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-2-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-2-2585"
              onClick={(event) => ui.activate("report-2-2585", event)}
            >
              {ui.text("report-2-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-2-2587", "card rv-ctl")} data-native-key="report-2-2587">
        <label data-native-key="report-2-2588">
          {ui.text("report-2-2589", "Period")}
          <select
            className={ui.className("report-2-2590", "select")}
            data-rv={"p"}
            data-native-key="report-2-2590"
            value={ui.value("report-2-2590", "all")}
            onChange={(event) => ui.change("report-2-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-2-2609">
          {ui.text("report-2-2610", "Owner")}
          <select
            className={ui.className("report-2-2611", "select")}
            data-rvf={"owner"}
            data-native-key="report-2-2611"
            value={ui.value("report-2-2611", "")}
            onChange={(event) => ui.change("report-2-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-2-2634">
          {ui.text("report-2-2635", "Channel")}
          <select
            className={ui.className("report-2-2636", "select")}
            data-rvf={"ch"}
            data-native-key="report-2-2636"
            value={ui.value("report-2-2636", "")}
            onChange={(event) => ui.change("report-2-2636", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-2-2649", "btn")}
          data-rv={"reset"}
          data-native-key="report-2-2649"
          onClick={(event) => ui.activate("report-2-2649", event)}
        >
          {ui.text("report-2-2650", "Reset")}
        </button>
        <div className={ui.className("report-2-2651", "rv-scope")} data-native-key="report-2-2651">
          <b data-native-key="report-2-2652">{ui.text("report-2-2653", "Follow-ups due 01-Sep-2026 to 10-Dec-2026")}</b>
          {ui.text("report-2-2654", " · No filters (everything) · 601 of 601 rows")}
          <span className={ui.className("report-2-2655", "rv-hint")} data-native-key="report-2-2655">
            {ui.text("report-2-2656", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-2-2657", "rv-tiles")} data-native-key="report-2-2657">
        {data.divItem43.map((row) => renderDivItem43[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-2-3092", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-2-3092"
      >
        <h4 data-native-key="report-2-3093" onClick={(event) => ui.fold("report-2-3093", event)}>
          {ui.text("report-2-3094", "All rows")}
        </h4>
        <div className={ui.className("report-2-3095", "sub")} data-native-key="report-2-3095">
          {ui.text(
            "report-2-3096",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › follow-up box and the auto-created follow-up tasks (cadence from Priority parameters)",
          )}
        </div>
        <div className={ui.className("report-2-3097", "rv-tbl")} data-native-key="report-2-3097">
          <table className={ui.className("report-2-3098", "rv-t")} data-native-key="report-2-3098">
            <thead data-native-key="report-2-3099">
              <tr data-native-key="report-2-3100" onClick={(event) => ui.activate("report-2-3100", event)}>
                {data.headerCell50.map((row) => renderHeaderCell50[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-2-3123">
              {ui.rows("report-2-3123", <>{data.tableRow51.map((row) => renderTableRow51[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <div className={ui.className("report-2-7924", "rv-more")} data-native-key="report-2-7924">
          {ui.text("report-2-7925", "Showing 200 of 601 rows")}
          <button
            type={"button"}
            className={ui.className("report-2-7926", "btn sm")}
            data-rv={"all"}
            data-native-key="report-2-7926"
            onClick={(event) => ui.activate("report-2-7926", event)}
          >
            {ui.text("report-2-7927", "Show all rows")}
          </button>
        </div>
      </div>
      <div
        className={ui.className("report-2-7928", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-2-7928"
      >
        <h4 data-native-key="report-2-7929" onClick={(event) => ui.fold("report-2-7929", event)}>
          {ui.text("report-2-7930", "Notes")}
        </h4>
        <ul className={ui.className("report-2-7931", "rv-note")} data-native-key="report-2-7931">
          <li data-native-key="report-2-7932">
            {ui.text(
              "report-2-7933",
              "A follow-up counts as on time when it is logged on or before its due date. The next one is scheduled from the stage cadence.",
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}
