import MapInner from "./MapInner"

export default function Map({ ui }) {
  return (
    <div
      className={ui.className("field-activity-perf-481", "map")}
      id={"map"}
      data-native-key="field-activity-perf-481"
    >
      {ui.text("field-activity-perf-482", "\n              ")}
      <MapInner ui={ui} />
      {ui.text("field-activity-perf-624", "\n              ")}
      <div
        className={ui.className("field-activity-perf-625", "replaytime")}
        id={"replayTime"}
        style={{ display: "none" }}
        data-native-key="field-activity-perf-625"
      >
        {ui.text("field-activity-perf-626", "Replay · 09:12")}
      </div>
      {ui.text("field-activity-perf-627", "\n              ")}
      <div className={ui.className("field-activity-perf-628", "zoom")} data-native-key="field-activity-perf-628">
        <button
          id={"zoomIn"}
          aria-label={"Zoom in"}
          type={"button"}
          data-native-key="field-activity-perf-629"
          onClick={(event) => ui.activate("field-activity-perf-629", event)}
        >
          {ui.text("field-activity-perf-630", "+")}
        </button>
        <button
          id={"zoomOut"}
          aria-label={"Zoom out"}
          type={"button"}
          data-native-key="field-activity-perf-631"
          onClick={(event) => ui.activate("field-activity-perf-631", event)}
        >
          {ui.text("field-activity-perf-632", "−")}
        </button>
      </div>
      {ui.text("field-activity-perf-633", "\n            ")}
    </div>
  )
}
