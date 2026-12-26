import {
  renderSpanItem3,
  renderOption4,
  renderOption5,
  renderButtonItem6,
  renderHeaderCell7,
  renderTableRow8,
  renderButtonItem9,
} from "./rows"
import data from "./data.json"

export default function Content({ ui }) {
  return (
    <div className={ui.className("items-176", "content")} data-native-key="items-176">
      {ui.text("items-177", "\n  ")}
      <div className={ui.className("items-178", "kpis")} data-native-key="items-178">
        {ui.text("items-179", "\n    ")}
        <div className={ui.className("items-180", "kpi")} data-native-key="items-180">
          <div className={ui.className("items-181", "v")} data-native-key="items-181">
            {ui.text("items-182", "928")}
          </div>
          <div className={ui.className("items-183", "l")} data-native-key="items-183">
            {ui.text("items-184", "Items")}
          </div>
          <div className={ui.className("items-185", "s")} data-native-key="items-185">
            {ui.text("items-186", "904 goods · 23 services")}
            <span className={ui.className("items-187", "mk")} data-native-key="items-187">
              {ui.text("items-188", "1")}
            </span>
          </div>
        </div>
        {ui.text("items-189", "\n    ")}
        <div className={ui.className("items-190", "kpi")} data-native-key="items-190">
          <div className={ui.className("items-191", "v")} data-native-key="items-191">
            {ui.text("items-192", "17")}
          </div>
          <div className={ui.className("items-193", "l")} data-native-key="items-193">
            {ui.text("items-194", "Categories")}
          </div>
          <div className={ui.className("items-195", "s")} data-native-key="items-195">
            {ui.text("items-196", "auto-assigned from item name, Admin can change")}
          </div>
        </div>
        {ui.text("items-197", "\n    ")}
        <div className={ui.className("items-198", "kpi good")} data-native-key="items-198">
          <div className={ui.className("items-199", "v")} data-native-key="items-199">
            {ui.text("items-200", "312")}
          </div>
          <div className={ui.className("items-201", "l")} data-native-key="items-201">
            {ui.text("items-202", "Items with vendor quotes")}
          </div>
          <div className={ui.className("items-203", "s")} data-native-key="items-203">
            {ui.text("items-204", "96 with 2 or more vendors")}
          </div>
        </div>
        {ui.text("items-205", "\n    ")}
        <div className={ui.className("items-206", "kpi alert")} data-native-key="items-206">
          <div className={ui.className("items-207", "v")} data-native-key="items-207">
            {ui.text("items-208", "41")}
          </div>
          <div className={ui.className("items-209", "l")} data-native-key="items-209">
            {ui.text("items-210", "Probable duplicates")}
          </div>
          <div className={ui.className("items-211", "s")} data-native-key="items-211">
            {ui.text("items-212", "same make/model, different price")}
            <span className={ui.className("items-213", "mk")} data-native-key="items-213">
              {ui.text("items-214", "4")}
            </span>
          </div>
        </div>
        {ui.text("items-215", "\n  ")}
      </div>
      <div className={ui.className("items-216", "card v10mine v11box")} data-native-key="items-216">
        <h3
          className={ui.className("items-217", "v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="items-217"
          onClick={(event) => ui.fold("items-217", event)}
        >
          {ui.text("items-218", "My item requests ")}
          <small data-native-key="items-219">{ui.text("items-220", "1 · 1 waiting for Admin")}</small>
          <span className={ui.className("items-221", "v10h-r")} data-native-key="items-221">
            <button
              type={"button"}
              className={ui.className("items-222", "btn sm primary v10newb")}
              data-native-key="items-222"
              onClick={(event) => ui.activate("items-222", event)}
            >
              {ui.text("items-223", "+ Create new item")}
            </button>
          </span>
          <button
            type={"button"}
            className={ui.className("items-224", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="items-224"
            onClick={(event) => ui.activate("items-224", event)}
          ></button>
        </h3>
        <div className={ui.className("items-225", "v10list")} data-native-key="items-225">
          {ui.itemApprovalOwnRows()}
        </div>
      </div>
      {ui.text("items-235", "\n  ")}
      <div className={ui.className("items-236", "mchips")} style={{ gap: "6px" }} data-native-key="items-236">
        {ui.rows("items-236", <>{data.spanItem3.map((row) => renderSpanItem3[row[0]](ui, row))}</>)}
      </div>
      {ui.text("items-307", "\n  ")}
      <div className={ui.className("items-308", "toolbar")} data-native-key="items-308">
        {ui.text("items-309", "\n    ")}
        <div className={ui.className("items-310", "grow")} data-native-key="items-310">
          <input
            className={ui.className("items-311", "input")}
            placeholder={"Search item, SKU, HSN, make…"}
            data-native-key="items-311"
            value={ui.value("items-311", "")}
            onChange={(event) => ui.change("items-311", event.target.value, event)}
          />
        </div>
        {ui.text("items-312", "\n    ")}
        <select
          className={ui.className("items-313", "select")}
          style={{ width: "190px" }}
          data-native-key="items-313"
          value={ui.value("items-313", "All categories")}
          onChange={(event) => ui.change("items-313", event.target.value, event)}
        >
          {ui.rows("items-313", <>{data.option4.map((row) => renderOption4[row[0]](ui, row))}</>)}
        </select>
        <select
          className={ui.className("items-350", "select")}
          style={{ width: "210px" }}
          data-native-key="items-350"
          value={ui.value("items-350", "All sub-categories")}
          onChange={(event) => ui.change("items-350", event.target.value, event)}
        >
          {ui.rows("items-350", <>{data.option5.map((row) => renderOption5[row[0]](ui, row))}</>)}
        </select>
        {ui.text("items-371", "\n    ")}
        <span
          className={ui.className("items-372", "chip v4c")}
          role={"button"}
          tabIndex={"0"}
          data-native-key="items-372"
          onClick={(event) => ui.activate("items-372", event)}
        >
          {ui.text("items-373", "Has 2+ vendor quotes")}
        </span>
        <span
          className={ui.className("items-374", "chip v4c")}
          role={"button"}
          tabIndex={"0"}
          data-native-key="items-374"
          onClick={(event) => ui.activate("items-374", event)}
        >
          {ui.text("items-375", "Active")}
        </span>
        {ui.text("items-376", "\n    ")}
        <span className={ui.className("items-377", "count")} data-native-key="items-377">
          {ui.text("items-378", "all 928 items")}
        </span>
        {ui.text("items-379", "\n    ")}
        {data.buttonItem6.map((row) => renderButtonItem6[row[0]](ui, row))}
        {ui.text("items-395", "\n  ")}
      </div>
      {ui.text("items-396", "\n  ")}
      <div className={ui.className("items-397", "tablewrap")} data-native-key="items-397">
        <table style={{ minWidth: "1100px" }} data-native-key="items-398">
          <thead data-native-key="items-399">
            <tr data-native-key="items-400" onClick={(event) => ui.activate("items-400", event)}>
              {data.headerCell7.map((row) => renderHeaderCell7[row[0]](ui, row))}
            </tr>
          </thead>
          <tbody data-native-key="items-418">
            {ui.rows("items-418", <>{data.tableRow8.map((row) => renderTableRow8[row[0]](ui, row))}</>)}
          </tbody>
        </table>
      </div>
      <div className={ui.className("items-29707", "v7pager")} data-native-key="items-29707">
        <span data-native-key="items-29708">
          {ui.text("items-29709", "Showing ")}
          <b data-native-key="items-29710">{ui.text("items-29711", "1–50")}</b>
          {ui.text("items-29712", " of ")}
          <b data-native-key="items-29713">{ui.text("items-29714", "928")}</b>
          {ui.text("items-29715", " items")}
        </span>
        <span className={ui.className("items-29716", "v7pgn")} data-native-key="items-29716">
          {ui.rows(
            "items-29716",
            <>
              <button
                type={"button"}
                data-v7pg={"-1"}
                disabled={ui.disabled("items-29717", true)}
                data-native-key="items-29717"
                onClick={(event) => ui.activate("items-29717", event)}
              >
                {ui.text("items-29718", "‹ Prev")}
              </button>
              <button
                type={"button"}
                data-v7pg={"0"}
                className={ui.className("items-29719", "on")}
                data-native-key="items-29719"
                onClick={(event) => ui.activate("items-29719", event)}
              >
                {ui.text("items-29720", "1")}
              </button>
              {data.buttonItem9.map((row) => renderButtonItem9[row[0]](ui, row))}
            </>,
          )}
        </span>
      </div>
      {ui.text("items-29729", "\n  ")}
      <div className={ui.className("items-29730", "note")} data-native-key="items-29730">
        {ui.text(
          "items-29731",
          "All 928 items from the Zoho export, grouped by category. Zoho rates stay as reference; the purchase price used for a PO comes from the vendor quotes.",
        )}
      </div>
      {ui.text("items-29732", "\n")}
    </div>
  )
}
