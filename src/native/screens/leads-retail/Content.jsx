import Kpis from "./Kpis"
import Toolbar from "./Toolbar"
import V12pane from "./V12pane"
import V12pane2 from "./V12pane2"
import { renderOption3, renderHeaderCell4, renderTableRow5 } from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div className={ui.className("leads-retail-184", "content")} data-native-key="leads-retail-184">
      {ui.text("leads-retail-185", "\n  ")}
      {!ui.workspaceContentOnly && <Kpis ui={ui} />}
      {ui.text("leads-retail-241", "\n  ")}
      <div
        className={ui.className("leads-retail-242", "toolbar")}
        style={{ flexWrap: "wrap", rowGap: "8px", display: "none" }}
        data-native-key="leads-retail-242"
      >
        {ui.text("leads-retail-243", "\n    ")}
        <div className={ui.className("leads-retail-244", "grow")} data-native-key="leads-retail-244">
          <input
            className={ui.className("leads-retail-245", "input")}
            id={"ldQ"}
            placeholder={"Search company, city, state, contact, phone, notes…"}
            data-native-key="leads-retail-245"
            value={ui.value("leads-retail-245", "")}
            onChange={(event) => ui.change("leads-retail-245", event.target.value, event)}
          />
        </div>
        {ui.text("leads-retail-246", "\n    ")}
        <select
          className={ui.className("leads-retail-247", "select")}
          id={"ldState"}
          style={{ width: "150px" }}
          data-native-key="leads-retail-247"
          value={ui.value("leads-retail-247", "")}
          onChange={(event) => ui.change("leads-retail-247", event.target.value, event)}
        >
          {ui.leadOptions("states", "All states")}
        </select>
        {ui.text("leads-retail-260", "\n    ")}
        <select
          className={ui.className("leads-retail-261", "select")}
          id={"ldOwner"}
          style={{ width: "210px" }}
          data-native-key="leads-retail-261"
          value={ui.value("leads-retail-261", "")}
          onChange={(event) => ui.change("leads-retail-261", event.target.value, event)}
        >
          {ui.leadOptions("employees", "All employees")}
        </select>
        <span className={ui.className("leads-retail-284", "mk")} data-native-key="leads-retail-284">
          {ui.text("leads-retail-285", "3")}
        </span>
        {ui.text("leads-retail-286", "\n    ")}
        <select
          className={ui.className("leads-retail-287", "select")}
          id={"ldStage"}
          style={{ width: "140px" }}
          data-native-key="leads-retail-287"
          value={ui.value("leads-retail-287", "")}
          onChange={(event) => ui.change("leads-retail-287", event.target.value, event)}
        >
          {ui.leadOptions("lead-stages", "All stages")}
        </select>
        {ui.text("leads-retail-308", "\n    ")}
        <select
          className={ui.className("leads-retail-309", "select")}
          id={"ldFuel"}
          style={{ width: "130px" }}
          data-native-key="leads-retail-309"
          value={ui.value("leads-retail-309", "")}
          onChange={(event) => ui.change("leads-retail-309", event.target.value, event)}
        >
          {ui.leadOptions("fuels", "All fuels")}
        </select>
        {ui.text("leads-retail-366", "\n    ")}
        <select
          className={ui.className("leads-retail-367", "select")}
          id={"ldPlant"}
          style={{ width: "150px" }}
          data-native-key="leads-retail-367"
          value={ui.value("leads-retail-367", "")}
          onChange={(event) => ui.change("leads-retail-367", event.target.value, event)}
        >
          {ui.leadOptions("plant-types", "All plant types")}
        </select>
        {ui.text("leads-retail-490", "\n    ")}
        <select
          className={ui.className("leads-retail-491", "select")}
          id={"ldPrio"}
          style={{ width: "130px" }}
          data-native-key="leads-retail-491"
          value={ui.value("leads-retail-491", "")}
          onChange={(event) => ui.change("leads-retail-491", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
        {ui.text("leads-retail-502", "\n  ")}
      </div>
      {ui.text("leads-retail-503", "\n  ")}
      <Toolbar ui={ui} />
      {ui.text("leads-retail-546", "\n  ")}
      <div
        className={ui.className("leads-retail-547", "v12note")}
        style={{ display: "none" }}
        data-native-key="leads-retail-547"
      >
        {ui.text("leads-retail-548", "Sorted by ")}
        <b data-native-key="leads-retail-549">{ui.text("leads-retail-550", "Score")}</b>
        {ui.text("leads-retail-551", ", high to low. Click any column heading to sort; click again to reverse.")}
      </div>
      <div
        className={ui.className("leads-retail-552", "tablewrap")}
        style={{ display: "none" }}
        data-native-key="leads-retail-552"
      >
        <table data-native-key="leads-retail-553">
          <thead data-native-key="leads-retail-555">
            <tr data-native-key="leads-retail-556" onClick={(event) => ui.activate("leads-retail-556", event)}>
              {data.headerCell4.map((row) => renderHeaderCell4[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody id={"ldBody"} data-native-key="leads-retail-621">
            {ui.rows("leads-retail-621", <>{data.tableRow5.map((row) => renderTableRow5[row[0]](ui, row))}</>)}
          </tbody>
        </table>
        <div
          id={"ldEmpty"}
          hidden={true}
          style={{ padding: "28px", textAlign: "center", color: "var(--muted)" }}
          data-native-key="leads-retail-2761"
        >
          {ui.text("leads-retail-2762", "No leads match these filters. ")}
          <b data-native-key="leads-retail-2763">{ui.text("leads-retail-2764", "Clear filters")}</b>
          {ui.text("leads-retail-2765", " to see everything.")}
        </div>
      </div>
      {ui.text("leads-retail-2766", "\n  ")}
      <div
        className={ui.className("leads-retail-2767", "note")}
        style={{ display: "none" }}
        data-native-key="leads-retail-2767"
      >
        {ui.text("leads-retail-2768", "Estimates use the prices in ")}
        <b data-native-key="leads-retail-2769">{ui.text("leads-retail-2770", "Priority parameters")}</b>
        {ui.text(
          "leads-retail-2771",
          " (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
        )}
      </div>
      {ui.text("leads-retail-2772", "\n")}
      <V12pane ui={ui} />
      <V12pane2 ui={ui} />
    </div>
  )
}
