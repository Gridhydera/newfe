import { renderRectItem1, renderPathItem2 } from "./rows"
import data from "./data.json"

export default function Nav({ ui }) {
  return (
    <nav
      className={ui.className("field-activity-perf-8", "nav")}
      aria-label={"Grid menu"}
      data-native-key="field-activity-perf-8"
    >
      {ui.text("field-activity-perf-9", "\n      ")}
      <a
        href={"#"}
        data-tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="field-activity-perf-10"
        onClick={(event) => ui.activate("field-activity-perf-10", event)}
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
          data-native-key="field-activity-perf-11"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="field-activity-perf-12"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="field-activity-perf-13"></path>
        </svg>
        {ui.text("field-activity-perf-14", "Today")}
        <span className={ui.className("field-activity-perf-15", "nw")} data-native-key="field-activity-perf-15">
          {ui.text("field-activity-perf-16", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-17", "\n      ")}
      <a
        href={"#"}
        data-tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="field-activity-perf-18"
        onClick={(event) => ui.activate("field-activity-perf-18", event)}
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
          data-native-key="field-activity-perf-19"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("field-activity-perf-24", "Dashboard")}
        <span className={ui.className("field-activity-perf-25", "nw")} data-native-key="field-activity-perf-25">
          {ui.text("field-activity-perf-26", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-27", "\n      ")}
      <a
        href={"#"}
        data-tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="field-activity-perf-28"
        onClick={(event) => ui.activate("field-activity-perf-28", event)}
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
          data-native-key="field-activity-perf-29"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="field-activity-perf-30"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="field-activity-perf-31"></path>
        </svg>
        {ui.text("field-activity-perf-32", "Tasks")}
        <span
          className={ui.className("field-activity-perf-33", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="field-activity-perf-33"
          onClick={(event) => ui.activate("field-activity-perf-33", event)}
        >
          {ui.text("field-activity-perf-34", "11")}
        </span>
      </a>
      {ui.text("field-activity-perf-35", "\n      ")}
      <a
        href={"#"}
        data-tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="field-activity-perf-36"
        onClick={(event) => ui.activate("field-activity-perf-36", event)}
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
          data-native-key="field-activity-perf-37"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="field-activity-perf-38"></path>
        </svg>
        {ui.text("field-activity-perf-39", "Leads")}
        <span
          className={ui.className("field-activity-perf-40", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="field-activity-perf-40"
          onClick={(event) => ui.activate("field-activity-perf-40", event)}
        >
          {ui.text("field-activity-perf-41", "26")}
        </span>
      </a>
      {ui.text("field-activity-perf-42", "\n      ")}
      <a
        href={"#"}
        data-tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="field-activity-perf-43"
        onClick={(event) => ui.activate("field-activity-perf-43", event)}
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
          data-native-key="field-activity-perf-44"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="field-activity-perf-45"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="field-activity-perf-46"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="field-activity-perf-47"></circle>
        </svg>
        {ui.text("field-activity-perf-48", "Vendors")}
        <span
          className={ui.className("field-activity-perf-49", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="field-activity-perf-49"
          onClick={(event) => ui.activate("field-activity-perf-49", event)}
        >
          {ui.text("field-activity-perf-50", "11")}
        </span>
      </a>
      {ui.text("field-activity-perf-51", "\n      ")}
      <a
        href={"#"}
        data-tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="field-activity-perf-52"
        onClick={(event) => ui.activate("field-activity-perf-52", event)}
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
          data-native-key="field-activity-perf-53"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="field-activity-perf-54"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="field-activity-perf-55"></path>
        </svg>
        {ui.text("field-activity-perf-56", "Inventory")}
        <span className={ui.className("field-activity-perf-57", "nw")} data-native-key="field-activity-perf-57">
          {ui.text("field-activity-perf-58", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-59", "\n      ")}
      <a
        href={"#"}
        data-tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="field-activity-perf-60"
        onClick={(event) => ui.activate("field-activity-perf-60", event)}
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
          data-native-key="field-activity-perf-61"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="field-activity-perf-62"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="field-activity-perf-63"></path>
        </svg>
        {ui.text("field-activity-perf-64", "People")}
        <span className={ui.className("field-activity-perf-65", "nw")} data-native-key="field-activity-perf-65">
          {ui.text("field-activity-perf-66", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-67", "\n      ")}
      <a
        href={"#"}
        data-tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="field-activity-perf-68"
        onClick={(event) => ui.activate("field-activity-perf-68", event)}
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
          data-native-key="field-activity-perf-69"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="field-activity-perf-70"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="field-activity-perf-71"></path>
        </svg>
        {ui.text("field-activity-perf-72", "Leave")}
        <span className={ui.className("field-activity-perf-73", "nw")} data-native-key="field-activity-perf-73">
          {ui.text("field-activity-perf-74", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-75", "\n      ")}
      <a
        href={"#"}
        className={ui.className("field-activity-perf-76", "active")}
        aria-current={"page"}
        data-view={"live"}
        data-native-key="field-activity-perf-76"
        onClick={(event) => ui.activate("field-activity-perf-76", event)}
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
          data-native-key="field-activity-perf-77"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="field-activity-perf-78"></circle>
          <path
            d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
            data-native-key="field-activity-perf-79"
          ></path>
        </svg>
        {ui.text("field-activity-perf-80", "Field Activity")}
        <span className={ui.className("field-activity-perf-81", "live")} data-native-key="field-activity-perf-81">
          {ui.text("field-activity-perf-82", "LIVE")}
        </span>
      </a>
      {ui.text("field-activity-perf-83", "\n      ")}
      <a
        href={"#"}
        data-tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="field-activity-perf-84"
        onClick={(event) => ui.activate("field-activity-perf-84", event)}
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
          data-native-key="field-activity-perf-85"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="field-activity-perf-86"
          ></path>
        </svg>
        {ui.text("field-activity-perf-87", "Announcements")}
        <span className={ui.className("field-activity-perf-88", "nw")} data-native-key="field-activity-perf-88">
          {ui.text("field-activity-perf-89", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-90", "\n      ")}
      <a
        href={"#"}
        data-tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="field-activity-perf-91"
        onClick={(event) => ui.activate("field-activity-perf-91", event)}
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
          data-native-key="field-activity-perf-92"
        >
          {data.pathItem2.map((row) => renderPathItem2[row[0]](ui, row))}
        </svg>
        {ui.text("field-activity-perf-97", "Reports")}
      </a>
      {ui.text("field-activity-perf-98", "\n      ")}
      <h6 data-native-key="field-activity-perf-99">{ui.text("field-activity-perf-100", "Admin")}</h6>
      {ui.text("field-activity-perf-101", "\n      ")}
      <a
        href={"#"}
        data-tab={"priority"}
        title={"Opens web tab 9 · Priority parameters"}
        data-native-key="field-activity-perf-102"
        onClick={(event) => ui.activate("field-activity-perf-102", event)}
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
          data-native-key="field-activity-perf-103"
        >
          <path
            d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
            data-native-key="field-activity-perf-104"
          ></path>
        </svg>
        {ui.text("field-activity-perf-105", "Priority parameters")}
      </a>
      {ui.text("field-activity-perf-106", "\n      ")}
      <a
        href={"#"}
        data-tab={"masters"}
        title={"Opens web tab 11 · Masters"}
        data-native-key="field-activity-perf-107"
        onClick={(event) => ui.activate("field-activity-perf-107", event)}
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
          data-native-key="field-activity-perf-108"
        >
          <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="field-activity-perf-109"></ellipse>
          <path
            d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
            data-native-key="field-activity-perf-110"
          ></path>
        </svg>
        {ui.text("field-activity-perf-111", "Masters")}
      </a>
      {ui.text("field-activity-perf-112", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:roles"}
        title={"Opens web tab 20 · Settings › Roles & permissions"}
        data-native-key="field-activity-perf-113"
        onClick={(event) => ui.activate("field-activity-perf-113", event)}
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
          data-native-key="field-activity-perf-114"
        >
          <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="field-activity-perf-115"></path>
          <path d={"M9 12l2 2 4-4"} data-native-key="field-activity-perf-116"></path>
        </svg>
        {ui.text("field-activity-perf-117", "Users & permissions")}
      </a>
      {ui.text("field-activity-perf-118", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:offices"}
        title={"Opens web tab 20 · Settings › Offices"}
        data-native-key="field-activity-perf-119"
        onClick={(event) => ui.activate("field-activity-perf-119", event)}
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
          data-native-key="field-activity-perf-120"
        >
          <path
            d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
            data-native-key="field-activity-perf-121"
          ></path>
        </svg>
        {ui.text("field-activity-perf-122", "Offices")}
      </a>
      {ui.text("field-activity-perf-123", "\n      ")}
      <a
        href={"#"}
        data-tab={"system-activity"}
        title={"Opens web tab 14 · System Activity"}
        data-native-key="field-activity-perf-124"
        onClick={(event) => ui.activate("field-activity-perf-124", event)}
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
          data-native-key="field-activity-perf-125"
        >
          <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="field-activity-perf-126"></path>
        </svg>
        {ui.text("field-activity-perf-127", "System activity")}
        <span className={ui.className("field-activity-perf-128", "nw")} data-native-key="field-activity-perf-128">
          {ui.text("field-activity-perf-129", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-130", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:timings"}
        title={"Opens web tab 20 · Settings › Reporting timings"}
        data-native-key="field-activity-perf-131"
        onClick={(event) => ui.activate("field-activity-perf-131", event)}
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
          data-native-key="field-activity-perf-132"
        >
          <circle cx={"12"} cy={"13"} r={"8"} data-native-key="field-activity-perf-133"></circle>
          <path d={"M12 9v4l2 2M10 2h4"} data-native-key="field-activity-perf-134"></path>
        </svg>
        {ui.text("field-activity-perf-135", "Reporting timings")}
        <span className={ui.className("field-activity-perf-136", "nw")} data-native-key="field-activity-perf-136">
          {ui.text("field-activity-perf-137", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-138", "\n      ")}
      <a
        href={"#"}
        data-tab={"reporting-timings:general"}
        title={"Opens web tab 20 · Settings › General"}
        data-native-key="field-activity-perf-139"
        onClick={(event) => ui.activate("field-activity-perf-139", event)}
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
          data-native-key="field-activity-perf-140"
        >
          <circle cx={"12"} cy={"12"} r={"3"} data-native-key="field-activity-perf-141"></circle>
          <path
            d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
            data-native-key="field-activity-perf-142"
          ></path>
        </svg>
        {ui.text("field-activity-perf-143", "Settings")}
      </a>
      {ui.text("field-activity-perf-144", "\n      ")}
      <a
        href={"#"}
        data-tab={"task-filters:trash"}
        title={"Opens web tab 15 · Admin › Trash"}
        data-native-key="field-activity-perf-145"
        onClick={(event) => ui.activate("field-activity-perf-145", event)}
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
          data-native-key="field-activity-perf-146"
        >
          <path
            d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
            data-native-key="field-activity-perf-147"
          ></path>
        </svg>
        {ui.text("field-activity-perf-148", "Trash")}
        <span className={ui.className("field-activity-perf-149", "nw")} data-native-key="field-activity-perf-149">
          {ui.text("field-activity-perf-150", "new")}
        </span>
      </a>
      {ui.text("field-activity-perf-151", "\n    ")}
    </nav>
  )
}
