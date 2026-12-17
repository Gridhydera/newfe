import RvBd from "./RvBd"
import RvCardRvRows from "./RvCardRvRows"
import { renderOption40, renderOption41, renderDivItem42 } from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-15-2570", "rv")} data-native-key="report-15-2570">
      <div className={ui.className("report-15-2571", "rv-hero")} data-native-key="report-15-2571">
        <button
          type={"button"}
          className={ui.className("report-15-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-15-2572"
          onClick={(event) => ui.activate("report-15-2572", event)}
        >
          {ui.text("report-15-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-15-2574", "rv-hrow")} data-native-key="report-15-2574">
          <div className={ui.className("report-15-2575", "rv-htxt")} data-native-key="report-15-2575">
            <span className={ui.className("report-15-2576", "rv-no")} data-native-key="report-15-2576">
              {ui.text("report-15-2577", "REPORT 15")}
            </span>
            <h2 data-native-key="report-15-2578" onClick={(event) => ui.fold("report-15-2578", event)}>
              {ui.text("report-15-2579", "Retail Business leads")}
            </h2>
            <p data-native-key="report-15-2580">
              {ui.text(
                "report-15-2581",
                "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
              )}
            </p>
          </div>
          <div className={ui.className("report-15-2582", "rv-dl")} data-native-key="report-15-2582">
            <button
              type={"button"}
              className={ui.className("report-15-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-15-2583"
              onClick={(event) => ui.activate("report-15-2583", event)}
            >
              {ui.text("report-15-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-15-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-15-2585"
              onClick={(event) => ui.activate("report-15-2585", event)}
            >
              {ui.text("report-15-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-15-2587", "card rv-ctl")} data-native-key="report-15-2587">
        <label data-native-key="report-15-2588">
          {ui.text("report-15-2589", "Owner")}
          <select
            className={ui.className("report-15-2590", "select")}
            data-rvf={"owner"}
            data-native-key="report-15-2590"
            value={ui.value("report-15-2590", "")}
            onChange={(event) => ui.change("report-15-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-15-2603">
          {ui.text("report-15-2604", "Status")}
          <select
            className={ui.className("report-15-2605", "select")}
            data-rvf={"status"}
            data-native-key="report-15-2605"
            value={ui.value("report-15-2605", "")}
            onChange={(event) => ui.change("report-15-2605", event.target.value, event)}
          >
            <option data-native-key="report-15-2606">{ui.text("report-15-2607", "All")}</option>
            <option data-native-key="report-15-2608">{ui.text("report-15-2609", "Open")}</option>
            <option data-native-key="report-15-2610">{ui.text("report-15-2611", "Supplying")}</option>
          </select>
        </label>
        <label data-native-key="report-15-2612">
          {ui.text("report-15-2613", "Existing brand")}
          <select
            className={ui.className("report-15-2614", "select")}
            data-rvf={"brand"}
            data-native-key="report-15-2614"
            value={ui.value("report-15-2614", "")}
            onChange={(event) => ui.change("report-15-2614", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-15-2633", "btn")}
          data-rv={"reset"}
          data-native-key="report-15-2633"
          onClick={(event) => ui.activate("report-15-2633", event)}
        >
          {ui.text("report-15-2634", "Reset")}
        </button>
        <div className={ui.className("report-15-2635", "rv-scope")} data-native-key="report-15-2635">
          <b data-native-key="report-15-2636">
            {ui.text("report-15-2637", "Status as on 03 Dec 2026 · not tied to a date")}
          </b>
          {ui.text("report-15-2638", " · No filters (everything) · 22 of 22 rows")}
          <span className={ui.className("report-15-2639", "rv-hint")} data-native-key="report-15-2639">
            {ui.text("report-15-2640", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-15-2641", "rv-tiles")} data-native-key="report-15-2641">
        {data.divItem42.map((row) => renderDivItem42[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <RvCardRvRows ui={ui} />
      <div
        className={ui.className("report-15-4101", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-15-4101"
      >
        <h4 data-native-key="report-15-4102" onClick={(event) => ui.fold("report-15-4102", event)}>
          {ui.text("report-15-4103", "Notes")}
        </h4>
        <ul className={ui.className("report-15-4104", "rv-note")} data-native-key="report-15-4104">
          <li data-native-key="report-15-4105">
            {ui.text(
              "report-15-4106",
              "Deal value = cylinders/month × our price × 12, with our price from the Admin retail price list (Dec-2026) unless the engineer quoted another.",
            )}
          </li>
          <li data-native-key="report-15-4107">
            {ui.text(
              "report-15-4108",
              "Score and priority come from the Admin retail rubric. Margin is Admin-only and is not in this report (see Report 17).",
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}
