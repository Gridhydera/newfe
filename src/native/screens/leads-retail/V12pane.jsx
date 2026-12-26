import {
  renderDivItem6,
  renderOption7,
  renderOption8,
  renderOption9,
  renderHeaderCell10,
  renderTableRow11,
} from "./rows"
import data from "./data.json"

export default function V12pane({ ui }) {
  return (
    <div
      className={ui.className("leads-retail-2773", "v12pane")}
      data-seg={"retail"}
      style={{}}
      data-native-key="leads-retail-2773"
      onClick={(event) => ui.activate("leads-retail-2773", event)}
    >
      <div className={ui.className("leads-retail-2774", "kpis")} data-native-key="leads-retail-2774">
        {data.divItem6.map((row) => renderDivItem6[row[0]](ui, row))}
      </div>
      <div className={ui.className("leads-retail-2817", "toolbar")} style={{ flexWrap: "wrap", rowGap: "8px" }} data-native-key="leads-retail-2817">
        <div className={ui.className("leads-retail-2818", "grow")} data-native-key="leads-retail-2818">
          <input
            className={ui.className("leads-retail-2819", "input")}
            data-f={"q"}
            placeholder={"Search customer, area, brand, vendor, contact…"}
            data-native-key="leads-retail-2819"
            value={ui.value("leads-retail-2819", "")}
            onChange={(event) => ui.change("leads-retail-2819", event.target.value, event)}
          />
        </div>
        <select
          className="select"
          aria-label="Filter by state"
          style={{ width: "145px" }}
          value={ui.value("leads-247", "")}
          onChange={(event) => ui.change("leads-247", event.target.value, event)}
        >
          {ui.leadOptions("states", "All states")}
        </select>
        <select
          className={ui.className("leads-retail-2850", "select")}
          data-f={"owner"}
          style={{ width: "190px" }}
          data-native-key="leads-retail-2850"
          value={ui.value("leads-261", "")}
          onChange={(event) => ui.change("leads-261", event.target.value, event)}
        >
          {ui.leadOptions("employees", "All employees")}
        </select>
        <select
          className={ui.className("leads-retail-2820", "select")}
          data-f={"stage"}
          style={{ width: "150px" }}
          data-native-key="leads-retail-2820"
          value={ui.value("leads-287", "")}
          onChange={(event) => ui.change("leads-287", event.target.value, event)}
        >
          {ui.leadOptions("lead-stages", "All stages")}
        </select>
        <select
          className={ui.className("leads-retail-2841", "select")}
          data-f={"prio"}
          style={{ width: "140px" }}
          data-native-key="leads-retail-2841"
          value={ui.value("leads-491", "")}
          onChange={(event) => ui.change("leads-491", event.target.value, event)}
        >
          <option value="">All priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        {ui.hasActiveLeadFilters?.() && (
          <a
            href="#"
            style={{ fontSize: "12px", fontWeight: "600", color: "var(--primary)" }}
            onClick={(event) => { event.preventDefault(); ui.clearLeadFilters?.() }}
          >
            Clear filters
          </a>
        )}
        <span
          className={ui.className("leads-retail-2876", "muted v12cnt")}
          style={{ marginLeft: "auto" }}
          data-native-key="leads-retail-2876"
        >
          {ui.text("leads-retail-2877", "0 of 0")}
        </span>
        <button
          className="btn"
          type="button"
          onClick={(event) => ui.activate("leads-532", event)}
        >
          Download CSV · Excel
        </button>
        <button
          className={ui.className("leads-retail-2878", "btn primary")}
          data-a={"new"}
          type={"button"}
          data-native-key="leads-retail-2878"
          onClick={(event) => ui.activate("leads-retail-2878", event)}
        >
          {ui.text("leads-retail-2879", "+ New retail lead")}
        </button>
      </div>
      <div
        className={ui.className("leads-retail-2880", "v12note note")}
        style={{ margin: "0 0 8px" }}
        data-native-key="leads-retail-2880"
      >
        {ui.text("leads-retail-2881", "Sorted by ")}
        <b data-native-key="leads-retail-2882">{ui.text("leads-retail-2883", "Score")}</b>
        {ui.text(
          "leads-retail-2884",
          ", high to low / Z to A. Click any column heading to sort; click again to reverse.",
        )}
      </div>
      <div className={ui.className("leads-retail-2885", "tablewrap")} data-native-key="leads-retail-2885">
        <table style={{ minWidth: "1180px" }} data-native-key="leads-retail-2886">
          <thead data-native-key="leads-retail-2887">
            <tr data-native-key="leads-retail-2888" onClick={(event) => ui.activate("leads-retail-2888", event)}>
              {data.headerCell10.map((row) => renderHeaderCell10[row[0]](ui, row))}
              <th style={{ width: "36px" }} />
            </tr>
          </thead>
          <tbody data-native-key="leads-retail-2931">
            {ui.rows("leads-retail-2931", <>{data.tableRow11.map((row) => renderTableRow11[row[0]](ui, row))}</>)}
          </tbody>
        </table>
        <div
          className={ui.className("leads-retail-3696", "v12empty muted")}
          hidden={true}
          style={{ padding: "24px", textAlign: "center" }}
          data-native-key="leads-retail-3696"
        >
          {ui.text("leads-retail-3697", "No leads match these filters.")}
        </div>
      </div>
      <div
        className={ui.className("leads-retail-3698", "note v12foot")}
        style={{ marginTop: "10px" }}
        data-native-key="leads-retail-3698"
      >
        {ui.text(
          "leads-retail-3699",
          "Score and priority come from the Admin’s retail rubric. Deal value = cylinders/month × our price × 12, with our price from the Admin price list.",
        )}
      </div>
    </div>
  )
}
