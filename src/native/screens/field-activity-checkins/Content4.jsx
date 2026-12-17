import Pfbar from "./Pfbar"
import Card from "./Card"
import { renderOption21, renderOption22, renderButtonItem23 } from "./rows"
import data from "./data.json"

export default function Content4({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-1712", "content")}
      data-native-key="field-activity-checkins-1712"
    >
      {ui.text("field-activity-checkins-1713", "\n      ")}
      <Pfbar ui={ui} />
      {ui.text("field-activity-checkins-1754", "\n      ")}
      <div
        className={ui.className("field-activity-checkins-1755", "pfbar")}
        data-native-key="field-activity-checkins-1755"
      >
        {ui.text("field-activity-checkins-1756", "\n        ")}
        <input
          className={ui.className("field-activity-checkins-1757", "input")}
          id={"pfQ"}
          type={"search"}
          placeholder={"Search a name…"}
          aria-label={"Search people"}
          style={{ minWidth: "200px" }}
          data-native-key="field-activity-checkins-1757"
          value={ui.value("field-activity-checkins-1757", "")}
          onChange={(event) => ui.change("field-activity-checkins-1757", event.target.value, event)}
        />
        {ui.text("field-activity-checkins-1758", "\n        ")}
        <label
          className={ui.className("field-activity-checkins-1759", "pff")}
          data-native-key="field-activity-checkins-1759"
        >
          {ui.text("field-activity-checkins-1760", "Office ")}
          <select
            id={"pfOffice"}
            data-native-key="field-activity-checkins-1761"
            value={ui.value("field-activity-checkins-1761", "")}
            onChange={(event) => ui.change("field-activity-checkins-1761", event.target.value, event)}
          >
            {data.option21.map((row) => renderOption21[row[0]](ui, row))}
          </select>
        </label>
        {ui.text("field-activity-checkins-1770", "\n        ")}
        <label
          className={ui.className("field-activity-checkins-1771", "pff")}
          data-native-key="field-activity-checkins-1771"
        >
          {ui.text("field-activity-checkins-1772", "Manager ")}
          <select
            id={"pfMgr"}
            data-native-key="field-activity-checkins-1773"
            value={ui.value("field-activity-checkins-1773", "")}
            onChange={(event) => ui.change("field-activity-checkins-1773", event.target.value, event)}
          >
            <option data-native-key="field-activity-checkins-1774" value="">
              {ui.text("field-activity-checkins-1775", "All managers")}
            </option>
            <option data-native-key="field-activity-checkins-1776" value={ui.fieldActivityManagerValue(0)}>
              {ui.text("field-activity-checkins-1777", "Dhiraj")}
            </option>
            <option data-native-key="field-activity-checkins-1778" value={ui.fieldActivityManagerValue(1)}>
              {ui.text("field-activity-checkins-1779", "Priya")}
            </option>
            <option data-native-key="field-activity-checkins-1780" value={ui.fieldActivityManagerValue(2)}>
              {ui.text("field-activity-checkins-1781", "Rajender Reddy")}
            </option>
          </select>
        </label>
        {ui.text("field-activity-checkins-1782", "\n        ")}
        <label
          className={ui.className("field-activity-checkins-1783", "pff")}
          data-native-key="field-activity-checkins-1783"
        >
          {ui.text("field-activity-checkins-1784", "Show ")}
          <select
            id={"pfSt"}
            data-native-key="field-activity-checkins-1785"
            value={ui.value("field-activity-checkins-1785", "")}
            onChange={(event) => ui.change("field-activity-checkins-1785", event.target.value, event)}
          >
            {data.option22.map((row) => renderOption22[row[0]](ui, row))}
          </select>
        </label>
        {ui.text("field-activity-checkins-1794", "\n        ")}
        <span
          className={ui.className("field-activity-checkins-1795", "pfgrow")}
          data-native-key="field-activity-checkins-1795"
        ></span>
        <span
          className={ui.className("field-activity-checkins-1796", "pfmut")}
          id={"pfScope"}
          data-native-key="field-activity-checkins-1796"
        >
          {ui.text("field-activity-checkins-1797", "Admin sees everyone")}
        </span>
        <span
          className={ui.className("field-activity-checkins-1798", "pfmut")}
          id={"pfCount"}
          data-native-key="field-activity-checkins-1798"
        >
          {ui.text("field-activity-checkins-1799", "6 of 6 people")}
        </span>
        {ui.text("field-activity-checkins-1800", "\n      ")}
      </div>
      {ui.text("field-activity-checkins-1801", "\n      ")}
      <section
        className={ui.className("field-activity-checkins-1802", "pfstrip")}
        id={"pfStrip"}
        aria-label={"Team summary"}
        data-native-key="field-activity-checkins-1802"
      >
        {data.buttonItem23.map((row) => renderButtonItem23[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-checkins-1863", "\n      ")}
      <Card ui={ui} />
      {ui.text("field-activity-checkins-2296", "\n      ")}
      <section
        className={ui.className("field-activity-checkins-2297", "rules")}
        data-native-key="field-activity-checkins-2297"
      >
        <h2
          style={{ fontSize: "14px", color: "var(--charcoal)" }}
          data-native-key="field-activity-checkins-2298"
          onClick={(event) => ui.fold("field-activity-checkins-2298", event)}
        >
          {ui.text("field-activity-checkins-2299", "How the figures are worked out")}
        </h2>
        {ui.text("field-activity-checkins-2300", "\n        ")}
        <div data-native-key="field-activity-checkins-2301">
          <b style={{ color: "var(--amber)" }} data-native-key="field-activity-checkins-2302">
            {ui.text("field-activity-checkins-2303", "Late:")}
          </b>
          {ui.text(
            "field-activity-checkins-2304",
            " check-in after the person's reporting time plus grace, both set per person in Settings › Reporting timings. Shown as minutes after the reporting time.",
          )}
        </div>
        {ui.text("field-activity-checkins-2305", "\n        ")}
        <div data-native-key="field-activity-checkins-2306">
          <b style={{ color: "var(--primary)" }} data-native-key="field-activity-checkins-2307">
            {ui.text("field-activity-checkins-2308", "Visits:")}
          </b>
          {ui.text(
            "field-activity-checkins-2309",
            " done ÷ planned for the day (planned = visits on Today). “In 200 m” counts site check-ins made inside the customer's radius; online meetings are not counted.",
          )}
        </div>
        {ui.text("field-activity-checkins-2310", "\n        ")}
        <div data-native-key="field-activity-checkins-2311">
          <b style={{ color: "var(--blue)" }} data-native-key="field-activity-checkins-2312">
            {ui.text("field-activity-checkins-2313", "Leads and follow-ups:")}
          </b>
          {ui.text(
            "field-activity-checkins-2314",
            " new leads, stage moves and proposals sent that day; follow-ups done, still due, and missed (overdue at the end of the day).",
          )}
        </div>
        {ui.text("field-activity-checkins-2315", "\n        ")}
        <div data-native-key="field-activity-checkins-2316">
          <b style={{ color: "var(--grey)" }} data-native-key="field-activity-checkins-2317">
            {ui.text("field-activity-checkins-2318", "GPS:")}
          </b>
          {ui.text(
            "field-activity-checkins-2319",
            " a gap is 15 minutes or more on duty with no location from the phone; last ping and battery come from the Grid app.",
          )}
        </div>
        {ui.text("field-activity-checkins-2320", "\n        ")}
        <div data-native-key="field-activity-checkins-2321">
          <b style={{ color: "var(--red)" }} data-native-key="field-activity-checkins-2322">
            {ui.text("field-activity-checkins-2323", "No check-out:")}
          </b>
          {ui.text(
            "field-activity-checkins-2324",
            " hours are counted to the person's end time and the day is flagged.",
          )}
        </div>
        {ui.text("field-activity-checkins-2325", "\n      ")}
      </section>
      {ui.text("field-activity-checkins-2326", "\n    ")}
    </div>
  )
}
