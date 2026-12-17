import { renderRectItem4, renderPathItem5 } from "./rows"
import data from "./data.json"

export default function Nav({ ui }) {
  return (
    <nav
      className={ui.className("settings-channels-6", "nav")}
      id={"nav"}
      aria-label={"Grid menu"}
      data-native-key="settings-channels-6"
    >
      <a
        href={"#"}
        data-v4={"today"}
        data-r={"today"}
        title={"Opens the Today tab"}
        data-native-key="settings-channels-7"
        onClick={(event) => ui.activate("settings-channels-7", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-8"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-channels-9"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="settings-channels-10"></path>
        </svg>
        {ui.text("settings-channels-11", "Today")}
        <span className={ui.className("settings-channels-12", "nw")} data-native-key="settings-channels-12">
          {ui.text("settings-channels-13", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"dashboard"}
        data-r={"dash"}
        title={"Opens the Dashboard tab"}
        data-native-key="settings-channels-14"
        onClick={(event) => ui.activate("settings-channels-14", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-15"
        >
          {data.rectItem4.map((row) => renderRectItem4[row[0]](ui, row))}
        </svg>
        {ui.text("settings-channels-20", "Dashboard")}
        <span className={ui.className("settings-channels-21", "nw")} data-native-key="settings-channels-21">
          {ui.text("settings-channels-22", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"task-filters"}
        data-r={"tasks"}
        title={"Opens the Tasks tab"}
        data-native-key="settings-channels-23"
        onClick={(event) => ui.activate("settings-channels-23", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-24"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="settings-channels-25"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="settings-channels-26"></path>
        </svg>
        {ui.text("settings-channels-27", "Tasks")}
        <span
          className={ui.className("settings-channels-28", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="settings-channels-28"
          onClick={(event) => ui.activate("settings-channels-28", event)}
        >
          {ui.text("settings-channels-29", "50")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"leads"}
        data-r={""}
        title={"Opens the Leads tab"}
        data-native-key="settings-channels-30"
        onClick={(event) => ui.activate("settings-channels-30", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-31"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-channels-32"></path>
        </svg>
        {ui.text("settings-channels-33", "Leads")}
        <span
          className={ui.className("settings-channels-34", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="settings-channels-34"
          onClick={(event) => ui.activate("settings-channels-34", event)}
        >
          {ui.text("settings-channels-35", "26")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"vendors"}
        data-r={""}
        title={"Opens the Vendors tab"}
        data-native-key="settings-channels-36"
        onClick={(event) => ui.activate("settings-channels-36", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-37"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-channels-38"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-channels-39"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-channels-40"></circle>
        </svg>
        {ui.text("settings-channels-41", "Vendors")}
        <span
          className={ui.className("settings-channels-42", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="settings-channels-42"
          onClick={(event) => ui.activate("settings-channels-42", event)}
        >
          {ui.text("settings-channels-43", "8")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"inventory"}
        data-r={""}
        title={"Opens the Inventory tab"}
        data-native-key="settings-channels-44"
        onClick={(event) => ui.activate("settings-channels-44", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-45"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-channels-46"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-channels-47"></path>
        </svg>
        {ui.text("settings-channels-48", "Inventory")}
        <span className={ui.className("settings-channels-49", "nw")} data-native-key="settings-channels-49">
          {ui.text("settings-channels-50", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"people"}
        data-r={"people"}
        title={"Opens the People tab"}
        data-native-key="settings-channels-51"
        onClick={(event) => ui.activate("settings-channels-51", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-52"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-channels-53"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="settings-channels-54"></path>
        </svg>
        {ui.text("settings-channels-55", "People")}
        <span className={ui.className("settings-channels-56", "nw")} data-native-key="settings-channels-56">
          {ui.text("settings-channels-57", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"leave-appeals"}
        data-r={"leave"}
        title={"Opens the Leave tab"}
        data-native-key="settings-channels-58"
        onClick={(event) => ui.activate("settings-channels-58", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-59"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="settings-channels-60"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-channels-61"></path>
        </svg>
        {ui.text("settings-channels-62", "Leave")}
        <span className={ui.className("settings-channels-63", "nw")} data-native-key="settings-channels-63">
          {ui.text("settings-channels-64", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"field-activity"}
        data-r={""}
        title={"Opens the Field Activity tab"}
        data-native-key="settings-channels-65"
        onClick={(event) => ui.activate("settings-channels-65", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-66"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-channels-67"></circle>
          <path
            d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
            data-native-key="settings-channels-68"
          ></path>
        </svg>
        {ui.text("settings-channels-69", "Field Activity")}
      </a>
      <a
        href={"#"}
        data-v4={"announcements"}
        data-r={"ann"}
        title={"Opens the Announcements tab"}
        data-native-key="settings-channels-70"
        onClick={(event) => ui.activate("settings-channels-70", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-71"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="settings-channels-72"
          ></path>
        </svg>
        {ui.text("settings-channels-73", "Announcements")}
        <span className={ui.className("settings-channels-74", "nw")} data-native-key="settings-channels-74">
          {ui.text("settings-channels-75", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"reports"}
        data-r={""}
        title={"Opens the Reports tab"}
        data-native-key="settings-channels-76"
        onClick={(event) => ui.activate("settings-channels-76", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-77"
        >
          {data.pathItem5.map((row) => renderPathItem5[row[0]](ui, row))}
        </svg>
        {ui.text("settings-channels-82", "Reports")}
      </a>
      <h6 data-native-key="settings-channels-83">{ui.text("settings-channels-84", "Admin")}</h6>
      <a
        href={"#"}
        data-v4={"priority"}
        data-r={""}
        title={"Opens the Priority parameters tab"}
        data-native-key="settings-channels-85"
        onClick={(event) => ui.activate("settings-channels-85", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-86"
        >
          <path
            d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
            data-native-key="settings-channels-87"
          ></path>
        </svg>
        {ui.text("settings-channels-88", "Priority parameters")}
      </a>
      <a
        href={"#"}
        data-v4={"masters"}
        data-r={""}
        title={"Opens the Masters tab"}
        data-native-key="settings-channels-89"
        onClick={(event) => ui.activate("settings-channels-89", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-90"
        >
          <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-channels-91"></ellipse>
          <path
            d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
            data-native-key="settings-channels-92"
          ></path>
        </svg>
        {ui.text("settings-channels-93", "Masters")}
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:roles"}
        data-r={"settings"}
        title={"Opens the Users & permissions tab"}
        data-native-key="settings-channels-94"
        onClick={(event) => ui.activate("settings-channels-94", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-95"
        >
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="settings-channels-96"></path>
          <path d={"M9 12l2 2 4-4"} data-native-key="settings-channels-97"></path>
        </svg>
        {ui.text("settings-channels-98", "Users & permissions")}
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:offices"}
        data-r={"settings"}
        title={"Opens the Offices tab"}
        data-native-key="settings-channels-99"
        onClick={(event) => ui.activate("settings-channels-99", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-100"
        >
          <path
            d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
            data-native-key="settings-channels-101"
          ></path>
        </svg>
        {ui.text("settings-channels-102", "Offices")}
      </a>
      <a
        href={"#"}
        data-v4={"system-activity"}
        data-r={""}
        title={"Opens the System activity tab"}
        data-native-key="settings-channels-103"
        onClick={(event) => ui.activate("settings-channels-103", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-104"
        >
          <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-channels-105"></path>
        </svg>
        {ui.text("settings-channels-106", "System activity")}
        <span className={ui.className("settings-channels-107", "nw")} data-native-key="settings-channels-107">
          {ui.text("settings-channels-108", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:timings"}
        data-r={"settings"}
        title={"Opens the Reporting timings tab"}
        data-native-key="settings-channels-109"
        onClick={(event) => ui.activate("settings-channels-109", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-110"
        >
          <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-channels-111"></circle>
          <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-channels-112"></path>
        </svg>
        {ui.text("settings-channels-113", "Reporting timings")}
        <span className={ui.className("settings-channels-114", "nw")} data-native-key="settings-channels-114">
          {ui.text("settings-channels-115", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:general"}
        data-r={"settings"}
        className={ui.className("settings-channels-116", "on")}
        aria-current={"page"}
        title={"Opens the Settings tab"}
        data-native-key="settings-channels-116"
        onClick={(event) => ui.activate("settings-channels-116", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-117"
        >
          <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-channels-118"></circle>
          <path
            d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
            data-native-key="settings-channels-119"
          ></path>
        </svg>
        {ui.text("settings-channels-120", "Settings")}
      </a>
      <a
        href={"#"}
        data-v4={"task-filters:trash"}
        data-r={"tasks"}
        title={"Opens the Trash tab"}
        data-native-key="settings-channels-121"
        onClick={(event) => ui.activate("settings-channels-121", event)}
      >
        <svg
          width={"16"}
          height={"16"}
          viewBox={"0 0 24 24"}
          fill={"none"}
          stroke={"currentColor"}
          strokeWidth={"1.8"}
          strokeLinecap={"round"}
          strokeLinejoin={"round"}
          aria-hidden={"true"}
          data-native-key="settings-channels-122"
        >
          <path d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"} data-native-key="settings-channels-123"></path>
        </svg>
        {ui.text("settings-channels-124", "Trash")}
        <span className={ui.className("settings-channels-125", "nw")} data-native-key="settings-channels-125">
          {ui.text("settings-channels-126", "new")}
        </span>
      </a>
    </nav>
  )
}
