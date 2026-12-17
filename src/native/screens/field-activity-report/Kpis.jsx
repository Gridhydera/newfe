export default function Kpis({ ui }) {
  return (
    <section
      className={ui.className("field-activity-report-223", "kpis")}
      aria-label={"Team right now"}
      data-native-key="field-activity-report-223"
    >
      <span className={ui.className("field-activity-report-224", "mk abs")} data-native-key="field-activity-report-224">
        {ui.text("field-activity-report-225", "2")}
      </span>
      {ui.text("field-activity-report-226", "\n          ")}
      <button
        className={ui.className("field-activity-report-227", "kpi")}
        data-kpi={"checkins"}
        type={"button"}
        data-native-key="field-activity-report-227"
        onClick={(event) => ui.activate("field-activity-report-227", event)}
      >
        <div className={ui.className("field-activity-report-228", "v")} data-native-key="field-activity-report-228">
          {ui.text("field-activity-report-229", "5 ")}
          <small data-native-key="field-activity-report-230">{ui.text("field-activity-report-231", "/ 6")}</small>
        </div>
        <div className={ui.className("field-activity-report-232", "l")} data-native-key="field-activity-report-232">
          {ui.text("field-activity-report-233", "Field staff on duty")}
        </div>
        <div
          className={ui.className("field-activity-report-234", "s")}
          id={"kpiDutySub"}
          data-native-key="field-activity-report-234"
        >
          {ui.text("field-activity-report-235", "1 not checked in yet")}
        </div>
      </button>
      {ui.text("field-activity-report-236", "\n          ")}
      <button
        className={ui.className("field-activity-report-237", "kpi")}
        data-kpi={"visit"}
        type={"button"}
        data-native-key="field-activity-report-237"
        onClick={(event) => ui.activate("field-activity-report-237", event)}
      >
        <div
          className={ui.className("field-activity-report-238", "v")}
          style={{ color: "var(--primary)" }}
          data-native-key="field-activity-report-238"
        >
          {ui.text("field-activity-report-239", "2")}
        </div>
        <div className={ui.className("field-activity-report-240", "l")} data-native-key="field-activity-report-240">
          <span
            className={ui.className("field-activity-report-241", "sw visit")}
            data-native-key="field-activity-report-241"
          ></span>
          {ui.text("field-activity-report-242", "On a visit")}
        </div>
        <div className={ui.className("field-activity-report-243", "s")} data-native-key="field-activity-report-243">
          {ui.text("field-activity-report-244", "inside a customer's 200 m radius")}
        </div>
      </button>
      {ui.text("field-activity-report-245", "\n          ")}
      <button
        className={ui.className("field-activity-report-246", "kpi")}
        data-kpi={"travel"}
        type={"button"}
        data-native-key="field-activity-report-246"
        onClick={(event) => ui.activate("field-activity-report-246", event)}
      >
        <div
          className={ui.className("field-activity-report-247", "v")}
          style={{ color: "var(--blue)" }}
          data-native-key="field-activity-report-247"
        >
          {ui.text("field-activity-report-248", "1")}
        </div>
        <div className={ui.className("field-activity-report-249", "l")} data-native-key="field-activity-report-249">
          <span
            className={ui.className("field-activity-report-250", "sw travel")}
            data-native-key="field-activity-report-250"
          ></span>
          {ui.text("field-activity-report-251", "Travelling")}
        </div>
        <div className={ui.className("field-activity-report-252", "s")} data-native-key="field-activity-report-252">
          {ui.text("field-activity-report-253", "moving between stops")}
        </div>
      </button>
      {ui.text("field-activity-report-254", "\n          ")}
      <button
        className={ui.className("field-activity-report-255", "kpi")}
        data-kpi={"flag"}
        type={"button"}
        data-native-key="field-activity-report-255"
        onClick={(event) => ui.activate("field-activity-report-255", event)}
      >
        <div
          className={ui.className("field-activity-report-256", "v")}
          style={{ color: "var(--amber)" }}
          data-native-key="field-activity-report-256"
        >
          {ui.text("field-activity-report-257", "1")}
        </div>
        <div className={ui.className("field-activity-report-258", "l")} data-native-key="field-activity-report-258">
          <span
            className={ui.className("field-activity-report-259", "sw idle")}
            data-native-key="field-activity-report-259"
          ></span>
          {ui.text("field-activity-report-260", "Unplanned stop")}
        </div>
        <div className={ui.className("field-activity-report-261", "s")} data-native-key="field-activity-report-261">
          {ui.text("field-activity-report-262", "stopped, no customer nearby")}
        </div>
      </button>
      {ui.text("field-activity-report-263", "\n          ")}
      <button
        className={ui.className("field-activity-report-264", "kpi")}
        data-kpi={"flag"}
        type={"button"}
        data-native-key="field-activity-report-264"
        onClick={(event) => ui.activate("field-activity-report-264", event)}
      >
        <div
          className={ui.className("field-activity-report-265", "v")}
          style={{ color: "var(--grey)" }}
          data-native-key="field-activity-report-265"
        >
          {ui.text("field-activity-report-266", "1")}
        </div>
        <div className={ui.className("field-activity-report-267", "l")} data-native-key="field-activity-report-267">
          <span
            className={ui.className("field-activity-report-268", "sw off")}
            data-native-key="field-activity-report-268"
          ></span>
          {ui.text("field-activity-report-269", "No signal")}
        </div>
        <div className={ui.className("field-activity-report-270", "s")} data-native-key="field-activity-report-270">
          {ui.text("field-activity-report-271", "phone stopped sending location")}
        </div>
      </button>
      {ui.text("field-activity-report-272", "\n          ")}
      <button
        className={ui.className("field-activity-report-273", "kpi")}
        data-kpi={"report"}
        type={"button"}
        data-native-key="field-activity-report-273"
        onClick={(event) => ui.activate("field-activity-report-273", event)}
      >
        <div className={ui.className("field-activity-report-274", "v")} data-native-key="field-activity-report-274">
          {ui.text("field-activity-report-275", "94.6 ")}
          <small data-native-key="field-activity-report-276">{ui.text("field-activity-report-277", "km")}</small>
        </div>
        <div className={ui.className("field-activity-report-278", "l")} data-native-key="field-activity-report-278">
          {ui.text("field-activity-report-279", "Team distance today")}
        </div>
        <div className={ui.className("field-activity-report-280", "s")} data-native-key="field-activity-report-280">
          {ui.text("field-activity-report-281", "10 visits done · 19 planned")}
        </div>
      </button>
      {ui.text("field-activity-report-282", "\n        ")}
    </section>
  )
}
