import { renderRectItem5, renderPathItem6 } from "./rows"
import data from "./data.json"

export default function Nav({ ui }) {
  return (
    <nav
      className={ui.className("reminders-comments-6", "nav")}
      id={"nav"}
      aria-label={"Grid menu"}
      data-native-key="reminders-comments-6"
    >
      <a
        href={"#"}
        data-v4={"today"}
        data-r={"today"}
        title={"Opens the Today tab"}
        data-native-key="reminders-comments-7"
        onClick={(event) => ui.activate("reminders-comments-7", event)}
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
          data-native-key="reminders-comments-8"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="reminders-comments-9"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="reminders-comments-10"></path>
        </svg>
        {ui.text("reminders-comments-11", "Today")}
        <span className={ui.className("reminders-comments-12", "nw")} data-native-key="reminders-comments-12">
          {ui.text("reminders-comments-13", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"dashboard"}
        data-r={"dash"}
        title={"Opens the Dashboard tab"}
        data-native-key="reminders-comments-14"
        onClick={(event) => ui.activate("reminders-comments-14", event)}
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
          data-native-key="reminders-comments-15"
        >
          {data.rectItem5.map((row) => renderRectItem5[row[0]](ui, row))}
        </svg>
        {ui.text("reminders-comments-20", "Dashboard")}
        <span className={ui.className("reminders-comments-21", "nw")} data-native-key="reminders-comments-21">
          {ui.text("reminders-comments-22", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"task-filters"}
        data-r={"tasks"}
        className={ui.className("reminders-comments-23", "on")}
        aria-current={"page"}
        title={"Opens the Tasks tab"}
        data-native-key="reminders-comments-23"
        onClick={(event) => ui.activate("reminders-comments-23", event)}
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
          data-native-key="reminders-comments-24"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="reminders-comments-25"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="reminders-comments-26"></path>
        </svg>
        {ui.text("reminders-comments-27", "Tasks")}
        <span
          className={ui.className("reminders-comments-28", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="reminders-comments-28"
          onClick={(event) => ui.activate("reminders-comments-28", event)}
        >
          {ui.text("reminders-comments-29", "50")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"leads"}
        data-r={""}
        title={"Opens the Leads tab"}
        data-native-key="reminders-comments-30"
        onClick={(event) => ui.activate("reminders-comments-30", event)}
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
          data-native-key="reminders-comments-31"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="reminders-comments-32"></path>
        </svg>
        {ui.text("reminders-comments-33", "Leads")}
        <span
          className={ui.className("reminders-comments-34", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="reminders-comments-34"
          onClick={(event) => ui.activate("reminders-comments-34", event)}
        >
          {ui.text("reminders-comments-35", "26")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"vendors"}
        data-r={""}
        title={"Opens the Vendors tab"}
        data-native-key="reminders-comments-36"
        onClick={(event) => ui.activate("reminders-comments-36", event)}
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
          data-native-key="reminders-comments-37"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="reminders-comments-38"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="reminders-comments-39"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="reminders-comments-40"></circle>
        </svg>
        {ui.text("reminders-comments-41", "Vendors")}
        <span
          className={ui.className("reminders-comments-42", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="reminders-comments-42"
          onClick={(event) => ui.activate("reminders-comments-42", event)}
        >
          {ui.text("reminders-comments-43", "8")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"inventory"}
        data-r={""}
        title={"Opens the Inventory tab"}
        data-native-key="reminders-comments-44"
        onClick={(event) => ui.activate("reminders-comments-44", event)}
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
          data-native-key="reminders-comments-45"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="reminders-comments-46"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="reminders-comments-47"></path>
        </svg>
        {ui.text("reminders-comments-48", "Inventory")}
        <span className={ui.className("reminders-comments-49", "nw")} data-native-key="reminders-comments-49">
          {ui.text("reminders-comments-50", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"people"}
        data-r={"people"}
        title={"Opens the People tab"}
        data-native-key="reminders-comments-51"
        onClick={(event) => ui.activate("reminders-comments-51", event)}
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
          data-native-key="reminders-comments-52"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="reminders-comments-53"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="reminders-comments-54"></path>
        </svg>
        {ui.text("reminders-comments-55", "People")}
        <span className={ui.className("reminders-comments-56", "nw")} data-native-key="reminders-comments-56">
          {ui.text("reminders-comments-57", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"leave-appeals"}
        data-r={"leave"}
        title={"Opens the Leave tab"}
        data-native-key="reminders-comments-58"
        onClick={(event) => ui.activate("reminders-comments-58", event)}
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
          data-native-key="reminders-comments-59"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="reminders-comments-60"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="reminders-comments-61"></path>
        </svg>
        {ui.text("reminders-comments-62", "Leave")}
        <span className={ui.className("reminders-comments-63", "nw")} data-native-key="reminders-comments-63">
          {ui.text("reminders-comments-64", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"field-activity"}
        data-r={""}
        title={"Opens the Field Activity tab"}
        data-native-key="reminders-comments-65"
        onClick={(event) => ui.activate("reminders-comments-65", event)}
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
          data-native-key="reminders-comments-66"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="reminders-comments-67"></circle>
          <path
            d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
            data-native-key="reminders-comments-68"
          ></path>
        </svg>
        {ui.text("reminders-comments-69", "Field Activity")}
      </a>
      <a
        href={"#"}
        data-v4={"announcements"}
        data-r={"ann"}
        title={"Opens the Announcements tab"}
        data-native-key="reminders-comments-70"
        onClick={(event) => ui.activate("reminders-comments-70", event)}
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
          data-native-key="reminders-comments-71"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="reminders-comments-72"
          ></path>
        </svg>
        {ui.text("reminders-comments-73", "Announcements")}
        <span className={ui.className("reminders-comments-74", "nw")} data-native-key="reminders-comments-74">
          {ui.text("reminders-comments-75", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"reports"}
        data-r={""}
        title={"Opens the Reports tab"}
        data-native-key="reminders-comments-76"
        onClick={(event) => ui.activate("reminders-comments-76", event)}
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
          data-native-key="reminders-comments-77"
        >
          {data.pathItem6.map((row) => renderPathItem6[row[0]](ui, row))}
        </svg>
        {ui.text("reminders-comments-82", "Reports")}
      </a>
      <h6 data-native-key="reminders-comments-83">{ui.text("reminders-comments-84", "Admin")}</h6>
      <a
        href={"#"}
        data-v4={"priority"}
        data-r={""}
        title={"Opens the Priority parameters tab"}
        data-native-key="reminders-comments-85"
        onClick={(event) => ui.activate("reminders-comments-85", event)}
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
          data-native-key="reminders-comments-86"
        >
          <path
            d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
            data-native-key="reminders-comments-87"
          ></path>
        </svg>
        {ui.text("reminders-comments-88", "Priority parameters")}
      </a>
      <a
        href={"#"}
        data-v4={"masters"}
        data-r={""}
        title={"Opens the Masters tab"}
        data-native-key="reminders-comments-89"
        onClick={(event) => ui.activate("reminders-comments-89", event)}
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
          data-native-key="reminders-comments-90"
        >
          <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="reminders-comments-91"></ellipse>
          <path
            d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
            data-native-key="reminders-comments-92"
          ></path>
        </svg>
        {ui.text("reminders-comments-93", "Masters")}
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:roles"}
        data-r={"settings"}
        title={"Opens the Users & permissions tab"}
        data-native-key="reminders-comments-94"
        onClick={(event) => ui.activate("reminders-comments-94", event)}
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
          data-native-key="reminders-comments-95"
        >
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="reminders-comments-96"></path>
          <path d={"M9 12l2 2 4-4"} data-native-key="reminders-comments-97"></path>
        </svg>
        {ui.text("reminders-comments-98", "Users & permissions")}
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:offices"}
        data-r={"settings"}
        title={"Opens the Offices tab"}
        data-native-key="reminders-comments-99"
        onClick={(event) => ui.activate("reminders-comments-99", event)}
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
          data-native-key="reminders-comments-100"
        >
          <path
            d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
            data-native-key="reminders-comments-101"
          ></path>
        </svg>
        {ui.text("reminders-comments-102", "Offices")}
      </a>
      <a
        href={"#"}
        data-v4={"system-activity"}
        data-r={""}
        title={"Opens the System activity tab"}
        data-native-key="reminders-comments-103"
        onClick={(event) => ui.activate("reminders-comments-103", event)}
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
          data-native-key="reminders-comments-104"
        >
          <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="reminders-comments-105"></path>
        </svg>
        {ui.text("reminders-comments-106", "System activity")}
        <span className={ui.className("reminders-comments-107", "nw")} data-native-key="reminders-comments-107">
          {ui.text("reminders-comments-108", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:timings"}
        data-r={"settings"}
        title={"Opens the Reporting timings tab"}
        data-native-key="reminders-comments-109"
        onClick={(event) => ui.activate("reminders-comments-109", event)}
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
          data-native-key="reminders-comments-110"
        >
          <circle cx={"12"} cy={"13"} r={"8"} data-native-key="reminders-comments-111"></circle>
          <path d={"M12 9v4l2 2M10 2h4"} data-native-key="reminders-comments-112"></path>
        </svg>
        {ui.text("reminders-comments-113", "Reporting timings")}
        <span className={ui.className("reminders-comments-114", "nw")} data-native-key="reminders-comments-114">
          {ui.text("reminders-comments-115", "new")}
        </span>
      </a>
      <a
        href={"#"}
        data-v4={"reporting-timings:general"}
        data-r={"settings"}
        title={"Opens the Settings tab"}
        data-native-key="reminders-comments-116"
        onClick={(event) => ui.activate("reminders-comments-116", event)}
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
          data-native-key="reminders-comments-117"
        >
          <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reminders-comments-118"></circle>
          <path
            d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
            data-native-key="reminders-comments-119"
          ></path>
        </svg>
        {ui.text("reminders-comments-120", "Settings")}
      </a>
      <a
        href={"#"}
        data-v4={"task-filters:trash"}
        data-r={"tasks"}
        title={"Opens the Trash tab"}
        data-native-key="reminders-comments-121"
        onClick={(event) => ui.activate("reminders-comments-121", event)}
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
          data-native-key="reminders-comments-122"
        >
          <path
            d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
            data-native-key="reminders-comments-123"
          ></path>
        </svg>
        {ui.text("reminders-comments-124", "Trash")}
        <span className={ui.className("reminders-comments-125", "nw")} data-native-key="reminders-comments-125">
          {ui.text("reminders-comments-126", "new")}
        </span>
      </a>
    </nav>
  )
}
