import V4tiles from "./V4tiles"
import { renderRectItem3 } from "./rows"
import data from "./data.json"

export default function V4hl({ ui }) {
  return (
    <div className={ui.className("today-169", "v4hl")} data-native-key="today-169">
      <div className={ui.className("today-170", "v4eyebrow")} data-native-key="today-170">
        {ui.text("today-171", "THU · 03 DEC 2026 · 08:05 PM")}
      </div>
      <h1 data-native-key="today-172">
        {ui.heading("today-173", "Good evening, ")}
        <em data-native-key="today-174">{ui.text("today-175", "Rajender.")}</em>
      </h1>
      <div className={ui.className("today-176", "v4hst")} data-native-key="today-176">
        <svg
          width={"13"}
          height={"13"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="today-177"
        >
          <path d={"M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"} data-native-key="today-178"></path>
          <circle cx={"12"} cy={"9"} r={"2.5"} data-native-key="today-179"></circle>
        </svg>
        {ui.text("today-180", "Checked in 09:18 am · on time · on duty · Head office · LB Nagar")}
      </div>
      <V4tiles ui={ui} />
      <div className={ui.className("today-214", "v4qa")} data-native-key="today-214">
        <button
          className={ui.className("today-215", "gold")}
          data-tdqa={"tdnewtask"}
          type={"button"}
          data-native-key="today-215"
          onClick={(event) => ui.activate("today-215", event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-216"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="today-217"></path>
          </svg>
          {ui.text("today-218", "New task")}
        </button>
        <button
          className={ui.className("today-219", "")}
          data-tdqa={"tdnewann"}
          type={"button"}
          data-native-key="today-219"
          onClick={(event) => ui.activate("today-219", event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-220"
          >
            <path
              d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
              data-native-key="today-221"
            ></path>
          </svg>
          {ui.text("today-222", "Post announcement")}
        </button>
        <button
          className={ui.className("today-223", "")}
          data-tdqa={"tdnewemp"}
          type={"button"}
          data-native-key="today-223"
          onClick={(event) => ui.activate("today-223", event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-224"
          >
            <circle cx={"12"} cy={"8"} r={"4"} data-native-key="today-225"></circle>
            <path d={"M4 21a8 8 0 0 1 16 0"} data-native-key="today-226"></path>
          </svg>
          {ui.text("today-227", "Add member")}
        </button>
        <button
          className={ui.className("today-228", "")}
          data-tdqa={"tdopen:dashboard"}
          type={"button"}
          data-native-key="today-228"
          onClick={(event) => ui.activate("today-228", event)}
        >
          <svg
            width={"13"}
            height={"13"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="today-229"
          >
            {data.rectItem3.map((row) => renderRectItem3[row[0]](ui, row))}
          </svg>
          {ui.text("today-234", "Open dashboard")}
        </button>
      </div>
    </div>
  )
}
