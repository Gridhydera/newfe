import Two from "./Two"
import { renderButtonItem9, renderSpanItem10, renderSpanItem11 } from "./rows"
import data from "./data.json"

export default function Content2({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-891", "content")}
      data-native-key="field-activity-checkins-891"
    >
      {ui.text("field-activity-checkins-892", "\n        ")}
      <section
        className={ui.className("field-activity-checkins-893", "kpis")}
        id={"ciKpis"}
        aria-label={"Attendance today"}
        data-native-key="field-activity-checkins-893"
      >
        {data.buttonItem9.map((row) => renderButtonItem9[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-checkins-941", "\n        ")}
      <section
        className={ui.className("field-activity-checkins-942", "alerts")}
        id={"ciAlerts"}
        aria-label={"Attendance alerts"}
        data-native-key="field-activity-checkins-942"
      >
        {data.spanItem10.map((row) => renderSpanItem10[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-checkins-957", "\n        ")}
      <div
        className={ui.className("field-activity-checkins-958", "filters")}
        style={{ justifyContent: "space-between" }}
        data-native-key="field-activity-checkins-958"
      >
        {ui.text("field-activity-checkins-959", "\n          ")}
        <div
          className={ui.className("field-activity-checkins-960", "filters")}
          id={"ciFilters"}
          data-native-key="field-activity-checkins-960"
        >
          {data.spanItem11.map((row) => renderSpanItem11[row[0]](ui, row))}
        </div>
        {ui.text("field-activity-checkins-979", "\n          ")}
        <input
          className={ui.className("field-activity-checkins-980", "input")}
          id={"ciSearch"}
          type={"search"}
          placeholder={"Search name or role…"}
          aria-label={"Search people"}
          data-native-key="field-activity-checkins-980"
          value={ui.value("field-activity-checkins-980", "")}
          onChange={(event) => ui.change("field-activity-checkins-980", event.target.value, event)}
        />
        {ui.text("field-activity-checkins-981", "\n        ")}
      </div>
      {ui.text("field-activity-checkins-982", "\n        ")}
      <Two ui={ui} />
      {ui.text("field-activity-checkins-1174", "\n        ")}
      <section
        className={ui.className("field-activity-checkins-1175", "rules")}
        data-native-key="field-activity-checkins-1175"
      >
        <h2
          style={{ fontSize: "14px", color: "var(--charcoal)" }}
          data-native-key="field-activity-checkins-1176"
          onClick={(event) => ui.fold("field-activity-checkins-1176", event)}
        >
          {ui.text("field-activity-checkins-1177", "How check-in works")}
        </h2>
        {ui.text("field-activity-checkins-1178", "\n          ")}
        <div data-native-key="field-activity-checkins-1179">
          <b style={{ color: "var(--primary)" }} data-native-key="field-activity-checkins-1180">
            {ui.text("field-activity-checkins-1181", "Office staff:")}
          </b>
          {ui.text(
            "field-activity-checkins-1182",
            " check in from inside the office's 120 m radius. After 09:00 there is a 30-minute grace; later check-ins are marked late.",
          )}
        </div>
        {ui.text("field-activity-checkins-1183", "\n          ")}
        <div data-native-key="field-activity-checkins-1184">
          <b style={{ color: "var(--blue)" }} data-native-key="field-activity-checkins-1185">
            {ui.text("field-activity-checkins-1186", "Field staff:")}
          </b>
          {ui.text(
            "field-activity-checkins-1187",
            " tap Start my day at the office or at the first customer. Grid shares their location until End my day; visits are logged at each customer.",
          )}
        </div>
        {ui.text("field-activity-checkins-1188", "\n          ")}
        <div data-native-key="field-activity-checkins-1189">
          <b style={{ color: "var(--red)" }} data-native-key="field-activity-checkins-1190">
            {ui.text("field-activity-checkins-1191", "Not checked in:")}
          </b>
          {ui.text(
            "field-activity-checkins-1192",
            " flagged 30 minutes after the person's start time. Send a WhatsApp reminder or mark them absent for the day.",
          )}
        </div>
        {ui.text("field-activity-checkins-1193", "\n        ")}
      </section>
      {ui.text("field-activity-checkins-1194", "\n      ")}
    </div>
  )
}
