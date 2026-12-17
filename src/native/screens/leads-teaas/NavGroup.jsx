import { renderRectItem1, renderPathItem2 } from "./rows"
import data from "./data.json"

export default function NavGroup({ ui }) {
  return (
    <div className={ui.className("leads-teaas-11", "nav-group")} data-native-key="leads-teaas-11">
      <a
        className={ui.className("leads-teaas-12", "nav-item")}
        href={"#today"}
        data-v4tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="leads-teaas-12"
        onClick={(event) => ui.activate("leads-teaas-12", event)}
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
          data-native-key="leads-teaas-13"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="leads-teaas-14"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="leads-teaas-15"></path>
        </svg>
        {ui.text("leads-teaas-16", "Today ")}
        <span
          className={ui.className("leads-teaas-17", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-teaas-17"
        >
          {ui.text("leads-teaas-18", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-19", "nav-item")}
        href={"#dashboard"}
        data-v4tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="leads-teaas-19"
        onClick={(event) => ui.activate("leads-teaas-19", event)}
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
          data-native-key="leads-teaas-20"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("leads-teaas-25", "Dashboard ")}
        <span
          className={ui.className("leads-teaas-26", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-teaas-26"
        >
          {ui.text("leads-teaas-27", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-28", "nav-item")}
        href={"#task-filters"}
        data-v4tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="leads-teaas-28"
        onClick={(event) => ui.activate("leads-teaas-28", event)}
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
          data-native-key="leads-teaas-29"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="leads-teaas-30"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="leads-teaas-31"></path>
        </svg>
        {ui.text("leads-teaas-32", "Tasks")}
        <span
          className={ui.className("leads-teaas-33", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="leads-teaas-33"
          onClick={(event) => ui.activate("leads-teaas-33", event)}
        >
          {ui.text("leads-teaas-34", "11")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-35", "nav-item active")}
        href={"#leads"}
        data-v4tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="leads-teaas-35"
        onClick={(event) => ui.activate("leads-teaas-35", event)}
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
          data-native-key="leads-teaas-36"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leads-teaas-37"></path>
        </svg>
        {ui.text("leads-teaas-38", "Leads")}
        <span
          className={ui.className("leads-teaas-39", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="leads-teaas-39"
          onClick={(event) => ui.activate("leads-teaas-39", event)}
        >
          {ui.text("leads-teaas-40", "26")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-41", "nav-item")}
        href={"#vendors"}
        data-v4tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="leads-teaas-41"
        onClick={(event) => ui.activate("leads-teaas-41", event)}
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
          data-native-key="leads-teaas-42"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leads-teaas-43"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="leads-teaas-44"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="leads-teaas-45"></circle>
        </svg>
        {ui.text("leads-teaas-46", "Vendors")}
        <span
          className={ui.className("leads-teaas-47", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="leads-teaas-47"
          onClick={(event) => ui.activate("leads-teaas-47", event)}
        >
          {ui.text("leads-teaas-48", "11")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-49", "nav-item")}
        href={"#inventory"}
        data-v4tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="leads-teaas-49"
        onClick={(event) => ui.activate("leads-teaas-49", event)}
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
          data-native-key="leads-teaas-50"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leads-teaas-51"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leads-teaas-52"></path>
        </svg>
        {ui.text("leads-teaas-53", "Inventory ")}
        <span
          className={ui.className("leads-teaas-54", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-teaas-54"
        >
          {ui.text("leads-teaas-55", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-56", "nav-item")}
        href={"#people"}
        data-v4tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="leads-teaas-56"
        onClick={(event) => ui.activate("leads-teaas-56", event)}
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
          data-native-key="leads-teaas-57"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="leads-teaas-58"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="leads-teaas-59"></path>
        </svg>
        {ui.text("leads-teaas-60", "People ")}
        <span
          className={ui.className("leads-teaas-61", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-teaas-61"
        >
          {ui.text("leads-teaas-62", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-63", "nav-item")}
        href={"#leave-appeals"}
        data-v4tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="leads-teaas-63"
        onClick={(event) => ui.activate("leads-teaas-63", event)}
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
          data-native-key="leads-teaas-64"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="leads-teaas-65"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leads-teaas-66"></path>
        </svg>
        {ui.text("leads-teaas-67", "Leave ")}
        <span
          className={ui.className("leads-teaas-68", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-teaas-68"
        >
          {ui.text("leads-teaas-69", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-70", "nav-item")}
        href={"#field-activity"}
        data-v4tab={"field-activity"}
        title={"Opens tab 13 · Field Activity"}
        data-native-key="leads-teaas-70"
        onClick={(event) => ui.activate("leads-teaas-70", event)}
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
          data-native-key="leads-teaas-71"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="leads-teaas-72"></circle>
          <path d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"} data-native-key="leads-teaas-73"></path>
        </svg>
        {ui.text("leads-teaas-74", "Field Activity")}
      </a>
      <a
        className={ui.className("leads-teaas-75", "nav-item")}
        href={"#announcements"}
        data-v4tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="leads-teaas-75"
        onClick={(event) => ui.activate("leads-teaas-75", event)}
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
          data-native-key="leads-teaas-76"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="leads-teaas-77"
          ></path>
        </svg>
        {ui.text("leads-teaas-78", "Announcements ")}
        <span
          className={ui.className("leads-teaas-79", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-teaas-79"
        >
          {ui.text("leads-teaas-80", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-teaas-81", "nav-item")}
        href={"#reports"}
        data-v4tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="leads-teaas-81"
        onClick={(event) => ui.activate("leads-teaas-81", event)}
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
          data-native-key="leads-teaas-82"
        >
          {data.pathItem2.map((row) => renderPathItem2[row[0]](ui, row))}
        </svg>
        {ui.text("leads-teaas-87", "Reports")}
      </a>
    </div>
  )
}
