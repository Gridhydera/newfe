export default function DivBlock2({ ui }) {
  return (
    <div data-native-key="reminders-comments-359">
      <div className={ui.className("reminders-comments-360", "who")} data-native-key="reminders-comments-360">
        <b data-native-key="reminders-comments-361">{ui.text("reminders-comments-362", "Priya")}</b>
        <span
          className={ui.className("reminders-comments-363", "role Manager")}
          data-native-key="reminders-comments-363"
        >
          {ui.text("reminders-comments-364", "Manager")}
        </span>
        <span className={ui.className("reminders-comments-365", "when")} data-native-key="reminders-comments-365">
          {ui.text("reminders-comments-366", "Today, 09:38 am")}
        </span>
      </div>
      <div className={ui.className("reminders-comments-367", "body")} data-native-key="reminders-comments-367">
        <span className={ui.className("reminders-comments-368", "mention")} data-native-key="reminders-comments-368">
          {ui.text("reminders-comments-369", "@Sneha Verma")}
        </span>
        {ui.text(
          "reminders-comments-370",
          " please take this over from Anil — he is tied up at Pashamylaram this week. Customer wants the revised quote by ",
        )}
        <b data-native-key="reminders-comments-371">{ui.text("reminders-comments-372", "Friday")}</b>
        {ui.text("reminders-comments-373", ".")}
      </div>
      <div className={ui.className("reminders-comments-374", "reacts")} data-native-key="reminders-comments-374">
        <button
          className={ui.className("reminders-comments-375", "rc")}
          data-act={"react"}
          data-e={"👍"}
          title={"Sneha Verma, Dhiraj"}
          type={"button"}
          data-native-key="reminders-comments-375"
          onClick={(event) => ui.activate("reminders-comments-375", event)}
        >
          {ui.text("reminders-comments-376", "👍 2")}
        </button>
        <button
          className={ui.className("reminders-comments-377", "rc add")}
          data-act={"pal"}
          title={"Add reaction"}
          type={"button"}
          data-native-key="reminders-comments-377"
          onClick={(event) => ui.activate("reminders-comments-377", event)}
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
            data-native-key="reminders-comments-378"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-379"></circle>
            <path d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"} data-native-key="reminders-comments-380"></path>
          </svg>
        </button>
      </div>
      <div className={ui.className("reminders-comments-381", "cact")} data-native-key="reminders-comments-381">
        <a
          data-act={"reply"}
          data-native-key="reminders-comments-382"
          onClick={(event) => ui.activate("reminders-comments-382", event)}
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
            data-native-key="reminders-comments-383"
          >
            <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-384"></path>
            <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-385"></path>
          </svg>
          {ui.text("reminders-comments-386", "Reply")}
        </a>
        <a
          data-act={"pin"}
          data-native-key="reminders-comments-387"
          onClick={(event) => ui.activate("reminders-comments-387", event)}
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
            data-native-key="reminders-comments-388"
          >
            <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="reminders-comments-389"></path>
          </svg>
          {ui.text("reminders-comments-390", "Unpin")}
        </a>
      </div>
    </div>
  )
}
