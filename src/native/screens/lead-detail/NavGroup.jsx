import { renderRectItem1, renderPathItem2 } from "./rows"
import data from "./data.json"

export default function NavGroup({ ui }) {
  return (
    <div className={ui.className("lead-detail-11", "nav-group")} data-native-key="lead-detail-11">
      <a
        className={ui.className("lead-detail-12", "nav-item")}
        href={"#today"}
        data-v4tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="lead-detail-12"
        onClick={(event) => ui.activate("lead-detail-12", event)}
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
          data-native-key="lead-detail-13"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="lead-detail-14"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="lead-detail-15"></path>
        </svg>
        {ui.text("lead-detail-16", "Today ")}
        <span
          className={ui.className("lead-detail-17", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="lead-detail-17"
        >
          {ui.text("lead-detail-18", "new")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-19", "nav-item")}
        href={"#dashboard"}
        data-v4tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="lead-detail-19"
        onClick={(event) => ui.activate("lead-detail-19", event)}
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
          data-native-key="lead-detail-20"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("lead-detail-25", "Dashboard ")}
        <span
          className={ui.className("lead-detail-26", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="lead-detail-26"
        >
          {ui.text("lead-detail-27", "new")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-28", "nav-item")}
        href={"#task-filters"}
        data-v4tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="lead-detail-28"
        onClick={(event) => ui.activate("lead-detail-28", event)}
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
          data-native-key="lead-detail-29"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="lead-detail-30"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="lead-detail-31"></path>
        </svg>
        {ui.text("lead-detail-32", "Tasks")}
        <span
          className={ui.className("lead-detail-33", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="lead-detail-33"
          onClick={(event) => ui.activate("lead-detail-33", event)}
        >
          {ui.text("lead-detail-34", "11")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-35", "nav-item active")}
        href={"#leads"}
        data-v4tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="lead-detail-35"
        onClick={(event) => ui.activate("lead-detail-35", event)}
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
          data-native-key="lead-detail-36"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="lead-detail-37"></path>
        </svg>
        {ui.text("lead-detail-38", "Leads")}
        <span
          className={ui.className("lead-detail-39", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="lead-detail-39"
          onClick={(event) => ui.activate("lead-detail-39", event)}
        >
          {ui.text("lead-detail-40", "26")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-41", "nav-item")}
        href={"#vendors"}
        data-v4tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="lead-detail-41"
        onClick={(event) => ui.activate("lead-detail-41", event)}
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
          data-native-key="lead-detail-42"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="lead-detail-43"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="lead-detail-44"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="lead-detail-45"></circle>
        </svg>
        {ui.text("lead-detail-46", "Vendors")}
        <span
          className={ui.className("lead-detail-47", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="lead-detail-47"
          onClick={(event) => ui.activate("lead-detail-47", event)}
        >
          {ui.text("lead-detail-48", "11")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-49", "nav-item")}
        href={"#inventory"}
        data-v4tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="lead-detail-49"
        onClick={(event) => ui.activate("lead-detail-49", event)}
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
          data-native-key="lead-detail-50"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="lead-detail-51"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="lead-detail-52"></path>
        </svg>
        {ui.text("lead-detail-53", "Inventory ")}
        <span
          className={ui.className("lead-detail-54", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="lead-detail-54"
        >
          {ui.text("lead-detail-55", "new")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-56", "nav-item")}
        href={"#people"}
        data-v4tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="lead-detail-56"
        onClick={(event) => ui.activate("lead-detail-56", event)}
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
          data-native-key="lead-detail-57"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="lead-detail-58"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="lead-detail-59"></path>
        </svg>
        {ui.text("lead-detail-60", "People ")}
        <span
          className={ui.className("lead-detail-61", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="lead-detail-61"
        >
          {ui.text("lead-detail-62", "new")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-63", "nav-item")}
        href={"#leave-appeals"}
        data-v4tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="lead-detail-63"
        onClick={(event) => ui.activate("lead-detail-63", event)}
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
          data-native-key="lead-detail-64"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="lead-detail-65"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="lead-detail-66"></path>
        </svg>
        {ui.text("lead-detail-67", "Leave ")}
        <span
          className={ui.className("lead-detail-68", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="lead-detail-68"
        >
          {ui.text("lead-detail-69", "new")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-70", "nav-item")}
        href={"#field-activity"}
        data-v4tab={"field-activity"}
        title={"Opens tab 13 · Field Activity"}
        data-native-key="lead-detail-70"
        onClick={(event) => ui.activate("lead-detail-70", event)}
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
          data-native-key="lead-detail-71"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="lead-detail-72"></circle>
          <path d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"} data-native-key="lead-detail-73"></path>
        </svg>
        {ui.text("lead-detail-74", "Field Activity")}
      </a>
      <a
        className={ui.className("lead-detail-75", "nav-item")}
        href={"#announcements"}
        data-v4tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="lead-detail-75"
        onClick={(event) => ui.activate("lead-detail-75", event)}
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
          data-native-key="lead-detail-76"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="lead-detail-77"
          ></path>
        </svg>
        {ui.text("lead-detail-78", "Announcements ")}
        <span
          className={ui.className("lead-detail-79", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="lead-detail-79"
        >
          {ui.text("lead-detail-80", "new")}
        </span>
      </a>
      <a
        className={ui.className("lead-detail-81", "nav-item")}
        href={"#reports"}
        data-v4tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="lead-detail-81"
        onClick={(event) => ui.activate("lead-detail-81", event)}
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
          data-native-key="lead-detail-82"
        >
          {data.pathItem2.map((row) => renderPathItem2[row[0]](ui, row))}
        </svg>
        {ui.text("lead-detail-87", "Reports")}
      </a>
    </div>
  )
}
