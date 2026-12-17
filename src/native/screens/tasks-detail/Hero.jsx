export default function Hero({ ui }) {
  return (
    <div className={ui.className("tasks-detail-172", "hero")} data-native-key="tasks-detail-172">
      <div className={ui.className("tasks-detail-173", "hico")} data-native-key="tasks-detail-173">
        <svg
          width={"24"}
          height={"24"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="tasks-detail-174"
        >
          <rect x={"4"} y={"4"} width={"16"} height={"16"} rx={"2"} data-native-key="tasks-detail-175"></rect>
          <path d={"m8 12 3 3 5-6"} data-native-key="tasks-detail-176"></path>
        </svg>
      </div>
      <div style={{ flex: "1", minWidth: "280px" }} data-native-key="tasks-detail-177">
        <h1 data-native-key="tasks-detail-178">
          {ui.heading("tasks-detail-179", "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
        </h1>
        <div className={ui.className("tasks-detail-180", "meta")} data-native-key="tasks-detail-180">
          <span className={ui.className("tasks-detail-181", "rec")} data-native-key="tasks-detail-181">
            {ui.taskRecord()?.code || ui.taskRecord()?.id || (ui.taskLoading() ? "Loading task…" : "—")}
          </span>
          <span
            className={ui.className("tasks-detail-183", `pr ${ui.taskPriorityLabel().toLowerCase()}`)}
            data-native-key="tasks-detail-183"
          >
            {ui.taskPriorityLabel()}
          </span>
          <span
            className={ui.className("tasks-detail-185", `age${ui.taskAgeDaysValue() > 30 ? " old" : ""}`)}
            data-native-key="tasks-detail-185"
          >
            {ui.taskAgeLabel()}
          </span>
          <span
            className={ui.className("tasks-detail-187", `due${ui.taskIsOverdue() ? " over" : ""}`)}
            data-native-key="tasks-detail-187"
          >
            <svg
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="tasks-detail-188"
            >
              <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="tasks-detail-189"></rect>
              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-detail-190"></path>
            </svg>
            {ui.taskDueLabel()}
          </span>
        </div>
      </div>
      <div className={ui.className("tasks-detail-192", "r")} data-native-key="tasks-detail-192">
        <select
          className={ui.className("tasks-detail-193", "sel")}
          id={"tst"}
          data-native-key="tasks-detail-193"
          value={ui.taskStatusValue()}
          onChange={(event) => ui.change("tasks-detail-193", event.target.value, event)}
        >
          {ui.taskStatusOptions().map((status) => (
            <option key={status.id} value={status.id}>
              {status.name}
            </option>
          ))}
        </select>
        <button
          className={ui.className("tasks-detail-202", "btn")}
          id={"tedit"}
          type={"button"}
          data-native-key="tasks-detail-202"
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            ui.editTask()
          }}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-detail-203"
          >
            <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="tasks-detail-204"></path>
          </svg>
          {ui.text("tasks-detail-205", "Edit")}
        </button>
        <button
          className={ui.className("tasks-detail-206", "btn")}
          id={"tdel"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="tasks-detail-206"
          onClick={(event) => ui.activate("tasks-detail-206", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-detail-207"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-detail-208"></path>
          </svg>
          {ui.text("tasks-detail-209", "Delete")}
        </button>
        <button
          className={ui.className("tasks-detail-210", "btn pri")}
          id={"trbtn"}
          type={"button"}
          data-native-key="tasks-detail-210"
          onClick={(event) => ui.activate("tasks-detail-210", event)}
        >
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="tasks-detail-211"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="tasks-detail-212"
            ></path>
          </svg>
          {ui.text("tasks-detail-213", "Send reminder")}
        </button>
      </div>
    </div>
  )
}
