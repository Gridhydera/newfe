import Kpis from "./Kpis"
import Toolbar from "./Toolbar"
import Tablewrap from "./Tablewrap"
import V12pane from "./V12pane"
import { renderOption3, renderOption8, renderOption9, renderOption10 } from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div className={ui.className("leads-184", "content")} data-native-key="leads-184">
      {ui.text("leads-185", "\n  ")}
      {!ui.workspaceContentOnly && <Kpis ui={ui} />}
      {ui.text("leads-241", "\n  ")}
      <div
        className={ui.className("leads-242", "toolbar")}
        style={{ flexWrap: "wrap", rowGap: "8px" }}
        data-native-key="leads-242"
      >
        {ui.text("leads-243", "\n    ")}
        <div className={ui.className("leads-244", "grow")} data-native-key="leads-244">
          <input
            className={ui.className("leads-245", "input")}
            id={"ldQ"}
            placeholder={"Search company, city, state, contact, phone, notes…"}
            data-native-key="leads-245"
            value={ui.value("leads-245", "")}
            onChange={(event) => ui.change("leads-245", event.target.value, event)}
          />
        </div>
        {ui.text("leads-246", "\n    ")}
        <select
          className={ui.className("leads-247", "select")}
          id={"ldState"}
          style={{ width: "150px" }}
          data-native-key="leads-247"
          value={ui.value("leads-247", "")}
          onChange={(event) => ui.change("leads-247", event.target.value, event)}
        >
          {ui.leadOptions("states", "All states")}
        </select>
        {ui.text("leads-260", "\n    ")}
        <select
          className={ui.className("leads-261", "select")}
          id={"ldOwner"}
          style={{ width: "210px" }}
          data-native-key="leads-261"
          value={ui.value("leads-261", "")}
          onChange={(event) => ui.change("leads-261", event.target.value, event)}
        >
          {ui.leadOptions("employees", "All employees")}
        </select>
        <span className={ui.className("leads-284", "mk")} data-native-key="leads-284">
          {ui.text("leads-285", "3")}
        </span>
        {ui.text("leads-286", "\n    ")}
        <select
          className={ui.className("leads-287", "select")}
          id={"ldStage"}
          style={{ width: "140px" }}
          data-native-key="leads-287"
          value={ui.value("leads-287", "")}
          onChange={(event) => ui.change("leads-287", event.target.value, event)}
        >
          {ui.leadOptions("lead-stages", "All stages")}
        </select>
        {ui.text("leads-308", "\n    ")}
        <select
          className={ui.className("leads-309", "select")}
          id={"ldFuel"}
          style={{ width: "130px" }}
          data-native-key="leads-309"
          value={ui.value("leads-309", "")}
          onChange={(event) => ui.change("leads-309", event.target.value, event)}
        >
          {ui.leadOptions("fuels", "All fuels")}
        </select>
        {ui.text("leads-366", "\n    ")}
        <select
          className={ui.className("leads-367", "select")}
          id={"ldPlant"}
          style={{ width: "150px" }}
          data-native-key="leads-367"
          value={ui.value("leads-367", "")}
          onChange={(event) => ui.change("leads-367", event.target.value, event)}
        >
          {ui.leadOptions("plant-types", "All plant types")}
        </select>
        {ui.text("leads-490", "\n    ")}
        <select
          className={ui.className("leads-491", "select")}
          id={"ldPrio"}
          style={{ width: "130px" }}
          data-native-key="leads-491"
          value={ui.value("leads-491", "")}
          onChange={(event) => ui.change("leads-491", event.target.value, event)}
        >
          {data.option3.map((row) => renderOption3[row[0]](ui, row))}
        </select>
        {ui.text("leads-502", "\n  ")}
      </div>
      {ui.text("leads-503", "\n  ")}
      <Toolbar ui={ui} />
      {ui.text("leads-546", "\n  ")}
      <div className={ui.className("leads-547", "v12note")} data-native-key="leads-547">
        {ui.text("leads-548", "Sorted by ")}
        <b data-native-key="leads-549">{ui.text("leads-550", "Score")}</b>
        {ui.text("leads-551", ", high to low. Click any column heading to sort; click again to reverse.")}
      </div>
      <Tablewrap ui={ui} />
      {ui.text("leads-2766", "\n  ")}
      <div className={ui.className("leads-2767", "note")} data-native-key="leads-2767">
        {ui.text("leads-2768", "Estimates use the prices in ")}
        <b data-native-key="leads-2769">{ui.text("leads-2770", "Priority parameters")}</b>
        {ui.text(
          "leads-2771",
          " (HPCL LPG price for the month, transport ₹/L, 1 % maintenance, pre-heating). Savings are per litre of liquid fuel displaced at the plant's own conversion factor. Red edge = follow-up overdue, gold = due today. Trash keeps deleted leads for 30 days.",
        )}
      </div>
      {ui.text("leads-2772", "\n")}
      <V12pane ui={ui} />
      <div
        className={ui.className("leads-2845", "v12pane")}
        data-seg={"teaas"}
        style={{ display: "none" }}
        data-native-key="leads-2845"
        onClick={(event) => ui.activate("leads-2845", event)}
      >
        <div className={ui.className("leads-2846", "kpis")} data-native-key="leads-2846"></div>
        <div className={ui.className("leads-2847", "toolbar")} data-native-key="leads-2847">
          <div className={ui.className("leads-2848", "grow")} data-native-key="leads-2848">
            <input
              className={ui.className("leads-2849", "input")}
              data-f={"q"}
              placeholder={"Search company, city, industry, equipment, fuel…"}
              data-native-key="leads-2849"
              value={ui.value("leads-2849", "")}
              onChange={(event) => ui.change("leads-2849", event.target.value, event)}
            />
          </div>
          <select
            className={ui.className("leads-2850", "select")}
            data-f={"stage"}
            style={{ width: "150px" }}
            data-native-key="leads-2850"
            value={ui.value("leads-2850", "")}
            onChange={(event) => ui.change("leads-2850", event.target.value, event)}
          >
            {data.option8.map((row) => renderOption8[row[0]](ui, row))}
          </select>
          <select
            className={ui.className("leads-2871", "select")}
            data-f={"prio"}
            style={{ width: "140px" }}
            data-native-key="leads-2871"
            value={ui.value("leads-2871", "")}
            onChange={(event) => ui.change("leads-2871", event.target.value, event)}
          >
            {data.option9.map((row) => renderOption9[row[0]](ui, row))}
          </select>
          <select
            className={ui.className("leads-2880", "select")}
            data-f={"owner"}
            style={{ width: "190px" }}
            data-native-key="leads-2880"
            value={ui.value("leads-2880", "")}
            onChange={(event) => ui.change("leads-2880", event.target.value, event)}
          >
            {data.option10.map((row) => renderOption10[row[0]](ui, row))}
          </select>
          <span
            className={ui.className("leads-2901", "muted v12cnt")}
            style={{ marginLeft: "auto" }}
            data-native-key="leads-2901"
          ></span>
          <button
            className={ui.className("leads-2902", "btn primary")}
            data-a={"new"}
            type={"button"}
            data-native-key="leads-2902"
            onClick={(event) => ui.activate("leads-2902", event)}
          >
            {ui.text("leads-2903", "+ New TEaaS lead")}
          </button>
        </div>
        <div
          className={ui.className("leads-2904", "v12note note")}
          style={{ margin: "0 0 8px" }}
          data-native-key="leads-2904"
        ></div>
        <div className={ui.className("leads-2905", "tablewrap")} data-native-key="leads-2905">
          <table style={{ minWidth: "1300px" }} data-native-key="leads-2906">
            <thead data-native-key="leads-2907"></thead>
            <tbody data-native-key="leads-2908">{ui.rows("leads-2908", <></>)}</tbody>
          </table>
          <div
            className={ui.className("leads-2909", "v12empty muted")}
            hidden={true}
            style={{ padding: "24px", textAlign: "center" }}
            data-native-key="leads-2909"
          >
            {ui.text("leads-2910", "No leads match these filters.")}
          </div>
        </div>
        <div
          className={ui.className("leads-2911", "note v12foot")}
          style={{ marginTop: "10px" }}
          data-native-key="leads-2911"
        ></div>
      </div>
    </div>
  )
}
