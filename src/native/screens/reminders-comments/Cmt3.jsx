export default function Cmt3({ ui }) {
  return (
    <div
      className={ui.className("reminders-comments-437", "cmt")}
      data-c={"S98"}
      data-native-key="reminders-comments-437"
      onClick={(event) => ui.activate("reminders-comments-437", event)}
    >
      <span
        className={ui.className("reminders-comments-438", "avt")}
        title={"Dhiraj"}
        style={{ background: "#E0574F", width: "26px", height: "26px", fontSize: "10px" }}
        data-native-key="reminders-comments-438"
      >
        {ui.text("reminders-comments-439", "D")}
      </span>
      <div data-native-key="reminders-comments-440">
        <div className={ui.className("reminders-comments-441", "who")} data-native-key="reminders-comments-441">
          <b data-native-key="reminders-comments-442">{ui.text("reminders-comments-443", "Dhiraj")}</b>
          <span
            className={ui.className("reminders-comments-444", "role Manager")}
            data-native-key="reminders-comments-444"
          >
            {ui.text("reminders-comments-445", "Manager")}
          </span>
          <span className={ui.className("reminders-comments-446", "when")} data-native-key="reminders-comments-446">
            {ui.text("reminders-comments-447", "Today, 10:40 am")}
          </span>
        </div>
        <div className={ui.className("reminders-comments-448", "body")} data-native-key="reminders-comments-448">
          {ui.text("reminders-comments-449", "Yes, 3% is fine — not more. Keep the validity till 10 Dec.")}
        </div>
        <div className={ui.className("reminders-comments-450", "reacts")} data-native-key="reminders-comments-450">
          <button
            className={ui.className("reminders-comments-451", "rc")}
            data-act={"react"}
            data-e={"✅"}
            title={"Sneha Verma"}
            type={"button"}
            data-native-key="reminders-comments-451"
            onClick={(event) => ui.activate("reminders-comments-451", event)}
          >
            {ui.text("reminders-comments-452", "✅ 1")}
          </button>
          <button
            className={ui.className("reminders-comments-453", "rc add")}
            data-act={"pal"}
            title={"Add reaction"}
            type={"button"}
            data-native-key="reminders-comments-453"
            onClick={(event) => ui.activate("reminders-comments-453", event)}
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
              data-native-key="reminders-comments-454"
            >
              <circle cx={"12"} cy={"12"} r={"9"} data-native-key="reminders-comments-455"></circle>
              <path d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"} data-native-key="reminders-comments-456"></path>
            </svg>
          </button>
        </div>
        <div className={ui.className("reminders-comments-457", "cact")} data-native-key="reminders-comments-457"></div>
      </div>
    </div>
  )
}
