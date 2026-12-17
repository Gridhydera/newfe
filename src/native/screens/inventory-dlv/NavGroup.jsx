import { renderRectItem1 } from "./rows"
import data from "./data.json"

export default function NavGroup({ ui }) {
  return (
    <div className={ui.className("inventory-dlv-11", "nav-group")} data-native-key="inventory-dlv-11">
      <a
        className={ui.className("inventory-dlv-12", "nav-item")}
        href={"#today"}
        data-v4tab={"today"}
        title={"Opens web tab 21 · Today"}
        data-native-key="inventory-dlv-12"
        onClick={(event) => ui.activate("inventory-dlv-12", event)}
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
          data-native-key="inventory-dlv-13"
        >
          <circle cx={"12"} cy={"12"} r={"10"} data-native-key="inventory-dlv-14"></circle>
          <path d={"M12 6v6l4 2"} data-native-key="inventory-dlv-15"></path>
        </svg>
        {ui.text("inventory-dlv-16", "Today ")}
        <span
          className={ui.className("inventory-dlv-17", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="inventory-dlv-17"
        >
          {ui.text("inventory-dlv-18", "new")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-19", "nav-item")}
        href={"#dashboard"}
        data-v4tab={"dashboard"}
        title={"Opens web tab 22 · Dashboard"}
        data-native-key="inventory-dlv-19"
        onClick={(event) => ui.activate("inventory-dlv-19", event)}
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
          data-native-key="inventory-dlv-20"
        >
          {data.rectItem1.map((row) => renderRectItem1[row[0]](ui, row))}
        </svg>
        {ui.text("inventory-dlv-25", "Dashboard ")}
        <span
          className={ui.className("inventory-dlv-26", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="inventory-dlv-26"
        >
          {ui.text("inventory-dlv-27", "new")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-28", "nav-item")}
        href={"#task-filters"}
        data-v4tab={"task-filters"}
        title={"Opens web tab 15 · Task filters"}
        data-native-key="inventory-dlv-28"
        onClick={(event) => ui.activate("inventory-dlv-28", event)}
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
          data-native-key="inventory-dlv-29"
        >
          <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="inventory-dlv-30"></rect>
          <path d={"M9 11l2 2 4-4"} data-native-key="inventory-dlv-31"></path>
        </svg>
        {ui.text("inventory-dlv-32", "Tasks")}
        <span
          className={ui.className("inventory-dlv-33", "cnt")}
          data-v6cnt={"task-filters"}
          data-native-key="inventory-dlv-33"
          onClick={(event) => ui.activate("inventory-dlv-33", event)}
        >
          {ui.text("inventory-dlv-34", "11")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-35", "nav-item")}
        href={"#leads"}
        data-v4tab={"leads"}
        title={"Opens web tab 1 · Leads grid"}
        data-native-key="inventory-dlv-35"
        onClick={(event) => ui.activate("inventory-dlv-35", event)}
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
          data-native-key="inventory-dlv-36"
        >
          <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="inventory-dlv-37"></path>
        </svg>
        {ui.text("inventory-dlv-38", "Leads")}
        <span
          className={ui.className("inventory-dlv-39", "cnt")}
          data-v6cnt={"leads"}
          data-native-key="inventory-dlv-39"
          onClick={(event) => ui.activate("inventory-dlv-39", event)}
        >
          {ui.text("inventory-dlv-40", "26")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-41", "nav-item")}
        href={"#vendors"}
        data-v4tab={"vendors"}
        title={"Opens web tab 4 · Vendors"}
        data-native-key="inventory-dlv-41"
        onClick={(event) => ui.activate("inventory-dlv-41", event)}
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
          data-native-key="inventory-dlv-42"
        >
          <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="inventory-dlv-43"></path>
          <circle cx={"7"} cy={"17"} r={"2"} data-native-key="inventory-dlv-44"></circle>
          <circle cx={"17"} cy={"17"} r={"2"} data-native-key="inventory-dlv-45"></circle>
        </svg>
        {ui.text("inventory-dlv-46", "Vendors")}
        <span
          className={ui.className("inventory-dlv-47", "cnt")}
          data-v6cnt={"vendors"}
          data-native-key="inventory-dlv-47"
          onClick={(event) => ui.activate("inventory-dlv-47", event)}
        >
          {ui.text("inventory-dlv-48", "11")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-49", "nav-item active")}
        href={"#inventory"}
        data-v4tab={"inventory"}
        title={"Opens web tab 24 · Inventory"}
        data-native-key="inventory-dlv-49"
        onClick={(event) => ui.activate("inventory-dlv-49", event)}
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
          data-native-key="inventory-dlv-50"
        >
          <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="inventory-dlv-51"></path>
          <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="inventory-dlv-52"></path>
        </svg>
        {ui.text("inventory-dlv-53", "Inventory ")}
        <span
          className={ui.className("inventory-dlv-54", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="inventory-dlv-54"
        >
          {ui.text("inventory-dlv-55", "new")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-56", "nav-item")}
        href={"#people"}
        data-v4tab={"people"}
        title={"Opens web tab 23 · People"}
        data-native-key="inventory-dlv-56"
        onClick={(event) => ui.activate("inventory-dlv-56", event)}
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
          data-native-key="inventory-dlv-57"
        >
          <circle cx={"9"} cy={"7"} r={"4"} data-native-key="inventory-dlv-58"></circle>
          <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="inventory-dlv-59"></path>
        </svg>
        {ui.text("inventory-dlv-60", "People ")}
        <span
          className={ui.className("inventory-dlv-61", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="inventory-dlv-61"
        >
          {ui.text("inventory-dlv-62", "new")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-63", "nav-item")}
        href={"#leave-appeals"}
        data-v4tab={"leave-appeals"}
        title={"Opens web tab 18 · Leave appeals"}
        data-native-key="inventory-dlv-63"
        onClick={(event) => ui.activate("inventory-dlv-63", event)}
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
          data-native-key="inventory-dlv-64"
        >
          <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="inventory-dlv-65"></rect>
          <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="inventory-dlv-66"></path>
        </svg>
        {ui.text("inventory-dlv-67", "Leave ")}
        <span
          className={ui.className("inventory-dlv-68", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="inventory-dlv-68"
        >
          {ui.text("inventory-dlv-69", "new")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-70", "nav-item")}
        href={"#field-activity"}
        data-v4tab={"field-activity"}
        title={"Opens tab 13 · Field Activity"}
        data-native-key="inventory-dlv-70"
        onClick={(event) => ui.activate("inventory-dlv-70", event)}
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
          data-native-key="inventory-dlv-71"
        >
          <circle cx={"12"} cy={"10"} r={"3"} data-native-key="inventory-dlv-72"></circle>
          <path
            d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
            data-native-key="inventory-dlv-73"
          ></path>
        </svg>
        {ui.text("inventory-dlv-74", "Field Activity")}
      </a>
      <a
        className={ui.className("inventory-dlv-75", "nav-item")}
        href={"#announcements"}
        data-v4tab={"announcements"}
        title={"Opens web tab 19 · Announcements"}
        data-native-key="inventory-dlv-75"
        onClick={(event) => ui.activate("inventory-dlv-75", event)}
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
          data-native-key="inventory-dlv-76"
        >
          <path
            d={"M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"}
            data-native-key="inventory-dlv-77"
          ></path>
        </svg>
        {ui.text("inventory-dlv-78", "Announcements ")}
        <span
          className={ui.className("inventory-dlv-79", "badge new")}
          style={{ marginLeft: "6px" }}
          data-native-key="inventory-dlv-79"
        >
          {ui.text("inventory-dlv-80", "new")}
        </span>
      </a>
      <a
        className={ui.className("inventory-dlv-81", "nav-item")}
        href={"#reports"}
        data-v4tab={"reports"}
        title={"Opens web tab 10 · Reports & analytics"}
        data-native-key="inventory-dlv-81"
        onClick={(event) => ui.activate("inventory-dlv-81", event)}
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
          data-native-key="inventory-dlv-82"
        >
          <path d={"M3 3v18h18"} data-native-key="inventory-dlv-83"></path>
          <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="inventory-dlv-84"></rect>
          <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="inventory-dlv-85"></rect>
          <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="inventory-dlv-86"></rect>
        </svg>
        {ui.text("inventory-dlv-87", "Reports")}
      </a>
    </div>
  )
}
