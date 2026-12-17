import PanelheadV11h from "./PanelheadV11h"
import Map from "./Map"

export default function MappanelV11box({ ui }) {
  return (
    <section
      className={ui.className("field-activity-perf-441", "mappanel v11box")}
      aria-label={"Team map"}
      id={"mapPanel"}
      data-native-key="field-activity-perf-441"
    >
      {ui.text("field-activity-perf-442", "\n            ")}
      <PanelheadV11h ui={ui} />
      {ui.text("field-activity-perf-480", "\n            ")}
      <Map ui={ui} />
      {ui.text("field-activity-perf-634", "\n            ")}
      <div className={ui.className("field-activity-perf-635", "routebar")} data-native-key="field-activity-perf-635">
        {ui.text("field-activity-perf-636", "\n              ")}
        <div className={ui.className("field-activity-perf-637", "rt")} data-native-key="field-activity-perf-637">
          <div
            className={ui.className("field-activity-perf-638", "eyebrow")}
            id={"routeTitle"}
            data-native-key="field-activity-perf-638"
          >
            {ui.text("field-activity-perf-639", "Route today · Ravi Kumar")}
          </div>
          <div
            style={{ fontSize: "13px", fontWeight: "500", marginTop: "2px" }}
            id={"routeText"}
            data-native-key="field-activity-perf-640"
          >
            {ui.text("field-activity-perf-641", "Office → Vanasthalipuram → Nagole → Kothapet (now)")}
          </div>
        </div>
        {ui.text("field-activity-perf-642", "\n              ")}
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "12px",
            color: "var(--grey)",
          }}
          data-native-key="field-activity-perf-643"
        >
          <span id={"replayLabel"} data-native-key="field-activity-perf-644">
            {ui.text("field-activity-perf-645", "Replay 08:47 → now")}
          </span>
          <input
            type={"range"}
            id={"replay"}
            min={"0"}
            max={"1000"}
            aria-label={"Replay the day"}
            data-native-key="field-activity-perf-646"
            value={ui.value("field-activity-perf-646", "1000")}
            onChange={(event) => ui.change("field-activity-perf-646", event.target.value, event)}
          />
        </label>
        {ui.text("field-activity-perf-647", "\n              ")}
        <button
          className={ui.className("field-activity-perf-648", "btn")}
          id={"playBtn"}
          type={"button"}
          data-native-key="field-activity-perf-648"
          onClick={(event) => ui.activate("field-activity-perf-648", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"#1B5E3F"}
            data-native-key="field-activity-perf-649"
          >
            <path d={"M7 4v16l13-8z"} data-native-key="field-activity-perf-650"></path>
          </svg>
          <span data-native-key="field-activity-perf-651">{ui.text("field-activity-perf-652", "Replay route")}</span>
        </button>
        <span
          className={ui.className("field-activity-perf-653", "mk")}
          style={{ marginLeft: "-6px" }}
          data-native-key="field-activity-perf-653"
        >
          {ui.text("field-activity-perf-654", "6")}
        </span>
        {ui.text("field-activity-perf-655", "\n            ")}
      </div>
      {ui.text("field-activity-perf-656", "\n            ")}
      <div className={ui.className("field-activity-perf-657", "mapnote")} data-native-key="field-activity-perf-657">
        {ui.text(
          "field-activity-perf-658",
          "Drawn map for this mockup. In Grid it shows real streets from Google Maps or Mappls, with the same pins, routes and radius circles on top.",
        )}
      </div>
      {ui.text("field-activity-perf-659", "\n          ")}
    </section>
  )
}
