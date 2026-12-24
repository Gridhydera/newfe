import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import Card from "./Card"
import { renderButtonItem19, renderOption20, renderOption21, renderButtonItem22 } from "./rows"
import data from "./data.json"

export default function Content4({ ui }) {
  return (
    <div className={ui.className("field-activity-perf-1712", "content")} data-native-key="field-activity-perf-1712">
      {ui.text("field-activity-perf-1713", "\n      ")}
      <div className={ui.className("field-activity-perf-1714", "pfbar")} data-native-key="field-activity-perf-1714">
        {ui.text("field-activity-perf-1715", "\n        ")}
        <div
          className={ui.className("field-activity-perf-1716", "pfpre")}
          id={"pfPre"}
          role={"group"}
          aria-label={"Dates"}
          data-native-key="field-activity-perf-1716"
          onClick={(event) => ui.activate("field-activity-perf-1716", event)}
        >
          {data.buttonItem19.map((row) => renderButtonItem19[row[0]](ui, row))}
        </div>
        {ui.text("field-activity-perf-1729", "\n        ")}
        <label
          className={ui.className("field-activity-perf-1730", "pff")}
          id={"pfDay"}
          hidden={["week", "7d", "range"].includes(ui.fieldPerfPreset)}
          data-native-key="field-activity-perf-1730"
        >
          {ui.text("field-activity-perf-1731", "Date ")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            id={"pfDate"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-perf-1732"
            value={ui.value("field-activity-perf-1732", "")}
            onChange={(event) => ui.change("field-activity-perf-1732", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-perf-1733", "\n        ")}
        <span
          className={ui.className("field-activity-perf-1734", "pff")}
          id={"pfRange"}
          hidden={!["week", "7d", "range"].includes(ui.fieldPerfPreset)}
          data-native-key="field-activity-perf-1734"
        >
          <label data-native-key="field-activity-perf-1735">
            {ui.text("field-activity-perf-1736", "From ")}
            <DateTimeFilterInput
              defaultTime={"23:59"}
              id={"pfFrom"}
              min={ui.fieldActivityDateLimits().min}
              max={ui.fieldActivityDateLimits().max}
              data-native-key="field-activity-perf-1737"
              value={ui.value("field-activity-perf-1737", "")}
              onChange={(event) => ui.change("field-activity-perf-1737", event.target.value, event)}
            />
          </label>
          <label data-native-key="field-activity-perf-1738">
            {ui.text("field-activity-perf-1739", "To ")}
            <DateTimeFilterInput
              defaultTime={"23:59"}
              id={"pfTo"}
              min={ui.fieldActivityDateLimits().min}
              max={ui.fieldActivityDateLimits().max}
              data-native-key="field-activity-perf-1740"
              value={ui.value("field-activity-perf-1740", "")}
              onChange={(event) => ui.change("field-activity-perf-1740", event.target.value, event)}
            />
          </label>
        </span>
        {ui.text("field-activity-perf-1741", "\n        ")}
        <span
          className={ui.className("field-activity-perf-1742", "pfgrow")}
          data-native-key="field-activity-perf-1742"
        ></span>
        {ui.text("field-activity-perf-1743", "\n        ")}
        <label className={ui.className("field-activity-perf-1744", "pff")} data-native-key="field-activity-perf-1744">
          {ui.text("field-activity-perf-1745", "Viewing as ")}
          <select
            id={"pfAs"}
            data-native-key="field-activity-perf-1746"
            value={ui.value("field-activity-perf-1746", "admin")}
            onChange={(event) => ui.change("field-activity-perf-1746", event.target.value, event)}
          >
            <option data-native-key="field-activity-perf-1747">
              {ui.text("field-activity-perf-1748", "Admin · Rajender Reddy")}
            </option>
            <option data-native-key="field-activity-perf-1749">
              {ui.text("field-activity-perf-1750", "Manager · Dhiraj")}
            </option>
            <option data-native-key="field-activity-perf-1751">
              {ui.text("field-activity-perf-1752", "Member · Sneha Verma")}
            </option>
          </select>
        </label>
        {ui.text("field-activity-perf-1753", "\n      ")}
      </div>
      {ui.text("field-activity-perf-1754", "\n      ")}
      <div className={ui.className("field-activity-perf-1755", "pfbar")} data-native-key="field-activity-perf-1755">
        {ui.text("field-activity-perf-1756", "\n        ")}
        <input
          className={ui.className("field-activity-perf-1757", "input")}
          id={"pfQ"}
          type={"search"}
          placeholder={"Search a name…"}
          aria-label={"Search people"}
          style={{ minWidth: "200px" }}
          data-native-key="field-activity-perf-1757"
          value={ui.value("field-activity-perf-1757", "")}
          onChange={(event) => ui.change("field-activity-perf-1757", event.target.value, event)}
        />
        {ui.text("field-activity-perf-1758", "\n        ")}
        <label className={ui.className("field-activity-perf-1759", "pff")} data-native-key="field-activity-perf-1759">
          {ui.text("field-activity-perf-1760", "Office ")}
          <select
            id={"pfOffice"}
            data-native-key="field-activity-perf-1761"
            value={ui.value("field-activity-perf-1761", "")}
            onChange={(event) => ui.change("field-activity-perf-1761", event.target.value, event)}
          >
            <option value="">All offices</option>
            {(ui.fieldActivityFilterOptions?.offices || []).map((o) => (
              <option key={o.id} value={o.id}>{o.name || o.code || o.id}</option>
            ))}
          </select>
        </label>
        {ui.text("field-activity-perf-1770", "\n        ")}
        <label className={ui.className("field-activity-perf-1771", "pff")} data-native-key="field-activity-perf-1771">
          {ui.text("field-activity-perf-1772", "Manager ")}
          <select
            id={"pfMgr"}
            data-native-key="field-activity-perf-1773"
            value={ui.value("field-activity-perf-1773", "")}
            onChange={(event) => ui.change("field-activity-perf-1773", event.target.value, event)}
          >
            <option data-native-key="field-activity-perf-1774" value="">
              {ui.text("field-activity-perf-1775", "All managers")}
            </option>
            <option data-native-key="field-activity-perf-1776" value={ui.fieldActivityManagerValue(0)}>
              {ui.text("field-activity-perf-1777", "Dhiraj")}
            </option>
            <option data-native-key="field-activity-perf-1778" value={ui.fieldActivityManagerValue(1)}>
              {ui.text("field-activity-perf-1779", "Priya")}
            </option>
            <option data-native-key="field-activity-perf-1780" value={ui.fieldActivityManagerValue(2)}>
              {ui.text("field-activity-perf-1781", "Rajender Reddy")}
            </option>
          </select>
        </label>
        {ui.text("field-activity-perf-1782", "\n        ")}
        <label className={ui.className("field-activity-perf-1783", "pff")} data-native-key="field-activity-perf-1783">
          {ui.text("field-activity-perf-1784", "Show ")}
          <select
            id={"pfSt"}
            data-native-key="field-activity-perf-1785"
            value={ui.value("field-activity-perf-1785", "")}
            onChange={(event) => ui.change("field-activity-perf-1785", event.target.value, event)}
          >
            {data.option21.map((row) => renderOption21[row[0]](ui, row))}
          </select>
        </label>
        {ui.text("field-activity-perf-1794", "\n        ")}
        <span
          className={ui.className("field-activity-perf-1795", "pfgrow")}
          data-native-key="field-activity-perf-1795"
        ></span>
        <button
          type="button"
          className="btn sm"
          onClick={() => ui.download?.({ text: "Export CSV", act: "csv" })}
        >
          Export CSV
        </button>
        <span
          className={ui.className("field-activity-perf-1796", "pfmut")}
          id={"pfScope"}
          data-native-key="field-activity-perf-1796"
        >
          {ui.text("field-activity-perf-1797", "Admin sees everyone")}
        </span>
        <span
          className={ui.className("field-activity-perf-1798", "pfmut")}
          id={"pfCount"}
          data-native-key="field-activity-perf-1798"
        >
          {ui.text("field-activity-perf-1799", "6 of 6 people")}
        </span>
        {ui.text("field-activity-perf-1800", "\n      ")}
      </div>
      {ui.text("field-activity-perf-1801", "\n      ")}
      <section
        className={ui.className("field-activity-perf-1802", "pfstrip")}
        id={"pfStrip"}
        aria-label={"Team summary"}
        data-native-key="field-activity-perf-1802"
      >
        {data.buttonItem22.map((row) => renderButtonItem22[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-perf-1863", "\n      ")}
      <Card ui={ui} />
      {ui.text("field-activity-perf-2296", "\n      ")}
      <section className={ui.className("field-activity-perf-2297", "rules")} data-native-key="field-activity-perf-2297">
        <h2
          style={{ fontSize: "14px", color: "var(--charcoal)" }}
          data-native-key="field-activity-perf-2298"
          onClick={(event) => ui.fold("field-activity-perf-2298", event)}
        >
          {ui.text("field-activity-perf-2299", "How the figures are worked out")}
        </h2>
        {ui.text("field-activity-perf-2300", "\n        ")}
        <div data-native-key="field-activity-perf-2301">
          <b style={{ color: "var(--amber)" }} data-native-key="field-activity-perf-2302">
            {ui.text("field-activity-perf-2303", "Late:")}
          </b>
          {ui.text(
            "field-activity-perf-2304",
            " check-in after the person's reporting time plus grace, both set per person in Settings › Reporting timings. Shown as minutes after the reporting time.",
          )}
        </div>
        {ui.text("field-activity-perf-2305", "\n        ")}
        <div data-native-key="field-activity-perf-2306">
          <b style={{ color: "var(--primary)" }} data-native-key="field-activity-perf-2307">
            {ui.text("field-activity-perf-2308", "Visits:")}
          </b>
          {ui.text(
            "field-activity-perf-2309",
            " done ÷ planned for the day (planned = visits on Today). “In 200 m” counts site check-ins made inside the customer's radius; online meetings are not counted.",
          )}
        </div>
        {ui.text("field-activity-perf-2310", "\n        ")}
        <div data-native-key="field-activity-perf-2311">
          <b style={{ color: "var(--blue)" }} data-native-key="field-activity-perf-2312">
            {ui.text("field-activity-perf-2313", "Leads and follow-ups:")}
          </b>
          {ui.text(
            "field-activity-perf-2314",
            " new leads, stage moves and proposals sent that day; follow-ups done, still due, and missed (overdue at the end of the day).",
          )}
        </div>
        {ui.text("field-activity-perf-2315", "\n        ")}
        <div data-native-key="field-activity-perf-2316">
          <b style={{ color: "var(--grey)" }} data-native-key="field-activity-perf-2317">
            {ui.text("field-activity-perf-2318", "GPS:")}
          </b>
          {ui.text(
            "field-activity-perf-2319",
            " a gap is 15 minutes or more on duty with no location from the phone; last ping and battery come from the Grid app.",
          )}
        </div>
        {ui.text("field-activity-perf-2320", "\n        ")}
        <div data-native-key="field-activity-perf-2321">
          <b style={{ color: "var(--red)" }} data-native-key="field-activity-perf-2322">
            {ui.text("field-activity-perf-2323", "No check-out:")}
          </b>
          {ui.text("field-activity-perf-2324", " hours are counted to the person's end time and the day is flagged.")}
        </div>
        {ui.text("field-activity-perf-2325", "\n      ")}
      </section>
      {ui.text("field-activity-perf-2326", "\n    ")}
    </div>
  )
}
