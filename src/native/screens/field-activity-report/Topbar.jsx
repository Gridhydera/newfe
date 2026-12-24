import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
export default function Topbar({ ui }) {
  return (
    <header className={ui.className("field-activity-report-169", "topbar")} data-native-key="field-activity-report-169">
      {ui.text("field-activity-report-170", "\n        ")}
      <div data-native-key="field-activity-report-171">
        {ui.text("field-activity-report-172", "\n          ")}
        <div className={ui.className("field-activity-report-173", "crumb")} data-native-key="field-activity-report-173">
          {ui.text("field-activity-report-174", "Workspace › ")}
          <b data-native-key="field-activity-report-175">{ui.text("field-activity-report-176", "Field Activity")}</b>
          {ui.text("field-activity-report-177", " › Live map")}
        </div>
        {ui.text("field-activity-report-178", "\n          ")}
        <div className={ui.className("field-activity-report-179", "hrow")} data-native-key="field-activity-report-179">
          <h1 className={ui.className("field-activity-report-180", "h1")} data-native-key="field-activity-report-180">
            {ui.heading("field-activity-report-181", "Where is the ")}
            <em data-native-key="field-activity-report-182">{ui.text("field-activity-report-183", "field team")}</em>
            {ui.heading("field-activity-report-184", "?")}
          </h1>
          <span
            className={ui.className("field-activity-report-185", "badge sample")}
            data-native-key="field-activity-report-185"
          >
            {ui.text("field-activity-report-186", "Sample data")}
          </span>
        </div>
        {ui.text("field-activity-report-187", "\n        ")}
      </div>
      {ui.text("field-activity-report-188", "\n        ")}
      <div
        className={ui.className("field-activity-report-189", "seg")}
        role={"group"}
        aria-label={"Field Activity views"}
        data-native-key="field-activity-report-189"
        onClick={(event) => ui.activate("field-activity-report-189", event)}
      >
        <button
          className={ui.className("field-activity-report-190", "")}
          data-view={"live"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-report-190"
          onClick={(event) => ui.activate("field-activity-report-190", event)}
        >
          {ui.text("field-activity-report-191", "Live map")}
        </button>
        <button
          data-view={"checkins"}
          aria-pressed={"false"}
          className={ui.className("field-activity-report-192", "")}
          type={"button"}
          data-native-key="field-activity-report-192"
          onClick={(event) => ui.activate("field-activity-report-192", event)}
        >
          {ui.text("field-activity-report-193", "Today's check-ins")}
        </button>
        <button
          data-view={"report"}
          aria-pressed={"true"}
          className={ui.className("field-activity-report-194", "on")}
          type={"button"}
          data-native-key="field-activity-report-194"
          onClick={(event) => ui.activate("field-activity-report-194", event)}
        >
          {ui.text("field-activity-report-195", "Day report")}
        </button>
        <button
          data-view={"perf"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-report-196"
          onClick={(event) => ui.activate("field-activity-report-196", event)}
        >
          {ui.text("field-activity-report-197", "Daily performance")}
        </button>
      </div>
      <span className={ui.className("field-activity-report-198", "mk")} data-native-key="field-activity-report-198">
        {ui.text("field-activity-report-199", "1")}
      </span>
      {ui.text("field-activity-report-200", "\n        ")}
      <div className={ui.className("field-activity-report-201", "hright")} data-native-key="field-activity-report-201">
        <label
          className={ui.className("field-activity-report-202", "v7date")}
          data-native-key="field-activity-report-202"
        >
          {ui.text("field-activity-report-203", "Date ")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            id={"v7live"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-report-204"
            value={ui.value("field-activity-report-204", "2026-12-03")}
            onChange={(event) => ui.change("field-activity-report-204", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-report-205", "\n          ")}
        <span
          className={ui.className("field-activity-report-206", "livechip")}
          data-native-key="field-activity-report-206"
        >
          <span
            className={ui.className("field-activity-report-207", "livedot")}
            data-native-key="field-activity-report-207"
          ></span>
          <span
            className={ui.className("field-activity-report-208", "upd")}
            data-native-key="field-activity-report-208"
          >
            {ui.text("field-activity-report-209", "Live · updated 0 s ago")}
          </span>
        </span>
        {ui.text("field-activity-report-210", "\n          ")}
        <span
          style={{ fontSize: "12px", color: "var(--grey)" }}
          id={"v7when"}
          data-native-key="field-activity-report-211"
        >
          {ui.text("field-activity-report-212", "Thu, 03 Dec 2026 · 1:15 PM")}
        </span>
        {ui.text("field-activity-report-213", "\n          ")}
        <button
          className={ui.className("field-activity-report-214", "btn")}
          data-act={"csv"}
          type={"button"}
          data-native-key="field-activity-report-214"
          onClick={(event) => ui.activate("field-activity-report-214", event)}
        >
          {ui.text("field-activity-report-215", "Export day report")}
        </button>
        <span className={ui.className("field-activity-report-216", "mk")} data-native-key="field-activity-report-216">
          {ui.text("field-activity-report-217", "10")}
        </span>
        {ui.text("field-activity-report-218", "\n        ")}
      </div>
      {ui.text("field-activity-report-219", "\n      ")}
    </header>
  )
}
