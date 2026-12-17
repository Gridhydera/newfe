export default function Rrow({ ui }) {
  return (
    <div className={ui.className("reminders-comments-258", "rrow")} data-native-key="reminders-comments-258">
      <label data-native-key="reminders-comments-259">{ui.text("reminders-comments-260", "Send on")}</label>
      <div className={ui.className("reminders-comments-261", "wr")} data-native-key="reminders-comments-261">
        <button
          className={ui.className("reminders-comments-262", "tgl on")}
          data-ra={"ch"}
          data-c={"App"}
          type={"button"}
          data-native-key="reminders-comments-262"
          onClick={(event) => ui.activate("reminders-comments-262", event)}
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
            data-native-key="reminders-comments-263"
          >
            <rect x={"7"} y={"2"} width={"10"} height={"20"} rx={"2"} data-native-key="reminders-comments-264"></rect>
            <path d={"M11 18h2"} data-native-key="reminders-comments-265"></path>
          </svg>
          {ui.text("reminders-comments-266", "App notification")}
        </button>
        <button
          className={ui.className("reminders-comments-267", "tgl")}
          data-ra={"ch"}
          data-c={"Email"}
          type={"button"}
          data-native-key="reminders-comments-267"
          onClick={(event) => ui.activate("reminders-comments-267", event)}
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
            data-native-key="reminders-comments-268"
          >
            <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"} data-native-key="reminders-comments-269"></rect>
            <path d={"m3 7 9 6 9-6"} data-native-key="reminders-comments-270"></path>
          </svg>
          {ui.text("reminders-comments-271", "Email")}
        </button>
        <button
          className={ui.className("reminders-comments-272", "tgl on")}
          data-ra={"ch"}
          data-c={"WhatsApp"}
          type={"button"}
          data-native-key="reminders-comments-272"
          onClick={(event) => ui.activate("reminders-comments-272", event)}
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
            data-native-key="reminders-comments-273"
          >
            <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="reminders-comments-274"></path>
            <path
              d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
              data-native-key="reminders-comments-275"
            ></path>
          </svg>
          {ui.text("reminders-comments-276", "WhatsApp")}
        </button>
      </div>
    </div>
  )
}
