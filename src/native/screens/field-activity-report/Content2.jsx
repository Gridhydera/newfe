import { renderButtonItem8, renderSpanItem9, renderSpanItem10, renderDivItem11, renderDivItem12 } from "./rows"
import data from "./data.json"

export default function Content2({ ui }) {
  return (
    <div className={ui.className("field-activity-report-891", "content")} data-native-key="field-activity-report-891">
      {ui.text("field-activity-report-892", "\n        ")}
      <section
        className={ui.className("field-activity-report-893", "kpis")}
        id={"ciKpis"}
        aria-label={"Attendance today"}
        data-native-key="field-activity-report-893"
      >
        {data.buttonItem8.map((row) => renderButtonItem8[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-report-941", "\n        ")}
      <section
        className={ui.className("field-activity-report-942", "alerts")}
        id={"ciAlerts"}
        aria-label={"Attendance alerts"}
        data-native-key="field-activity-report-942"
      >
        {data.spanItem9.map((row) => renderSpanItem9[row[0]](ui, row))}
      </section>
      {ui.text("field-activity-report-957", "\n        ")}
      <div
        className={ui.className("field-activity-report-958", "filters")}
        style={{ justifyContent: "space-between" }}
        data-native-key="field-activity-report-958"
      >
        {ui.text("field-activity-report-959", "\n          ")}
        <div
          className={ui.className("field-activity-report-960", "filters")}
          id={"ciFilters"}
          data-native-key="field-activity-report-960"
        >
          {data.spanItem10.map((row) => renderSpanItem10[row[0]](ui, row))}
        </div>
        {ui.text("field-activity-report-979", "\n          ")}
        <input
          className={ui.className("field-activity-report-980", "input")}
          id={"ciSearch"}
          type={"search"}
          placeholder={"Search name or role…"}
          aria-label={"Search people"}
          data-native-key="field-activity-report-980"
          value={ui.value("field-activity-report-980", "")}
          onChange={(event) => ui.change("field-activity-report-980", event.target.value, event)}
        />
        {ui.text("field-activity-report-981", "\n        ")}
      </div>
      {ui.text("field-activity-report-982", "\n        ")}
      <div className={ui.className("field-activity-report-983", "two")} data-native-key="field-activity-report-983">
        {ui.text("field-activity-report-984", "\n          ")}
        <section
          className={ui.className("field-activity-report-985", "card v11box")}
          aria-label={"Office attendance"}
          data-native-key="field-activity-report-985"
        >
          {ui.text("field-activity-report-986", "\n            ")}
          <div
            className={ui.className("field-activity-report-987", "cardhead v11h")}
            aria-expanded={"true"}
            tabIndex={"0"}
            data-native-key="field-activity-report-987"
          >
            <h2
              data-native-key="field-activity-report-988"
              onClick={(event) => ui.fold("field-activity-report-988", event)}
            >
              {ui.text("field-activity-report-989", "Clear Energy offices · Mansoorabad, Bengaluru, Bhubaneswar")}
            </h2>
            <span
              className={ui.className("field-activity-report-990", "pill st-in")}
              id={"ciOfficeTag"}
              data-native-key="field-activity-report-990"
            >
              {ui.text("field-activity-report-991", "5 inside · 120 m radius")}
            </span>
            <button
              type={"button"}
              className={ui.className("field-activity-report-992", "v11chev")}
              aria-label={"Fold or open this box"}
              tabIndex={"-1"}
              data-native-key="field-activity-report-992"
              onClick={(event) => ui.activate("field-activity-report-992", event)}
            ></button>
          </div>
          {ui.text("field-activity-report-993", "\n            ")}
          <div id={"ciOffice"} data-native-key="field-activity-report-994">
            {data.divItem11.map((row) => renderDivItem11[row[0]](ui, row))}
          </div>
          {ui.text("field-activity-report-1067", "\n          ")}
        </section>
        {ui.text("field-activity-report-1068", "\n          ")}
        <section
          className={ui.className("field-activity-report-1069", "card v11box")}
          aria-label={"Field staff"}
          data-native-key="field-activity-report-1069"
        >
          {ui.text("field-activity-report-1070", "\n            ")}
          <div
            className={ui.className("field-activity-report-1071", "cardhead v11h")}
            aria-expanded={"true"}
            tabIndex={"0"}
            data-native-key="field-activity-report-1071"
          >
            <h2
              data-native-key="field-activity-report-1072"
              onClick={(event) => ui.fold("field-activity-report-1072", event)}
            >
              {ui.text("field-activity-report-1073", "Field staff · live")}
            </h2>
            <span
              className={ui.className("field-activity-report-1074", "livechip")}
              style={{ padding: "3px 9px", fontSize: "11px" }}
              data-native-key="field-activity-report-1074"
            >
              <span
                className={ui.className("field-activity-report-1075", "livedot")}
                data-native-key="field-activity-report-1075"
              ></span>
              {ui.text("field-activity-report-1076", "tracked while on duty")}
            </span>
            <button
              type={"button"}
              className={ui.className("field-activity-report-1077", "v11chev")}
              aria-label={"Fold or open this box"}
              tabIndex={"-1"}
              data-native-key="field-activity-report-1077"
              onClick={(event) => ui.activate("field-activity-report-1077", event)}
            ></button>
          </div>
          {ui.text("field-activity-report-1078", "\n            ")}
          <div id={"ciField"} data-native-key="field-activity-report-1079">
            {data.divItem12.map((row) => renderDivItem12[row[0]](ui, row))}
          </div>
          {ui.text("field-activity-report-1172", "\n          ")}
        </section>
        {ui.text("field-activity-report-1173", "\n        ")}
      </div>
      {ui.text("field-activity-report-1174", "\n        ")}
      <section
        className={ui.className("field-activity-report-1175", "rules")}
        data-native-key="field-activity-report-1175"
      >
        <h2
          style={{ fontSize: "14px", color: "var(--charcoal)" }}
          data-native-key="field-activity-report-1176"
          onClick={(event) => ui.fold("field-activity-report-1176", event)}
        >
          {ui.text("field-activity-report-1177", "How check-in works")}
        </h2>
        {ui.text("field-activity-report-1178", "\n          ")}
        <div data-native-key="field-activity-report-1179">
          <b style={{ color: "var(--primary)" }} data-native-key="field-activity-report-1180">
            {ui.text("field-activity-report-1181", "Office staff:")}
          </b>
          {ui.text(
            "field-activity-report-1182",
            " check in from inside the office's 120 m radius. After 09:00 there is a 30-minute grace; later check-ins are marked late.",
          )}
        </div>
        {ui.text("field-activity-report-1183", "\n          ")}
        <div data-native-key="field-activity-report-1184">
          <b style={{ color: "var(--blue)" }} data-native-key="field-activity-report-1185">
            {ui.text("field-activity-report-1186", "Field staff:")}
          </b>
          {ui.text(
            "field-activity-report-1187",
            " tap Start my day at the office or at the first customer. Grid shares their location until End my day; visits are logged at each customer.",
          )}
        </div>
        {ui.text("field-activity-report-1188", "\n          ")}
        <div data-native-key="field-activity-report-1189">
          <b style={{ color: "var(--red)" }} data-native-key="field-activity-report-1190">
            {ui.text("field-activity-report-1191", "Not checked in:")}
          </b>
          {ui.text(
            "field-activity-report-1192",
            " flagged 30 minutes after the person's start time. Send a WhatsApp reminder or mark them absent for the day.",
          )}
        </div>
        {ui.text("field-activity-report-1193", "\n        ")}
      </section>
      {ui.text("field-activity-report-1194", "\n      ")}
    </div>
  )
}
