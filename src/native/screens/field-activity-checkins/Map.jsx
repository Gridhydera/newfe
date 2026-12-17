import MapInner from "./MapInner"

export default function Map({ ui }) {
  return (
    <div
      className={ui.className("field-activity-checkins-481", "map")}
      id={"map"}
      data-native-key="field-activity-checkins-481"
    >
      {ui.text("field-activity-checkins-482", "\n              ")}
      <MapInner ui={ui} />
      {ui.text("field-activity-checkins-624", "\n              ")}
      <div
        className={ui.className("field-activity-checkins-625", "replaytime")}
        id={"replayTime"}
        style={{ display: "none" }}
        data-native-key="field-activity-checkins-625"
      >
        {ui.text("field-activity-checkins-626", "Replay · 09:12")}
      </div>
      {ui.text("field-activity-checkins-627", "\n              ")}
      <div
        className={ui.className("field-activity-checkins-628", "zoom")}
        data-native-key="field-activity-checkins-628"
      >
        <button
          id={"zoomIn"}
          aria-label={"Zoom in"}
          type={"button"}
          data-native-key="field-activity-checkins-629"
          onClick={(event) => ui.activate("field-activity-checkins-629", event)}
        >
          {ui.text("field-activity-checkins-630", "+")}
        </button>
        <button
          id={"zoomOut"}
          aria-label={"Zoom out"}
          type={"button"}
          data-native-key="field-activity-checkins-631"
          onClick={(event) => ui.activate("field-activity-checkins-631", event)}
        >
          {ui.text("field-activity-checkins-632", "−")}
        </button>
      </div>
      {ui.text("field-activity-checkins-633", "\n            ")}
    </div>
  )
}
