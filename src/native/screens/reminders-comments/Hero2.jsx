import { renderSpanItem7, renderOption8 } from "./rows"
import data from "./data.json"

export default function Hero2({ ui }) {
  return (
    <div className={ui.className("reminders-comments-172", "hero")} data-native-key="reminders-comments-172">
      <div className={ui.className("reminders-comments-173", "hico")} data-native-key="reminders-comments-173">
        <svg
          width={"24"}
          height={"24"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="reminders-comments-174"
        >
          <rect x={"4"} y={"4"} width={"16"} height={"16"} rx={"2"} data-native-key="reminders-comments-175"></rect>
          <path d={"m8 12 3 3 5-6"} data-native-key="reminders-comments-176"></path>
        </svg>
      </div>
      <div style={{ flex: "1", minWidth: "280px" }} data-native-key="reminders-comments-177">
        <h1 data-native-key="reminders-comments-178">
          {ui.heading("reminders-comments-179", "Send revised quote to MRK Castings")}
        </h1>
        <div className={ui.className("reminders-comments-180", "meta")} data-native-key="reminders-comments-180">
          {data.spanItem7.map((row) => renderSpanItem7[row[0]](ui, row))}
        </div>
      </div>
      <div className={ui.className("reminders-comments-192", "r")} data-native-key="reminders-comments-192">
        <select
          className={ui.className("reminders-comments-193", "sel")}
          id={"tst"}
          data-native-key="reminders-comments-193"
          value={ui.value("reminders-comments-193", "todo")}
          onChange={(event) => ui.change("reminders-comments-193", event.target.value, event)}
        >
          {data.option8.map((row) => renderOption8[row[0]](ui, row))}
        </select>
        <button
          className={ui.className("reminders-comments-202", "btn")}
          id={"tedit"}
          type={"button"}
          data-native-key="reminders-comments-202"
          onClick={(event) => ui.activate("reminders-comments-202", event)}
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
            data-native-key="reminders-comments-203"
          >
            <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="reminders-comments-204"></path>
          </svg>
          {ui.text("reminders-comments-205", "Edit")}
        </button>
        <button
          className={ui.className("reminders-comments-206", "btn")}
          id={"tdel"}
          style={{ color: "var(--red)" }}
          type={"button"}
          data-native-key="reminders-comments-206"
          onClick={(event) => ui.activate("reminders-comments-206", event)}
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
            data-native-key="reminders-comments-207"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="reminders-comments-208"></path>
          </svg>
          {ui.text("reminders-comments-209", "Delete")}
        </button>
        <button
          className={ui.className("reminders-comments-210", "btn pri")}
          id={"trbtn"}
          type={"button"}
          data-native-key="reminders-comments-210"
          onClick={(event) => ui.activate("reminders-comments-210", event)}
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
            data-native-key="reminders-comments-211"
          >
            <path
              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
              data-native-key="reminders-comments-212"
            ></path>
          </svg>
          {ui.text("reminders-comments-213", "Send reminder")}
        </button>
      </div>
    </div>
  )
}
