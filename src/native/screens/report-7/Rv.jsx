import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderSpanItem45,
  renderGItem46,
  renderLineItem47,
  renderGItem48,
  renderHeaderCell49,
  renderTableRow50,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-7-2570", "rv")} data-native-key="report-7-2570">
      <div className={ui.className("report-7-2571", "rv-hero")} data-native-key="report-7-2571">
        <button
          type={"button"}
          className={ui.className("report-7-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-7-2572"
          onClick={(event) => ui.activate("report-7-2572", event)}
        >
          {ui.text("report-7-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-7-2574", "rv-hrow")} data-native-key="report-7-2574">
          <div className={ui.className("report-7-2575", "rv-htxt")} data-native-key="report-7-2575">
            <span className={ui.className("report-7-2576", "rv-no")} data-native-key="report-7-2576">
              {ui.text("report-7-2577", "REPORT 07")}
            </span>
            <h2 data-native-key="report-7-2578" onClick={(event) => ui.fold("report-7-2578", event)}>
              {ui.text("report-7-2579", "Attendance")}
            </h2>
            <p data-native-key="report-7-2580">
              {ui.text(
                "report-7-2581",
                "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
              )}
            </p>
          </div>
          <div className={ui.className("report-7-2582", "rv-dl")} data-native-key="report-7-2582">
            <button
              type={"button"}
              className={ui.className("report-7-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-7-2583"
              onClick={(event) => ui.activate("report-7-2583", event)}
            >
              {ui.text("report-7-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-7-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-7-2585"
              onClick={(event) => ui.activate("report-7-2585", event)}
            >
              {ui.text("report-7-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-7-2587", "card rv-ctl")} data-native-key="report-7-2587">
        <label data-native-key="report-7-2588">
          {ui.text("report-7-2589", "Period")}
          <select
            className={ui.className("report-7-2590", "select")}
            data-rv={"p"}
            data-native-key="report-7-2590"
            value={ui.value("report-7-2590", "all")}
            onChange={(event) => ui.change("report-7-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-7-2609">
          {ui.text("report-7-2610", "Member")}
          <select
            className={ui.className("report-7-2611", "select")}
            data-rvf={"p"}
            data-native-key="report-7-2611"
            value={ui.value("report-7-2611", "")}
            onChange={(event) => ui.change("report-7-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-7-2630">
          {ui.text("report-7-2631", "Office")}
          <select
            className={ui.className("report-7-2632", "select")}
            data-rvf={"off"}
            data-native-key="report-7-2632"
            value={ui.value("report-7-2632", "")}
            onChange={(event) => ui.change("report-7-2632", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-7-2641">
          {ui.text("report-7-2642", "Status")}
          <select
            className={ui.className("report-7-2643", "select")}
            data-rvf={"st"}
            data-native-key="report-7-2643"
            value={ui.value("report-7-2643", "")}
            onChange={(event) => ui.change("report-7-2643", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-7-2658", "btn")}
          data-rv={"reset"}
          data-native-key="report-7-2658"
          onClick={(event) => ui.activate("report-7-2658", event)}
        >
          {ui.text("report-7-2659", "Reset")}
        </button>
        <div className={ui.className("report-7-2660", "rv-scope")} data-native-key="report-7-2660">
          <b data-native-key="report-7-2661">{ui.text("report-7-2662", "01-Nov-2026 to 03-Dec-2026")}</b>
          {ui.text("report-7-2663", " · No filters (everything) · 264 of 264 rows")}
          <span className={ui.className("report-7-2664", "rv-hint")} data-native-key="report-7-2664">
            {ui.text("report-7-2665", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-7-2666", "rv-tiles")} data-native-key="report-7-2666">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <div className={ui.className("report-7-2704", "rv-bd")} data-native-key="report-7-2704">
        <div
          className={ui.className("report-7-2705", "rv-card")}
          style={{ "--a": "#1B5E3F" }}
          data-native-key="report-7-2705"
        >
          <h4 data-native-key="report-7-2706" onClick={(event) => ui.fold("report-7-2706", event)}>
            {ui.text("report-7-2707", "Status by member")}
          </h4>
          <div className={ui.className("report-7-2708", "sub")} data-native-key="report-7-2708">
            {ui.text("report-7-2709", "Working days only")}
          </div>
          <div className={ui.className("report-7-2710", "rvc-leg")} data-native-key="report-7-2710">
            {data.spanItem45.map((row) => renderSpanItem45[row[0]](ui, row))}
          </div>
          <svg
            viewBox={"0 0 560 212"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-7-2726"
            onClick={(event) => ui.activate("report-7-2726", event)}
          >
            {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-7-2837", "rv-card")}
          style={{ "--a": "#C08A1E" }}
          data-native-key="report-7-2837"
        >
          <h4 data-native-key="report-7-2838" onClick={(event) => ui.fold("report-7-2838", event)}>
            {ui.text("report-7-2839", "Late arrivals per week")}
          </h4>
          <div className={ui.className("report-7-2840", "sub")} data-native-key="report-7-2840">
            {ui.text("report-7-2841", "Count of rows")}
          </div>
          <svg
            viewBox={"0 0 560 230"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-7-2842"
            onClick={(event) => ui.activate("report-7-2842", event)}
          >
            {data.lineItem47.map((row) => renderLineItem47[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-7-2903", "rv-card")}
          style={{ "--a": "#B5462B" }}
          data-native-key="report-7-2903"
        >
          <h4 data-native-key="report-7-2904" onClick={(event) => ui.fold("report-7-2904", event)}>
            {ui.text("report-7-2905", "Average minutes late, when late")}
          </h4>
          <div className={ui.className("report-7-2906", "sub")} data-native-key="report-7-2906">
            {ui.text("report-7-2907", "Average minutes late")}
          </div>
          <svg
            viewBox={"0 0 560 212"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-7-2908"
            onClick={(event) => ui.activate("report-7-2908", event)}
          >
            {data.gItem48.map((row) => renderGItem48[row[0]](ui, row))}
          </svg>
        </div>
      </div>
      <div
        className={ui.className("report-7-2981", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-7-2981"
      >
        <h4 data-native-key="report-7-2982" onClick={(event) => ui.fold("report-7-2982", event)}>
          {ui.text("report-7-2983", "All rows")}
        </h4>
        <div className={ui.className("report-7-2984", "sub")} data-native-key="report-7-2984">
          {ui.text(
            "report-7-2985",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Reporting timings, office check-in from the app, and Field Activity › Mark absent",
          )}
        </div>
        <div className={ui.className("report-7-2986", "rv-tbl")} data-native-key="report-7-2986">
          <table className={ui.className("report-7-2987", "rv-t")} data-native-key="report-7-2987">
            <thead data-native-key="report-7-2988">
              <tr data-native-key="report-7-2989" onClick={(event) => ui.activate("report-7-2989", event)}>
                {data.headerCell49.map((row) => renderHeaderCell49[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-7-3014">
              {ui.rows("report-7-3014", <>{data.tableRow50.map((row) => renderTableRow50[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <div className={ui.className("report-7-8177", "rv-more")} data-native-key="report-7-8177">
          {ui.text("report-7-8178", "Showing 200 of 264 rows")}
          <button
            type={"button"}
            className={ui.className("report-7-8179", "btn sm")}
            data-rv={"all"}
            data-native-key="report-7-8179"
            onClick={(event) => ui.activate("report-7-8179", event)}
          >
            {ui.text("report-7-8180", "Show all rows")}
          </button>
        </div>
      </div>
    </div>
  )
}
