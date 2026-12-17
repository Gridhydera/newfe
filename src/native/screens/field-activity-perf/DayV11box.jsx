import DivBlock from "./DivBlock"

export default function DayV11box({ ui }) {
  return (
    <aside
      className={ui.className("field-activity-perf-661", "day v11box")}
      aria-label={"Selected person's day"}
      id={"day"}
      data-native-key="field-activity-perf-661"
    >
      <div
        className={ui.className("field-activity-perf-662", "dayhead v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="field-activity-perf-662"
      >
        <span
          className={ui.className("field-activity-perf-663", "av st-visit")}
          data-native-key="field-activity-perf-663"
        >
          {ui.text("field-activity-perf-664", "RK")}
        </span>
        <div style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-perf-665">
          <h2 data-native-key="field-activity-perf-666" onClick={(event) => ui.fold("field-activity-perf-666", event)}>
            {ui.text("field-activity-perf-667", "Ravi Kumar")}
          </h2>
          <div style={{ fontSize: "12px", color: "var(--muted)" }} data-native-key="field-activity-perf-668">
            {ui.text("field-activity-perf-669", "Field Sales Engineer · checked in 08:47 · on duty 4 h 28 m")}
          </div>
        </div>
        <span
          className={ui.className("field-activity-perf-670", "pill st-visit")}
          style={{ alignSelf: "center" }}
          data-native-key="field-activity-perf-670"
        >
          {ui.text("field-activity-perf-671", "On a visit")}
        </span>
        <button
          type={"button"}
          className={ui.className("field-activity-perf-672", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="field-activity-perf-672"
          onClick={(event) => ui.activate("field-activity-perf-672", event)}
        ></button>
      </div>
      {ui.text("field-activity-perf-673", "\n    ")}
      <div className={ui.className("field-activity-perf-674", "tiles")} data-native-key="field-activity-perf-674">
        <div className={ui.className("field-activity-perf-675", "tile")} data-native-key="field-activity-perf-675">
          <div className={ui.className("field-activity-perf-676", "k")} data-native-key="field-activity-perf-676">
            {ui.text("field-activity-perf-677", "Distance")}
          </div>
          <div className={ui.className("field-activity-perf-678", "v")} data-native-key="field-activity-perf-678">
            {ui.text("field-activity-perf-679", "21.4 km")}
          </div>
        </div>
        <div className={ui.className("field-activity-perf-680", "tile")} data-native-key="field-activity-perf-680">
          <div className={ui.className("field-activity-perf-681", "k")} data-native-key="field-activity-perf-681">
            {ui.text("field-activity-perf-682", "Travel time")}
          </div>
          <div
            className={ui.className("field-activity-perf-683", "v")}
            style={{ color: "var(--blue)" }}
            data-native-key="field-activity-perf-683"
          >
            {ui.text("field-activity-perf-684", "1 h 40 m")}
          </div>
        </div>
        {ui.text("field-activity-perf-685", "\n    ")}
        <div className={ui.className("field-activity-perf-686", "tile")} data-native-key="field-activity-perf-686">
          <div className={ui.className("field-activity-perf-687", "k")} data-native-key="field-activity-perf-687">
            {ui.text("field-activity-perf-688", "Time at customers")}
          </div>
          <div
            className={ui.className("field-activity-perf-689", "v")}
            style={{ color: "var(--primary)" }}
            data-native-key="field-activity-perf-689"
          >
            {ui.text("field-activity-perf-690", "2 h 21 m")}
          </div>
        </div>
        <div className={ui.className("field-activity-perf-691", "tile")} data-native-key="field-activity-perf-691">
          <div className={ui.className("field-activity-perf-692", "k")} data-native-key="field-activity-perf-692">
            {ui.text("field-activity-perf-693", "Visits (done / planned)")}
          </div>
          <div className={ui.className("field-activity-perf-694", "v")} data-native-key="field-activity-perf-694">
            {ui.text("field-activity-perf-695", "3 / 5")}
          </div>
        </div>
      </div>
      {ui.text("field-activity-perf-696", "\n    ")}
      <div
        style={{ fontSize: "12px", color: "var(--muted)", marginTop: "8px" }}
        data-native-key="field-activity-perf-697"
      >
        {ui.text("field-activity-perf-698", "Unplanned stops / no signal: ")}
        <b style={{ color: "var(--charcoal)" }} data-native-key="field-activity-perf-699">
          {ui.text("field-activity-perf-700", "none")}
        </b>
      </div>
      {ui.text("field-activity-perf-701", "\n    ")}
      <div
        className={ui.className("field-activity-perf-702", "eyebrow")}
        style={{ margin: "16px 0 10px" }}
        data-native-key="field-activity-perf-702"
      >
        {ui.text("field-activity-perf-703", "Today's timeline")}
        <span className={ui.className("field-activity-perf-704", "mk")} data-native-key="field-activity-perf-704">
          {ui.text("field-activity-perf-705", "7")}
        </span>
      </div>
      <DivBlock ui={ui} />
      {ui.text("field-activity-perf-826", "\n    ")}
      <div className={ui.className("field-activity-perf-827", "dayfoot")} data-native-key="field-activity-perf-827">
        <button
          className={ui.className("field-activity-perf-828", "btn")}
          data-toast={"Calls Ravi Kumar — sample person, no real number in this mockup."}
          type={"button"}
          data-native-key="field-activity-perf-828"
          onClick={(event) => ui.activate("field-activity-perf-828", event)}
        >
          {ui.text("field-activity-perf-829", "Call")}
        </button>
        <button
          className={ui.className("field-activity-perf-830", "btn")}
          data-toast={"Opens a WhatsApp chat with Ravi Kumar — sample person, no real number in this mockup."}
          type={"button"}
          data-native-key="field-activity-perf-830"
          onClick={(event) => ui.activate("field-activity-perf-830", event)}
        >
          {ui.text("field-activity-perf-831", "WhatsApp")}
        </button>
        <button
          className={ui.className("field-activity-perf-832", "btn primary")}
          data-view={"report"}
          style={{ marginLeft: "auto" }}
          type={"button"}
          data-native-key="field-activity-perf-832"
          onClick={(event) => ui.activate("field-activity-perf-832", event)}
        >
          {ui.text("field-activity-perf-833", "Full day report →")}
        </button>
      </div>
    </aside>
  )
}
