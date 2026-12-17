import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderGItem45,
  renderSpanItem46,
  renderGItem47,
  renderLineItem48,
  renderLineItem49,
  renderHeaderCell50,
  renderTableRow51,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-5-2570", "rv")} data-native-key="report-5-2570">
      <div className={ui.className("report-5-2571", "rv-hero")} data-native-key="report-5-2571">
        <button
          type={"button"}
          className={ui.className("report-5-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-5-2572"
          onClick={(event) => ui.activate("report-5-2572", event)}
        >
          {ui.text("report-5-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-5-2574", "rv-hrow")} data-native-key="report-5-2574">
          <div className={ui.className("report-5-2575", "rv-htxt")} data-native-key="report-5-2575">
            <span className={ui.className("report-5-2576", "rv-no")} data-native-key="report-5-2576">
              {ui.text("report-5-2577", "REPORT 05")}
            </span>
            <h2 data-native-key="report-5-2578" onClick={(event) => ui.fold("report-5-2578", event)}>
              {ui.text("report-5-2579", "Field day report")}
            </h2>
            <p data-native-key="report-5-2580">
              {ui.text(
                "report-5-2581",
                "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
              )}
            </p>
          </div>
          <div className={ui.className("report-5-2582", "rv-dl")} data-native-key="report-5-2582">
            <button
              type={"button"}
              className={ui.className("report-5-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-5-2583"
              onClick={(event) => ui.activate("report-5-2583", event)}
            >
              {ui.text("report-5-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-5-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-5-2585"
              onClick={(event) => ui.activate("report-5-2585", event)}
            >
              {ui.text("report-5-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-5-2587", "card rv-ctl")} data-native-key="report-5-2587">
        <label data-native-key="report-5-2588">
          {ui.text("report-5-2589", "Period")}
          <select
            className={ui.className("report-5-2590", "select")}
            data-rv={"p"}
            data-native-key="report-5-2590"
            value={ui.value("report-5-2590", "all")}
            onChange={(event) => ui.change("report-5-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-5-2609">
          {ui.text("report-5-2610", "Day")}
          <select
            className={ui.className("report-5-2611", "select")}
            data-rvf={"dd"}
            data-native-key="report-5-2611"
            value={ui.value("report-5-2611", "")}
            onChange={(event) => ui.change("report-5-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-5-2626">
          {ui.text("report-5-2627", "Member")}
          <select
            className={ui.className("report-5-2628", "select")}
            data-rvf={"p"}
            data-native-key="report-5-2628"
            value={ui.value("report-5-2628", "")}
            onChange={(event) => ui.change("report-5-2628", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-5-2645">
          {ui.text("report-5-2646", "Stop type")}
          <select
            className={ui.className("report-5-2647", "select")}
            data-rvf={"typ"}
            data-native-key="report-5-2647"
            value={ui.value("report-5-2647", "")}
            onChange={(event) => ui.change("report-5-2647", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-5-2658", "btn")}
          data-rv={"reset"}
          data-native-key="report-5-2658"
          onClick={(event) => ui.activate("report-5-2658", event)}
        >
          {ui.text("report-5-2659", "Reset")}
        </button>
        <div className={ui.className("report-5-2660", "rv-scope")} data-native-key="report-5-2660">
          <b data-native-key="report-5-2661">{ui.text("report-5-2662", "27-Nov-2026 to 03-Dec-2026 (Sunday off)")}</b>
          {ui.text("report-5-2663", " · No filters (everything) · 343 of 343 rows")}
          <span className={ui.className("report-5-2664", "rv-hint")} data-native-key="report-5-2664">
            {ui.text("report-5-2665", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-5-2666", "rv-tiles")} data-native-key="report-5-2666">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <div className={ui.className("report-5-2703", "rv-bd")} data-native-key="report-5-2703">
        <div
          className={ui.className("report-5-2704", "rv-card")}
          style={{ "--a": "#1B5E3F" }}
          data-native-key="report-5-2704"
        >
          <h4 data-native-key="report-5-2705" onClick={(event) => ui.fold("report-5-2705", event)}>
            {ui.text("report-5-2706", "Distance by member")}
          </h4>
          <div className={ui.className("report-5-2707", "sub")} data-native-key="report-5-2707">
            {ui.text("report-5-2708", "Total distance (km)")}
          </div>
          <svg
            viewBox={"0 0 560 186"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-5-2709"
            onClick={(event) => ui.activate("report-5-2709", event)}
          >
            {data.gItem45.map((row) => renderGItem45[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-5-2773", "rv-card")}
          style={{ "--a": "#C08A1E" }}
          data-native-key="report-5-2773"
        >
          <h4 data-native-key="report-5-2774" onClick={(event) => ui.fold("report-5-2774", event)}>
            {ui.text("report-5-2775", "Minutes by stop type, per member")}
          </h4>
          <div className={ui.className("report-5-2776", "sub")} data-native-key="report-5-2776">
            {ui.text("report-5-2777", "Total minutes")}
          </div>
          <div className={ui.className("report-5-2778", "rvc-leg")} data-native-key="report-5-2778">
            {data.spanItem46.map((row) => renderSpanItem46[row[0]](ui, row))}
          </div>
          <svg
            viewBox={"0 0 560 186"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-5-2791"
            onClick={(event) => ui.activate("report-5-2791", event)}
          >
            {data.gItem47.map((row) => renderGItem47[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-5-2895", "rv-card")}
          style={{ "--a": "#B5462B" }}
          data-native-key="report-5-2895"
        >
          <h4 data-native-key="report-5-2896" onClick={(event) => ui.fold("report-5-2896", event)}>
            {ui.text("report-5-2897", "Customer visits per day")}
          </h4>
          <div className={ui.className("report-5-2898", "sub")} data-native-key="report-5-2898">
            {ui.text("report-5-2899", "Count of rows")}
          </div>
          <svg
            viewBox={"0 0 560 230"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-5-2900"
            onClick={(event) => ui.activate("report-5-2900", event)}
          >
            {data.lineItem48.map((row) => renderLineItem48[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-5-2970", "rv-card")}
          style={{ "--a": "#2F5D8A" }}
          data-native-key="report-5-2970"
        >
          <h4 data-native-key="report-5-2971" onClick={(event) => ui.fold("report-5-2971", event)}>
            {ui.text("report-5-2972", "Distance per day")}
          </h4>
          <div className={ui.className("report-5-2973", "sub")} data-native-key="report-5-2973">
            {ui.text("report-5-2974", "Total distance (km)")}
          </div>
          <svg
            viewBox={"0 0 560 230"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-5-2975"
            onClick={(event) => ui.activate("report-5-2975", event)}
          >
            {data.lineItem49.map((row) => renderLineItem49[row[0]](ui, row))}
          </svg>
        </div>
      </div>
      <div
        className={ui.className("report-5-3045", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-5-3045"
      >
        <h4 data-native-key="report-5-3046" onClick={(event) => ui.fold("report-5-3046", event)}>
          {ui.text("report-5-3047", "All rows")}
        </h4>
        <div className={ui.className("report-5-3048", "sub")} data-native-key="report-5-3048">
          {ui.text(
            "report-5-3049",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Field Activity › Day report (pick any date) — the same timeline as the Live map",
          )}
        </div>
        <div className={ui.className("report-5-3050", "rv-tbl")} data-native-key="report-5-3050">
          <table className={ui.className("report-5-3051", "rv-t")} data-native-key="report-5-3051">
            <thead data-native-key="report-5-3052">
              <tr data-native-key="report-5-3053" onClick={(event) => ui.activate("report-5-3053", event)}>
                {data.headerCell50.map((row) => renderHeaderCell50[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-5-3080">
              {ui.rows("report-5-3080", <>{data.tableRow51.map((row) => renderTableRow51[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
        <div className={ui.className("report-5-8513", "rv-more")} data-native-key="report-5-8513">
          {ui.text("report-5-8514", "Showing 200 of 343 rows")}
          <button
            type={"button"}
            className={ui.className("report-5-8515", "btn sm")}
            data-rv={"all"}
            data-native-key="report-5-8515"
            onClick={(event) => ui.activate("report-5-8515", event)}
          >
            {ui.text("report-5-8516", "Show all rows")}
          </button>
        </div>
      </div>
    </div>
  )
}
