import { renderRectItem1, renderPathItem2 } from "./rows"
import data from "./data.json"

export default function NavGroup({ ui }) {
  return (
    <div className={ui.className("leads-retail-11", "nav-group")} data-native-key="leads-retail-11">
      <a
        className={ui.className("leads-retail-12", "nav-item")}
        href={"#today"}
        data-v4tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="leads-retail-12"
        onClick={(event) => ui.activate("leads-retail-12", event)}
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
          data-native-key="leads-retail-13"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="leads-retail-14"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="leads-retail-15"></path>
        </svg>
        {ui.text("leads-retail-16", "Today ")}
        <span
          className={ui.className("leads-retail-17", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-retail-17"
        >
          {ui.text("leads-retail-18", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-19", "nav-item")}
        href={"#dashboard"}
        data-v4tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="leads-retail-19"
        onClick={(event) => ui.activate("leads-retail-19", event)}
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
          data-native-key="leads-retail-20"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("leads-retail-25", "Dashboard ")}
        <span
          className={ui.className("leads-retail-26", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-retail-26"
        >
          {ui.text("leads-retail-27", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-28", "nav-item")}
        href={"#task-filters"}
        data-v4tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="leads-retail-28"
        onClick={(event) => ui.activate("leads-retail-28", event)}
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
          data-native-key="leads-retail-29"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="leads-retail-30"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="leads-retail-31"></path>
        </svg>
        {ui.text("leads-retail-32", "Tasks")}
        <span
          className={ui.className("leads-retail-33", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="leads-retail-33"
          onClick={(event) => ui.activate("leads-retail-33", event)}
        >
          {ui.text("leads-retail-34", "11")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-35", "nav-item active")}
        href={"#leads"}
        data-v4tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="leads-retail-35"
        onClick={(event) => ui.activate("leads-retail-35", event)}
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
          data-native-key="leads-retail-36"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="leads-retail-37"></path>
        </svg>
        {ui.text("leads-retail-38", "Leads")}
        <span
          className={ui.className("leads-retail-39", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="leads-retail-39"
          onClick={(event) => ui.activate("leads-retail-39", event)}
        >
          {ui.text("leads-retail-40", "26")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-41", "nav-item")}
        href={"#vendors"}
        data-v4tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="leads-retail-41"
        onClick={(event) => ui.activate("leads-retail-41", event)}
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
          data-native-key="leads-retail-42"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="leads-retail-43"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="leads-retail-44"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="leads-retail-45"></circle>
        </svg>
        {ui.text("leads-retail-46", "Vendors")}
        <span
          className={ui.className("leads-retail-47", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="leads-retail-47"
          onClick={(event) => ui.activate("leads-retail-47", event)}
        >
          {ui.text("leads-retail-48", "11")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-49", "nav-item")}
        href={"#inventory"}
        data-v4tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="leads-retail-49"
        onClick={(event) => ui.activate("leads-retail-49", event)}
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
          data-native-key="leads-retail-50"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="leads-retail-51"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="leads-retail-52"></path>
        </svg>
        {ui.text("leads-retail-53", "Inventory ")}
        <span
          className={ui.className("leads-retail-54", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-retail-54"
        >
          {ui.text("leads-retail-55", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-56", "nav-item")}
        href={"#people"}
        data-v4tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="leads-retail-56"
        onClick={(event) => ui.activate("leads-retail-56", event)}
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
          data-native-key="leads-retail-57"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="leads-retail-58"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="leads-retail-59"></path>
        </svg>
        {ui.text("leads-retail-60", "People ")}
        <span
          className={ui.className("leads-retail-61", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-retail-61"
        >
          {ui.text("leads-retail-62", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-63", "nav-item")}
        href={"#leave-appeals"}
        data-v4tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="leads-retail-63"
        onClick={(event) => ui.activate("leads-retail-63", event)}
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
          data-native-key="leads-retail-64"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="leads-retail-65"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="leads-retail-66"></path>
        </svg>
        {ui.text("leads-retail-67", "Leave ")}
        <span
          className={ui.className("leads-retail-68", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-retail-68"
        >
          {ui.text("leads-retail-69", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-70", "nav-item")}
        href={"#field-activity"}
        data-v4tab={"field-activity"}
        title={"Opens tab 13 · Field Activity"}
        data-native-key="leads-retail-70"
        onClick={(event) => ui.activate("leads-retail-70", event)}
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
          data-native-key="leads-retail-71"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="leads-retail-72"></circle>
          <path
            d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
            data-native-key="leads-retail-73"
          ></path>
        </svg>
        {ui.text("leads-retail-74", "Field Activity")}
      </a>
      <a
        className={ui.className("leads-retail-75", "nav-item")}
        href={"#announcements"}
        data-v4tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="leads-retail-75"
        onClick={(event) => ui.activate("leads-retail-75", event)}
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
          data-native-key="leads-retail-76"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="leads-retail-77"
          ></path>
        </svg>
        {ui.text("leads-retail-78", "Announcements ")}
        <span
          className={ui.className("leads-retail-79", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="leads-retail-79"
        >
          {ui.text("leads-retail-80", "new")}
        </span>
      </a>
      <a
        className={ui.className("leads-retail-81", "nav-item")}
        href={"#reports"}
        data-v4tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="leads-retail-81"
        onClick={(event) => ui.activate("leads-retail-81", event)}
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
          data-native-key="leads-retail-82"
        >
          {data.pathItem2.map((row) => renderPathItem2[row[0]](ui, row))}
        </svg>
        {ui.text("leads-retail-87", "Reports")}
      </a>
    </div>
  )
}
