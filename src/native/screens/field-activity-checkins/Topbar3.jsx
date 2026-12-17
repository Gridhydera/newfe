export default function Topbar3({ ui }) {
  return (
    <header
      className={ui.className("field-activity-checkins-1201", "topbar")}
      data-native-key="field-activity-checkins-1201"
    >
      {ui.text("field-activity-checkins-1202", "\n        ")}
      <div data-native-key="field-activity-checkins-1203">
        {ui.text("field-activity-checkins-1204", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-1205", "crumb")}
          data-native-key="field-activity-checkins-1205"
        >
          {ui.text("field-activity-checkins-1206", "Workspace › ")}
          <b data-native-key="field-activity-checkins-1207">
            {ui.text("field-activity-checkins-1208", "Field Activity")}
          </b>
          {ui.text("field-activity-checkins-1209", " › Day report")}
        </div>
        {ui.text("field-activity-checkins-1210", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-1211", "hrow")}
          data-native-key="field-activity-checkins-1211"
        >
          <h1
            className={ui.className("field-activity-checkins-1212", "h1")}
            data-native-key="field-activity-checkins-1212"
          >
            {ui.heading("field-activity-checkins-1213", "Day report · ")}
            <em id={"repTitle"} data-native-key="field-activity-checkins-1214">
              {ui.text("field-activity-checkins-1215", "Thu 3 Dec")}
            </em>
          </h1>
          <span
            className={ui.className("field-activity-checkins-1216", "mk")}
            data-native-key="field-activity-checkins-1216"
          >
            {ui.text("field-activity-checkins-1217", "9")}
          </span>
          <span
            className={ui.className("field-activity-checkins-1218", "badge sample")}
            id={"repBadge"}
            data-native-key="field-activity-checkins-1218"
          >
            {ui.text("field-activity-checkins-1219", "Sample data · up to 1:15 PM")}
          </span>
        </div>
        {ui.text("field-activity-checkins-1220", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-1221", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-1222", "seg")}
        role={"group"}
        aria-label={"Field Activity views"}
        data-native-key="field-activity-checkins-1222"
        onClick={(event) => ui.activate("field-activity-checkins-1222", event)}
      >
        <button
          data-view={"live"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-checkins-1223"
          onClick={(event) => ui.activate("field-activity-checkins-1223", event)}
        >
          {ui.text("field-activity-checkins-1224", "Live map")}
        </button>
        <button
          data-view={"checkins"}
          aria-pressed={"true"}
          className={ui.className("field-activity-checkins-1225", "on")}
          type={"button"}
          data-native-key="field-activity-checkins-1225"
          onClick={(event) => ui.activate("field-activity-checkins-1225", event)}
        >
          {ui.text("field-activity-checkins-1226", "Today's check-ins")}
        </button>
        <button
          className={ui.className("field-activity-checkins-1227", "")}
          data-view={"report"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-checkins-1227"
          onClick={(event) => ui.activate("field-activity-checkins-1227", event)}
        >
          {ui.text("field-activity-checkins-1228", "Day report")}
        </button>
        <button
          data-view={"perf"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-checkins-1229"
          onClick={(event) => ui.activate("field-activity-checkins-1229", event)}
        >
          {ui.text("field-activity-checkins-1230", "Daily performance")}
        </button>
      </div>
      <span
        className={ui.className("field-activity-checkins-1231", "mk")}
        data-native-key="field-activity-checkins-1231"
      >
        {ui.text("field-activity-checkins-1232", "1")}
      </span>
      {ui.text("field-activity-checkins-1233", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-1234", "hright")}
        data-native-key="field-activity-checkins-1234"
      >
        {ui.text("field-activity-checkins-1235", "\n          ")}
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "12px",
            color: "var(--grey)",
          }}
          data-native-key="field-activity-checkins-1236"
        >
          {ui.text("field-activity-checkins-1237", "Date ")}
          <input
            type={"date"}
            id={"repDate"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            style={{
              minHeight: "36px",
              border: "1px solid var(--border)",
              borderRadius: "9px",
              padding: "0 10px",
              font: "inherit",
              background: "var(--cream)",
            }}
            data-native-key="field-activity-checkins-1238"
            value={ui.value("field-activity-checkins-1238", "2026-12-03")}
            onChange={(event) => ui.change("field-activity-checkins-1238", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-checkins-1239", "\n          ")}
        <button
          className={ui.className("field-activity-checkins-1240", "btn")}
          data-act={"csv"}
          type={"button"}
          data-native-key="field-activity-checkins-1240"
          onClick={(event) => ui.activate("field-activity-checkins-1240", event)}
        >
          {ui.text("field-activity-checkins-1241", "Download Excel")}
        </button>
        {ui.text("field-activity-checkins-1242", "\n          ")}
        <button
          className={ui.className("field-activity-checkins-1243", "btn primary")}
          data-act={"pdf"}
          type={"button"}
          data-native-key="field-activity-checkins-1243"
          onClick={(event) => ui.activate("field-activity-checkins-1243", event)}
        >
          {ui.text("field-activity-checkins-1244", "Download PDF")}
        </button>
        <span
          className={ui.className("field-activity-checkins-1245", "mk")}
          data-native-key="field-activity-checkins-1245"
        >
          {ui.text("field-activity-checkins-1246", "10")}
        </span>
        {ui.text("field-activity-checkins-1247", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-1248", "\n      ")}
    </header>
  )
}
