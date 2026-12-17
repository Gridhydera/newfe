import { renderRectItem1, renderPathItem2 } from "./rows"
import data from "./data.json"

export default function NavGroup({ ui }) {
  return (
    <div className={ui.className("report-8-10", "nav-group")} data-native-key="report-8-10">
      <a
        className={ui.className("report-8-11", "nav-item")}
        href={"#today"}
        data-v4tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="report-8-11"
        onClick={(event) => ui.activate("report-8-11", event)}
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
          data-native-key="report-8-12"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-8-13"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="report-8-14"></path>
        </svg>
        {ui.text("report-8-15", "Today ")}
        <span
          className={ui.className("report-8-16", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="report-8-16"
        >
          {ui.text("report-8-17", "new")}
        </span>
      </a>
      <a
        className={ui.className("report-8-18", "nav-item")}
        href={"#dashboard"}
        data-v4tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="report-8-18"
        onClick={(event) => ui.activate("report-8-18", event)}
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
          data-native-key="report-8-19"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("report-8-24", "Dashboard ")}
        <span
          className={ui.className("report-8-25", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="report-8-25"
        >
          {ui.text("report-8-26", "new")}
        </span>
      </a>
      <a
        className={ui.className("report-8-27", "nav-item")}
        href={"#task-filters"}
        data-v4tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="report-8-27"
        onClick={(event) => ui.activate("report-8-27", event)}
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
          data-native-key="report-8-28"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="report-8-29"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="report-8-30"></path>
        </svg>
        {ui.text("report-8-31", "Tasks")}
        <span
          className={ui.className("report-8-32", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="report-8-32"
          onClick={(event) => ui.activate("report-8-32", event)}
        >
          {ui.text("report-8-33", "11")}
        </span>
      </a>
      <a
        className={ui.className("report-8-34", "nav-item")}
        href={"#leads"}
        data-v4tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="report-8-34"
        onClick={(event) => ui.activate("report-8-34", event)}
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
          data-native-key="report-8-35"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-8-36"></path>
        </svg>
        {ui.text("report-8-37", "Leads")}
        <span
          className={ui.className("report-8-38", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="report-8-38"
          onClick={(event) => ui.activate("report-8-38", event)}
        >
          {ui.text("report-8-39", "26")}
        </span>
      </a>
      <a
        className={ui.className("report-8-40", "nav-item")}
        href={"#vendors"}
        data-v4tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="report-8-40"
        onClick={(event) => ui.activate("report-8-40", event)}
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
          data-native-key="report-8-41"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-8-42"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-8-43"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-8-44"></circle>
        </svg>
        {ui.text("report-8-45", "Vendors")}
        <span
          className={ui.className("report-8-46", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="report-8-46"
          onClick={(event) => ui.activate("report-8-46", event)}
        >
          {ui.text("report-8-47", "11")}
        </span>
      </a>
      <a
        className={ui.className("report-8-48", "nav-item")}
        href={"#inventory"}
        data-v4tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="report-8-48"
        onClick={(event) => ui.activate("report-8-48", event)}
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
          data-native-key="report-8-49"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-8-50"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-8-51"></path>
        </svg>
        {ui.text("report-8-52", "Inventory ")}
        <span
          className={ui.className("report-8-53", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="report-8-53"
        >
          {ui.text("report-8-54", "new")}
        </span>
      </a>
      <a
        className={ui.className("report-8-55", "nav-item")}
        href={"#people"}
        data-v4tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="report-8-55"
        onClick={(event) => ui.activate("report-8-55", event)}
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
          data-native-key="report-8-56"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-8-57"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="report-8-58"></path>
        </svg>
        {ui.text("report-8-59", "People ")}
        <span
          className={ui.className("report-8-60", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="report-8-60"
        >
          {ui.text("report-8-61", "new")}
        </span>
      </a>
      <a
        className={ui.className("report-8-62", "nav-item")}
        href={"#leave-appeals"}
        data-v4tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="report-8-62"
        onClick={(event) => ui.activate("report-8-62", event)}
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
          data-native-key="report-8-63"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="report-8-64"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-8-65"></path>
        </svg>
        {ui.text("report-8-66", "Leave ")}
        <span
          className={ui.className("report-8-67", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="report-8-67"
        >
          {ui.text("report-8-68", "new")}
        </span>
      </a>
      <a
        className={ui.className("report-8-69", "nav-item")}
        href={"#field-activity"}
        data-v4tab={"field-activity"}
        title={"Opens tab 13 · Field Activity"}
        data-native-key="report-8-69"
        onClick={(event) => ui.activate("report-8-69", event)}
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
          data-native-key="report-8-70"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-8-71"></circle>
          <path d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"} data-native-key="report-8-72"></path>
        </svg>
        {ui.text("report-8-73", "Field Activity")}
      </a>
      <a
        className={ui.className("report-8-74", "nav-item")}
        href={"#announcements"}
        data-v4tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="report-8-74"
        onClick={(event) => ui.activate("report-8-74", event)}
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
          data-native-key="report-8-75"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="report-8-76"
          ></path>
        </svg>
        {ui.text("report-8-77", "Announcements ")}
        <span
          className={ui.className("report-8-78", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="report-8-78"
        >
          {ui.text("report-8-79", "new")}
        </span>
      </a>
      <a
        className={ui.className("report-8-80", "nav-item active")}
        href={"#reports"}
        data-v4tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="report-8-80"
        onClick={(event) => ui.activate("report-8-80", event)}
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
          data-native-key="report-8-81"
        >
          {data.pathItem2.map((row) => renderPathItem2[row[0]](ui, row))}
        </svg>
        {ui.text("report-8-86", "Reports")}
      </a>
    </div>
  )
}
