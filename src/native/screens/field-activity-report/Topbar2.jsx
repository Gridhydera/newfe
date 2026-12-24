import DateTimeFilterInput from "../../../components/DateTimeFilterInput"
export default function Topbar2({ ui }) {
  return (
    <header className={ui.className("field-activity-report-842", "topbar")} data-native-key="field-activity-report-842">
      {ui.text("field-activity-report-843", "\n        ")}
      <div data-native-key="field-activity-report-844">
        {ui.text("field-activity-report-845", "\n          ")}
        <div className={ui.className("field-activity-report-846", "crumb")} data-native-key="field-activity-report-846">
          {ui.text("field-activity-report-847", "Workspace › ")}
          <b data-native-key="field-activity-report-848">{ui.text("field-activity-report-849", "Field Activity")}</b>
          {ui.text("field-activity-report-850", " › Today's check-ins")}
        </div>
        {ui.text("field-activity-report-851", "\n          ")}
        <div className={ui.className("field-activity-report-852", "hrow")} data-native-key="field-activity-report-852">
          <h1 className={ui.className("field-activity-report-853", "h1")} data-native-key="field-activity-report-853">
            {ui.heading("field-activity-report-854", "Who has ")}
            <em data-native-key="field-activity-report-855">{ui.text("field-activity-report-856", "checked in")}</em>
            {ui.heading("field-activity-report-857", " today?")}
          </h1>
          <span className={ui.className("field-activity-report-858", "mk")} data-native-key="field-activity-report-858">
            {ui.text("field-activity-report-859", "8")}
          </span>
          <span
            className={ui.className("field-activity-report-860", "badge sample")}
            data-native-key="field-activity-report-860"
          >
            {ui.text("field-activity-report-861", "Sample data")}
          </span>
        </div>
        {ui.text("field-activity-report-862", "\n        ")}
      </div>
      {ui.text("field-activity-report-863", "\n        ")}
      <div
        className={ui.className("field-activity-report-864", "seg")}
        role={"group"}
        aria-label={"Field Activity views"}
        data-native-key="field-activity-report-864"
        onClick={(event) => ui.activate("field-activity-report-864", event)}
      >
        <button
          data-view={"live"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-report-865"
          onClick={(event) => ui.activate("field-activity-report-865", event)}
        >
          {ui.text("field-activity-report-866", "Live map")}
        </button>
        <button
          className={ui.className("field-activity-report-867", "")}
          data-view={"checkins"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-report-867"
          onClick={(event) => ui.activate("field-activity-report-867", event)}
        >
          {ui.text("field-activity-report-868", "Today's check-ins")}
        </button>
        <button
          data-view={"report"}
          aria-pressed={"true"}
          className={ui.className("field-activity-report-869", "on")}
          type={"button"}
          data-native-key="field-activity-report-869"
          onClick={(event) => ui.activate("field-activity-report-869", event)}
        >
          {ui.text("field-activity-report-870", "Day report")}
        </button>
        <button
          data-view={"perf"}
          aria-pressed={"false"}
          type={"button"}
          data-native-key="field-activity-report-871"
          onClick={(event) => ui.activate("field-activity-report-871", event)}
        >
          {ui.text("field-activity-report-872", "Daily performance")}
        </button>
      </div>
      <span className={ui.className("field-activity-report-873", "mk")} data-native-key="field-activity-report-873">
        {ui.text("field-activity-report-874", "1")}
      </span>
      {ui.text("field-activity-report-875", "\n        ")}
      <div className={ui.className("field-activity-report-876", "hright")} data-native-key="field-activity-report-876">
        <label
          className={ui.className("field-activity-report-877", "v7date")}
          data-native-key="field-activity-report-877"
        >
          {ui.text("field-activity-report-878", "Date ")}
          <DateTimeFilterInput
            defaultTime={"00:00"}
            id={"v7cidate"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-report-879"
            value={ui.value("field-activity-report-879", "2026-12-03")}
            onChange={(event) => ui.change("field-activity-report-879", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-report-880", "\n          ")}
        <span
          className={ui.className("field-activity-report-881", "livechip")}
          data-native-key="field-activity-report-881"
        >
          <span
            className={ui.className("field-activity-report-882", "livedot")}
            data-native-key="field-activity-report-882"
          ></span>
          <span
            className={ui.className("field-activity-report-883", "upd")}
            data-native-key="field-activity-report-883"
          >
            {ui.text("field-activity-report-884", "Live · updated 0 s ago")}
          </span>
        </span>
        {ui.text("field-activity-report-885", "\n          ")}
        <button
          className={ui.className("field-activity-report-886", "btn primary")}
          data-act={"remind"}
          id={"remindTop"}
          type={"button"}
          data-native-key="field-activity-report-886"
          onClick={(event) => ui.activate("field-activity-report-886", event)}
        >
          {ui.text("field-activity-report-887", "Send reminder · 1")}
        </button>
        {ui.text("field-activity-report-888", "\n        ")}
      </div>
      {ui.text("field-activity-report-889", "\n      ")}
    </header>
  )
}
