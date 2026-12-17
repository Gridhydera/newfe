import DivBlock from "./DivBlock"

export default function DayV11box({ ui }) {
  return (
    <aside
      className={ui.className("field-activity-report-661", "day v11box")}
      aria-label={"Selected person's day"}
      id={"day"}
      data-native-key="field-activity-report-661"
    >
      <div
        className={ui.className("field-activity-report-662", "dayhead v11h")}
        aria-expanded={"true"}
        tabIndex={"0"}
        data-native-key="field-activity-report-662"
      >
        <span
          className={ui.className("field-activity-report-663", "av st-visit")}
          data-native-key="field-activity-report-663"
        >
          {ui.text("field-activity-report-664", "RK")}
        </span>
        <div style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-report-665">
          <h2
            data-native-key="field-activity-report-666"
            onClick={(event) => ui.fold("field-activity-report-666", event)}
          >
            {ui.text("field-activity-report-667", "Ravi Kumar")}
          </h2>
          <div style={{ fontSize: "12px", color: "var(--muted)" }} data-native-key="field-activity-report-668">
            {ui.text("field-activity-report-669", "Field Sales Engineer · checked in 08:47 · on duty 4 h 28 m")}
          </div>
        </div>
        <span
          className={ui.className("field-activity-report-670", "pill st-visit")}
          style={{ alignSelf: "center" }}
          data-native-key="field-activity-report-670"
        >
          {ui.text("field-activity-report-671", "On a visit")}
        </span>
        <button
          type={"button"}
          className={ui.className("field-activity-report-672", "v11chev")}
          aria-label={"Fold or open this box"}
          tabIndex={"-1"}
          data-native-key="field-activity-report-672"
          onClick={(event) => ui.activate("field-activity-report-672", event)}
        ></button>
      </div>
      {ui.text("field-activity-report-673", "\n    ")}
      <div className={ui.className("field-activity-report-674", "tiles")} data-native-key="field-activity-report-674">
        <div className={ui.className("field-activity-report-675", "tile")} data-native-key="field-activity-report-675">
          <div className={ui.className("field-activity-report-676", "k")} data-native-key="field-activity-report-676">
            {ui.text("field-activity-report-677", "Distance")}
          </div>
          <div className={ui.className("field-activity-report-678", "v")} data-native-key="field-activity-report-678">
            {ui.text("field-activity-report-679", "21.4 km")}
          </div>
        </div>
        <div className={ui.className("field-activity-report-680", "tile")} data-native-key="field-activity-report-680">
          <div className={ui.className("field-activity-report-681", "k")} data-native-key="field-activity-report-681">
            {ui.text("field-activity-report-682", "Travel time")}
          </div>
          <div
            className={ui.className("field-activity-report-683", "v")}
            style={{ color: "var(--blue)" }}
            data-native-key="field-activity-report-683"
          >
            {ui.text("field-activity-report-684", "1 h 40 m")}
          </div>
        </div>
        {ui.text("field-activity-report-685", "\n    ")}
        <div className={ui.className("field-activity-report-686", "tile")} data-native-key="field-activity-report-686">
          <div className={ui.className("field-activity-report-687", "k")} data-native-key="field-activity-report-687">
            {ui.text("field-activity-report-688", "Time at customers")}
          </div>
          <div
            className={ui.className("field-activity-report-689", "v")}
            style={{ color: "var(--primary)" }}
            data-native-key="field-activity-report-689"
          >
            {ui.text("field-activity-report-690", "2 h 21 m")}
          </div>
        </div>
        <div className={ui.className("field-activity-report-691", "tile")} data-native-key="field-activity-report-691">
          <div className={ui.className("field-activity-report-692", "k")} data-native-key="field-activity-report-692">
            {ui.text("field-activity-report-693", "Visits (done / planned)")}
          </div>
          <div className={ui.className("field-activity-report-694", "v")} data-native-key="field-activity-report-694">
            {ui.text("field-activity-report-695", "3 / 5")}
          </div>
        </div>
      </div>
      {ui.text("field-activity-report-696", "\n    ")}
      <div
        style={{ fontSize: "12px", color: "var(--muted)", marginTop: "8px" }}
        data-native-key="field-activity-report-697"
      >
        {ui.text("field-activity-report-698", "Unplanned stops / no signal: ")}
        <b style={{ color: "var(--charcoal)" }} data-native-key="field-activity-report-699">
          {ui.text("field-activity-report-700", "none")}
        </b>
      </div>
      {ui.text("field-activity-report-701", "\n    ")}
      <div
        className={ui.className("field-activity-report-702", "eyebrow")}
        style={{ margin: "16px 0 10px" }}
        data-native-key="field-activity-report-702"
      >
        {ui.text("field-activity-report-703", "Today's timeline")}
        <span className={ui.className("field-activity-report-704", "mk")} data-native-key="field-activity-report-704">
          {ui.text("field-activity-report-705", "7")}
        </span>
      </div>
      <DivBlock ui={ui} />
      {ui.text("field-activity-report-826", "\n    ")}
      <div className={ui.className("field-activity-report-827", "dayfoot")} data-native-key="field-activity-report-827">
        <button
          className={ui.className("field-activity-report-828", "btn")}
          data-toast={"Calls Ravi Kumar — sample person, no real number in this mockup."}
          type={"button"}
          data-native-key="field-activity-report-828"
          onClick={(event) => ui.activate("field-activity-report-828", event)}
        >
          {ui.text("field-activity-report-829", "Call")}
        </button>
        <button
          className={ui.className("field-activity-report-830", "btn")}
          data-toast={"Opens a WhatsApp chat with Ravi Kumar — sample person, no real number in this mockup."}
          type={"button"}
          data-native-key="field-activity-report-830"
          onClick={(event) => ui.activate("field-activity-report-830", event)}
        >
          {ui.text("field-activity-report-831", "WhatsApp")}
        </button>
        <button
          className={ui.className("field-activity-report-832", "btn primary")}
          data-view={"report"}
          style={{ marginLeft: "auto" }}
          type={"button"}
          data-native-key="field-activity-report-832"
          onClick={(event) => ui.activate("field-activity-report-832", event)}
        >
          {ui.text("field-activity-report-833", "Full day report →")}
        </button>
      </div>
    </aside>
  )
}
