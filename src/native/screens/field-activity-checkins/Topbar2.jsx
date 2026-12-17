import { renderButtonItem8 } from "./rows"
import data from "./data.json"

export default function Topbar2({ ui }) {
  return (
    <header
      className={ui.className("field-activity-checkins-842", "topbar")}
      data-native-key="field-activity-checkins-842"
    >
      {ui.text("field-activity-checkins-843", "\n        ")}
      <div data-native-key="field-activity-checkins-844">
        {ui.text("field-activity-checkins-845", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-846", "crumb")}
          data-native-key="field-activity-checkins-846"
        >
          {ui.text("field-activity-checkins-847", "Workspace › ")}
          <b data-native-key="field-activity-checkins-848">
            {ui.text("field-activity-checkins-849", "Field Activity")}
          </b>
          {ui.text("field-activity-checkins-850", " › Today's check-ins")}
        </div>
        {ui.text("field-activity-checkins-851", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-852", "hrow")}
          data-native-key="field-activity-checkins-852"
        >
          <h1
            className={ui.className("field-activity-checkins-853", "h1")}
            data-native-key="field-activity-checkins-853"
          >
            {ui.heading("field-activity-checkins-854", "Who has ")}
            <em data-native-key="field-activity-checkins-855">
              {ui.text("field-activity-checkins-856", "checked in")}
            </em>
            {ui.heading("field-activity-checkins-857", " today?")}
          </h1>
          <span
            className={ui.className("field-activity-checkins-858", "mk")}
            data-native-key="field-activity-checkins-858"
          >
            {ui.text("field-activity-checkins-859", "8")}
          </span>
          <span
            className={ui.className("field-activity-checkins-860", "badge sample")}
            data-native-key="field-activity-checkins-860"
          >
            {ui.text("field-activity-checkins-861", "Sample data")}
          </span>
        </div>
        {ui.text("field-activity-checkins-862", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-863", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-864", "seg")}
        role={"group"}
        aria-label={"Field Activity views"}
        data-native-key="field-activity-checkins-864"
        onClick={(event) => ui.activate("field-activity-checkins-864", event)}
      >
        {data.buttonItem8.map((row) => renderButtonItem8[row[0]](ui, row))}
      </div>
      <span className={ui.className("field-activity-checkins-873", "mk")} data-native-key="field-activity-checkins-873">
        {ui.text("field-activity-checkins-874", "1")}
      </span>
      {ui.text("field-activity-checkins-875", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-876", "hright")}
        data-native-key="field-activity-checkins-876"
      >
        <label
          className={ui.className("field-activity-checkins-877", "v7date")}
          data-native-key="field-activity-checkins-877"
        >
          {ui.text("field-activity-checkins-878", "Date ")}
          <input
            type={"date"}
            id={"v7cidate"}
            min={ui.fieldActivityDateLimits().min}
            max={ui.fieldActivityDateLimits().max}
            data-native-key="field-activity-checkins-879"
            value={ui.value("field-activity-checkins-879", "2026-12-03")}
            onChange={(event) => ui.change("field-activity-checkins-879", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-checkins-880", "\n          ")}
        <span
          className={ui.className("field-activity-checkins-881", "livechip")}
          data-native-key="field-activity-checkins-881"
        >
          <span
            className={ui.className("field-activity-checkins-882", "livedot")}
            data-native-key="field-activity-checkins-882"
          ></span>
          <span
            className={ui.className("field-activity-checkins-883", "upd")}
            data-native-key="field-activity-checkins-883"
          >
            {ui.text("field-activity-checkins-884", "Live · updated 0 s ago")}
          </span>
        </span>
        {ui.text("field-activity-checkins-885", "\n          ")}
        <button
          className={ui.className("field-activity-checkins-886", "btn primary")}
          data-act={"remind"}
          id={"remindTop"}
          type={"button"}
          data-native-key="field-activity-checkins-886"
          onClick={(event) => ui.activate("field-activity-checkins-886", event)}
        >
          {ui.text("field-activity-checkins-887", "Send reminder · 1")}
        </button>
        {ui.text("field-activity-checkins-888", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-889", "\n      ")}
    </header>
  )
}
