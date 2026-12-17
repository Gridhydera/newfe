import RvBd from "./RvBd"
import {
  renderOption40,
  renderDivItem41,
  renderHeaderCell42,
  renderTableRow43,
  renderHeaderCell44,
  renderTableRow45,
  renderHeaderCell46,
  renderTableRow47,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-13-2570", "rv")} data-native-key="report-13-2570">
      <div className={ui.className("report-13-2571", "rv-hero")} data-native-key="report-13-2571">
        <button
          type={"button"}
          className={ui.className("report-13-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-13-2572"
          onClick={(event) => ui.activate("report-13-2572", event)}
        >
          {ui.text("report-13-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-13-2574", "rv-hrow")} data-native-key="report-13-2574">
          <div className={ui.className("report-13-2575", "rv-htxt")} data-native-key="report-13-2575">
            <span className={ui.className("report-13-2576", "rv-no")} data-native-key="report-13-2576">
              {ui.text("report-13-2577", "REPORT 13")}
            </span>
            <h2 data-native-key="report-13-2578" onClick={(event) => ui.fold("report-13-2578", event)}>
              {ui.text("report-13-2579", "Price basis history")}
            </h2>
            <p data-native-key="report-13-2580">
              {ui.text(
                "report-13-2581",
                "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
              )}
            </p>
          </div>
          <div className={ui.className("report-13-2582", "rv-dl")} data-native-key="report-13-2582">
            <button
              type={"button"}
              className={ui.className("report-13-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-13-2583"
              onClick={(event) => ui.activate("report-13-2583", event)}
            >
              {ui.text("report-13-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-13-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-13-2585"
              onClick={(event) => ui.activate("report-13-2585", event)}
            >
              {ui.text("report-13-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-13-2587", "card rv-ctl")} data-native-key="report-13-2587">
        <label data-native-key="report-13-2588">
          {ui.text("report-13-2589", "Period")}
          <select
            className={ui.className("report-13-2590", "select")}
            data-rv={"p"}
            data-native-key="report-13-2590"
            value={ui.value("report-13-2590", "all")}
            onChange={(event) => ui.change("report-13-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-13-2609">
          {ui.text("report-13-2610", "Type")}
          <select
            className={ui.className("report-13-2611", "select")}
            data-rvf={"kind"}
            data-native-key="report-13-2611"
            value={ui.value("report-13-2611", "")}
            onChange={(event) => ui.change("report-13-2611", event.target.value, event)}
          >
            <option data-native-key="report-13-2612">{ui.text("report-13-2613", "All")}</option>
            <option data-native-key="report-13-2614">{ui.text("report-13-2615", "Admin change")}</option>
            <option data-native-key="report-13-2616">{ui.text("report-13-2617", "Monthly")}</option>
          </select>
        </label>
        <label data-native-key="report-13-2618">
          {ui.text("report-13-2619", "By")}
          <select
            className={ui.className("report-13-2620", "select")}
            data-rvf={"by"}
            data-native-key="report-13-2620"
            value={ui.value("report-13-2620", "")}
            onChange={(event) => ui.change("report-13-2620", event.target.value, event)}
          >
            <option data-native-key="report-13-2621">{ui.text("report-13-2622", "All")}</option>
            <option data-native-key="report-13-2623">{ui.text("report-13-2624", "Rajender Reddy")}</option>
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-13-2625", "btn")}
          data-rv={"reset"}
          data-native-key="report-13-2625"
          onClick={(event) => ui.activate("report-13-2625", event)}
        >
          {ui.text("report-13-2626", "Reset")}
        </button>
        <div className={ui.className("report-13-2627", "rv-scope")} data-native-key="report-13-2627">
          <b data-native-key="report-13-2628">{ui.text("report-13-2629", "Records from 01-Jul-2026 to 03-Dec-2026")}</b>
          {ui.text("report-13-2630", " · No filters (everything) · 7 of 7 rows")}
          <span className={ui.className("report-13-2631", "rv-hint")} data-native-key="report-13-2631">
            {ui.text("report-13-2632", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-13-2633", "rv-tiles")} data-native-key="report-13-2633">
        {data.divItem41.map((row) => renderDivItem41[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-13-2688", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-13-2688"
      >
        <h4 data-native-key="report-13-2689" onClick={(event) => ui.fold("report-13-2689", event)}>
          {ui.text("report-13-2690", "All rows")}
        </h4>
        <div className={ui.className("report-13-2691", "sub")} data-native-key="report-13-2691">
          {ui.text(
            "report-13-2692",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Priority parameters › Price basis history (web and phone)",
          )}
        </div>
        <div className={ui.className("report-13-2693", "rv-tbl")} data-native-key="report-13-2693">
          <table className={ui.className("report-13-2694", "rv-t")} data-native-key="report-13-2694">
            <thead data-native-key="report-13-2695">
              <tr data-native-key="report-13-2696" onClick={(event) => ui.activate("report-13-2696", event)}>
                {data.headerCell42.map((row) => renderHeaderCell42[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-13-2735">
              {ui.rows("report-13-2735", <>{data.tableRow43.map((row) => renderTableRow43[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-13-3008", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-13-3008"
      >
        <h4 data-native-key="report-13-3009" onClick={(event) => ui.fold("report-13-3009", event)}>
          {ui.text("report-13-3010", "LPG and liquid fuels, record by record")}
        </h4>
        <div className={ui.className("report-13-3011", "sub")} data-native-key="report-13-3011">
          {ui.text("report-13-3012", "₹ per kg for LPG, ₹ per litre for the liquid fuels · not tied to the period")}
        </div>
        <div className={ui.className("report-13-3013", "rv-tbl")} data-native-key="report-13-3013">
          <table className={ui.className("report-13-3014", "rv-t")} data-native-key="report-13-3014">
            <thead data-native-key="report-13-3015">
              <tr data-native-key="report-13-3016" onClick={(event) => ui.activate("report-13-3016", event)}>
                {data.headerCell44.map((row) => renderHeaderCell44[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-13-3031">
              {ui.rows("report-13-3031", <>{data.tableRow45.map((row) => renderTableRow45[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-13-3137", "rv-card")}
        style={{ "--a": "#6B4E8C" }}
        data-native-key="report-13-3137"
      >
        <h4 data-native-key="report-13-3138" onClick={(event) => ui.fold("report-13-3138", event)}>
          {ui.text("report-13-3139", "Which record each month’s reports use")}
        </h4>
        <div className={ui.className("report-13-3140", "sub")} data-native-key="report-13-3140">
          {ui.text(
            "report-13-3141",
            "The record in force on the last day of the month (today for December). A second record in a month applies from its date. · not tied to the period",
          )}
        </div>
        <div className={ui.className("report-13-3142", "rv-tbl")} data-native-key="report-13-3142">
          <table className={ui.className("report-13-3143", "rv-t")} data-native-key="report-13-3143">
            <thead data-native-key="report-13-3144">
              <tr data-native-key="report-13-3145" onClick={(event) => ui.activate("report-13-3145", event)}>
                {data.headerCell46.map((row) => renderHeaderCell46[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-13-3164">
              {ui.rows("report-13-3164", <>{data.tableRow47.map((row) => renderTableRow47[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
