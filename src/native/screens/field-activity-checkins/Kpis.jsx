export default function Kpis({ ui }) {
  return (
    <section
      className={ui.className("field-activity-checkins-223", "kpis")}
      aria-label={"Team right now"}
      data-native-key="field-activity-checkins-223"
    >
      <span
        className={ui.className("field-activity-checkins-224", "mk abs")}
        data-native-key="field-activity-checkins-224"
      >
        {ui.text("field-activity-checkins-225", "2")}
      </span>
      {ui.text("field-activity-checkins-226", "\n          ")}
      <button
        className={ui.className("field-activity-checkins-227", "kpi")}
        data-kpi={"checkins"}
        type={"button"}
        data-native-key="field-activity-checkins-227"
        onClick={(event) => ui.activate("field-activity-checkins-227", event)}
      >
        <div className={ui.className("field-activity-checkins-228", "v")} data-native-key="field-activity-checkins-228">
          {ui.text("field-activity-checkins-229", "5 ")}
          <small data-native-key="field-activity-checkins-230">{ui.text("field-activity-checkins-231", "/ 6")}</small>
        </div>
        <div className={ui.className("field-activity-checkins-232", "l")} data-native-key="field-activity-checkins-232">
          {ui.text("field-activity-checkins-233", "Field staff on duty")}
        </div>
        <div
          className={ui.className("field-activity-checkins-234", "s")}
          id={"kpiDutySub"}
          data-native-key="field-activity-checkins-234"
        >
          {ui.text("field-activity-checkins-235", "1 not checked in yet")}
        </div>
      </button>
      {ui.text("field-activity-checkins-236", "\n          ")}
      <button
        className={ui.className("field-activity-checkins-237", "kpi")}
        data-kpi={"visit"}
        type={"button"}
        data-native-key="field-activity-checkins-237"
        onClick={(event) => ui.activate("field-activity-checkins-237", event)}
      >
        <div
          className={ui.className("field-activity-checkins-238", "v")}
          style={{ color: "var(--primary)" }}
          data-native-key="field-activity-checkins-238"
        >
          {ui.text("field-activity-checkins-239", "2")}
        </div>
        <div className={ui.className("field-activity-checkins-240", "l")} data-native-key="field-activity-checkins-240">
          <span
            className={ui.className("field-activity-checkins-241", "sw visit")}
            data-native-key="field-activity-checkins-241"
          ></span>
          {ui.text("field-activity-checkins-242", "On a visit")}
        </div>
        <div className={ui.className("field-activity-checkins-243", "s")} data-native-key="field-activity-checkins-243">
          {ui.text("field-activity-checkins-244", "inside a customer's 200 m radius")}
        </div>
      </button>
      {ui.text("field-activity-checkins-245", "\n          ")}
      <button
        className={ui.className("field-activity-checkins-246", "kpi")}
        data-kpi={"travel"}
        type={"button"}
        data-native-key="field-activity-checkins-246"
        onClick={(event) => ui.activate("field-activity-checkins-246", event)}
      >
        <div
          className={ui.className("field-activity-checkins-247", "v")}
          style={{ color: "var(--blue)" }}
          data-native-key="field-activity-checkins-247"
        >
          {ui.text("field-activity-checkins-248", "1")}
        </div>
        <div className={ui.className("field-activity-checkins-249", "l")} data-native-key="field-activity-checkins-249">
          <span
            className={ui.className("field-activity-checkins-250", "sw travel")}
            data-native-key="field-activity-checkins-250"
          ></span>
          {ui.text("field-activity-checkins-251", "Travelling")}
        </div>
        <div className={ui.className("field-activity-checkins-252", "s")} data-native-key="field-activity-checkins-252">
          {ui.text("field-activity-checkins-253", "moving between stops")}
        </div>
      </button>
      {ui.text("field-activity-checkins-254", "\n          ")}
      <button
        className={ui.className("field-activity-checkins-255", "kpi")}
        data-kpi={"flag"}
        type={"button"}
        data-native-key="field-activity-checkins-255"
        onClick={(event) => ui.activate("field-activity-checkins-255", event)}
      >
        <div
          className={ui.className("field-activity-checkins-256", "v")}
          style={{ color: "var(--amber)" }}
          data-native-key="field-activity-checkins-256"
        >
          {ui.text("field-activity-checkins-257", "1")}
        </div>
        <div className={ui.className("field-activity-checkins-258", "l")} data-native-key="field-activity-checkins-258">
          <span
            className={ui.className("field-activity-checkins-259", "sw idle")}
            data-native-key="field-activity-checkins-259"
          ></span>
          {ui.text("field-activity-checkins-260", "Unplanned stop")}
        </div>
        <div className={ui.className("field-activity-checkins-261", "s")} data-native-key="field-activity-checkins-261">
          {ui.text("field-activity-checkins-262", "stopped, no customer nearby")}
        </div>
      </button>
      {ui.text("field-activity-checkins-263", "\n          ")}
      <button
        className={ui.className("field-activity-checkins-264", "kpi")}
        data-kpi={"flag"}
        type={"button"}
        data-native-key="field-activity-checkins-264"
        onClick={(event) => ui.activate("field-activity-checkins-264", event)}
      >
        <div
          className={ui.className("field-activity-checkins-265", "v")}
          style={{ color: "var(--grey)" }}
          data-native-key="field-activity-checkins-265"
        >
          {ui.text("field-activity-checkins-266", "1")}
        </div>
        <div className={ui.className("field-activity-checkins-267", "l")} data-native-key="field-activity-checkins-267">
          <span
            className={ui.className("field-activity-checkins-268", "sw off")}
            data-native-key="field-activity-checkins-268"
          ></span>
          {ui.text("field-activity-checkins-269", "No signal")}
        </div>
        <div className={ui.className("field-activity-checkins-270", "s")} data-native-key="field-activity-checkins-270">
          {ui.text("field-activity-checkins-271", "phone stopped sending location")}
        </div>
      </button>
      {ui.text("field-activity-checkins-272", "\n          ")}
      <button
        className={ui.className("field-activity-checkins-273", "kpi")}
        data-kpi={"report"}
        type={"button"}
        data-native-key="field-activity-checkins-273"
        onClick={(event) => ui.activate("field-activity-checkins-273", event)}
      >
        <div className={ui.className("field-activity-checkins-274", "v")} data-native-key="field-activity-checkins-274">
          {ui.text("field-activity-checkins-275", "94.6 ")}
          <small data-native-key="field-activity-checkins-276">{ui.text("field-activity-checkins-277", "km")}</small>
        </div>
        <div className={ui.className("field-activity-checkins-278", "l")} data-native-key="field-activity-checkins-278">
          {ui.text("field-activity-checkins-279", "Team distance today")}
        </div>
        <div className={ui.className("field-activity-checkins-280", "s")} data-native-key="field-activity-checkins-280">
          {ui.text("field-activity-checkins-281", "10 visits done · 19 planned")}
        </div>
      </button>
      {ui.text("field-activity-checkins-282", "\n        ")}
    </section>
  )
}
