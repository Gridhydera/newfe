import { renderDivItem12, renderDivItem13 } from "./rows"
import data from "./data.json"

export default function Two({ ui }) {
  return (
    <div className={ui.className("field-activity-checkins-983", "two")} data-native-key="field-activity-checkins-983">
      {ui.text("field-activity-checkins-984", "\n          ")}
      <section
        className={ui.className("field-activity-checkins-985", "card v11box")}
        aria-label={"Office attendance"}
        data-native-key="field-activity-checkins-985"
      >
        {ui.text("field-activity-checkins-986", "\n            ")}
        <div
          className={ui.className("field-activity-checkins-987", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-checkins-987"
        >
          <h2
            data-native-key="field-activity-checkins-988"
            onClick={(event) => ui.fold("field-activity-checkins-988", event)}
          >
            {ui.text("field-activity-checkins-989", "Clear Energy offices · Mansoorabad, Bengaluru, Bhubaneswar")}
          </h2>
          <span
            className={ui.className("field-activity-checkins-990", "pill st-in")}
            id={"ciOfficeTag"}
            data-native-key="field-activity-checkins-990"
          >
            {ui.text("field-activity-checkins-991", "5 inside · 120 m radius")}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-checkins-992", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-checkins-992"
            onClick={(event) => ui.activate("field-activity-checkins-992", event)}
          ></button>
        </div>
        {ui.text("field-activity-checkins-993", "\n            ")}
        <div id={"ciOffice"} data-native-key="field-activity-checkins-994">
          {data.divItem12.map((row) => renderDivItem12[row[0]](ui, row))}
        </div>
        {ui.text("field-activity-checkins-1067", "\n          ")}
      </section>
      {ui.text("field-activity-checkins-1068", "\n          ")}
      <section
        className={ui.className("field-activity-checkins-1069", "card v11box")}
        aria-label={"Field staff"}
        data-native-key="field-activity-checkins-1069"
      >
        {ui.text("field-activity-checkins-1070", "\n            ")}
        <div
          className={ui.className("field-activity-checkins-1071", "cardhead v11h")}
          aria-expanded={"true"}
          tabIndex={"0"}
          data-native-key="field-activity-checkins-1071"
        >
          <h2
            data-native-key="field-activity-checkins-1072"
            onClick={(event) => ui.fold("field-activity-checkins-1072", event)}
          >
            {ui.text("field-activity-checkins-1073", "Field staff · live")}
          </h2>
          <span
            className={ui.className("field-activity-checkins-1074", "livechip")}
            style={{ padding: "3px 9px", fontSize: "11px" }}
            data-native-key="field-activity-checkins-1074"
          >
            <span
              className={ui.className("field-activity-checkins-1075", "livedot")}
              data-native-key="field-activity-checkins-1075"
            ></span>
            {ui.text("field-activity-checkins-1076", "tracked while on duty")}
          </span>
          <button
            type={"button"}
            className={ui.className("field-activity-checkins-1077", "v11chev")}
            aria-label={"Fold or open this box"}
            tabIndex={"-1"}
            data-native-key="field-activity-checkins-1077"
            onClick={(event) => ui.activate("field-activity-checkins-1077", event)}
          ></button>
        </div>
        {ui.text("field-activity-checkins-1078", "\n            ")}
        <div id={"ciField"} data-native-key="field-activity-checkins-1079">
          {data.divItem13.map((row) => renderDivItem13[row[0]](ui, row))}
        </div>
        {ui.text("field-activity-checkins-1172", "\n          ")}
      </section>
      {ui.text("field-activity-checkins-1173", "\n        ")}
    </div>
  )
}
