export default function PanelheadV11h({ ui }) {
  return (
    <div
      className={ui.className("field-activity-perf-443", "panelhead v11h")}
      aria-expanded={"true"}
      tabIndex={"0"}
      data-native-key="field-activity-perf-443"
    >
      {ui.text("field-activity-perf-444", "\n              ")}
      <h2 data-native-key="field-activity-perf-445" onClick={(event) => ui.fold("field-activity-perf-445", event)}>
        {ui.text("field-activity-perf-446", "Team map ")}
        <small data-native-key="field-activity-perf-447">
          {ui.text("field-activity-perf-448", "· Hyderabad east")}
        </small>
        <span className={ui.className("field-activity-perf-449", "mk")} data-native-key="field-activity-perf-449">
          {ui.text("field-activity-perf-450", "5")}
        </span>
      </h2>
      {ui.text("field-activity-perf-451", "\n              ")}
      <div className={ui.className("field-activity-perf-452", "legend")} data-native-key="field-activity-perf-452">
        {ui.text("field-activity-perf-453", "\n                ")}
        <span data-native-key="field-activity-perf-454">
          <span
            className={ui.className("field-activity-perf-455", "sw visit")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-perf-455"
          ></span>
          {ui.text("field-activity-perf-456", "On a visit")}
        </span>
        {ui.text("field-activity-perf-457", "\n                ")}
        <span data-native-key="field-activity-perf-458">
          <span
            className={ui.className("field-activity-perf-459", "sw travel")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-perf-459"
          ></span>
          {ui.text("field-activity-perf-460", "Travelling")}
        </span>
        {ui.text("field-activity-perf-461", "\n                ")}
        <span data-native-key="field-activity-perf-462">
          <span
            className={ui.className("field-activity-perf-463", "sw idle")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-perf-463"
          ></span>
          {ui.text("field-activity-perf-464", "Unplanned stop")}
        </span>
        {ui.text("field-activity-perf-465", "\n                ")}
        <span data-native-key="field-activity-perf-466">
          <span
            className={ui.className("field-activity-perf-467", "sw off")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-perf-467"
          ></span>
          {ui.text("field-activity-perf-468", "No signal")}
        </span>
        {ui.text("field-activity-perf-469", "\n                ")}
        <span data-native-key="field-activity-perf-470">
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              border: "1.5px dashed var(--primary)",
              background: "rgba(27,94,63,.08)",
              display: "inline-block",
            }}
            data-native-key="field-activity-perf-471"
          ></span>
          {ui.text("field-activity-perf-472", "Customer 200 m radius")}
        </span>
        {ui.text("field-activity-perf-473", "\n                ")}
        <span data-native-key="field-activity-perf-474">
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "3px",
              background: "var(--brand-green)",
              display: "inline-block",
            }}
            data-native-key="field-activity-perf-475"
          ></span>
          {ui.text("field-activity-perf-476", "Office")}
        </span>
        {ui.text("field-activity-perf-477", "\n              ")}
      </div>
      {ui.text("field-activity-perf-478", "\n            ")}
      <button
        type={"button"}
        className={ui.className("field-activity-perf-479", "v11chev")}
        aria-label={"Fold or open this box"}
        tabIndex={"-1"}
        data-native-key="field-activity-perf-479"
        onClick={(event) => ui.activate("field-activity-perf-479", event)}
      ></button>
    </div>
  )
}
