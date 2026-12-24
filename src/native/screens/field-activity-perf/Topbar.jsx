import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
import { renderButtonItem3 } from "./rows"
import data from "./data.json"

export default function Topbar({ ui }) {
  return (
    <header className={ui.className("field-activity-perf-169", "topbar")} data-native-key="field-activity-perf-169">
      {ui.text("field-activity-perf-170", "\n        ")}
      <div data-native-key="field-activity-perf-171">
        {ui.text("field-activity-perf-172", "\n          ")}
        <div className={ui.className("field-activity-perf-173", "crumb")} data-native-key="field-activity-perf-173">
          {ui.text("field-activity-perf-174", "Workspace › ")}
          <b data-native-key="field-activity-perf-175">{ui.text("field-activity-perf-176", "Field Activity")}</b>
          {ui.text("field-activity-perf-177", " › Live map")}
        </div>
        {ui.text("field-activity-perf-178", "\n          ")}
        <div className={ui.className("field-activity-perf-179", "hrow")} data-native-key="field-activity-perf-179">
          <h1 className={ui.className("field-activity-perf-180", "h1")} data-native-key="field-activity-perf-180">
            {ui.heading("field-activity-perf-181", "Where is the ")}
            <em data-native-key="field-activity-perf-182">{ui.text("field-activity-perf-183", "field team")}</em>
            {ui.heading("field-activity-perf-184", "?")}
          </h1>
          <span
            className={ui.className("field-activity-perf-185", "badge sample")}
            data-native-key="field-activity-perf-185"
          >
            {ui.text("field-activity-perf-186", "Sample data")}
          </span>
        </div>
        {ui.text("field-activity-perf-187", "\n        ")}
      </div>
      {ui.text("field-activity-perf-188", "\n        ")}
      <div
        className={ui.className("field-activity-perf-189", "seg")}
        role={"group"}
        aria-label={"Field Activity views"}
        data-native-key="field-activity-perf-189"
        onClick={(event) => ui.activate("field-activity-perf-189", event)}
      >
        {data.buttonItem3.map((row) => renderButtonItem3[row[0]](ui, row))}
      </div>
      <span className={ui.className("field-activity-perf-198", "mk")} data-native-key="field-activity-perf-198">
        {ui.text("field-activity-perf-199", "1")}
      </span>
      {ui.text("field-activity-perf-200", "\n        ")}
      <div className={ui.className("field-activity-perf-201", "hright")} data-native-key="field-activity-perf-201">
        <label className={ui.className("field-activity-perf-202", "v7date")} data-native-key="field-activity-perf-202">
          {ui.text("field-activity-perf-203", "Date ")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            id={"v7live"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-perf-204"
            value={ui.value("field-activity-perf-204", "2026-12-03")}
            onChange={(event) => ui.change("field-activity-perf-204", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-perf-205", "\n          ")}
        <span className={ui.className("field-activity-perf-206", "livechip")} data-native-key="field-activity-perf-206">
          <span
            className={ui.className("field-activity-perf-207", "livedot")}
            data-native-key="field-activity-perf-207"
          ></span>
          <span className={ui.className("field-activity-perf-208", "upd")} data-native-key="field-activity-perf-208">
            {ui.text("field-activity-perf-209", "Live · updated 0 s ago")}
          </span>
        </span>
        {ui.text("field-activity-perf-210", "\n          ")}
        <span
          style={{ fontSize: "12px", color: "var(--grey)" }}
          id={"v7when"}
          data-native-key="field-activity-perf-211"
        >
          {ui.text("field-activity-perf-212", "Thu, 03 Dec 2026 · 1:15 PM")}
        </span>
        {ui.text("field-activity-perf-213", "\n          ")}
        <button
          className={ui.className("field-activity-perf-214", "btn")}
          data-act={"csv"}
          type={"button"}
          data-native-key="field-activity-perf-214"
          onClick={(event) => ui.activate("field-activity-perf-214", event)}
        >
          {ui.text("field-activity-perf-215", "Export day report")}
        </button>
        <span className={ui.className("field-activity-perf-216", "mk")} data-native-key="field-activity-perf-216">
          {ui.text("field-activity-perf-217", "10")}
        </span>
        {ui.text("field-activity-perf-218", "\n        ")}
      </div>
      {ui.text("field-activity-perf-219", "\n      ")}
    </header>
  )
}
