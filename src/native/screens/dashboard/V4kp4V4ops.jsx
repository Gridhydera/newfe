export default function V4kp4V4ops({ ui }) {
  return (
    <div className={ui.className("dashboard-266", "v4kp4 v4ops")} data-native-key="dashboard-266">
      <a
        href={"#"}
        className={ui.className("dashboard-267", "v4kp sm")}
        data-dbopen={"task-filters"}
        data-native-key="dashboard-267"
        onClick={(event) => ui.activate("dashboard-267", event)}
      >
        <small data-native-key="dashboard-268">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="dashboard-269"
          >
            <rect x={"4"} y={"4"} width={"16"} height={"16"} rx={"2"} data-native-key="dashboard-270"></rect>
            <path d={"m8 12 3 3 5-6"} data-native-key="dashboard-271"></path>
          </svg>
          {ui.text("dashboard-272", " Tasks overdue")}
        </small>
        <b className={ui.className("dashboard-273", "r")} data-native-key="dashboard-273">
          {ui.text("dashboard-274", "8")}
        </b>
        <div className={ui.className("dashboard-275", "note")} data-native-key="dashboard-275">
          {ui.text("dashboard-276", "Sneha, Akshay, Anil")}
        </div>
      </a>
      <a
        href={"#"}
        className={ui.className("dashboard-277", "v4kp sm")}
        data-dbopen={"lead-followups"}
        data-native-key="dashboard-277"
        onClick={(event) => ui.activate("dashboard-277", event)}
      >
        <small data-native-key="dashboard-278">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="dashboard-279"
          >
            <circle cx={"12"} cy={"12"} r={"9"} data-native-key="dashboard-280"></circle>
            <circle cx={"12"} cy={"12"} r={"5"} data-native-key="dashboard-281"></circle>
            <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="dashboard-282"></circle>
          </svg>
          {ui.text("dashboard-283", " Follow-ups overdue")}
        </small>
        <b className={ui.className("dashboard-284", "r")} data-native-key="dashboard-284">
          {ui.text("dashboard-285", "7")}
        </b>
        <div className={ui.className("dashboard-286", "note")} data-native-key="dashboard-286">
          {ui.text("dashboard-287", "Sneha, Bijay, Naveen")}
        </div>
      </a>
      <a
        href={"#"}
        className={ui.className("dashboard-288", "v4kp sm")}
        data-dbopen={"people:att"}
        data-native-key="dashboard-288"
        onClick={(event) => ui.activate("dashboard-288", event)}
      >
        <small data-native-key="dashboard-289">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="dashboard-290"
          >
            <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="dashboard-291"></circle>
            <path
              d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
              data-native-key="dashboard-292"
            ></path>
          </svg>
          {ui.text("dashboard-293", " Checked in today")}
        </small>
        <b className={ui.className("dashboard-294", "a")} data-native-key="dashboard-294">
          {ui.text("dashboard-295", "10 / 12")}
        </b>
        <div className={ui.className("dashboard-296", "note")} data-native-key="dashboard-296">
          {ui.text("dashboard-297", "2 late · 1 on leave · 1 absent")}
        </div>
      </a>
      <a
        href={"#"}
        className={ui.className("dashboard-298", "v4kp sm")}
        data-dbopen={"leave-appeals"}
        data-native-key="dashboard-298"
        onClick={(event) => ui.activate("dashboard-298", event)}
      >
        <small data-native-key="dashboard-299">
          <svg
            width={"12"}
            height={"12"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            data-native-key="dashboard-300"
          >
            <rect x={"4"} y={"5"} width={"16"} height={"16"} rx={"2"} data-native-key="dashboard-301"></rect>
            <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="dashboard-302"></path>
          </svg>
          {ui.text("dashboard-303", " Approvals waiting")}
        </small>
        <b className={ui.className("dashboard-304", "a")} data-native-key="dashboard-304">
          {ui.text("dashboard-305", "2")}
        </b>
        <div className={ui.className("dashboard-306", "note")} data-native-key="dashboard-306">
          {ui.text("dashboard-307", "1 leave · 1 appeal")}
        </div>
      </a>
    </div>
  )
}
