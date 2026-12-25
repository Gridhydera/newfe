export default function Hd({ ui }) {
  const model = ui.sysActivityModel || { filtered: [] }
  const loading = ui.sysActivityLoading
  const selectedDate = ui.value("system-activity-289", "")
  const dateLabel = selectedDate
    ? new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${selectedDate}T12:00:00`))
    : ""

  return (
    <div className={ui.className("system-activity-169", "hd")} data-native-key="system-activity-169">
      <div data-native-key="system-activity-171">
        <h1 data-native-key="system-activity-173">
          {ui.heading("system-activity-174", "System ")}
          <em data-native-key="system-activity-175">{ui.text("system-activity-176", "activity.")}</em>
        </h1>
        <div
          className={ui.className("system-activity-178", "sub")}
          id={"subline"}
          data-native-key="system-activity-178"
        >
          {loading
            ? "Loading audit logs…"
            : `${model.filtered.length} audit logs${dateLabel ? ` for ${dateLabel}` : ""} · recorded automatically`}
        </div>
      </div>
      <div className={ui.className("system-activity-182", "r")} data-native-key="system-activity-182">
        <label className={ui.className("system-activity-184", "pill")} data-native-key="system-activity-184">
          <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"}>
            <circle cx={"11"} cy={"11"} r={"7"}></circle>
            <path d={"m20 20-3.5-3.5"}></path>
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
        <button
          className={ui.className("system-activity-190", "btn")}
          id={"csv"}
          type={"button"}
          data-native-key="system-activity-190"
          onClick={(event) => ui.activate("system-activity-190", event)}
        >
          {"↓ "}
          {ui.text("system-activity-193", "Export filtered")}
        </button>
        <button
          className={ui.className("system-activity-195", "btn pri")}
          id={"dlall"}
          type={"button"}
          data-native-key="system-activity-195"
          onClick={(event) => ui.activate("system-activity-195", event)}
        >
          {"↓ "}
          {ui.text("system-activity-198", "Download all activity")}
        </button>
        <button
          className="btn"
          type="button"
          onClick={() => typeof window !== "undefined" && window.print?.()}
        >
          {"📄 Day report (PDF)"}
        </button>
      </div>
    </div>
  )
}
