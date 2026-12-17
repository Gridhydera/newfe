export default function Snav({ ui }) {
  return (
    <nav className={ui.className("settings-channels-175", "snav")} data-native-key="settings-channels-175">
      <a
        data-st={"general"}
        data-native-key="settings-channels-176"
        onClick={(event) => ui.activate("settings-channels-176", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-177"
        >
          <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-channels-178"></circle>
          <path
            d={
              "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
            }
            data-native-key="settings-channels-179"
          ></path>
        </svg>
        {ui.text("settings-channels-180", "General")}
      </a>
      <a
        data-st={"roles"}
        data-native-key="settings-channels-181"
        onClick={(event) => ui.activate("settings-channels-181", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-182"
        >
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="settings-channels-183"></path>
        </svg>
        {ui.text("settings-channels-184", "Roles & permissions")}
      </a>
      <a
        data-st={"timings"}
        data-native-key="settings-channels-185"
        onClick={(event) => ui.activate("settings-channels-185", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-186"
        >
          <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-channels-187"></circle>
          <path d={"M12 7v5l3 2"} data-native-key="settings-channels-188"></path>
        </svg>
        {ui.text("settings-channels-189", "Reporting timings")}
      </a>
      <a
        data-st={"leave"}
        data-native-key="settings-channels-190"
        onClick={(event) => ui.activate("settings-channels-190", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-191"
        >
          <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="settings-channels-192"></rect>
          <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-channels-193"></path>
        </svg>
        {ui.text("settings-channels-194", "Leave policy")}
      </a>
      <a
        data-st={"notif"}
        data-native-key="settings-channels-195"
        onClick={(event) => ui.activate("settings-channels-195", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-196"
        >
          <path
            d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
            data-native-key="settings-channels-197"
          ></path>
        </svg>
        {ui.text("settings-channels-198", "Notifications")}
      </a>
      <a
        data-st={"channels"}
        className={ui.className("settings-channels-199", "on")}
        data-native-key="settings-channels-199"
        onClick={(event) => ui.activate("settings-channels-199", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-200"
        >
          <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-channels-201"></path>
          <path
            d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
            data-native-key="settings-channels-202"
          ></path>
        </svg>
        {ui.text("settings-channels-203", "Email & WhatsApp")}
      </a>
      <a
        data-st={"offices"}
        data-native-key="settings-channels-204"
        onClick={(event) => ui.activate("settings-channels-204", event)}
      >
        <svg
          width={"15"}
          height={"15"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          data-native-key="settings-channels-205"
        >
          <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"1"} data-native-key="settings-channels-206"></rect>
          <path d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"} data-native-key="settings-channels-207"></path>
        </svg>
        {ui.text("settings-channels-208", "Offices")}
      </a>
    </nav>
  )
}
