export default function Kpis({ ui }) {
  return (
    <section
      className={ui.className("field-activity-perf-223", "kpis")}
      aria-label={"Team right now"}
      data-native-key="field-activity-perf-223"
    >
      <span className={ui.className("field-activity-perf-224", "mk abs")} data-native-key="field-activity-perf-224">
        {ui.text("field-activity-perf-225", "2")}
      </span>
      {ui.text("field-activity-perf-226", "\n          ")}
      <button
        className={ui.className("field-activity-perf-227", "kpi")}
        data-kpi={"checkins"}
        type={"button"}
        data-native-key="field-activity-perf-227"
        onClick={(event) => ui.activate("field-activity-perf-227", event)}
      >
        <div className={ui.className("field-activity-perf-228", "v")} data-native-key="field-activity-perf-228">
          {ui.text("field-activity-perf-229", "5 ")}
          <small data-native-key="field-activity-perf-230">{ui.text("field-activity-perf-231", "/ 6")}</small>
        </div>
        <div className={ui.className("field-activity-perf-232", "l")} data-native-key="field-activity-perf-232">
          {ui.text("field-activity-perf-233", "Field staff on duty")}
        </div>
        <div
          className={ui.className("field-activity-perf-234", "s")}
          id={"kpiDutySub"}
          data-native-key="field-activity-perf-234"
        >
          {ui.text("field-activity-perf-235", "1 not checked in yet")}
        </div>
      </button>
      {ui.text("field-activity-perf-236", "\n          ")}
      <button
        className={ui.className("field-activity-perf-237", "kpi")}
        data-kpi={"visit"}
        type={"button"}
        data-native-key="field-activity-perf-237"
        onClick={(event) => ui.activate("field-activity-perf-237", event)}
      >
        <div
          className={ui.className("field-activity-perf-238", "v")}
          style={{ color: "var(--primary)" }}
          data-native-key="field-activity-perf-238"
        >
          {ui.text("field-activity-perf-239", "2")}
        </div>
        <div className={ui.className("field-activity-perf-240", "l")} data-native-key="field-activity-perf-240">
          <span
            className={ui.className("field-activity-perf-241", "sw visit")}
            data-native-key="field-activity-perf-241"
          ></span>
          {ui.text("field-activity-perf-242", "On a visit")}
        </div>
        <div className={ui.className("field-activity-perf-243", "s")} data-native-key="field-activity-perf-243">
          {ui.text("field-activity-perf-244", "inside a customer's 200 m radius")}
        </div>
      </button>
      {ui.text("field-activity-perf-245", "\n          ")}
      <button
        className={ui.className("field-activity-perf-246", "kpi")}
        data-kpi={"travel"}
        type={"button"}
        data-native-key="field-activity-perf-246"
        onClick={(event) => ui.activate("field-activity-perf-246", event)}
      >
        <div
          className={ui.className("field-activity-perf-247", "v")}
          style={{ color: "var(--blue)" }}
          data-native-key="field-activity-perf-247"
        >
          {ui.text("field-activity-perf-248", "1")}
        </div>
        <div className={ui.className("field-activity-perf-249", "l")} data-native-key="field-activity-perf-249">
          <span
            className={ui.className("field-activity-perf-250", "sw travel")}
            data-native-key="field-activity-perf-250"
          ></span>
          {ui.text("field-activity-perf-251", "Travelling")}
        </div>
        <div className={ui.className("field-activity-perf-252", "s")} data-native-key="field-activity-perf-252">
          {ui.text("field-activity-perf-253", "moving between stops")}
        </div>
      </button>
      {ui.text("field-activity-perf-254", "\n          ")}
      <button
        className={ui.className("field-activity-perf-255", "kpi")}
        data-kpi={"flag"}
        type={"button"}
        data-native-key="field-activity-perf-255"
        onClick={(event) => ui.activate("field-activity-perf-255", event)}
      >
        <div
          className={ui.className("field-activity-perf-256", "v")}
          style={{ color: "var(--amber)" }}
          data-native-key="field-activity-perf-256"
        >
          {ui.text("field-activity-perf-257", "1")}
        </div>
        <div className={ui.className("field-activity-perf-258", "l")} data-native-key="field-activity-perf-258">
          <span
            className={ui.className("field-activity-perf-259", "sw idle")}
            data-native-key="field-activity-perf-259"
          ></span>
          {ui.text("field-activity-perf-260", "Unplanned stop")}
        </div>
        <div className={ui.className("field-activity-perf-261", "s")} data-native-key="field-activity-perf-261">
          {ui.text("field-activity-perf-262", "stopped, no customer nearby")}
        </div>
      </button>
      {ui.text("field-activity-perf-263", "\n          ")}
      <button
        className={ui.className("field-activity-perf-264", "kpi")}
        data-kpi={"flag"}
        type={"button"}
        data-native-key="field-activity-perf-264"
        onClick={(event) => ui.activate("field-activity-perf-264", event)}
      >
        <div
          className={ui.className("field-activity-perf-265", "v")}
          style={{ color: "var(--grey)" }}
          data-native-key="field-activity-perf-265"
        >
          {ui.text("field-activity-perf-266", "1")}
        </div>
        <div className={ui.className("field-activity-perf-267", "l")} data-native-key="field-activity-perf-267">
          <span
            className={ui.className("field-activity-perf-268", "sw off")}
            data-native-key="field-activity-perf-268"
          ></span>
          {ui.text("field-activity-perf-269", "No signal")}
        </div>
        <div className={ui.className("field-activity-perf-270", "s")} data-native-key="field-activity-perf-270">
          {ui.text("field-activity-perf-271", "phone stopped sending location")}
        </div>
      </button>
      {ui.text("field-activity-perf-272", "\n          ")}
      <button
        className={ui.className("field-activity-perf-273", "kpi")}
        data-kpi={"report"}
        type={"button"}
        data-native-key="field-activity-perf-273"
        onClick={(event) => ui.activate("field-activity-perf-273", event)}
      >
        <div className={ui.className("field-activity-perf-274", "v")} data-native-key="field-activity-perf-274">
          {ui.text("field-activity-perf-275", "94.6 ")}
          <small data-native-key="field-activity-perf-276">{ui.text("field-activity-perf-277", "km")}</small>
        </div>
        <div className={ui.className("field-activity-perf-278", "l")} data-native-key="field-activity-perf-278">
          {ui.text("field-activity-perf-279", "Team distance today")}
        </div>
        <div className={ui.className("field-activity-perf-280", "s")} data-native-key="field-activity-perf-280">
          {ui.text("field-activity-perf-281", "10 visits done · 19 planned")}
        </div>
      </button>
      {ui.text("field-activity-perf-282", "\n        ")}
    </section>
  )
}
