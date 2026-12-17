export default function PanelheadV11h({ ui }) {
  return (
    <div
      className={ui.className("field-activity-report-443", "panelhead v11h")}
      aria-expanded={"true"}
      tabIndex={"0"}
      data-native-key="field-activity-report-443"
    >
      {ui.text("field-activity-report-444", "\n              ")}
      <h2 data-native-key="field-activity-report-445" onClick={(event) => ui.fold("field-activity-report-445", event)}>
        {ui.text("field-activity-report-446", "Team map ")}
        <small data-native-key="field-activity-report-447">
          {ui.text("field-activity-report-448", "· Hyderabad east")}
        </small>
        <span className={ui.className("field-activity-report-449", "mk")} data-native-key="field-activity-report-449">
          {ui.text("field-activity-report-450", "5")}
        </span>
      </h2>
      {ui.text("field-activity-report-451", "\n              ")}
      <div className={ui.className("field-activity-report-452", "legend")} data-native-key="field-activity-report-452">
        {ui.text("field-activity-report-453", "\n                ")}
        <span data-native-key="field-activity-report-454">
          <span
            className={ui.className("field-activity-report-455", "sw visit")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-report-455"
          ></span>
          {ui.text("field-activity-report-456", "On a visit")}
        </span>
        {ui.text("field-activity-report-457", "\n                ")}
        <span data-native-key="field-activity-report-458">
          <span
            className={ui.className("field-activity-report-459", "sw travel")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-report-459"
          ></span>
          {ui.text("field-activity-report-460", "Travelling")}
        </span>
        {ui.text("field-activity-report-461", "\n                ")}
        <span data-native-key="field-activity-report-462">
          <span
            className={ui.className("field-activity-report-463", "sw idle")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-report-463"
          ></span>
          {ui.text("field-activity-report-464", "Unplanned stop")}
        </span>
        {ui.text("field-activity-report-465", "\n                ")}
        <span data-native-key="field-activity-report-466">
          <span
            className={ui.className("field-activity-report-467", "sw off")}
            style={{ width: "10px", height: "10px" }}
            data-native-key="field-activity-report-467"
          ></span>
          {ui.text("field-activity-report-468", "No signal")}
        </span>
        {ui.text("field-activity-report-469", "\n                ")}
        <span data-native-key="field-activity-report-470">
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              border: "1.5px dashed var(--primary)",
              background: "rgba(27,94,63,.08)",
              display: "inline-block",
            }}
            data-native-key="field-activity-report-471"
          ></span>
          {ui.text("field-activity-report-472", "Customer 200 m radius")}
        </span>
        {ui.text("field-activity-report-473", "\n                ")}
        <span data-native-key="field-activity-report-474">
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "3px",
              background: "var(--brand-green)",
              display: "inline-block",
            }}
            data-native-key="field-activity-report-475"
          ></span>
          {ui.text("field-activity-report-476", "Office")}
        </span>
        {ui.text("field-activity-report-477", "\n              ")}
      </div>
      {ui.text("field-activity-report-478", "\n            ")}
      <button
        type={"button"}
        className={ui.className("field-activity-report-479", "v11chev")}
        aria-label={"Fold or open this box"}
        tabIndex={"-1"}
        data-native-key="field-activity-report-479"
        onClick={(event) => ui.activate("field-activity-report-479", event)}
      ></button>
    </div>
  )
}
