import Rep from "./Rep"

export default function DivBlock3({ ui }) {
  return (
    <div data-native-key="reminders-comments-403">
      <div className={ui.className("reminders-comments-404", "who")} data-native-key="reminders-comments-404">
        <b data-native-key="reminders-comments-405">{ui.text("reminders-comments-406", "Sneha Verma")}</b>
        <span
          className={ui.className("reminders-comments-407", "role Member")}
          data-native-key="reminders-comments-407"
        >
          {ui.text("reminders-comments-408", "Member")}
        </span>
        <span className={ui.className("reminders-comments-409", "when")} data-native-key="reminders-comments-409">
          {ui.text("reminders-comments-410", "Today, 10:05 am")}
        </span>
      </div>
      <div className={ui.className("reminders-comments-411", "body")} data-native-key="reminders-comments-411">
        {ui.text("reminders-comments-412", "Got it. They are asking for a 3% discount on the burner package. ")}
        <span className={ui.className("reminders-comments-413", "mention")} data-native-key="reminders-comments-413">
          {ui.text("reminders-comments-414", "@Dhiraj")}
        </span>
        {ui.text("reminders-comments-415", " can we do that?")}
      </div>
      <div className={ui.className("reminders-comments-416", "files")} data-native-key="reminders-comments-416">
        <span className={ui.className("reminders-comments-417", "file")} data-native-key="reminders-comments-417">
          <em className={ui.className("reminders-comments-418", "PDF")} data-native-key="reminders-comments-418">
            {ui.text("reminders-comments-419", "PDF")}
          </em>
          {ui.text("reminders-comments-420", "MRK_quote_v2.pdf")}
        </span>
      </div>
      <div className={ui.className("reminders-comments-421", "reacts")} data-native-key="reminders-comments-421">
        <button
          className={ui.className("reminders-comments-422", "rc add")}
          data-act={"pal"}
          title={"Add reaction"}
          type={"button"}
          data-native-key="reminders-comments-422"
          onClick={(event) => ui.activate("reminders-comments-422", event)}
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
            data-native-key="reminders-comments-423"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-424"></circle>
            <path d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"} data-native-key="reminders-comments-425"></path>
          </svg>
        </button>
      </div>
      <div className={ui.className("reminders-comments-426", "cact")} data-native-key="reminders-comments-426">
        <a
          data-act={"reply"}
          data-native-key="reminders-comments-427"
          onClick={(event) => ui.activate("reminders-comments-427", event)}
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
            data-native-key="reminders-comments-428"
          >
            <path d={"M9 14 4 9l5-5"} data-native-key="reminders-comments-429"></path>
            <path d={"M4 9h10a6 6 0 0 1 6 6v4"} data-native-key="reminders-comments-430"></path>
          </svg>
          {ui.text("reminders-comments-431", "Reply")}
        </a>
        <a
          data-act={"pin"}
          data-native-key="reminders-comments-432"
          onClick={(event) => ui.activate("reminders-comments-432", event)}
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
            data-native-key="reminders-comments-433"
          >
            <path d={"M12 17v5M5 17h14l-2-4V5H7v8z"} data-native-key="reminders-comments-434"></path>
          </svg>
          {ui.text("reminders-comments-435", "Pin")}
        </a>
      </div>
      <Rep ui={ui} />
    </div>
  )
}
