import RvBd from "./RvBd"
import RvCardRvRows from "./RvCardRvRows"
import { renderOption40, renderOption41, renderDivItem42, renderHeaderCell54, renderTableRow55 } from "./rows"
import data from "./data.json"

export default function Rv({ ui }) {
  return (
    <div className={ui.className("report-16-2570", "rv")} data-native-key="report-16-2570">
      <div className={ui.className("report-16-2571", "rv-hero")} data-native-key="report-16-2571">
        <button
          type={"button"}
          className={ui.className("report-16-2572", "rv-back")}
          data-rv={"back"}
          data-native-key="report-16-2572"
          onClick={(event) => ui.activate("report-16-2572", event)}
        >
          {ui.text("report-16-2573", "‹ All reports")}
        </button>
        <div className={ui.className("report-16-2574", "rv-hrow")} data-native-key="report-16-2574">
          <div className={ui.className("report-16-2575", "rv-htxt")} data-native-key="report-16-2575">
            <span className={ui.className("report-16-2576", "rv-no")} data-native-key="report-16-2576">
              {ui.text("report-16-2577", "REPORT 16")}
            </span>
            <h2 data-native-key="report-16-2578" onClick={(event) => ui.fold("report-16-2578", event)}>
              {ui.text("report-16-2579", "SAAS - TEaaS pipeline")}
            </h2>
            <p data-native-key="report-16-2580">
              {ui.text(
                "report-16-2581",
                "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
              )}
            </p>
          </div>
          <div className={ui.className("report-16-2582", "rv-dl")} data-native-key="report-16-2582">
            <button
              type={"button"}
              className={ui.className("report-16-2583", "x")}
              data-rv={"xlsx"}
              data-native-key="report-16-2583"
              onClick={(event) => ui.activate("report-16-2583", event)}
            >
              {ui.text("report-16-2584", "⬇ Excel")}
            </button>
            <button
              type={"button"}
              className={ui.className("report-16-2585", "p")}
              data-rv={"pdf"}
              data-native-key="report-16-2585"
              onClick={(event) => ui.activate("report-16-2585", event)}
            >
              {ui.text("report-16-2586", "⬇ PDF")}
            </button>
          </div>
        </div>
      </div>
      <div className={ui.className("report-16-2587", "card rv-ctl")} data-native-key="report-16-2587">
        <label data-native-key="report-16-2588">
          {ui.text("report-16-2589", "Owner")}
          <select
            className={ui.className("report-16-2590", "select")}
            data-rvf={"owner"}
            data-native-key="report-16-2590"
            value={ui.value("report-16-2590", "")}
            onChange={(event) => ui.change("report-16-2590", event.target.value, event)}
          >
            {data.option40.map((row) => renderOption40[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-16-2603">
          {ui.text("report-16-2604", "State")}
          <select
            className={ui.className("report-16-2605", "select")}
            data-rvf={"state"}
            data-native-key="report-16-2605"
            value={ui.value("report-16-2605", "")}
            onChange={(event) => ui.change("report-16-2605", event.target.value, event)}
          >
            {data.option41.map((row) => renderOption41[row[0]](ui, row))}
          </select>
        </label>
        <label data-native-key="report-16-2616">
          {ui.text("report-16-2617", "Status")}
          <select
            className={ui.className("report-16-2618", "select")}
            data-rvf={"status"}
            data-native-key="report-16-2618"
            value={ui.value("report-16-2618", "")}
            onChange={(event) => ui.change("report-16-2618", event.target.value, event)}
          >
            <option data-native-key="report-16-2619">{ui.text("report-16-2620", "All")}</option>
            <option data-native-key="report-16-2621">{ui.text("report-16-2622", "Open")}</option>
          </select>
        </label>
        <button
          type={"button"}
          className={ui.className("report-16-2623", "btn")}
          data-rv={"reset"}
          data-native-key="report-16-2623"
          onClick={(event) => ui.activate("report-16-2623", event)}
        >
          {ui.text("report-16-2624", "Reset")}
        </button>
        <div className={ui.className("report-16-2625", "rv-scope")} data-native-key="report-16-2625">
          <b data-native-key="report-16-2626">
            {ui.text("report-16-2627", "Status as on 03 Dec 2026 · not tied to a date")}
          </b>
          {ui.text("report-16-2628", " · No filters (everything) · 6 of 6 rows")}
          <span className={ui.className("report-16-2629", "rv-hint")} data-native-key="report-16-2629">
            {ui.text("report-16-2630", "Click any bar, slice or number to see the rows behind it")}
          </span>
        </div>
      </div>
      <div className={ui.className("report-16-2631", "rv-tiles")} data-native-key="report-16-2631">
        {data.divItem42.map((row) => renderDivItem42[row[0]](ui, row))}
      </div>
      <RvBd ui={ui} />
      <RvCardRvRows ui={ui} />
      <div
        className={ui.className("report-16-3319", "rv-card")}
        style={{ "--a": "#2F5D8A" }}
        data-native-key="report-16-3319"
      >
        <h4 data-native-key="report-16-3320" onClick={(event) => ui.fold("report-16-3320", event)}>
          {ui.text("report-16-3321", "Every boiler and heater on a TEaaS lead")}
        </h4>
        <div className={ui.className("report-16-3322", "sub")} data-native-key="report-16-3322">
          {ui.text(
            "report-16-3323",
            "The equipment list follows the lead’s industry (Admin › Masters). Heat load counts a boiler at 600 kcal per kg of steam. · not tied to the period",
          )}
        </div>
        <div className={ui.className("report-16-3324", "rv-tbl")} data-native-key="report-16-3324">
          <table className={ui.className("report-16-3325", "rv-t")} data-native-key="report-16-3325">
            <thead data-native-key="report-16-3326">
              <tr data-native-key="report-16-3327" onClick={(event) => ui.activate("report-16-3327", event)}>
                {data.headerCell54.map((row) => renderHeaderCell54[row[0]](ui, row))}
              </tr>
            </thead>
            <tbody data-native-key="report-16-3344">
              {ui.rows("report-16-3344", <>{data.tableRow55.map((row) => renderTableRow55[row[0]](ui, row))}</>)}
            </tbody>
          </table>
        </div>
      </div>
      <div
        className={ui.className("report-16-3515", "rv-card")}
        style={{ "--a": "#C9A14A" }}
        data-native-key="report-16-3515"
      >
        <h4 data-native-key="report-16-3516" onClick={(event) => ui.fold("report-16-3516", event)}>
          {ui.text("report-16-3517", "Notes")}
        </h4>
        <ul className={ui.className("report-16-3518", "rv-note")} data-native-key="report-16-3518">
          <li data-native-key="report-16-3519">
            {ui.text(
              "report-16-3520",
              "Saving = fuel bill today − TEaaS bill. A blank or negative saving means TEaaS is dearer than the customer’s fuel today (for example against own rice husk or cheap coal).",
            )}
          </li>
          <li data-native-key="report-16-3521">
            {ui.text(
              "report-16-3522",
              "Score uses the Industrial rubric on the heat load: heat load 30 · saving 20 · current fuel 15 · contact 15 · stage 20.",
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}
