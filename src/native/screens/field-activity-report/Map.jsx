import MapInner from "./MapInner"

export default function Map({ ui }) {
  return (
    <div
      className={ui.className("field-activity-report-481", "map")}
      id={"map"}
      data-native-key="field-activity-report-481"
    >
      {ui.text("field-activity-report-482", "\n              ")}
      <MapInner ui={ui} />
      {ui.text("field-activity-report-624", "\n              ")}
      <div
        className={ui.className("field-activity-report-625", "replaytime")}
        id={"replayTime"}
        style={{ display: "none" }}
        data-native-key="field-activity-report-625"
      >
        {ui.text("field-activity-report-626", "Replay · 09:12")}
      </div>
      {ui.text("field-activity-report-627", "\n              ")}
      <div className={ui.className("field-activity-report-628", "zoom")} data-native-key="field-activity-report-628">
        <button
          id={"zoomIn"}
          aria-label={"Zoom in"}
          type={"button"}
          data-native-key="field-activity-report-629"
          onClick={(event) => ui.activate("field-activity-report-629", event)}
        >
          {ui.text("field-activity-report-630", "+")}
        </button>
        <button
          id={"zoomOut"}
          aria-label={"Zoom out"}
          type={"button"}
          data-native-key="field-activity-report-631"
          onClick={(event) => ui.activate("field-activity-report-631", event)}
        >
          {ui.text("field-activity-report-632", "−")}
        </button>
      </div>
      {ui.text("field-activity-report-633", "\n            ")}
    </div>
  )
}
