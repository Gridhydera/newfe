import RvBd from "./RvBd"
import {
  renderOption40,
  renderOption41,
  renderOption42,
  renderOption43,
  renderDivItem44,
  renderHeaderCell53,
  renderTableRow54,
  renderHeaderCell55,
  renderTableRow56,
} from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-1-2570", "rv")} data-native-key="report-1-2570">
      <div className={ui.className("report-1-2571", "rv-hero")} data-native-key="report-1-2571">
        <button
          type={"button"}
          className={ui.className("report-1-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-1-2572"
          onClick={(event) => ui.activate("report-1-2572", event)}
        >
          {ui.text("report-1-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-1-2574", "rv-hrow")} data-native-key="report-1-2574">
          <div className={ui.className("report-1-2575", "rv-htxt")} data-native-key="report-1-2575">
            <span className={ui.className("report-1-2576", "rv-no")} data-native-key="report-1-2576">
              {ui.text("report-1-2577", "REPORT 01")}
            </span>
            <h2 data-native-key="report-1-2578" onClick={(event) => ui.fold("report-1-2578", event)}>
              {ui.text("report-1-2579", "Lead pipeline")}
            </h2>
            <p data-native-key="report-1-2580">
              {ui.text(
                "report-1-2581",
                "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
              )}
            </p>
          </div>
          <div className={ui.className("report-1-2582", "rv-dl")} data-native-key="report-1-2582">
            <button
              type={"button"}
              className={ui.className("report-1-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-1-2583"
              onClick={(event) => ui.activate("report-1-2583", event)}
            >
              {ui.text("report-1-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-1-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-1-2585"
              onClick={(event) => ui.activate("report-1-2585", event)}
            >
              {ui.text("report-1-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-1-2587", "card rv-ctl")} data-native-key="report-1-2587">
        <label data-native-key="report-1-2588">
          {ui.text("report-1-2589", "Period")}
          <select
            className={ui.className("report-1-2590", "select")}
            data-rv={"p"}
            data-native-key="report-1-2590"
            value={ui.value("report-1-2590", "all")}
            onChange={(event) => ui.change("report-1-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-1-2609">
          {ui.text("report-1-2610", "Owner")}
          <select
            className={ui.className("report-1-2611", "select")}
            data-rvf={"owner"}
            data-native-key="report-1-2611"
            value={ui.value("report-1-2611", "")}
            onChange={(event) => ui.change("report-1-2611", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-1-2634">
          {ui.text("report-1-2635", "Segment")}
          <select
            className={ui.className("report-1-2636", "select")}
            data-rvf={"seg"}
            data-native-key="report-1-2636"
            value={ui.value("report-1-2636", "")}
            onChange={(event) => ui.change("report-1-2636", event.target.value, event)}
          >
            {data.option42.map((row) => renderOption42[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-1-2645">
          {ui.text("report-1-2646", "State")}
          <select
            className={ui.className("report-1-2647", "select")}
            data-rvf={"state"}
            data-native-key="report-1-2647"
            value={ui.value("report-1-2647", "")}
            onChange={(event) => ui.change("report-1-2647", event.target.value, event)}
          >
            {data.option43.map((row) => renderOption43[row[0]](ui, row))}
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-1-2660", "btn")}
          data-rv={"reset"}
          data-native-key="report-1-2660"
          onClick={(event) => ui.activate("report-1-2660", event)}
        >
          {ui.text("report-1-2661", "Reset")}
        </button>
        <div className={ui.className("report-1-2662", "rv-scope")} data-native-key="report-1-2662">
          <b data-native-key="report-1-2663">
            {ui.text("report-1-2664", "Leads created 17-Jun-2026 to 03-Dec-2026 · status as on 03-Dec-2026")}
          </b>
          {ui.text("report-1-2665", " · No filters (everything) · 53 of 53 rows")}
          <span className={ui.className("report-1-2666", "rv-hint")} data-native-key="report-1-2666">
            {ui.text("report-1-2667", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-1-2668", "rv-tiles")} data-native-key="report-1-2668">
        {data.divItem44.map((row) => renderDivItem44[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <div
        className={ui.className("report-1-3291", "rv-card rv-rows")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-1-3291"
      >
        <h4 data-native-key="report-1-3292" onClick={(event) => ui.fold("report-1-3292", event)}>
          {ui.text("report-1-3293", "All rows")}
        </h4>
        <div className={ui.className("report-1-3294", "sub")} data-native-key="report-1-3294">
          {ui.text(
            "report-1-3295",
            "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › Industrial, Retail Business and SAAS / TEaaS tabs (the same 53 leads as the Leads page)",
          )}
        </div>
        <div className={ui.className("report-1-3296", "rv-tbl")} data-native-key="report-1-3296">
          <table className={ui.className("report-1-3297", "rv-t")} data-native-key="report-1-3297">
            <thead data-native-key="report-1-3298">
              <tr data-native-key="report-1-3299" onClick={(event) => ui.activate("report-1-3299", event)}>
                {data.headerCell53.map((row) => renderHeaderCell53[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-1-3346">
              {ui.rows("report-1-3346", <>{data.tableRow54.map((row) => renderTableRow54[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-1-5961", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-1-5961"
      >
        <h4 data-native-key="report-1-5962" onClick={(event) => ui.fold("report-1-5962", event)}>
          {ui.text("report-1-5963", "Customer saving re-priced with each month’s price basis")}
        </h4>
        <div className={ui.className("report-1-5964", "sub")} data-native-key="report-1-5964">
          {ui.text(
            "report-1-5965",
            "From Priority parameters › Price basis history. A November figure uses November’s prices even after December’s are saved. · not tied to the period",
          )}
        </div>
        <div className={ui.className("report-1-5966", "rv-tbl")} data-native-key="report-1-5966">
          <table className={ui.className("report-1-5967", "rv-t")} data-native-key="report-1-5967">
            <thead data-native-key="report-1-5968">
              <tr data-native-key="report-1-5969" onClick={(event) => ui.activate("report-1-5969", event)}>
                {data.headerCell55.map((row) => renderHeaderCell55[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-1-5988">
              {ui.rows("report-1-5988", <>{data.tableRow56.map((row) => renderTableRow56[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-1-6103", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-1-6103"
      >
        <h4 data-native-key="report-1-6104" onClick={(event) => ui.fold("report-1-6104", event)}>
          {ui.text("report-1-6105", "Notes")}
        </h4>
        <ul className={ui.className("report-1-6106", "rv-note")} data-native-key="report-1-6106">
          <li data-native-key="report-1-6107">
            {ui.text(
              "report-1-6108",
              "LPG kg/month counts Industrial leads only. Retail Business volume is in Report 15 (cylinders) and SAAS/TEaaS load in Report 16 (kcal/hr).",
            )}
          </li>
          <li data-native-key="report-1-6109">
            {ui.text(
              "report-1-6110",
              "For SAAS/TEaaS leads, customer saving = their fuel bill today − the TEaaS bill at the tariff on the lead.",
            )}
          </li>
          <li data-native-key="report-1-6111">
            {ui.text(
              "report-1-6112",
              "Saving is the customer’s monthly fuel bill today minus the LPG bill, from the same estimate engine as the lead page.",
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}
