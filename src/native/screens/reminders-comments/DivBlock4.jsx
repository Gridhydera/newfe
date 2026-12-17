export default function DivBlock4({ ui }) {
  return (
    <div data-native-key="reminders-comments-461">
      <div className={ui.className("reminders-comments-462", "who")} data-native-key="reminders-comments-462">
        <b data-native-key="reminders-comments-463">{ui.text("reminders-comments-464", "Dhiraj")}</b>
        <span
          className={ui.className("reminders-comments-465", "role Manager")}
          data-native-key="reminders-comments-465"
        >
          {ui.text("reminders-comments-466", "Manager")}
        </span>
        <span className={ui.className("reminders-comments-467", "lockb")} data-native-key="reminders-comments-467">
          <svg
            width={"10"}
            height={"10"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="reminders-comments-468"
          >
            <rect x={"5"} y={"11"} width={"14"} height={"10"} rx={"2"} data-native-key="reminders-comments-469"></rect>
            <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="reminders-comments-470"></path>
          </svg>
          {ui.text("reminders-comments-471", "Internal note")}
        </span>
        <span className={ui.className("reminders-comments-472", "when")} data-native-key="reminders-comments-472">
          {ui.text("reminders-comments-473", "Today, 10:44 am")}
        </span>
      </div>
      <div className={ui.className("reminders-comments-474", "body")} data-native-key="reminders-comments-474">
        {ui.text("reminders-comments-475", "They delayed two payments last year. Insist on 30% advance with the PO.")}
      </div>
      <div className={ui.className("reminders-comments-476", "reacts")} data-native-key="reminders-comments-476">
        <button
          className={ui.className("reminders-comments-477", "rc add")}
          data-act={"pal"}
          title={"Add reaction"}
          type={"button"}
          data-native-key="reminders-comments-477"
          onClick={(event) => ui.activate("reminders-comments-477", event)}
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
            data-native-key="reminders-comments-478"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-479"></circle>
            <path d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"} data-native-key="reminders-comments-480"></path>
          </svg>
        </button>
      </div>
      <div className={ui.className("reminders-comments-481", "cact")} data-native-key="reminders-comments-481">
        <a
          data-act={"reply"}
          data-native-key="reminders-comments-482"
          onClick={(event) => ui.activate("reminders-comments-482", event)}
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
            data-native-key="reminders-comments-483"
          >
            <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-484"></path>
            <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-485"></path>
          </svg>
          {ui.text("reminders-comments-486", "Reply")}
        </a>
        <a
          data-act={"pin"}
          data-native-key="reminders-comments-487"
          onClick={(event) => ui.activate("reminders-comments-487", event)}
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
            data-native-key="reminders-comments-488"
          >
            <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="reminders-comments-489"></path>
          </svg>
          {ui.text("reminders-comments-490", "Pin")}
        </a>
      </div>
    </div>
  )
}
