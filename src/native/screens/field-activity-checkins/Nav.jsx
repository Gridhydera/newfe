import { renderRectItem1, renderPathItem2 } from "./rows"
import data from "./data.json"

export default function Nav({ ui }) {
  return (
    <nav
      className={ui.className("field-activity-checkins-8", "nav")}
      aria-label={"Grid menu"}
      data-native-key="field-activity-checkins-8"
    >
      {ui.text("field-activity-checkins-9", "\n      ")}
      <a
        href={"#"}
        data-tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="field-activity-checkins-10"
        onClick={(event) => ui.activate("field-activity-checkins-10", event)}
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
          data-native-key="field-activity-checkins-11"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="field-activity-checkins-12"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="field-activity-checkins-13"></path>
        </svg>
        {ui.text("field-activity-checkins-14", "Today")}
        <span className={ui.className("field-activity-checkins-15", "nw")} data-native-key="field-activity-checkins-15">
          {ui.text("field-activity-checkins-16", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-17", "\n      ")}
      <a
        href={"#"}
        data-tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="field-activity-checkins-18"
        onClick={(event) => ui.activate("field-activity-checkins-18", event)}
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
          data-native-key="field-activity-checkins-19"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("field-activity-checkins-24", "Dashboard")}
        <span className={ui.className("field-activity-checkins-25", "nw")} data-native-key="field-activity-checkins-25">
          {ui.text("field-activity-checkins-26", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-27", "\n      ")}
      <a
        href={"#"}
        data-tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="field-activity-checkins-28"
        onClick={(event) => ui.activate("field-activity-checkins-28", event)}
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
          data-native-key="field-activity-checkins-29"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="field-activity-checkins-30"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="field-activity-checkins-31"></path>
        </svg>
        {ui.text("field-activity-checkins-32", "Tasks")}
        <span
          className={ui.className("field-activity-checkins-33", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="field-activity-checkins-33"
          onClick={(event) => ui.activate("field-activity-checkins-33", event)}
        >
          {ui.text("field-activity-checkins-34", "11")}
        </span>
      </a>
      {ui.text("field-activity-checkins-35", "\n      ")}
      <a
        href={"#"}
        data-tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="field-activity-checkins-36"
        onClick={(event) => ui.activate("field-activity-checkins-36", event)}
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
          data-native-key="field-activity-checkins-37"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="field-activity-checkins-38"></path>
        </svg>
        {ui.text("field-activity-checkins-39", "Leads")}
        <span
          className={ui.className("field-activity-checkins-40", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="field-activity-checkins-40"
          onClick={(event) => ui.activate("field-activity-checkins-40", event)}
        >
          {ui.text("field-activity-checkins-41", "26")}
        </span>
      </a>
      {ui.text("field-activity-checkins-42", "\n      ")}
      <a
        href={"#"}
        data-tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="field-activity-checkins-43"
        onClick={(event) => ui.activate("field-activity-checkins-43", event)}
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
          data-native-key="field-activity-checkins-44"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="field-activity-checkins-45"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="field-activity-checkins-46"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="field-activity-checkins-47"></circle>
        </svg>
        {ui.text("field-activity-checkins-48", "Vendors")}
        <span
          className={ui.className("field-activity-checkins-49", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="field-activity-checkins-49"
          onClick={(event) => ui.activate("field-activity-checkins-49", event)}
        >
          {ui.text("field-activity-checkins-50", "11")}
        </span>
      </a>
      {ui.text("field-activity-checkins-51", "\n      ")}
      <a
        href={"#"}
        data-tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="field-activity-checkins-52"
        onClick={(event) => ui.activate("field-activity-checkins-52", event)}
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
          data-native-key="field-activity-checkins-53"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="field-activity-checkins-54"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="field-activity-checkins-55"></path>
        </svg>
        {ui.text("field-activity-checkins-56", "Inventory")}
        <span className={ui.className("field-activity-checkins-57", "nw")} data-native-key="field-activity-checkins-57">
          {ui.text("field-activity-checkins-58", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-59", "\n      ")}
      <a
        href={"#"}
        data-tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="field-activity-checkins-60"
        onClick={(event) => ui.activate("field-activity-checkins-60", event)}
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
          data-native-key="field-activity-checkins-61"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="field-activity-checkins-62"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="field-activity-checkins-63"></path>
        </svg>
        {ui.text("field-activity-checkins-64", "People")}
        <span className={ui.className("field-activity-checkins-65", "nw")} data-native-key="field-activity-checkins-65">
          {ui.text("field-activity-checkins-66", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-67", "\n      ")}
      <a
        href={"#"}
        data-tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="field-activity-checkins-68"
        onClick={(event) => ui.activate("field-activity-checkins-68", event)}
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
          data-native-key="field-activity-checkins-69"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="field-activity-checkins-70"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="field-activity-checkins-71"></path>
        </svg>
        {ui.text("field-activity-checkins-72", "Leave")}
        <span className={ui.className("field-activity-checkins-73", "nw")} data-native-key="field-activity-checkins-73">
          {ui.text("field-activity-checkins-74", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-75", "\n      ")}
      <a
        href={"#"}
        className={ui.className("field-activity-checkins-76", "active")}
        aria-current={"page"}
        data-view={"live"}
        data-native-key="field-activity-checkins-76"
        onClick={(event) => ui.activate("field-activity-checkins-76", event)}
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
          data-native-key="field-activity-checkins-77"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="field-activity-checkins-78"></circle>
          <path
            d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
            data-native-key="field-activity-checkins-79"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-80", "Field Activity")}
        <span
          className={ui.className("field-activity-checkins-81", "live")}
          data-native-key="field-activity-checkins-81"
        >
          {ui.text("field-activity-checkins-82", "LIVE")}
        </span>
      </a>
      {ui.text("field-activity-checkins-83", "\n      ")}
      <a
        href={"#"}
        data-tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="field-activity-checkins-84"
        onClick={(event) => ui.activate("field-activity-checkins-84", event)}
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
          data-native-key="field-activity-checkins-85"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="field-activity-checkins-86"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-87", "Announcements")}
        <span className={ui.className("field-activity-checkins-88", "nw")} data-native-key="field-activity-checkins-88">
          {ui.text("field-activity-checkins-89", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-90", "\n      ")}
      <a
        href={"#"}
        data-tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="field-activity-checkins-91"
        onClick={(event) => ui.activate("field-activity-checkins-91", event)}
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
          data-native-key="field-activity-checkins-92"
        >
          {data.pathItem2.map((row) => renderPathItem2[row[0]](ui, row))}
        </svg>
        {ui.text("field-activity-checkins-97", "Reports")}
      </a>
      {ui.text("field-activity-checkins-98", "\n      ")}
      <h6 data-native-key="field-activity-checkins-99">{ui.text("field-activity-checkins-100", "Admin")}</h6>
      {ui.text("field-activity-checkins-101", "\n      ")}
      <a
        href={"#"}
        data-tab={"priority"}
        title={"Opens web tab 9 · Priority parameters"}
        data-native-key="field-activity-checkins-102"
        onClick={(event) => ui.activate("field-activity-checkins-102", event)}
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
          data-native-key="field-activity-checkins-103"
        >
          <path
            d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
            data-native-key="field-activity-checkins-104"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-105", "Priority parameters")}
      </a>
      {ui.text("field-activity-checkins-106", "\n      ")}
      <a
        href={"#"}
        data-tab={"masters"}
        title={"Opens web tab 11 · Masters"}
        data-native-key="field-activity-checkins-107"
        onClick={(event) => ui.activate("field-activity-checkins-107", event)}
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
          data-native-key="field-activity-checkins-108"
        >
          <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="field-activity-checkins-109"></ellipse>
          <path
            d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
            data-native-key="field-activity-checkins-110"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-111", "Masters")}
      </a>
      {ui.text("field-activity-checkins-112", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:roles"}
        title={"Opens web tab 20 · Settings › Roles & permissions"}
        data-native-key="field-activity-checkins-113"
        onClick={(event) => ui.activate("field-activity-checkins-113", event)}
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
          data-native-key="field-activity-checkins-114"
        >
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="field-activity-checkins-115"></path>
          <path d={"M9 12l2 2 4-4"} data-native-key="field-activity-checkins-116"></path>
        </svg>
        {ui.text("field-activity-checkins-117", "Users & permissions")}
      </a>
      {ui.text("field-activity-checkins-118", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:offices"}
        title={"Opens web tab 20 · Settings › Offices"}
        data-native-key="field-activity-checkins-119"
        onClick={(event) => ui.activate("field-activity-checkins-119", event)}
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
          data-native-key="field-activity-checkins-120"
        >
          <path
            d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
            data-native-key="field-activity-checkins-121"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-122", "Offices")}
      </a>
      {ui.text("field-activity-checkins-123", "\n      ")}
      <a
        href={"#"}
        data-tab={"system-activity"}
        title={"Opens web tab 14 · System Activity"}
        data-native-key="field-activity-checkins-124"
        onClick={(event) => ui.activate("field-activity-checkins-124", event)}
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
          data-native-key="field-activity-checkins-125"
        >
          <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="field-activity-checkins-126"></path>
        </svg>
        {ui.text("field-activity-checkins-127", "System activity")}
        <span
          className={ui.className("field-activity-checkins-128", "nw")}
          data-native-key="field-activity-checkins-128"
        >
          {ui.text("field-activity-checkins-129", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-130", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:timings"}
        title={"Opens web tab 20 · Settings › Reporting timings"}
        data-native-key="field-activity-checkins-131"
        onClick={(event) => ui.activate("field-activity-checkins-131", event)}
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
          data-native-key="field-activity-checkins-132"
        >
          <circle cx={"12"} cy={"13"} r={"8"} data-native-key="field-activity-checkins-133"></circle>
          <path d={"M12 9v4l2 2M10 2h4"} data-native-key="field-activity-checkins-134"></path>
        </svg>
        {ui.text("field-activity-checkins-135", "Reporting timings")}
        <span
          className={ui.className("field-activity-checkins-136", "nw")}
          data-native-key="field-activity-checkins-136"
        >
          {ui.text("field-activity-checkins-137", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-138", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:general"}
        title={"Opens web tab 20 · Settings › General"}
        data-native-key="field-activity-checkins-139"
        onClick={(event) => ui.activate("field-activity-checkins-139", event)}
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
          data-native-key="field-activity-checkins-140"
        >
          <circle cx={"12"} cy={"12"} r={"3"} data-native-key="field-activity-checkins-141"></circle>
          <path
            d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
            data-native-key="field-activity-checkins-142"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-143", "Settings")}
      </a>
      {ui.text("field-activity-checkins-144", "\n      ")}
      <a
        href={"#"}
        data-tab={"task-filters:trash"}
        title={"Opens web tab 15 · Admin › Trash"}
        data-native-key="field-activity-checkins-145"
        onClick={(event) => ui.activate("field-activity-checkins-145", event)}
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
          data-native-key="field-activity-checkins-146"
        >
          <path
            d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
            data-native-key="field-activity-checkins-147"
          ></path>
        </svg>
        {ui.text("field-activity-checkins-148", "Trash")}
        <span
          className={ui.className("field-activity-checkins-149", "nw")}
          data-native-key="field-activity-checkins-149"
        >
          {ui.text("field-activity-checkins-150", "new")}
        </span>
      </a>
      {ui.text("field-activity-checkins-151", "\n    ")}
    </nav>
  )
}
