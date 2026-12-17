export default function Hd({ ui }) {
  return (
    <div className={ui.className("system-activity-169", "hd")} data-native-key="system-activity-169">
      {ui.text("system-activity-170", "\n      ")}
      <div data-native-key="system-activity-171">
        {ui.text("system-activity-172", "\n        ")}
        <h1 data-native-key="system-activity-173">
          {ui.heading("system-activity-174", "System ")}
          <em data-native-key="system-activity-175">{ui.text("system-activity-176", "activity.")}</em>
        </h1>
        {ui.text("system-activity-177", "\n        ")}
        <div
          className={ui.className("system-activity-178", "sub")}
          id={"subline"}
          data-native-key="system-activity-178"
        >
          {ui.text("system-activity-179", "51 audit logs for 03 Dec 2026 · recorded automatically")}
        </div>
        {ui.text("system-activity-180", "\n      ")}
      </div>
      {ui.text("system-activity-181", "\n      ")}
      <div className={ui.className("system-activity-182", "r")} data-native-key="system-activity-182">
        {ui.text("system-activity-183", "\n        ")}
        <label className={ui.className("system-activity-184", "pill")} data-native-key="system-activity-184">
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="system-activity-185"
          >
            <circle cx={"11"} cy={"11"} r={"7"} data-native-key="system-activity-186"></circle>
            <path d={"m20 20-3.5-3.5"} data-native-key="system-activity-187"></path>
          </svg>
          <input
            id={"q"}
            placeholder={"Search logs…"}
            autoComplete={"off"}
            data-native-key="system-activity-188"
            value={ui.value("system-activity-188", "")}
            onChange={(event) => ui.change("system-activity-188", event.target.value, event)}
          />
        </label>
        {ui.text("system-activity-189", "\n        ")}
        <button
          className={ui.className("system-activity-190", "btn")}
          id={"csv"}
          type={"button"}
          data-native-key="system-activity-190"
          onClick={(event) => ui.activate("system-activity-190", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="system-activity-191"
          >
            <path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key="system-activity-192"></path>
          </svg>
          {ui.text("system-activity-193", "Export filtered")}
        </button>
        {ui.text("system-activity-194", "\n        ")}
        <button
          className={ui.className("system-activity-195", "btn pri")}
          id={"dlall"}
          type={"button"}
          data-native-key="system-activity-195"
          onClick={(event) => ui.activate("system-activity-195", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="system-activity-196"
          >
            <path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key="system-activity-197"></path>
          </svg>
          {ui.text("system-activity-198", "Download all activity")}
        </button>
        {ui.text("system-activity-199", "\n        ")}
        <button
          className={ui.className("system-activity-200", "btn")}
          id={"pdf"}
          type={"button"}
          data-native-key="system-activity-200"
          onClick={(event) => ui.activate("system-activity-200", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            data-native-key="system-activity-201"
          >
            <path d={"M6 2h9l5 5v15H6z"} data-native-key="system-activity-202"></path>
            <path d={"M14 2v6h6"} data-native-key="system-activity-203"></path>
          </svg>
          {ui.text("system-activity-204", "Day report (PDF)")}
        </button>
        {ui.text("system-activity-205", "\n      ")}
      </div>
      {ui.text("system-activity-206", "\n    ")}
    </div>
  )
}
