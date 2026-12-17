import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderGItem45,
  renderGItem46,
  renderGItem47,
  renderHeaderCell48,
  renderTableRow49,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-9-2570", "rv")} data-native-key="report-9-2570">
      <div className={ui.className("report-9-2571", "rv-hero")} data-native-key="report-9-2571">
        <button
          type={"button"}
          className={ui.className("report-9-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-9-2572"
          onClick={(event) => ui.activate("report-9-2572", event)}
        >
          {ui.text("report-9-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-9-2574", "rv-hrow")} data-native-key="report-9-2574">
          <div className={ui.className("report-9-2575", "rv-htxt")} data-native-key="report-9-2575">
            <span className={ui.className("report-9-2576", "rv-no")} data-native-key="report-9-2576">
              {ui.text("report-9-2577", "REPORT 09")}
            </span>
            <h2 data-native-key="report-9-2578" onClick={(event) => ui.fold("report-9-2578", event)}>
              {ui.text("report-9-2579", "Vendor price comparison")}
            </h2>
            <p data-native-key="report-9-2580">
              {ui.text(
                "report-9-2581",
                "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
              )}
            </p>
          </div>
          <div className={ui.className("report-9-2582", "rv-dl")} data-native-key="report-9-2582">
            <button
              type={"button"}
              className={ui.className("report-9-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-9-2583"
              onClick={(event) => ui.activate("report-9-2583", event)}
            >
              {ui.text("report-9-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-9-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-9-2585"
              onClick={(event) => ui.activate("report-9-2585", event)}
            >
              {ui.text("report-9-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-9-2587", "card rv-ctl")} data-native-key="report-9-2587">
        <label data-native-key="report-9-2588">
          {ui.text("report-9-2589", "Period")}
          <select
            className={ui.className("report-9-2590", "select")}
            data-rv={"p"}
            data-native-key="report-9-2590"
            value={ui.value("report-9-2590", "all")}
            onChange={(event) => ui.change("report-9-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-9-2609">
          {ui.text("report-9-2610", "Category")}
          <select
            className={ui.className("report-9-2611", "select")}
            data-rvf={"cat"}
            data-native-key="report-9-2611"
            value={ui.value("report-9-2611", "")}
            onChange={(event) => ui.change("report-9-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-9-2638">
          {ui.text("report-9-2639", "Vendor")}
          <select
            className={ui.className("report-9-2640", "select")}
            data-rvf={"v"}
            data-native-key="report-9-2640"
            value={ui.value("report-9-2640", "")}
            onChange={(event) => ui.change("report-9-2640", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-9-2667">
          {ui.text("report-9-2668", "Rank")}
          <select
            className={ui.className("report-9-2669", "select")}
            data-rvf={"rk"}
            data-native-key="report-9-2669"
            value={ui.value("report-9-2669", "")}
            onChange={(event) => ui.change("report-9-2669", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-9-2678", "btn")}
          data-rv={"reset"}
          data-native-key="report-9-2678"
          onClick={(event) => ui.activate("report-9-2678", event)}
        >
          {ui.text("report-9-2679", "Reset")}
        </button>
        <div className={ui.className("report-9-2680", "rv-scope")} data-native-key="report-9-2680">
          <b data-native-key="report-9-2681">
            {ui.text("report-9-2682", "Quotes received 01-Sep-2026 to 30-Nov-2026")}
          </b>
          {ui.text("report-9-2683", " · No filters (everything) · 66 of 66 rows")}
          <span className={ui.className("report-9-2684", "rv-hint")} data-native-key="report-9-2684">
            {ui.text("report-9-2685", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-9-2686", "rv-tiles")} data-native-key="report-9-2686">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <div className={ui.className("report-9-2713", "rv-bd")} data-native-key="report-9-2713">
        <div
          className={ui.className("report-9-2714", "rv-card")}
          style={{ "--a": "#1B5E3F" }}
          data-native-key="report-9-2714"
        >
          <h4 data-native-key="report-9-2715" onClick={(event) => ui.fold("report-9-2715", event)}>
            {ui.text("report-9-2716", "Average spread above L1, by category")}
          </h4>
          <div className={ui.className("report-9-2717", "sub")} data-native-key="report-9-2717">
            {ui.text("report-9-2718", "Average above l1")}
          </div>
          <svg
            viewBox={"0 0 560 316"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-9-2719"
            onClick={(event) => ui.activate("report-9-2719", event)}
          >
            {data.gItem45.map((row) => renderGItem45[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-9-2828", "rv-card")}
          style={{ "--a": "#C08A1E" }}
          data-native-key="report-9-2828"
        >
          <h4 data-native-key="report-9-2829" onClick={(event) => ui.fold("report-9-2829", event)}>
            {ui.text("report-9-2830", "L1 wins by vendor")}
          </h4>
          <div className={ui.className("report-9-2831", "sub")} data-native-key="report-9-2831">
            {ui.text("report-9-2832", "How often each vendor is the lowest quote")}
          </div>
          <svg
            viewBox={"0 0 560 316"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-9-2833"
            onClick={(event) => ui.activate("report-9-2833", event)}
          >
            {data.gItem46.map((row) => renderGItem46[row[0]](ui, row))}
          </svg>
        </div>
        <div
          className={ui.className("report-9-2942", "rv-card")}
          style={{ "--a": "#B5462B" }}
          data-native-key="report-9-2942"
        >
          <h4 data-native-key="report-9-2943" onClick={(event) => ui.fold("report-9-2943", event)}>
            {ui.text("report-9-2944", "Quotes by category")}
          </h4>
          <div className={ui.className("report-9-2945", "sub")} data-native-key="report-9-2945">
            {ui.text("report-9-2946", "Count of rows")}
          </div>
          <div className={ui.className("report-9-2947", "rvc-leg")} data-native-key="report-9-2947">
            <span data-native-key="report-9-2948">
              <i style={{ background: "#2E8B57" }} data-native-key="report-9-2949"></i>
              {ui.text("report-9-2950", "L1")}
            </span>
            <span data-native-key="report-9-2951">
              <i style={{ background: "#2F5D8A" }} data-native-key="report-9-2952"></i>
              {ui.text("report-9-2953", "L2")}
            </span>
            <span data-native-key="report-9-2954">
              <i style={{ background: "#2F5D8A" }} data-native-key="report-9-2955"></i>
              {ui.text("report-9-2956", "L3")}
            </span>
          </div>
          <svg
            viewBox={"0 0 560 316"}
            width={"100%"}
            role={"img"}
            style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
            data-native-key="report-9-2957"
            onClick={(event) => ui.activate("report-9-2957", event)}
          >
            {data.gItem47.map((row) => renderGItem47[row[0]](ui, row))}
          </svg>
        </div>
      </div>
      <div
        className={ui.className("report-9-3104", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-9-3104"
      >
        <h4 data-native-key="report-9-3105" onClick={(event) => ui.fold("report-9-3105", event)}>
          {ui.text("report-9-3106", "All rows")}
        </h4>
        <div className={ui.className("report-9-3107", "sub")} data-native-key="report-9-3107">
          {ui.text(
            "report-9-3108",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Vendors › Items & quotes and Price comparison",
          )}
        </div>
        <div className={ui.className("report-9-3109", "rv-tbl")} data-native-key="report-9-3109">
          <table className={ui.className("report-9-3110", "rv-t")} data-native-key="report-9-3110">
            <thead data-native-key="report-9-3111">
              <tr data-native-key="report-9-3112" onClick={(event) => ui.activate("report-9-3112", event)}>
                {data.headerCell48.map((row) => renderHeaderCell48[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-9-3145">
              {ui.rows("report-9-3145", <>{data.tableRow49.map((row) => renderTableRow49[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
