export default function Vt({ ui }) {
  return (
    <div className={ui.className("tasks-cal-171", "vt")} data-native-key="tasks-cal-171">
      <button
        data-v={"board"}
        type={"button"}
        data-native-key="tasks-cal-172"
        onClick={(event) => ui.activate("tasks-cal-172", event)}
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
          data-native-key="tasks-cal-173"
        >
          <rect x={"3"} y={"4"} width={"5"} height={"16"} rx={"1"} data-native-key="tasks-cal-174"></rect>
          <rect x={"10"} y={"4"} width={"5"} height={"11"} rx={"1"} data-native-key="tasks-cal-175"></rect>
          <rect x={"17"} y={"4"} width={"4"} height={"7"} rx={"1"} data-native-key="tasks-cal-176"></rect>
        </svg>
        {ui.text("tasks-cal-177", "Board")}
      </button>
      <button
        data-v={"list"}
        type={"button"}
        data-native-key="tasks-cal-178"
        onClick={(event) => ui.activate("tasks-cal-178", event)}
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
          data-native-key="tasks-cal-179"
        >
          <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="tasks-cal-180"></path>
        </svg>
        {ui.text("tasks-cal-181", "List")}
      </button>
      <button
        data-v={"cal"}
        className={ui.className("tasks-cal-182", "on")}
        type={"button"}
        data-native-key="tasks-cal-182"
        onClick={(event) => ui.activate("tasks-cal-182", event)}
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
          data-native-key="tasks-cal-183"
        >
          <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="tasks-cal-184"></rect>
          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-cal-185"></path>
        </svg>
        {ui.text("tasks-cal-186", "Calendar")}
      </button>
      <button
        data-v={"tl"}
        type={"button"}
        data-native-key="tasks-cal-187"
        onClick={(event) => ui.activate("tasks-cal-187", event)}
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
          data-native-key="tasks-cal-188"
        >
          <path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="tasks-cal-189"></path>
        </svg>
        {ui.text("tasks-cal-190", "Timeline")}
      </button>
      <div className={ui.className("tasks-cal-191", "r")} data-native-key="tasks-cal-191">
        <button
          className={ui.className("tasks-cal-192", "btn ghost")}
          id={"ttrash"}
          type={"button"}
          data-native-key="tasks-cal-192"
          onClick={(event) => ui.activate("tasks-cal-192", event)}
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
            data-native-key="tasks-cal-193"
          >
            <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-cal-194"></path>
          </svg>
          {ui.text("tasks-cal-195", "Trash · 1")}
        </button>
        <button
          className={ui.className("tasks-cal-196", "btn pri")}
          id={"tnew"}
          type={"button"}
          data-native-key="tasks-cal-196"
          onClick={(event) => ui.activate("tasks-cal-196", event)}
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
            data-native-key="tasks-cal-197"
          >
            <path d={"M12 5v14M5 12h14"} data-native-key="tasks-cal-198"></path>
          </svg>
          {ui.text("tasks-cal-199", "New task")}
        </button>
      </div>
    </div>
  )
}
