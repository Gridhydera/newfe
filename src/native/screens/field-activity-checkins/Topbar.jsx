export default function Topbar({ ui }) {
  return (
    <header
      className={ui.className("field-activity-checkins-169", "topbar")}
      data-native-key="field-activity-checkins-169"
    >
      {ui.text("field-activity-checkins-170", "\n        ")}
      <div data-native-key="field-activity-checkins-171">
        {ui.text("field-activity-checkins-172", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-173", "crumb")}
          data-native-key="field-activity-checkins-173"
        >
          {ui.text("field-activity-checkins-174", "Workspace › ")}
          <b data-native-key="field-activity-checkins-175">
            {ui.text("field-activity-checkins-176", "Field Activity")}
          </b>
          {ui.text("field-activity-checkins-177", " › Live map")}
        </div>
        {ui.text("field-activity-checkins-178", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-179", "hrow")}
          data-native-key="field-activity-checkins-179"
        >
          <h1
            className={ui.className("field-activity-checkins-180", "h1")}
            data-native-key="field-activity-checkins-180"
          >
            {ui.heading("field-activity-checkins-181", "Where is the ")}
            <em data-native-key="field-activity-checkins-182">
              {ui.text("field-activity-checkins-183", "field team")}
            </em>
            {ui.heading("field-activity-checkins-184", "?")}
          </h1>
          <span
            className={ui.className("field-activity-checkins-185", "badge sample")}
            data-native-key="field-activity-checkins-185"
          >
            {ui.text("field-activity-checkins-186", "Sample data")}
          </span>
        </div>
        {ui.text("field-activity-checkins-187", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-188", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-189", "seg")}
        role={"group"}
        aria-label={"Field Activity views"}
        data-native-key="field-activity-checkins-189"
        onClick={(event) => ui.activate("field-activity-checkins-189", event)}
      >
        <button
          className={ui.className("field-activity-checkins-190", "")}
          data-view={"live"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-checkins-190"
          onClick={(event) => ui.activate("field-activity-checkins-190", event)}
        >
          {ui.text("field-activity-checkins-191", "Live map")}
        </button>
        <button
          data-view={"checkins"}
          aria-pressed={"true"}
          className={ui.className("field-activity-checkins-192", "on")}
          type={"button"}
          data-native-key="field-activity-checkins-192"
          onClick={(event) => ui.activate("field-activity-checkins-192", event)}
        >
          {ui.text("field-activity-checkins-193", "Today's check-ins")}
        </button>
        <button
          data-view={"report"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-checkins-194"
          onClick={(event) => ui.activate("field-activity-checkins-194", event)}
        >
          {ui.text("field-activity-checkins-195", "Day report")}
        </button>
        <button
          data-view={"perf"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-checkins-196"
          onClick={(event) => ui.activate("field-activity-checkins-196", event)}
        >
          {ui.text("field-activity-checkins-197", "Daily performance")}
        </button>
      </div>
      <span className={ui.className("field-activity-checkins-198", "mk")} data-native-key="field-activity-checkins-198">
        {ui.text("field-activity-checkins-199", "1")}
      </span>
      {ui.text("field-activity-checkins-200", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-201", "hright")}
        data-native-key="field-activity-checkins-201"
      >
        <label
          className={ui.className("field-activity-checkins-202", "v7date")}
          data-native-key="field-activity-checkins-202"
        >
          {ui.text("field-activity-checkins-203", "Date ")}
          <input
            type={"date"}
            id={"v7live"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-checkins-204"
            value={ui.value("field-activity-checkins-204", "2026-12-03")}
            onChange={(event) => ui.change("field-activity-checkins-204", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-checkins-205", "\n          ")}
        <span
          className={ui.className("field-activity-checkins-206", "livechip")}
          data-native-key="field-activity-checkins-206"
        >
          <span
            className={ui.className("field-activity-checkins-207", "livedot")}
            data-native-key="field-activity-checkins-207"
          ></span>
          <span
            className={ui.className("field-activity-checkins-208", "upd")}
            data-native-key="field-activity-checkins-208"
          >
            {ui.text("field-activity-checkins-209", "Live · updated 0 s ago")}
          </span>
        </span>
        {ui.text("field-activity-checkins-210", "\n          ")}
        <span
          style={{ fontSize: "12px", color: "var(--grey)" }}
          id={"v7when"}
          data-native-key="field-activity-checkins-211"
        >
          {ui.text("field-activity-checkins-212", "Thu, 03 Dec 2026 · 1:15 PM")}
        </span>
        {ui.text("field-activity-checkins-213", "\n          ")}
        <button
          className={ui.className("field-activity-checkins-214", "btn")}
          data-act={"csv"}
          type={"button"}
          data-native-key="field-activity-checkins-214"
          onClick={(event) => ui.activate("field-activity-checkins-214", event)}
        >
          {ui.text("field-activity-checkins-215", "Export day report")}
        </button>
        <span
          className={ui.className("field-activity-checkins-216", "mk")}
          data-native-key="field-activity-checkins-216"
        >
          {ui.text("field-activity-checkins-217", "10")}
        </span>
        {ui.text("field-activity-checkins-218", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-219", "\n      ")}
    </header>
  )
}
