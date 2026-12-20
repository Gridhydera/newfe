import Kpis from "./Kpis"
import Toolbar from "./Toolbar"
import V12pane from "./V12pane"
import V12pane2 from "./V12pane2"
import { renderOption3, renderHeaderCell4, renderTableRow5 } from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div className={ui.className("leads-teaas-184", "content")} data-native-key="leads-teaas-184">
      {ui.text("leads-teaas-185", "\n  ")}
      {!ui.workspaceContentOnly && <Kpis ui={ui} />}
      {ui.text("leads-teaas-241", "\n  ")}
      <div
        className={ui.className("leads-teaas-242", "toolbar")}
        style={{ flexWrap: "wrap", rowGap: "8px", display: "none" }}
        data-native-key="leads-teaas-242"
      >
        {ui.text("leads-teaas-243", "\n    ")}
        <div className={ui.className("leads-teaas-244", "grow")} data-native-key="leads-teaas-244">
          <input
            className={ui.className("leads-teaas-245", "input")}
            id={"ldQ"}
            placeholder={"Search company, city, state, contact, phone, notes…"}
            data-native-key="leads-teaas-245"
            value={ui.value("leads-teaas-245", "")}
            onChange={(event) => ui.change("leads-teaas-245", event.target.value, event)}
          />
        </div>
        {ui.text("leads-teaas-246", "\n    ")}
        <select
          className={ui.className("leads-teaas-247", "select")}
          id={"ldState"}
          style={{ width: "150px" }}
          data-native-key="leads-teaas-247"
          value={ui.value("leads-teaas-247", "")}
          onChange={(event) => ui.change("leads-teaas-247", event.target.value, event)}
        >
          {ui.leadOptions("states", "All states")}
        </select>
        {ui.text("leads-teaas-260", "\n    ")}
        <select
          className={ui.className("leads-teaas-261", "select")}
          id={"ldOwner"}
          style={{ width: "210px" }}
          data-native-key="leads-teaas-261"
          value={ui.value("leads-teaas-261", "")}
          onChange={(event) => ui.change("leads-teaas-261", event.target.value, event)}
        >
          {ui.leadOptions("employees", "All employees")}
        </select>
        <span className={ui.className("leads-teaas-284", "mk")} data-native-key="leads-teaas-284">
          {ui.text("leads-teaas-285", "3")}
        </span>
        {ui.text("leads-teaas-286", "\n    ")}
        <select
          className={ui.className("leads-teaas-287", "select")}
          id={"ldStage"}
          style={{ width: "140px" }}
          data-native-key="leads-teaas-287"
          value={ui.value("leads-teaas-287", "")}
          onChange={(event) => ui.change("leads-teaas-287", event.target.value, event)}
        >
          {ui.leadOptions("lead-stages", "All stages")}
        </select>
        {ui.text("leads-teaas-308", "\n    ")}
        <select
          className={ui.className("leads-teaas-309", "select")}
          id={"ldFuel"}
          style={{ width: "130px" }}
          data-native-key="leads-teaas-309"
          value={ui.value("leads-teaas-309", "")}
          onChange={(event) => ui.change("leads-teaas-309", event.target.value, event)}
        >
          {ui.leadOptions("fuels", "All fuels")}
        </select>
        {ui.text("leads-teaas-366", "\n    ")}
        <select
          className={ui.className("leads-teaas-367", "select")}
          id={"ldPlant"}
          style={{ width: "150px" }}
          data-native-key="leads-teaas-367"
          value={ui.value("leads-teaas-367", "")}
          onChange={(event) => ui.change("leads-teaas-367", event.target.value, event)}
        >
          {ui.leadOptions("plant-types", "All plant types")}
        </select>
        {ui.text("leads-teaas-490", "\n    ")}
        <select
          className={ui.className("leads-teaas-491", "select")}
          id={"ldPrio"}
          style={{ width: "130px" }}
          data-native-key="leads-teaas-491"
          value={ui.value("leads-teaas-491", "")}
          onChange={(event) => ui.change("leads-teaas-491", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
        {ui.text("leads-teaas-502", "\n  ")}
      </div>
      {ui.text("leads-teaas-503", "\n  ")}
      <Toolbar ui={ui} />
      {ui.text("leads-teaas-546", "\n  ")}
      <div
        className={ui.className("leads-teaas-547", "v12note")}
        style={{ display: "none" }}
        data-native-key="leads-teaas-547"
      >
        {ui.text("leads-teaas-548", "Sorted by ")}
        <b data-native-key="leads-teaas-549">{ui.text("leads-teaas-550", "Score")}</b>
        {ui.text("leads-teaas-551", ", high to low. Click any column heading to sort; click again to reverse.")}
      </div>
      <div
        className={ui.className("leads-teaas-552", "tablewrap")}
        style={{ display: "none" }}
        data-native-key="leads-teaas-552"
      >
        <table data-native-key="leads-teaas-553">
          <thead data-native-key="leads-teaas-555">
            <tr data-native-key="leads-teaas-556" onClick={(event) => ui.activate("leads-teaas-556", event)}>
              {data.headerCell4.map((row) => renderHeaderCell4[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody id={"ldBody"} data-native-key="leads-teaas-621">
            {ui.rows("leads-teaas-621", <>{data.tableRow5.map((row) => renderTableRow5[row[0]](ui, row))}</>)}
          </tbody>
        </table>
        <div
          id={"ldEmpty"}
          hidden={true}
          style={{ padding: "28px", textAlign: "center", color: "var(--muted)" }}
          data-native-key="leads-teaas-2761"
        >
          {ui.text("leads-teaas-2762", "No leads match these filters. ")}
          <b data-native-key="leads-teaas-2763">{ui.text("leads-teaas-2764", "Clear filters")}</b>
          {ui.text("leads-teaas-2765", " to see everything.")}
        </div>
      </div>
      {ui.text("leads-teaas-2766", "\n  ")}
      <div
        className={ui.className("leads-teaas-2767", "note")}
        style={{ display: "none" }}
        data-native-key="leads-teaas-2767"
      >
        {ui.text("leads-teaas-2768", "Estimates use the prices in ")}
        <b data-native-key="leads-teaas-2769">{ui.text("leads-teaas-2770", "Priority parameters")}</b>
        {ui.text(
          "leads-teaas-2771",
          " (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
        )}
      </div>
      {ui.text("leads-teaas-2772", "\n")}
      <V12pane ui={ui} />
      <V12pane2 ui={ui} />
    </div>
  )
}
