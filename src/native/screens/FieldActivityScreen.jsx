import DateTimeFilterInput from "../../components/DateTimeFilterInput"
// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function FieldActivityScreen({ ui }) {
  return (
    <div className="native-document native-field" data-native-screen="field-activity">
      <div className={ui.className("field-activity-1", "app")} data-native-key="field-activity-1">
        {ui.text("field-activity-2", "\n  ")}
        <aside className={ui.className("field-activity-3", "side")} data-native-key="field-activity-3">
          {ui.text("field-activity-4", "\n    ")}
          <div className={ui.className("field-activity-5", "brand")} data-native-key="field-activity-5">
            <img
              className={ui.className("field-activity-6", "v11lock")}
              alt={"Clear Energy · Grid"}
              src={"/assets/89cf749235ef1a9bbc.png"}
              data-native-key="field-activity-6"
            />
          </div>
          {ui.text("field-activity-7", "\n    ")}
          <nav
            className={ui.className("field-activity-8", "nav")}
            aria-label={"Grid menu"}
            data-native-key="field-activity-8"
          >
            {ui.text("field-activity-9", "\n      ")}
            <a
              href={"#"}
              data-tab={"today"}
              title={"Opens web tab 21 · Today"}
              data-native-key="field-activity-10"
              onClick={(event) => ui.activate("field-activity-10", event)}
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
                data-native-key="field-activity-11"
              >
                <circle cx={"12"} cy={"12"} r={"10"} data-native-key="field-activity-12"></circle>
                <path d={"M12 6v6l4 2"} data-native-key="field-activity-13"></path>
              </svg>
              {ui.text("field-activity-14", "Today")}
              <span className={ui.className("field-activity-15", "nw")} data-native-key="field-activity-15">
                {ui.text("field-activity-16", "new")}
              </span>
            </a>
            {ui.text("field-activity-17", "\n      ")}
            <a
              href={"#"}
              data-tab={"dashboard"}
              title={"Opens web tab 22 · Dashboard"}
              data-native-key="field-activity-18"
              onClick={(event) => ui.activate("field-activity-18", event)}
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
                data-native-key="field-activity-19"
              >
                <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="field-activity-20"></rect>
                <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="field-activity-21"></rect>
                <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="field-activity-22"></rect>
                <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="field-activity-23"></rect>
              </svg>
              {ui.text("field-activity-24", "Dashboard")}
              <span className={ui.className("field-activity-25", "nw")} data-native-key="field-activity-25">
                {ui.text("field-activity-26", "new")}
              </span>
            </a>
            {ui.text("field-activity-27", "\n      ")}
            <a
              href={"#"}
              data-tab={"task-filters"}
              title={"Opens web tab 15 · Task filters"}
              data-native-key="field-activity-28"
              onClick={(event) => ui.activate("field-activity-28", event)}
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
                data-native-key="field-activity-29"
              >
                <rect
                  x={"3"}
                  y={"3"}
                  width={"18"}
                  height={"18"}
                  rx={"2"}
                  data-native-key="field-activity-30"
                ></rect>
                <path d={"M9 11l2 2 4-4"} data-native-key="field-activity-31"></path>
              </svg>
              {ui.text("field-activity-32", "Tasks")}
              <span
                className={ui.className("field-activity-33", "cnt")}
                data-v6cnt={"task-filters"}
                data-native-key="field-activity-33"
                onClick={(event) => ui.activate("field-activity-33", event)}
              >
                {ui.text("field-activity-34", "11")}
              </span>
            </a>
            {ui.text("field-activity-35", "\n      ")}
            <a
              href={"#"}
              data-tab={"leads"}
              title={"Opens web tab 1 · Leads grid"}
              data-native-key="field-activity-36"
              onClick={(event) => ui.activate("field-activity-36", event)}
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
                data-native-key="field-activity-37"
              >
                <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="field-activity-38"></path>
              </svg>
              {ui.text("field-activity-39", "Leads")}
              <span
                className={ui.className("field-activity-40", "cnt")}
                data-v6cnt={"leads"}
                data-native-key="field-activity-40"
                onClick={(event) => ui.activate("field-activity-40", event)}
              >
                {ui.text("field-activity-41", "26")}
              </span>
            </a>
            {ui.text("field-activity-42", "\n      ")}
            <a
              href={"#"}
              data-tab={"vendors"}
              title={"Opens web tab 4 · Vendors"}
              data-native-key="field-activity-43"
              onClick={(event) => ui.activate("field-activity-43", event)}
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
                data-native-key="field-activity-44"
              >
                <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="field-activity-45"></path>
                <circle cx={"7"} cy={"17"} r={"2"} data-native-key="field-activity-46"></circle>
                <circle cx={"17"} cy={"17"} r={"2"} data-native-key="field-activity-47"></circle>
              </svg>
              {ui.text("field-activity-48", "Vendors")}
              <span
                className={ui.className("field-activity-49", "cnt")}
                data-v6cnt={"vendors"}
                data-native-key="field-activity-49"
                onClick={(event) => ui.activate("field-activity-49", event)}
              >
                {ui.text("field-activity-50", "11")}
              </span>
            </a>
            {ui.text("field-activity-51", "\n      ")}
            <a
              href={"#"}
              data-tab={"inventory"}
              title={"Opens web tab 24 · Inventory"}
              data-native-key="field-activity-52"
              onClick={(event) => ui.activate("field-activity-52", event)}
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
                data-native-key="field-activity-53"
              >
                <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="field-activity-54"></path>
                <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="field-activity-55"></path>
              </svg>
              {ui.text("field-activity-56", "Inventory")}
              <span className={ui.className("field-activity-57", "nw")} data-native-key="field-activity-57">
                {ui.text("field-activity-58", "new")}
              </span>
            </a>
            {ui.text("field-activity-59", "\n      ")}
            <a
              href={"#"}
              data-tab={"people"}
              title={"Opens web tab 23 · People"}
              data-native-key="field-activity-60"
              onClick={(event) => ui.activate("field-activity-60", event)}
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
                data-native-key="field-activity-61"
              >
                <circle cx={"9"} cy={"7"} r={"4"} data-native-key="field-activity-62"></circle>
                <path
                  d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                  data-native-key="field-activity-63"
                ></path>
              </svg>
              {ui.text("field-activity-64", "People")}
              <span className={ui.className("field-activity-65", "nw")} data-native-key="field-activity-65">
                {ui.text("field-activity-66", "new")}
              </span>
            </a>
            {ui.text("field-activity-67", "\n      ")}
            <a
              href={"#"}
              data-tab={"leave-appeals"}
              title={"Opens web tab 18 · Leave appeals"}
              data-native-key="field-activity-68"
              onClick={(event) => ui.activate("field-activity-68", event)}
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
                data-native-key="field-activity-69"
              >
                <rect
                  x={"3"}
                  y={"5"}
                  width={"18"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="field-activity-70"
                ></rect>
                <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="field-activity-71"></path>
              </svg>
              {ui.text("field-activity-72", "Leave")}
              <span className={ui.className("field-activity-73", "nw")} data-native-key="field-activity-73">
                {ui.text("field-activity-74", "new")}
              </span>
            </a>
            {ui.text("field-activity-75", "\n      ")}
            <a
              href={"#"}
              className={ui.className("field-activity-76", "active")}
              aria-current={"page"}
              data-view={"live"}
              data-native-key="field-activity-76"
              onClick={(event) => ui.activate("field-activity-76", event)}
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
                data-native-key="field-activity-77"
              >
                <circle cx={"12"} cy={"10"} r={"3"} data-native-key="field-activity-78"></circle>
                <path
                  d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                  data-native-key="field-activity-79"
                ></path>
              </svg>
              {ui.text("field-activity-80", "Field Activity")}
              <span className={ui.className("field-activity-81", "live")} data-native-key="field-activity-81">
                {ui.text("field-activity-82", "LIVE")}
              </span>
            </a>
            {ui.text("field-activity-83", "\n      ")}
            <a
              href={"#"}
              data-tab={"announcements"}
              title={"Opens web tab 19 · Announcements"}
              data-native-key="field-activity-84"
              onClick={(event) => ui.activate("field-activity-84", event)}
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
                data-native-key="field-activity-85"
              >
                <path
                  d={
                    "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                  }
                  data-native-key="field-activity-86"
                ></path>
              </svg>
              {ui.text("field-activity-87", "Announcements")}
              <span className={ui.className("field-activity-88", "nw")} data-native-key="field-activity-88">
                {ui.text("field-activity-89", "new")}
              </span>
            </a>
            {ui.text("field-activity-90", "\n      ")}
            <a
              href={"#"}
              data-tab={"reports"}
              title={"Opens web tab 10 · Reports & analytics"}
              data-native-key="field-activity-91"
              onClick={(event) => ui.activate("field-activity-91", event)}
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
                data-native-key="field-activity-92"
              >
                <path d={"M3 3v18h18"} data-native-key="field-activity-93"></path>
                <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="field-activity-94"></rect>
                <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="field-activity-95"></rect>
                <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="field-activity-96"></rect>
              </svg>
              {ui.text("field-activity-97", "Reports")}
            </a>
            {ui.text("field-activity-98", "\n      ")}
            <h6 data-native-key="field-activity-99">{ui.text("field-activity-100", "Admin")}</h6>
            {ui.text("field-activity-101", "\n      ")}
            <a
              href={"#"}
              data-tab={"priority"}
              title={"Opens web tab 9 · Priority parameters"}
              data-native-key="field-activity-102"
              onClick={(event) => ui.activate("field-activity-102", event)}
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
                data-native-key="field-activity-103"
              >
                <path
                  d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                  data-native-key="field-activity-104"
                ></path>
              </svg>
              {ui.text("field-activity-105", "Priority parameters")}
            </a>
            {ui.text("field-activity-106", "\n      ")}
            <a
              href={"#"}
              data-tab={"masters"}
              title={"Opens web tab 11 · Masters"}
              data-native-key="field-activity-107"
              onClick={(event) => ui.activate("field-activity-107", event)}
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
                data-native-key="field-activity-108"
              >
                <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="field-activity-109"></ellipse>
                <path
                  d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                  data-native-key="field-activity-110"
                ></path>
              </svg>
              {ui.text("field-activity-111", "Masters")}
            </a>
            {ui.text("field-activity-112", "\n      ")}
            <a
              href={"#"}
              data-tab={"reporting-timings:roles"}
              title={"Opens web tab 20 · Settings › Roles & permissions"}
              data-native-key="field-activity-113"
              onClick={(event) => ui.activate("field-activity-113", event)}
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
                data-native-key="field-activity-114"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="field-activity-115"
                ></path>
                <path d={"M9 12l2 2 4-4"} data-native-key="field-activity-116"></path>
              </svg>
              {ui.text("field-activity-117", "Users & permissions")}
            </a>
            {ui.text("field-activity-118", "\n      ")}
            <a
              href={"#"}
              data-tab={"reporting-timings:offices"}
              title={"Opens web tab 20 · Settings › Offices"}
              data-native-key="field-activity-119"
              onClick={(event) => ui.activate("field-activity-119", event)}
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
                data-native-key="field-activity-120"
              >
                <path
                  d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                  data-native-key="field-activity-121"
                ></path>
              </svg>
              {ui.text("field-activity-122", "Offices")}
            </a>
            {ui.text("field-activity-123", "\n      ")}
            <a
              href={"#"}
              data-tab={"system-activity"}
              title={"Opens web tab 14 · System Activity"}
              data-native-key="field-activity-124"
              onClick={(event) => ui.activate("field-activity-124", event)}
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
                data-native-key="field-activity-125"
              >
                <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="field-activity-126"></path>
              </svg>
              {ui.text("field-activity-127", "System activity")}
              <span className={ui.className("field-activity-128", "nw")} data-native-key="field-activity-128">
                {ui.text("field-activity-129", "new")}
              </span>
            </a>
            {ui.text("field-activity-130", "\n      ")}
            <a
              href={"#"}
              data-tab={"reporting-timings:timings"}
              title={"Opens web tab 20 · Settings › Reporting timings"}
              data-native-key="field-activity-131"
              onClick={(event) => ui.activate("field-activity-131", event)}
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
                data-native-key="field-activity-132"
              >
                <circle cx={"12"} cy={"13"} r={"8"} data-native-key="field-activity-133"></circle>
                <path d={"M12 9v4l2 2M10 2h4"} data-native-key="field-activity-134"></path>
              </svg>
              {ui.text("field-activity-135", "Reporting timings")}
              <span className={ui.className("field-activity-136", "nw")} data-native-key="field-activity-136">
                {ui.text("field-activity-137", "new")}
              </span>
            </a>
            {ui.text("field-activity-138", "\n      ")}
            <a
              href={"#"}
              data-tab={"reporting-timings:general"}
              title={"Opens web tab 20 · Settings › General"}
              data-native-key="field-activity-139"
              onClick={(event) => ui.activate("field-activity-139", event)}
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
                data-native-key="field-activity-140"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="field-activity-141"></circle>
                <path
                  d={
                    "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                  }
                  data-native-key="field-activity-142"
                ></path>
              </svg>
              {ui.text("field-activity-143", "Settings")}
            </a>
            {ui.text("field-activity-144", "\n      ")}
            <a
              href={"#"}
              data-tab={"task-filters:trash"}
              title={"Opens web tab 15 · Admin › Trash"}
              data-native-key="field-activity-145"
              onClick={(event) => ui.activate("field-activity-145", event)}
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
                data-native-key="field-activity-146"
              >
                <path
                  d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                  data-native-key="field-activity-147"
                ></path>
              </svg>
              {ui.text("field-activity-148", "Trash")}
              <span className={ui.className("field-activity-149", "nw")} data-native-key="field-activity-149">
                {ui.text("field-activity-150", "new")}
              </span>
            </a>
            {ui.text("field-activity-151", "\n    ")}
          </nav>
          {ui.text("field-activity-152", "\n    ")}
          <div
            className={ui.className("field-activity-153", "side-foot")}
            data-native-key="field-activity-153"
          >
            <div
              className={ui.className("field-activity-154", "avatar")}
              data-native-key="field-activity-154"
            >
              {ui.identity("initials")}
            </div>
            <div data-native-key="field-activity-156">
              <div
                className={ui.className("field-activity-157", "ws-name")}
                data-native-key="field-activity-157"
              >
                {ui.identity("name")}
              </div>
              <div
                className={ui.className("field-activity-159", "ws-meta")}
                data-native-key="field-activity-159"
              >
                {ui.identity("meta")}
              </div>
            </div>
          </div>
          {ui.text("field-activity-161", "\n  ")}
        </aside>
        {ui.text("field-activity-162", "\n\n  ")}
        <div className={ui.className("field-activity-163", "main")} data-native-key="field-activity-163">
          {ui.text("field-activity-164", "\n    ")}
          {ui.text("field-activity-166", "\n    ")}
          <div
            className={ui.className("field-activity-167", "pane active")}
            id={"p-live"}
            data-native-key="field-activity-167"
          >
            {ui.text("field-activity-168", "\n      ")}
            <header
              className={ui.className("field-activity-169", "topbar")}
              data-native-key="field-activity-169"
            >
              {ui.text("field-activity-170", "\n        ")}
              <div data-native-key="field-activity-171">
                {ui.text("field-activity-172", "\n          ")}
                <div
                  className={ui.className("field-activity-173", "crumb")}
                  data-native-key="field-activity-173"
                >
                  {ui.text("field-activity-174", "Workspace › ")}
                  <b data-native-key="field-activity-175">
                    {ui.text("field-activity-176", "Field Activity")}
                  </b>
                  {ui.text("field-activity-177", " › Live map")}
                </div>
                {ui.text("field-activity-178", "\n          ")}
                <div
                  className={ui.className("field-activity-179", "hrow")}
                  data-native-key="field-activity-179"
                >
                  <h1
                    className={ui.className("field-activity-180", "h1")}
                    data-native-key="field-activity-180"
                  >
                    {ui.heading("field-activity-181", "Where is the ")}
                    <em data-native-key="field-activity-182">
                      {ui.text("field-activity-183", "field team")}
                    </em>
                    {ui.heading("field-activity-184", "?")}
                  </h1>
                  <span
                    className={ui.className("field-activity-185", "badge sample")}
                    data-native-key="field-activity-185"
                  >
                    {ui.text("field-activity-186", "Sample data")}
                  </span>
                </div>
                {ui.text("field-activity-187", "\n        ")}
              </div>
              {ui.text("field-activity-188", "\n        ")}
              <div
                className={ui.className("field-activity-189", "seg")}
                role={"group"}
                aria-label={"Field Activity views"}
                data-native-key="field-activity-189"
                onClick={(event) => ui.activate("field-activity-189", event)}
              >
                <button
                  className={ui.className("field-activity-190", "on")}
                  data-view={"live"}
                  aria-pressed={"true"}
                  type={"button"}
                  data-native-key="field-activity-190"
                  onClick={(event) => ui.activate("field-activity-190", event)}
                >
                  {ui.text("field-activity-191", "Live map")}
                </button>
                <button
                  data-view={"checkins"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-192"
                  onClick={(event) => ui.activate("field-activity-192", event)}
                >
                  {ui.text("field-activity-193", "Today's check-ins")}
                </button>
                <button
                  data-view={"report"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-194"
                  onClick={(event) => ui.activate("field-activity-194", event)}
                >
                  {ui.text("field-activity-195", "Day report")}
                </button>
                <button
                  data-view={"perf"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-196"
                  onClick={(event) => ui.activate("field-activity-196", event)}
                >
                  {ui.text("field-activity-197", "Daily performance")}
                </button>
              </div>
              <span className={ui.className("field-activity-198", "mk")} data-native-key="field-activity-198">
                {ui.text("field-activity-199", "1")}
              </span>
              {ui.text("field-activity-200", "\n        ")}
              <div
                className={ui.className("field-activity-201", "hright")}
                data-native-key="field-activity-201"
              >
                <label
                  className={ui.className("field-activity-202", "v7date")}
                  data-native-key="field-activity-202"
                >
                  {ui.text("field-activity-203", "Date ")}
                  <DateTimeFilterInput
                    defaultTime={"00:00"}
                    id={"v7live"}
                    min={ui.fieldActivityDateLimits().min}
                    max={ui.fieldActivityDateLimits().max}
                    data-native-key="field-activity-204"
                    value={ui.value("field-activity-204", "2026-12-03")}
                    onChange={(event) => ui.change("field-activity-204", event.target.value, event)}
                  />
                </label>
                {ui.text("field-activity-205", "\n          ")}
                <span
                  className={ui.className("field-activity-206", "livechip")}
                  data-native-key="field-activity-206"
                >
                  <span
                    className={ui.className("field-activity-207", "livedot")}
                    data-native-key="field-activity-207"
                  ></span>
                  <span
                    className={ui.className("field-activity-208", "upd")}
                    data-native-key="field-activity-208"
                  >
                    {ui.text("field-activity-209", "Live · updated 0 s ago")}
                  </span>
                </span>
                {ui.text("field-activity-210", "\n          ")}
                <span
                  style={{ fontSize: "12px", color: "var(--grey)" }}
                  id={"v7when"}
                  data-native-key="field-activity-211"
                >
                  {ui.text("field-activity-212", "Thu, 03 Dec 2026 · 1:15 PM")}
                </span>
                {ui.text("field-activity-213", "\n          ")}
                <button
                  className={ui.className("field-activity-214", "btn")}
                  data-act={"csv"}
                  type={"button"}
                  data-native-key="field-activity-214"
                  onClick={(event) => ui.activate("field-activity-214", event)}
                >
                  {ui.text("field-activity-215", "Export day report")}
                </button>
                <span
                  className={ui.className("field-activity-216", "mk")}
                  data-native-key="field-activity-216"
                >
                  {ui.text("field-activity-217", "10")}
                </span>
                {ui.text("field-activity-218", "\n        ")}
              </div>
              {ui.text("field-activity-219", "\n      ")}
            </header>
            {ui.text("field-activity-220", "\n      ")}
            <div
              className={ui.className("field-activity-221", "content")}
              data-native-key="field-activity-221"
            >
              {ui.text("field-activity-222", "\n        ")}
              <section
                className={ui.className("field-activity-223", "kpis")}
                aria-label={"Team right now"}
                data-native-key="field-activity-223"
              >
                <span
                  className={ui.className("field-activity-224", "mk abs")}
                  data-native-key="field-activity-224"
                >
                  {ui.text("field-activity-225", "2")}
                </span>
                {ui.text("field-activity-226", "\n          ")}
                <button
                  className={ui.className("field-activity-227", "kpi")}
                  data-kpi={"checkins"}
                  type={"button"}
                  data-native-key="field-activity-227"
                  onClick={(event) => ui.activate("field-activity-227", event)}
                >
                  <div
                    className={ui.className("field-activity-228", "v")}
                    data-native-key="field-activity-228"
                  >
                    {ui.text("field-activity-229", "5 ")}
                    <small data-native-key="field-activity-230">{ui.text("field-activity-231", "/ 6")}</small>
                  </div>
                  <div
                    className={ui.className("field-activity-232", "l")}
                    data-native-key="field-activity-232"
                  >
                    {ui.text("field-activity-233", "Field staff on duty")}
                  </div>
                  <div
                    className={ui.className("field-activity-234", "s")}
                    id={"kpiDutySub"}
                    data-native-key="field-activity-234"
                  >
                    {ui.text("field-activity-235", "1 not checked in yet")}
                  </div>
                </button>
                {ui.text("field-activity-236", "\n          ")}
                <button
                  className={ui.className("field-activity-237", "kpi")}
                  data-kpi={"visit"}
                  type={"button"}
                  data-native-key="field-activity-237"
                  onClick={(event) => ui.activate("field-activity-237", event)}
                >
                  <div
                    className={ui.className("field-activity-238", "v")}
                    style={{ color: "var(--primary)" }}
                    data-native-key="field-activity-238"
                  >
                    {ui.text("field-activity-239", "2")}
                  </div>
                  <div
                    className={ui.className("field-activity-240", "l")}
                    data-native-key="field-activity-240"
                  >
                    <span
                      className={ui.className("field-activity-241", "sw visit")}
                      data-native-key="field-activity-241"
                    ></span>
                    {ui.text("field-activity-242", "On a visit")}
                  </div>
                  <div
                    className={ui.className("field-activity-243", "s")}
                    data-native-key="field-activity-243"
                  >
                    {ui.text("field-activity-244", "inside a customer's 200 m radius")}
                  </div>
                </button>
                {ui.text("field-activity-245", "\n          ")}
                <button
                  className={ui.className("field-activity-246", "kpi")}
                  data-kpi={"travel"}
                  type={"button"}
                  data-native-key="field-activity-246"
                  onClick={(event) => ui.activate("field-activity-246", event)}
                >
                  <div
                    className={ui.className("field-activity-247", "v")}
                    style={{ color: "var(--blue)" }}
                    data-native-key="field-activity-247"
                  >
                    {ui.text("field-activity-248", "1")}
                  </div>
                  <div
                    className={ui.className("field-activity-249", "l")}
                    data-native-key="field-activity-249"
                  >
                    <span
                      className={ui.className("field-activity-250", "sw travel")}
                      data-native-key="field-activity-250"
                    ></span>
                    {ui.text("field-activity-251", "Travelling")}
                  </div>
                  <div
                    className={ui.className("field-activity-252", "s")}
                    data-native-key="field-activity-252"
                  >
                    {ui.text("field-activity-253", "moving between stops")}
                  </div>
                </button>
                {ui.text("field-activity-254", "\n          ")}
                <button
                  className={ui.className("field-activity-255", "kpi")}
                  data-kpi={"flag"}
                  type={"button"}
                  data-native-key="field-activity-255"
                  onClick={(event) => ui.activate("field-activity-255", event)}
                >
                  <div
                    className={ui.className("field-activity-256", "v")}
                    style={{ color: "var(--amber)" }}
                    data-native-key="field-activity-256"
                  >
                    {ui.text("field-activity-257", "1")}
                  </div>
                  <div
                    className={ui.className("field-activity-258", "l")}
                    data-native-key="field-activity-258"
                  >
                    <span
                      className={ui.className("field-activity-259", "sw idle")}
                      data-native-key="field-activity-259"
                    ></span>
                    {ui.text("field-activity-260", "Unplanned stop")}
                  </div>
                  <div
                    className={ui.className("field-activity-261", "s")}
                    data-native-key="field-activity-261"
                  >
                    {ui.text("field-activity-262", "stopped, no customer nearby")}
                  </div>
                </button>
                {ui.text("field-activity-263", "\n          ")}
                <button
                  className={ui.className("field-activity-264", "kpi")}
                  data-kpi={"flag"}
                  type={"button"}
                  data-native-key="field-activity-264"
                  onClick={(event) => ui.activate("field-activity-264", event)}
                >
                  <div
                    className={ui.className("field-activity-265", "v")}
                    style={{ color: "var(--grey)" }}
                    data-native-key="field-activity-265"
                  >
                    {ui.text("field-activity-266", "1")}
                  </div>
                  <div
                    className={ui.className("field-activity-267", "l")}
                    data-native-key="field-activity-267"
                  >
                    <span
                      className={ui.className("field-activity-268", "sw off")}
                      data-native-key="field-activity-268"
                    ></span>
                    {ui.text("field-activity-269", "No signal")}
                  </div>
                  <div
                    className={ui.className("field-activity-270", "s")}
                    data-native-key="field-activity-270"
                  >
                    {ui.text("field-activity-271", "phone stopped sending location")}
                  </div>
                </button>
                {ui.text("field-activity-272", "\n          ")}
                <button
                  className={ui.className("field-activity-273", "kpi")}
                  data-kpi={"report"}
                  type={"button"}
                  data-native-key="field-activity-273"
                  onClick={(event) => ui.activate("field-activity-273", event)}
                >
                  <div
                    className={ui.className("field-activity-274", "v")}
                    data-native-key="field-activity-274"
                  >
                    {ui.text("field-activity-275", "94.6 ")}
                    <small data-native-key="field-activity-276">{ui.text("field-activity-277", "km")}</small>
                  </div>
                  <div
                    className={ui.className("field-activity-278", "l")}
                    data-native-key="field-activity-278"
                  >
                    {ui.text("field-activity-279", "Team distance today")}
                  </div>
                  <div
                    className={ui.className("field-activity-280", "s")}
                    data-native-key="field-activity-280"
                  >
                    {ui.text("field-activity-281", "10 visits done · 19 planned")}
                  </div>
                </button>
                {ui.text("field-activity-282", "\n        ")}
              </section>
              {ui.text("field-activity-283", "\n        ")}
              <section
                className={ui.className("field-activity-284", "alerts")}
                aria-label={"Alerts"}
                data-native-key="field-activity-284"
              >
                <span
                  className={ui.className("field-activity-285", "mk abs")}
                  data-native-key="field-activity-285"
                >
                  {ui.text("field-activity-286", "3")}
                </span>
                {ui.text("field-activity-287", "\n          ")}
                <span
                  className={ui.className("field-activity-288", "ttl")}
                  data-native-key="field-activity-288"
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="field-activity-289"
                  >
                    <path
                      d={
                        "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"
                      }
                      data-native-key="field-activity-290"
                    ></path>
                  </svg>
                  {ui.text("field-activity-291", "2 need attention")}
                </span>
                {ui.text("field-activity-292", "\n          ")}
                <button
                  className={ui.className("field-activity-293", "ab")}
                  data-id={"kiran"}
                  data-scroll={"map"}
                  type={"button"}
                  data-native-key="field-activity-293"
                  onClick={(event) => ui.activate("field-activity-293", event)}
                >
                  {ui.text(
                    "field-activity-294",
                    "Anil · stopped 22 min at B.N. Reddy Nagar, no customer nearby",
                  )}
                </button>
                {ui.text("field-activity-295", "\n          ")}
                <button
                  className={ui.className("field-activity-296", "ab")}
                  data-id={"suresh"}
                  data-scroll={"map"}
                  type={"button"}
                  data-native-key="field-activity-296"
                  onClick={(event) => ui.activate("field-activity-296", event)}
                >
                  {ui.text("field-activity-297", "Priya · no location since 11:48")}
                </button>
                {ui.text("field-activity-298", "\n        ")}
              </section>
              {ui.text("field-activity-299", "\n        ")}
              <div
                className={ui.className("field-activity-300", "filters")}
                id={"filters"}
                aria-label={"Filter the team"}
                data-native-key="field-activity-300"
              >
                <span
                  className={ui.className("field-activity-301", "eyebrow")}
                  style={{ marginRight: "4px" }}
                  data-native-key="field-activity-301"
                >
                  {ui.text("field-activity-302", "Show")}
                  <span
                    className={ui.className("field-activity-303", "mk")}
                    data-native-key="field-activity-303"
                  >
                    {ui.text("field-activity-304", "4")}
                  </span>
                </span>
                <button
                  className={ui.className("field-activity-305", "chip on")}
                  data-filter={"all"}
                  aria-pressed={"true"}
                  type={"button"}
                  data-native-key="field-activity-305"
                  onClick={(event) => ui.activate("field-activity-305", event)}
                >
                  {ui.text("field-activity-306", "Everyone ")}
                  <span
                    className={ui.className("field-activity-307", "cnt")}
                    data-native-key="field-activity-307"
                  >
                    {ui.text("field-activity-308", "5")}
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-309", "chip ")}
                  data-filter={"visit"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-309"
                  onClick={(event) => ui.activate("field-activity-309", event)}
                >
                  {ui.text("field-activity-310", "On a visit ")}
                  <span
                    className={ui.className("field-activity-311", "cnt")}
                    data-native-key="field-activity-311"
                  >
                    {ui.text("field-activity-312", "2")}
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-313", "chip ")}
                  data-filter={"travel"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-313"
                  onClick={(event) => ui.activate("field-activity-313", event)}
                >
                  {ui.text("field-activity-314", "Travelling ")}
                  <span
                    className={ui.className("field-activity-315", "cnt")}
                    data-native-key="field-activity-315"
                  >
                    {ui.text("field-activity-316", "1")}
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-317", "chip ")}
                  data-filter={"flag"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-317"
                  onClick={(event) => ui.activate("field-activity-317", event)}
                >
                  {ui.text("field-activity-318", "Needs attention ")}
                  <span
                    className={ui.className("field-activity-319", "cnt")}
                    data-native-key="field-activity-319"
                  >
                    {ui.text("field-activity-320", "2")}
                  </span>
                </button>
              </div>
              {ui.text("field-activity-321", "\n        ")}
              <section
                className={ui.className("field-activity-322", "cards")}
                id={"cards"}
                aria-label={"Field team"}
                data-native-key="field-activity-322"
              >
                <button
                  className={ui.className("field-activity-323", "pcard on")}
                  data-id={"ravi"}
                  aria-pressed={"true"}
                  type={"button"}
                  data-native-key="field-activity-323"
                  onClick={(event) => ui.activate("field-activity-323", event)}
                >
                  {ui.text("field-activity-324", "\n    ")}
                  <span
                    className={ui.className("field-activity-325", "top")}
                    data-native-key="field-activity-325"
                  >
                    <span
                      className={ui.className("field-activity-326", "av st-visit")}
                      data-native-key="field-activity-326"
                    >
                      {ui.text("field-activity-327", "RK")}
                    </span>
                    <span style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-328">
                      <span
                        className={ui.className("field-activity-329", "pname")}
                        data-native-key="field-activity-329"
                      >
                        {ui.text("field-activity-330", "Ravi Kumar")}
                      </span>
                      <span
                        className={ui.className("field-activity-331", "prole")}
                        data-native-key="field-activity-331"
                      >
                        {ui.text("field-activity-332", "Field Sales Engineer")}
                      </span>
                    </span>
                  </span>
                  {ui.text("field-activity-333", "\n    ")}
                  <span
                    className={ui.className("field-activity-334", "pill st-visit")}
                    data-native-key="field-activity-334"
                  >
                    {ui.text("field-activity-335", "On a visit")}
                  </span>
                  <span
                    className={ui.className("field-activity-336", "pwhere")}
                    data-native-key="field-activity-336"
                  >
                    {ui.text("field-activity-337", "Vasavi Ladies Hostel · Kothapet")}
                  </span>
                  <span
                    className={ui.className("field-activity-338", "psince")}
                    data-native-key="field-activity-338"
                  >
                    {ui.text("field-activity-339", "Since 12:41 · 34 min on site")}
                  </span>
                  {ui.text("field-activity-340", "\n    ")}
                  <span
                    className={ui.className("field-activity-341", "pfoot")}
                    data-native-key="field-activity-341"
                  >
                    <span data-native-key="field-activity-342">
                      {ui.text("field-activity-343", "21.4 km")}
                    </span>
                    <span data-native-key="field-activity-344">
                      {ui.text("field-activity-345", "Visits 3 of 5")}
                    </span>
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-346", "pcard ")}
                  data-id={"anil"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-346"
                  onClick={(event) => ui.activate("field-activity-346", event)}
                >
                  {ui.text("field-activity-347", "\n    ")}
                  <span
                    className={ui.className("field-activity-348", "top")}
                    data-native-key="field-activity-348"
                  >
                    <span
                      className={ui.className("field-activity-349", "av st-travel")}
                      data-native-key="field-activity-349"
                    >
                      {ui.text("field-activity-350", "AK")}
                    </span>
                    <span style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-351">
                      <span
                        className={ui.className("field-activity-352", "pname")}
                        data-native-key="field-activity-352"
                      >
                        {ui.text("field-activity-353", "Akshay")}
                      </span>
                      <span
                        className={ui.className("field-activity-354", "prole")}
                        data-native-key="field-activity-354"
                      >
                        {ui.text("field-activity-355", "Field Sales Engineer")}
                      </span>
                    </span>
                  </span>
                  {ui.text("field-activity-356", "\n    ")}
                  <span
                    className={ui.className("field-activity-357", "pill st-travel")}
                    data-native-key="field-activity-357"
                  >
                    {ui.text("field-activity-358", "Travelling")}
                  </span>
                  <span
                    className={ui.className("field-activity-359", "pwhere")}
                    data-native-key="field-activity-359"
                  >
                    {ui.text("field-activity-360", "On NH 65 towards Hayathnagar")}
                  </span>
                  <span
                    className={ui.className("field-activity-361", "psince")}
                    data-native-key="field-activity-361"
                  >
                    {ui.text("field-activity-362", "Moving · 34 km/h · 24 min")}
                  </span>
                  {ui.text("field-activity-363", "\n    ")}
                  <span
                    className={ui.className("field-activity-364", "pfoot")}
                    data-native-key="field-activity-364"
                  >
                    <span data-native-key="field-activity-365">
                      {ui.text("field-activity-366", "28.9 km")}
                    </span>
                    <span data-native-key="field-activity-367">
                      {ui.text("field-activity-368", "Visits 2 of 4")}
                    </span>
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-369", "pcard ")}
                  data-id={"priya"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-369"
                  onClick={(event) => ui.activate("field-activity-369", event)}
                >
                  {ui.text("field-activity-370", "\n    ")}
                  <span
                    className={ui.className("field-activity-371", "top")}
                    data-native-key="field-activity-371"
                  >
                    <span
                      className={ui.className("field-activity-372", "av st-visit")}
                      data-native-key="field-activity-372"
                    >
                      {ui.text("field-activity-373", "SV")}
                    </span>
                    <span style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-374">
                      <span
                        className={ui.className("field-activity-375", "pname")}
                        data-native-key="field-activity-375"
                      >
                        {ui.text("field-activity-376", "Sneha Verma")}
                      </span>
                      <span
                        className={ui.className("field-activity-377", "prole")}
                        data-native-key="field-activity-377"
                      >
                        {ui.text("field-activity-378", "Field Sales Engineer")}
                      </span>
                    </span>
                  </span>
                  {ui.text("field-activity-379", "\n    ")}
                  <span
                    className={ui.className("field-activity-380", "pill st-visit")}
                    data-native-key="field-activity-380"
                  >
                    {ui.text("field-activity-381", "On a visit")}
                  </span>
                  <span
                    className={ui.className("field-activity-382", "pwhere")}
                    data-native-key="field-activity-382"
                  >
                    {ui.text("field-activity-383", "Khadyam Tiffins · Uppal")}
                  </span>
                  <span
                    className={ui.className("field-activity-384", "psince")}
                    data-native-key="field-activity-384"
                  >
                    {ui.text("field-activity-385", "Since 13:02 · 13 min on site")}
                  </span>
                  {ui.text("field-activity-386", "\n    ")}
                  <span
                    className={ui.className("field-activity-387", "pfoot")}
                    data-native-key="field-activity-387"
                  >
                    <span data-native-key="field-activity-388">
                      {ui.text("field-activity-389", "15.4 km")}
                    </span>
                    <span data-native-key="field-activity-390">
                      {ui.text("field-activity-391", "Visits 3 of 4")}
                    </span>
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-392", "pcard ")}
                  data-id={"kiran"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-392"
                  onClick={(event) => ui.activate("field-activity-392", event)}
                >
                  {ui.text("field-activity-393", "\n    ")}
                  <span
                    className={ui.className("field-activity-394", "top")}
                    data-native-key="field-activity-394"
                  >
                    <span
                      className={ui.className("field-activity-395", "av st-idle")}
                      data-native-key="field-activity-395"
                    >
                      {ui.text("field-activity-396", "AN")}
                    </span>
                    <span style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-397">
                      <span
                        className={ui.className("field-activity-398", "pname")}
                        data-native-key="field-activity-398"
                      >
                        {ui.text("field-activity-399", "Anil")}
                      </span>
                      <span
                        className={ui.className("field-activity-400", "prole")}
                        data-native-key="field-activity-400"
                      >
                        {ui.text("field-activity-401", "Site Engineer")}
                      </span>
                    </span>
                  </span>
                  {ui.text("field-activity-402", "\n    ")}
                  <span
                    className={ui.className("field-activity-403", "pill st-idle")}
                    data-native-key="field-activity-403"
                  >
                    {ui.text("field-activity-404", "Unplanned stop")}
                  </span>
                  <span
                    className={ui.className("field-activity-405", "pwhere")}
                    data-native-key="field-activity-405"
                  >
                    {ui.text("field-activity-406", "B.N. Reddy Nagar · no customer nearby")}
                  </span>
                  <span
                    className={ui.className("field-activity-407", "psince")}
                    data-native-key="field-activity-407"
                  >
                    {ui.text("field-activity-408", "Stopped for 22 min")}
                  </span>
                  {ui.text("field-activity-409", "\n    ")}
                  <span
                    className={ui.className("field-activity-410", "pfoot")}
                    data-native-key="field-activity-410"
                  >
                    <span data-native-key="field-activity-411">
                      {ui.text("field-activity-412", "18.3 km")}
                    </span>
                    <span data-native-key="field-activity-413">
                      {ui.text("field-activity-414", "Visits 1 of 2")}
                    </span>
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-415", "pcard ")}
                  data-id={"suresh"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-415"
                  onClick={(event) => ui.activate("field-activity-415", event)}
                >
                  {ui.text("field-activity-416", "\n    ")}
                  <span
                    className={ui.className("field-activity-417", "top")}
                    data-native-key="field-activity-417"
                  >
                    <span
                      className={ui.className("field-activity-418", "av st-off")}
                      data-native-key="field-activity-418"
                    >
                      {ui.text("field-activity-419", "PR")}
                    </span>
                    <span style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-420">
                      <span
                        className={ui.className("field-activity-421", "pname")}
                        data-native-key="field-activity-421"
                      >
                        {ui.text("field-activity-422", "Priya")}
                      </span>
                      <span
                        className={ui.className("field-activity-423", "prole")}
                        data-native-key="field-activity-423"
                      >
                        {ui.text("field-activity-424", "Sales Manager · Commercial")}
                      </span>
                    </span>
                  </span>
                  {ui.text("field-activity-425", "\n    ")}
                  <span
                    className={ui.className("field-activity-426", "pill st-off")}
                    data-native-key="field-activity-426"
                  >
                    {ui.text("field-activity-427", "No signal")}
                  </span>
                  <span
                    className={ui.className("field-activity-428", "pwhere")}
                    data-native-key="field-activity-428"
                  >
                    {ui.text("field-activity-429", "Last seen near Saroornagar")}
                  </span>
                  <span
                    className={ui.className("field-activity-430", "psince")}
                    data-native-key="field-activity-430"
                  >
                    {ui.text("field-activity-431", "No location since 11:48 · 1 h 27 m")}
                  </span>
                  {ui.text("field-activity-432", "\n    ")}
                  <span
                    className={ui.className("field-activity-433", "pfoot")}
                    data-native-key="field-activity-433"
                  >
                    <span data-native-key="field-activity-434">
                      {ui.text("field-activity-435", "10.6 km")}
                    </span>
                    <span data-native-key="field-activity-436">
                      {ui.text("field-activity-437", "Visits 1 of 4")}
                    </span>
                  </span>
                </button>
              </section>
              {ui.text("field-activity-438", "\n        ")}
              <div
                className={ui.className("field-activity-439", "split")}
                data-native-key="field-activity-439"
              >
                {ui.text("field-activity-440", "\n          ")}
                <section
                  className={ui.className("field-activity-441", "mappanel v11box")}
                  aria-label={"Team map"}
                  id={"mapPanel"}
                  data-native-key="field-activity-441"
                >
                  {ui.text("field-activity-442", "\n            ")}
                  <div
                    className={ui.className("field-activity-443", "panelhead v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="field-activity-443"
                  >
                    {ui.text("field-activity-444", "\n              ")}
                    <h2
                      data-native-key="field-activity-445"
                      onClick={(event) => ui.fold("field-activity-445", event)}
                    >
                      {ui.text("field-activity-446", "Team map ")}
                      <small data-native-key="field-activity-447">
                        {ui.text("field-activity-448", "· Hyderabad east")}
                      </small>
                      <span
                        className={ui.className("field-activity-449", "mk")}
                        data-native-key="field-activity-449"
                      >
                        {ui.text("field-activity-450", "5")}
                      </span>
                    </h2>
                    {ui.text("field-activity-451", "\n              ")}
                    <div
                      className={ui.className("field-activity-452", "legend")}
                      data-native-key="field-activity-452"
                    >
                      {ui.text("field-activity-453", "\n                ")}
                      <span data-native-key="field-activity-454">
                        <span
                          className={ui.className("field-activity-455", "sw visit")}
                          style={{ width: "10px", height: "10px" }}
                          data-native-key="field-activity-455"
                        ></span>
                        {ui.text("field-activity-456", "On a visit")}
                      </span>
                      {ui.text("field-activity-457", "\n                ")}
                      <span data-native-key="field-activity-458">
                        <span
                          className={ui.className("field-activity-459", "sw travel")}
                          style={{ width: "10px", height: "10px" }}
                          data-native-key="field-activity-459"
                        ></span>
                        {ui.text("field-activity-460", "Travelling")}
                      </span>
                      {ui.text("field-activity-461", "\n                ")}
                      <span data-native-key="field-activity-462">
                        <span
                          className={ui.className("field-activity-463", "sw idle")}
                          style={{ width: "10px", height: "10px" }}
                          data-native-key="field-activity-463"
                        ></span>
                        {ui.text("field-activity-464", "Unplanned stop")}
                      </span>
                      {ui.text("field-activity-465", "\n                ")}
                      <span data-native-key="field-activity-466">
                        <span
                          className={ui.className("field-activity-467", "sw off")}
                          style={{ width: "10px", height: "10px" }}
                          data-native-key="field-activity-467"
                        ></span>
                        {ui.text("field-activity-468", "No signal")}
                      </span>
                      {ui.text("field-activity-469", "\n                ")}
                      <span data-native-key="field-activity-470">
                        <span
                          style={{
                            width: "12px",
                            height: "12px",
                            borderRadius: "50%",
                            border: "1.5px dashed var(--primary)",
                            background: "rgba(27,94,63,.08)",
                            display: "inline-block",
                          }}
                          data-native-key="field-activity-471"
                        ></span>
                        {ui.text("field-activity-472", "Customer 200 m radius")}
                      </span>
                      {ui.text("field-activity-473", "\n                ")}
                      <span data-native-key="field-activity-474">
                        <span
                          style={{
                            width: "10px",
                            height: "10px",
                            borderRadius: "3px",
                            background: "var(--brand-green)",
                            display: "inline-block",
                          }}
                          data-native-key="field-activity-475"
                        ></span>
                        {ui.text("field-activity-476", "Office")}
                      </span>
                      {ui.text("field-activity-477", "\n              ")}
                    </div>
                    {ui.text("field-activity-478", "\n            ")}
                    <button
                      type={"button"}
                      className={ui.className("field-activity-479", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="field-activity-479"
                      onClick={(event) => ui.activate("field-activity-479", event)}
                    ></button>
                  </div>
                  {ui.text("field-activity-480", "\n            ")}
                  <div
                    className={ui.className("field-activity-481", "map")}
                    id={"map"}
                    data-native-key="field-activity-481"
                  >
                    {ui.text("field-activity-482", "\n              ")}
                    <div
                      className={ui.className("field-activity-483", "map-inner")}
                      id={"mapInner"}
                      data-native-key="field-activity-483"
                    >
                      <div id={"mapSvg"} data-native-key="field-activity-484">
                        <svg
                          viewBox={"0 0 1000 640"}
                          aria-hidden={"true"}
                          style={{
                            position: "absolute",
                            inset: "0",
                            width: "100%",
                            height: "100%",
                            display: "block",
                          }}
                          data-native-key="field-activity-485"
                        >
                          {ui.text("field-activity-486", "\n  ")}
                          <rect
                            width={"1000"}
                            height={"640"}
                            fill={"#F3EEE2"}
                            data-native-key="field-activity-487"
                          ></rect>
                          {ui.text("field-activity-488", "\n  ")}
                          <rect
                            x={"760"}
                            y={"190"}
                            width={"150"}
                            height={"90"}
                            rx={"14"}
                            fill={"#E3ECDC"}
                            data-native-key="field-activity-489"
                          ></rect>
                          <rect
                            x={"60"}
                            y={"360"}
                            width={"100"}
                            height={"70"}
                            rx={"12"}
                            fill={"#E3ECDC"}
                            data-native-key="field-activity-490"
                          ></rect>
                          <rect
                            x={"760"}
                            y={"470"}
                            width={"120"}
                            height={"70"}
                            rx={"12"}
                            fill={"#E3ECDC"}
                            data-native-key="field-activity-491"
                          ></rect>
                          {ui.text("field-activity-492", "\n  ")}
                          <ellipse
                            cx={"300"}
                            cy={"575"}
                            rx={"78"}
                            ry={"36"}
                            fill={"#D5E5EC"}
                            data-native-key="field-activity-493"
                          ></ellipse>
                          {ui.text("field-activity-494", "\n  ")}
                          <path
                            d={"M0 150 C 160 118, 300 196, 460 152 S 760 108, 1000 138"}
                            fill={"none"}
                            stroke={"#D5E5EC"}
                            strokeWidth={"22"}
                            strokeLinecap={"round"}
                            data-native-key="field-activity-495"
                          ></path>
                          {ui.text("field-activity-496", "\n  ")}
                          <g
                            fill={"none"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="field-activity-497"
                          >
                            <path
                              d={"M180 300 L180 640"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-498"
                            ></path>
                            <path
                              d={"M330 290 L330 170"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-499"
                            ></path>
                            <path
                              d={"M330 290 L300 400 L250 470"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-500"
                            ></path>
                            <path
                              d={"M700 420 L720 640"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-501"
                            ></path>
                            <path
                              d={"M900 380 L900 180"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-502"
                            ></path>
                            <path
                              d={"M80 205 L330 232 L470 222"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-503"
                            ></path>
                            <path
                              d={"M690 330 L820 330 L900 300"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-504"
                            ></path>
                            <path
                              d={"M40 600 L250 470"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-505"
                            ></path>
                            <path
                              d={"M760 520 L1000 520"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-506"
                            ></path>
                            <path
                              d={"M620 560 L840 560"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-507"
                            ></path>
                            <path
                              d={"M560 95 L300 62 L0 80"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-508"
                            ></path>
                            <path
                              d={"M560 95 L603 82 L650 70 L1000 40"}
                              stroke={"#E2D9C6"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-509"
                            ></path>
                            <path
                              d={"M180 300 L180 640"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-510"
                            ></path>
                            <path
                              d={"M330 290 L330 170"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-511"
                            ></path>
                            <path
                              d={"M330 290 L300 400 L250 470"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-512"
                            ></path>
                            <path
                              d={"M700 420 L720 640"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-513"
                            ></path>
                            <path
                              d={"M900 380 L900 180"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-514"
                            ></path>
                            <path
                              d={"M80 205 L330 232 L470 222"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-515"
                            ></path>
                            <path
                              d={"M690 330 L820 330 L900 300"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-516"
                            ></path>
                            <path
                              d={"M40 600 L250 470"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-517"
                            ></path>
                            <path
                              d={"M760 520 L1000 520"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-518"
                            ></path>
                            <path
                              d={"M620 560 L840 560"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-519"
                            ></path>
                            <path
                              d={"M560 95 L300 62 L0 80"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-520"
                            ></path>
                            <path
                              d={"M560 95 L603 82 L650 70 L1000 40"}
                              stroke={"#fff"}
                              strokeWidth={"6"}
                              data-native-key="field-activity-521"
                            ></path>
                            <path
                              d={"M560 0 L560 200 L520 280 L470 350 L430 520 L400 640"}
                              stroke={"#DCD1BA"}
                              strokeWidth={"13"}
                              data-native-key="field-activity-522"
                            ></path>
                            <path
                              d={"M470 355 L380 430 L250 470 L100 520 L0 540"}
                              stroke={"#DCD1BA"}
                              strokeWidth={"13"}
                              data-native-key="field-activity-523"
                            ></path>
                            <path
                              d={"M470 350 L560 430 L700 420"}
                              stroke={"#DCD1BA"}
                              strokeWidth={"13"}
                              data-native-key="field-activity-524"
                            ></path>
                            <path
                              d={"M560 430 L620 560 L660 640"}
                              stroke={"#DCD1BA"}
                              strokeWidth={"13"}
                              data-native-key="field-activity-525"
                            ></path>
                            <path
                              d={"M560 200 L680 300 L690 330 L700 420"}
                              stroke={"#DCD1BA"}
                              strokeWidth={"13"}
                              data-native-key="field-activity-526"
                            ></path>
                            <path
                              d={"M560 0 L560 200 L520 280 L470 350 L430 520 L400 640"}
                              stroke={"#fff"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-527"
                            ></path>
                            <path
                              d={"M470 355 L380 430 L250 470 L100 520 L0 540"}
                              stroke={"#fff"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-528"
                            ></path>
                            <path
                              d={"M470 350 L560 430 L700 420"}
                              stroke={"#fff"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-529"
                            ></path>
                            <path
                              d={"M560 430 L620 560 L660 640"}
                              stroke={"#fff"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-530"
                            ></path>
                            <path
                              d={"M560 200 L680 300 L690 330 L700 420"}
                              stroke={"#fff"}
                              strokeWidth={"9"}
                              data-native-key="field-activity-531"
                            ></path>
                            {ui.text("field-activity-532", "\n  ")}
                            <path
                              d={"M0 300 L180 300 L330 290 L470 350 L700 410 L820 395 L900 380 L1000 370"}
                              stroke={"#E2CB8A"}
                              strokeWidth={"18"}
                              data-native-key="field-activity-533"
                            ></path>
                            <path
                              d={"M0 300 L180 300 L330 290 L470 350 L700 410 L820 395 L900 380 L1000 370"}
                              stroke={"#F8E8B8"}
                              strokeWidth={"12"}
                              data-native-key="field-activity-534"
                            ></path>
                          </g>
                          {ui.text("field-activity-535", "\n  ")}
                          <polyline
                            id={"mBase"}
                            fill={"none"}
                            stroke={"#fff"}
                            strokeWidth={"11"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            points={"560,430 700,420 690,330 680,300 560,200 520,280 470,350 400,320 330,290"}
                            data-native-key="field-activity-536"
                          ></polyline>
                          {ui.text("field-activity-537", "\n  ")}
                          <polyline
                            id={"mGhost"}
                            fill={"none"}
                            stroke={"#A9C7B8"}
                            strokeWidth={"5"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            points={""}
                            data-native-key="field-activity-538"
                          ></polyline>
                          {ui.text("field-activity-539", "\n  ")}
                          <polyline
                            id={"mProg"}
                            fill={"none"}
                            stroke={"#1B5E3F"}
                            strokeWidth={"5"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            points={"560,430 700,420 690,330 680,300 560,200 520,280 470,350 400,320 330,290"}
                            data-native-key="field-activity-540"
                          ></polyline>
                          {ui.text("field-activity-541", "\n  ")}
                          <g
                            fontFamily={"Inter, sans-serif"}
                            fontSize={"12"}
                            fontWeight={"600"}
                            letterSpacing={"1.6"}
                            fill={"#6B655D"}
                            textAnchor={"middle"}
                            data-native-key="field-activity-542"
                          >
                            <text x={"450"} y={"52"} data-native-key="field-activity-543">
                              {ui.text("field-activity-544", "UPPAL")}
                            </text>
                            <text x={"628"} y={"196"} data-native-key="field-activity-545">
                              {ui.text("field-activity-546", "NAGOLE")}
                            </text>
                            <text x={"118"} y={"282"} data-native-key="field-activity-547">
                              {ui.text("field-activity-548", "DILSUKHNAGAR")}
                            </text>
                            <text x={"356"} y={"332"} data-native-key="field-activity-549">
                              {ui.text("field-activity-550", "KOTHAPET")}
                            </text>
                            <text x={"508"} y={"388"} data-native-key="field-activity-551">
                              {ui.text("field-activity-552", "L.B. NAGAR")}
                            </text>
                            <text x={"560"} y={"476"} data-native-key="field-activity-553">
                              {ui.text("field-activity-554", "MANSOORABAD")}
                            </text>
                            <text x={"792"} y={"452"} data-native-key="field-activity-555">
                              {ui.text("field-activity-556", "VANASTHALIPURAM")}
                            </text>
                            <text x={"905"} y={"352"} data-native-key="field-activity-557">
                              {ui.text("field-activity-558", "HAYATHNAGAR")}
                            </text>
                            <text x={"168"} y={"455"} data-native-key="field-activity-559">
                              {ui.text("field-activity-560", "SAROORNAGAR")}
                            </text>
                            <text x={"700"} y={"605"} data-native-key="field-activity-561">
                              {ui.text("field-activity-562", "B.N. REDDY NAGAR")}
                            </text>
                          </g>
                          {ui.text("field-activity-563", "\n  ")}
                          <g
                            fontFamily={"Inter, sans-serif"}
                            fontSize={"11"}
                            fontStyle={"italic"}
                            fill={"#46687A"}
                            textAnchor={"middle"}
                            data-native-key="field-activity-564"
                          >
                            <text x={"250"} y={"140"} data-native-key="field-activity-565">
                              {ui.text("field-activity-566", "Musi River")}
                            </text>
                            <text x={"300"} y={"580"} data-native-key="field-activity-567">
                              {ui.text("field-activity-568", "Saroornagar Lake")}
                            </text>
                          </g>
                          {ui.text("field-activity-569", "\n  ")}
                          <text
                            x={"612"}
                            y={"372"}
                            fontFamily={"Inter, sans-serif"}
                            fontSize={"11"}
                            fontWeight={"700"}
                            fill={"#7A5F14"}
                            textAnchor={"middle"}
                            data-native-key="field-activity-570"
                          >
                            {ui.text("field-activity-571", "NH 65")}
                          </text>
                          {ui.text("field-activity-572", "\n  ")}
                          <g id={"mDot"} style={{ display: "none" }} data-native-key="field-activity-573">
                            <circle
                              r={"16"}
                              fill={"rgba(27,94,63,.18)"}
                              data-native-key="field-activity-574"
                            ></circle>
                            <circle
                              r={"9"}
                              fill={"#1B5E3F"}
                              stroke={"#fff"}
                              strokeWidth={"3"}
                              data-native-key="field-activity-575"
                            ></circle>
                          </g>
                          {ui.text("field-activity-576", "\n")}
                        </svg>
                      </div>
                      <div
                        className={ui.className("field-activity-577", "ov")}
                        id={"overlays"}
                        data-native-key="field-activity-577"
                      >
                        <div
                          className={ui.className("field-activity-578", "office")}
                          title={"Clear Energy offices · Mansoorabad, Bengaluru, Bhubaneswar"}
                          data-native-key="field-activity-578"
                        >
                          <svg
                            width={"15"}
                            height={"15"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"#C9A14A"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            data-native-key="field-activity-579"
                          >
                            <path
                              d={"M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"}
                              data-native-key="field-activity-580"
                            ></path>
                          </svg>
                        </div>
                        <div
                          className={ui.className("field-activity-581", "fence")}
                          style={{ left: "70%", top: "65.625%" }}
                          data-native-key="field-activity-581"
                        ></div>
                        <div
                          className={ui.className("field-activity-582", "stopno ")}
                          style={{ left: "70%", top: "65.625%" }}
                          title={"Nilachal Bakery · Vanasthalipuram"}
                          data-native-key="field-activity-582"
                        >
                          {ui.text("field-activity-583", "1")}
                        </div>
                        <div
                          className={ui.className("field-activity-584", "fence")}
                          style={{ left: "56%", top: "31.250%" }}
                          data-native-key="field-activity-584"
                        ></div>
                        <div
                          className={ui.className("field-activity-585", "stopno ")}
                          style={{ left: "56%", top: "31.250%" }}
                          title={"City Care Clinic · Nagole"}
                          data-native-key="field-activity-585"
                        >
                          {ui.text("field-activity-586", "2")}
                        </div>
                        <div
                          className={ui.className("field-activity-587", "fence")}
                          style={{ left: "33%", top: "45.313%" }}
                          data-native-key="field-activity-587"
                        ></div>
                        <div
                          className={ui.className("field-activity-588", "stopno ")}
                          style={{ left: "33%", top: "45.313%" }}
                          title={"Vasavi Ladies Hostel · Kothapet"}
                          data-native-key="field-activity-588"
                        >
                          {ui.text("field-activity-589", "3")}
                        </div>
                        <button
                          className={ui.className("field-activity-590", ui.fieldActivityMapPin(0)?.className || "pin st-off")}
                          data-id={ui.fieldActivityMapPin(0)?.id || ""}
                          style={ui.fieldActivityMapPin(0)?.style || { display: "none" }}
                          aria-label={ui.fieldActivityMapPin(0)?.ariaLabel || "No permitted live location"}
                          type={"button"}
                          data-native-key="field-activity-590"
                          onClick={(event) => ui.activate("field-activity-590", event)}
                        >
                          <span data-native-key="field-activity-591">
                            {ui.text("field-activity-592", "RK")}
                          </span>
                        </button>
                        <button
                          className={ui.className("field-activity-593", ui.fieldActivityMapPin(1)?.className || "pin st-off")}
                          data-id={ui.fieldActivityMapPin(1)?.id || ""}
                          style={ui.fieldActivityMapPin(1)?.style || { display: "none" }}
                          aria-label={ui.fieldActivityMapPin(1)?.ariaLabel || "No permitted live location"}
                          type={"button"}
                          data-native-key="field-activity-593"
                          onClick={(event) => ui.activate("field-activity-593", event)}
                        >
                          <span data-native-key="field-activity-594">
                            {ui.text("field-activity-595", "AK")}
                          </span>
                        </button>
                        <button
                          className={ui.className("field-activity-596", ui.fieldActivityMapPin(2)?.className || "pin st-off")}
                          data-id={ui.fieldActivityMapPin(2)?.id || ""}
                          style={ui.fieldActivityMapPin(2)?.style || { display: "none" }}
                          aria-label={ui.fieldActivityMapPin(2)?.ariaLabel || "No permitted live location"}
                          type={"button"}
                          data-native-key="field-activity-596"
                          onClick={(event) => ui.activate("field-activity-596", event)}
                        >
                          <span data-native-key="field-activity-597">
                            {ui.text("field-activity-598", "SV")}
                          </span>
                        </button>
                        <button
                          className={ui.className("field-activity-599", ui.fieldActivityMapPin(3)?.className || "pin st-off")}
                          data-id={ui.fieldActivityMapPin(3)?.id || ""}
                          style={ui.fieldActivityMapPin(3)?.style || { display: "none" }}
                          aria-label={ui.fieldActivityMapPin(3)?.ariaLabel || "No permitted live location"}
                          type={"button"}
                          data-native-key="field-activity-599"
                          onClick={(event) => ui.activate("field-activity-599", event)}
                        >
                          <span data-native-key="field-activity-600">
                            {ui.text("field-activity-601", "AN")}
                          </span>
                        </button>
                        <button
                          className={ui.className("field-activity-602", ui.fieldActivityMapPin(4)?.className || "pin st-off")}
                          data-id={ui.fieldActivityMapPin(4)?.id || ""}
                          style={ui.fieldActivityMapPin(4)?.style || { display: "none" }}
                          aria-label={ui.fieldActivityMapPin(4)?.ariaLabel || "No permitted live location"}
                          type={"button"}
                          data-native-key="field-activity-602"
                          onClick={(event) => ui.activate("field-activity-602", event)}
                        >
                          <span data-native-key="field-activity-603">
                            {ui.text("field-activity-604", "PR")}
                          </span>
                        </button>
                        <div
                          className={ui.className("field-activity-605", "plabel")}
                          style={{
                            left: "33%",
                            top: "45.313%",
                            transformOrigin: "50% 0",
                            transform: "translate(-50%, 0) scale(var(--inv)) translate(0, 26px)",
                          }}
                          data-native-key="field-activity-605"
                        >
                          {ui.text("field-activity-606", "Ravi Kumar ")}
                          <small data-native-key="field-activity-607">
                            {ui.text("field-activity-608", "· 34 min on site")}
                          </small>
                        </div>
                        <div
                          className={ui.className("field-activity-609", "stoplbl")}
                          style={{ left: "70%", top: "65.625%" }}
                          data-native-key="field-activity-609"
                        >
                          <b data-native-key="field-activity-610">
                            {ui.text("field-activity-611", "Nilachal Bakery")}
                          </b>
                          <span data-native-key="field-activity-612">
                            {ui.text("field-activity-613", "43 min")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-614", "stoplbl")}
                          style={{ left: "56%", top: "31.250%" }}
                          data-native-key="field-activity-614"
                        >
                          <b data-native-key="field-activity-615">
                            {ui.text("field-activity-616", "City Care Clinic")}
                          </b>
                          <span data-native-key="field-activity-617">
                            {ui.text("field-activity-618", "1 h 04 m")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-619", "stoplbl up")}
                          style={{ left: "33%", top: "45.313%" }}
                          data-native-key="field-activity-619"
                        >
                          <b data-native-key="field-activity-620">
                            {ui.text("field-activity-621", "Vasavi Ladies Hostel")}
                          </b>
                          <span data-native-key="field-activity-622">
                            {ui.text("field-activity-623", "34 min · on site now")}
                          </span>
                        </div>
                      </div>
                    </div>
                    {ui.text("field-activity-624", "\n              ")}
                    <div
                      className={ui.className("field-activity-625", "replaytime")}
                      id={"replayTime"}
                      style={{ display: "none" }}
                      data-native-key="field-activity-625"
                    >
                      {ui.text("field-activity-626", "Replay · 09:12")}
                    </div>
                    {ui.text("field-activity-627", "\n              ")}
                    <div
                      className={ui.className("field-activity-628", "zoom")}
                      data-native-key="field-activity-628"
                    >
                      <button
                        id={"zoomIn"}
                        aria-label={"Zoom in"}
                        type={"button"}
                        data-native-key="field-activity-629"
                        onClick={(event) => ui.activate("field-activity-629", event)}
                      >
                        {ui.text("field-activity-630", "+")}
                      </button>
                      <button
                        id={"zoomOut"}
                        aria-label={"Zoom out"}
                        type={"button"}
                        data-native-key="field-activity-631"
                        onClick={(event) => ui.activate("field-activity-631", event)}
                      >
                        {ui.text("field-activity-632", "−")}
                      </button>
                    </div>
                    {ui.text("field-activity-633", "\n            ")}
                  </div>
                  {ui.text("field-activity-634", "\n            ")}
                  <div
                    className={ui.className("field-activity-635", "routebar")}
                    data-native-key="field-activity-635"
                  >
                    {ui.text("field-activity-636", "\n              ")}
                    <div
                      className={ui.className("field-activity-637", "rt")}
                      data-native-key="field-activity-637"
                    >
                      <div
                        className={ui.className("field-activity-638", "eyebrow")}
                        id={"routeTitle"}
                        data-native-key="field-activity-638"
                      >
                        {ui.text("field-activity-639", "Route today · Ravi Kumar")}
                      </div>
                      <div
                        style={{ fontSize: "13px", fontWeight: "500", marginTop: "2px" }}
                        id={"routeText"}
                        data-native-key="field-activity-640"
                      >
                        {ui.text("field-activity-641", "Office → Vanasthalipuram → Nagole → Kothapet (now)")}
                      </div>
                    </div>
                    {ui.text("field-activity-642", "\n              ")}
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "12px",
                        color: "var(--grey)",
                      }}
                      data-native-key="field-activity-643"
                    >
                      <span id={"replayLabel"} data-native-key="field-activity-644">
                        {ui.text("field-activity-645", "Replay 08:47 → now")}
                      </span>
                      <DateTimeFilterInput
                        type={"range"}
                        id={"replay"}
                        min={"0"}
                        max={"1000"}
                        aria-label={"Replay the day"}
                        data-native-key="field-activity-646"
                        value={ui.value("field-activity-646", "1000")}
                        onChange={(event) => ui.change("field-activity-646", event.target.value, event)}
                      />
                    </label>
                    {ui.text("field-activity-647", "\n              ")}
                    <button
                      className={ui.className("field-activity-648", "btn")}
                      id={"playBtn"}
                      type={"button"}
                      data-native-key="field-activity-648"
                      onClick={(event) => ui.activate("field-activity-648", event)}
                    >
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"#1B5E3F"}
                        data-native-key="field-activity-649"
                      >
                        <path d={"M7 4v16l13-8z"} data-native-key="field-activity-650"></path>
                      </svg>
                      <span data-native-key="field-activity-651">
                        {ui.text("field-activity-652", "Replay route")}
                      </span>
                    </button>
                    <span
                      className={ui.className("field-activity-653", "mk")}
                      style={{ marginLeft: "-6px" }}
                      data-native-key="field-activity-653"
                    >
                      {ui.text("field-activity-654", "6")}
                    </span>
                    {ui.text("field-activity-655", "\n            ")}
                  </div>
                  {ui.text("field-activity-656", "\n            ")}
                  <div
                    className={ui.className("field-activity-657", "mapnote")}
                    data-native-key="field-activity-657"
                  >
                    {ui.text(
                      "field-activity-658",
                      "Drawn map for this mockup. In Grid it shows real streets from Google Maps or Mappls, with the same pins, routes and radius circles on top.",
                    )}
                  </div>
                  {ui.text("field-activity-659", "\n          ")}
                </section>
                {ui.text("field-activity-660", "\n          ")}
                <aside
                  className={ui.className("field-activity-661", "day v11box")}
                  aria-label={"Selected person's day"}
                  id={"day"}
                  data-native-key="field-activity-661"
                >
                  <div
                    className={ui.className("field-activity-662", "dayhead v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="field-activity-662"
                  >
                    <span
                      className={ui.className("field-activity-663", "av st-visit")}
                      data-native-key="field-activity-663"
                    >
                      {ui.text("field-activity-664", "RK")}
                    </span>
                    <div style={{ minWidth: "0", flex: "1" }} data-native-key="field-activity-665">
                      <h2
                        data-native-key="field-activity-666"
                        onClick={(event) => ui.fold("field-activity-666", event)}
                      >
                        {ui.text("field-activity-667", "Ravi Kumar")}
                      </h2>
                      <div
                        style={{ fontSize: "12px", color: "var(--muted)" }}
                        data-native-key="field-activity-668"
                      >
                        {ui.text(
                          "field-activity-669",
                          "Field Sales Engineer · checked in 08:47 · on duty 4 h 28 m",
                        )}
                      </div>
                    </div>
                    <span
                      className={ui.className("field-activity-670", "pill st-visit")}
                      style={{ alignSelf: "center" }}
                      data-native-key="field-activity-670"
                    >
                      {ui.text("field-activity-671", "On a visit")}
                    </span>
                    <button
                      type={"button"}
                      className={ui.className("field-activity-672", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="field-activity-672"
                      onClick={(event) => ui.activate("field-activity-672", event)}
                    ></button>
                  </div>
                  {ui.text("field-activity-673", "\n    ")}
                  <div
                    className={ui.className("field-activity-674", "tiles")}
                    data-native-key="field-activity-674"
                  >
                    <div
                      className={ui.className("field-activity-675", "tile")}
                      data-native-key="field-activity-675"
                    >
                      <div
                        className={ui.className("field-activity-676", "k")}
                        data-native-key="field-activity-676"
                      >
                        {ui.text("field-activity-677", "Distance")}
                      </div>
                      <div
                        className={ui.className("field-activity-678", "v")}
                        data-native-key="field-activity-678"
                      >
                        {ui.text("field-activity-679", "21.4 km")}
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-680", "tile")}
                      data-native-key="field-activity-680"
                    >
                      <div
                        className={ui.className("field-activity-681", "k")}
                        data-native-key="field-activity-681"
                      >
                        {ui.text("field-activity-682", "Travel time")}
                      </div>
                      <div
                        className={ui.className("field-activity-683", "v")}
                        style={{ color: "var(--blue)" }}
                        data-native-key="field-activity-683"
                      >
                        {ui.text("field-activity-684", "1 h 40 m")}
                      </div>
                    </div>
                    {ui.text("field-activity-685", "\n    ")}
                    <div
                      className={ui.className("field-activity-686", "tile")}
                      data-native-key="field-activity-686"
                    >
                      <div
                        className={ui.className("field-activity-687", "k")}
                        data-native-key="field-activity-687"
                      >
                        {ui.text("field-activity-688", "Time at customers")}
                      </div>
                      <div
                        className={ui.className("field-activity-689", "v")}
                        style={{ color: "var(--primary)" }}
                        data-native-key="field-activity-689"
                      >
                        {ui.text("field-activity-690", "2 h 21 m")}
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-691", "tile")}
                      data-native-key="field-activity-691"
                    >
                      <div
                        className={ui.className("field-activity-692", "k")}
                        data-native-key="field-activity-692"
                      >
                        {ui.text("field-activity-693", "Visits (done / planned)")}
                      </div>
                      <div
                        className={ui.className("field-activity-694", "v")}
                        data-native-key="field-activity-694"
                      >
                        {ui.text("field-activity-695", "3 / 5")}
                      </div>
                    </div>
                  </div>
                  {ui.text("field-activity-696", "\n    ")}
                  <div
                    style={{ fontSize: "12px", color: "var(--muted)", marginTop: "8px" }}
                    data-native-key="field-activity-697"
                  >
                    {ui.text("field-activity-698", "Unplanned stops / no signal: ")}
                    <b style={{ color: "var(--charcoal)" }} data-native-key="field-activity-699">
                      {ui.text("field-activity-700", "none")}
                    </b>
                  </div>
                  {ui.text("field-activity-701", "\n    ")}
                  <div
                    className={ui.className("field-activity-702", "eyebrow")}
                    style={{ margin: "16px 0 10px" }}
                    data-native-key="field-activity-702"
                  >
                    {ui.text("field-activity-703", "Today's timeline")}
                    <span
                      className={ui.className("field-activity-704", "mk")}
                      data-native-key="field-activity-704"
                    >
                      {ui.text("field-activity-705", "7")}
                    </span>
                  </div>
                  <div
                    role={"list"}
                    data-native-key="field-activity-706"
                    onClick={(event) => ui.activate("field-activity-706", event)}
                  >
                    <div
                      className={ui.className("field-activity-707", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-707"
                      onClick={(event) => ui.activate("field-activity-707", event)}
                    >
                      <div
                        className={ui.className("field-activity-708", "t")}
                        data-native-key="field-activity-708"
                      >
                        {ui.text("field-activity-709", "08:47")}
                      </div>
                      <div
                        className={ui.className("field-activity-710", "rail")}
                        data-native-key="field-activity-710"
                      >
                        <span
                          className={ui.className("field-activity-711", "dot")}
                          style={{ background: "#C9A14A", borderRadius: "5px" }}
                          data-native-key="field-activity-711"
                        ></span>
                        <span
                          className={ui.className("field-activity-712", "line ")}
                          style={{}}
                          data-native-key="field-activity-712"
                        ></span>
                      </div>
                      {ui.text("field-activity-713", "\n      ")}
                      <div
                        className={ui.className("field-activity-714", "body")}
                        data-native-key="field-activity-714"
                      >
                        <div
                          className={ui.className("field-activity-715", "row")}
                          data-native-key="field-activity-715"
                        >
                          <div
                            className={ui.className("field-activity-716", "ti")}
                            style={{}}
                            data-native-key="field-activity-716"
                          >
                            {ui.text("field-activity-717", "Checked in")}
                          </div>
                        </div>
                        <div
                          className={ui.className("field-activity-718", "sub")}
                          data-native-key="field-activity-718"
                        >
                          {ui.text("field-activity-719", "Office · Mansoorabad (inside office radius)")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-720", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-720"
                      onClick={(event) => ui.activate("field-activity-720", event)}
                    >
                      <div
                        className={ui.className("field-activity-721", "t")}
                        data-native-key="field-activity-721"
                      >
                        {ui.text("field-activity-722", "09:14")}
                      </div>
                      <div
                        className={ui.className("field-activity-723", "rail")}
                        data-native-key="field-activity-723"
                      >
                        <span
                          className={ui.className("field-activity-724", "dot")}
                          style={{ background: "#fff", border: "2px solid #2F5D8A", transform: "scale(.7)" }}
                          data-native-key="field-activity-724"
                        ></span>
                        <span
                          className={ui.className("field-activity-725", "line dash")}
                          style={{}}
                          data-native-key="field-activity-725"
                        ></span>
                      </div>
                      {ui.text("field-activity-726", "\n      ")}
                      <div
                        className={ui.className("field-activity-727", "body")}
                        data-native-key="field-activity-727"
                      >
                        <div
                          className={ui.className("field-activity-728", "row")}
                          data-native-key="field-activity-728"
                        >
                          <div
                            className={ui.className("field-activity-729", "ti")}
                            style={{ color: "#2F5D8A" }}
                            data-native-key="field-activity-729"
                          >
                            {ui.text("field-activity-730", "Travel")}
                          </div>
                          <span
                            className={ui.className("field-activity-731", "tchip")}
                            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                            data-native-key="field-activity-731"
                          >
                            {ui.text("field-activity-732", "24 min")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-733", "sub")}
                          data-native-key="field-activity-733"
                        >
                          {ui.text("field-activity-734", "6.2 km · 09:14 – 09:38")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-735", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-735"
                      onClick={(event) => ui.activate("field-activity-735", event)}
                    >
                      <div
                        className={ui.className("field-activity-736", "t")}
                        data-native-key="field-activity-736"
                      >
                        {ui.text("field-activity-737", "09:38")}
                      </div>
                      <div
                        className={ui.className("field-activity-738", "rail")}
                        data-native-key="field-activity-738"
                      >
                        <span
                          className={ui.className("field-activity-739", "dot")}
                          style={{ background: "#1B5E3F", color: "#fff" }}
                          data-native-key="field-activity-739"
                        >
                          {ui.text("field-activity-740", "1")}
                        </span>
                        <span
                          className={ui.className("field-activity-741", "line ")}
                          style={{}}
                          data-native-key="field-activity-741"
                        ></span>
                      </div>
                      {ui.text("field-activity-742", "\n      ")}
                      <div
                        className={ui.className("field-activity-743", "body")}
                        data-native-key="field-activity-743"
                      >
                        <div
                          className={ui.className("field-activity-744", "row")}
                          data-native-key="field-activity-744"
                        >
                          <div
                            className={ui.className("field-activity-745", "ti")}
                            style={{}}
                            data-native-key="field-activity-745"
                          >
                            {ui.text("field-activity-746", "Nilachal Bakery · Vanasthalipuram")}
                          </div>
                          <span
                            className={ui.className("field-activity-747", "tchip")}
                            style={{ background: "#E6EFEA", color: "#1B5E3F" }}
                            data-native-key="field-activity-747"
                          >
                            {ui.text("field-activity-748", "43 min on site")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-749", "sub")}
                          data-native-key="field-activity-749"
                        >
                          {ui.text("field-activity-750", "Arrived 09:38 · left 10:21")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-751", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-751"
                      onClick={(event) => ui.activate("field-activity-751", event)}
                    >
                      <div
                        className={ui.className("field-activity-752", "t")}
                        data-native-key="field-activity-752"
                      >
                        {ui.text("field-activity-753", "10:21")}
                      </div>
                      <div
                        className={ui.className("field-activity-754", "rail")}
                        data-native-key="field-activity-754"
                      >
                        <span
                          className={ui.className("field-activity-755", "dot")}
                          style={{ background: "#fff", border: "2px solid #2F5D8A", transform: "scale(.7)" }}
                          data-native-key="field-activity-755"
                        ></span>
                        <span
                          className={ui.className("field-activity-756", "line dash")}
                          style={{}}
                          data-native-key="field-activity-756"
                        ></span>
                      </div>
                      {ui.text("field-activity-757", "\n      ")}
                      <div
                        className={ui.className("field-activity-758", "body")}
                        data-native-key="field-activity-758"
                      >
                        <div
                          className={ui.className("field-activity-759", "row")}
                          data-native-key="field-activity-759"
                        >
                          <div
                            className={ui.className("field-activity-760", "ti")}
                            style={{ color: "#2F5D8A" }}
                            data-native-key="field-activity-760"
                          >
                            {ui.text("field-activity-761", "Travel")}
                          </div>
                          <span
                            className={ui.className("field-activity-762", "tchip")}
                            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                            data-native-key="field-activity-762"
                          >
                            {ui.text("field-activity-763", "37 min")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-764", "sub")}
                          data-native-key="field-activity-764"
                        >
                          {ui.text("field-activity-765", "8.9 km · 10:21 – 10:58")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-766", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-766"
                      onClick={(event) => ui.activate("field-activity-766", event)}
                    >
                      <div
                        className={ui.className("field-activity-767", "t")}
                        data-native-key="field-activity-767"
                      >
                        {ui.text("field-activity-768", "10:58")}
                      </div>
                      <div
                        className={ui.className("field-activity-769", "rail")}
                        data-native-key="field-activity-769"
                      >
                        <span
                          className={ui.className("field-activity-770", "dot")}
                          style={{ background: "#1B5E3F", color: "#fff" }}
                          data-native-key="field-activity-770"
                        >
                          {ui.text("field-activity-771", "2")}
                        </span>
                        <span
                          className={ui.className("field-activity-772", "line ")}
                          style={{}}
                          data-native-key="field-activity-772"
                        ></span>
                      </div>
                      {ui.text("field-activity-773", "\n      ")}
                      <div
                        className={ui.className("field-activity-774", "body")}
                        data-native-key="field-activity-774"
                      >
                        <div
                          className={ui.className("field-activity-775", "row")}
                          data-native-key="field-activity-775"
                        >
                          <div
                            className={ui.className("field-activity-776", "ti")}
                            style={{}}
                            data-native-key="field-activity-776"
                          >
                            {ui.text("field-activity-777", "City Care Clinic · Nagole")}
                          </div>
                          <span
                            className={ui.className("field-activity-778", "tchip")}
                            style={{ background: "#E6EFEA", color: "#1B5E3F" }}
                            data-native-key="field-activity-778"
                          >
                            {ui.text("field-activity-779", "1 h 04 m on site")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-780", "sub")}
                          data-native-key="field-activity-780"
                        >
                          {ui.text("field-activity-781", "Arrived 10:58 · left 12:02")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-782", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-782"
                      onClick={(event) => ui.activate("field-activity-782", event)}
                    >
                      <div
                        className={ui.className("field-activity-783", "t")}
                        data-native-key="field-activity-783"
                      >
                        {ui.text("field-activity-784", "12:02")}
                      </div>
                      <div
                        className={ui.className("field-activity-785", "rail")}
                        data-native-key="field-activity-785"
                      >
                        <span
                          className={ui.className("field-activity-786", "dot")}
                          style={{ background: "#fff", border: "2px solid #2F5D8A", transform: "scale(.7)" }}
                          data-native-key="field-activity-786"
                        ></span>
                        <span
                          className={ui.className("field-activity-787", "line dash")}
                          style={{}}
                          data-native-key="field-activity-787"
                        ></span>
                      </div>
                      {ui.text("field-activity-788", "\n      ")}
                      <div
                        className={ui.className("field-activity-789", "body")}
                        data-native-key="field-activity-789"
                      >
                        <div
                          className={ui.className("field-activity-790", "row")}
                          data-native-key="field-activity-790"
                        >
                          <div
                            className={ui.className("field-activity-791", "ti")}
                            style={{ color: "#2F5D8A" }}
                            data-native-key="field-activity-791"
                          >
                            {ui.text("field-activity-792", "Travel")}
                          </div>
                          <span
                            className={ui.className("field-activity-793", "tchip")}
                            style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                            data-native-key="field-activity-793"
                          >
                            {ui.text("field-activity-794", "39 min")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-795", "sub")}
                          data-native-key="field-activity-795"
                        >
                          {ui.text("field-activity-796", "6.3 km · 12:02 – 12:41")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-797", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-797"
                      onClick={(event) => ui.activate("field-activity-797", event)}
                    >
                      <div
                        className={ui.className("field-activity-798", "t")}
                        data-native-key="field-activity-798"
                      >
                        {ui.text("field-activity-799", "12:41")}
                      </div>
                      <div
                        className={ui.className("field-activity-800", "rail")}
                        data-native-key="field-activity-800"
                      >
                        <span
                          className={ui.className("field-activity-801", "dot")}
                          style={{ background: "#1B5E3F", color: "#fff", animation: "livepulse 2s infinite" }}
                          data-native-key="field-activity-801"
                        >
                          {ui.text("field-activity-802", "3")}
                        </span>
                        <span
                          className={ui.className("field-activity-803", "line ")}
                          style={{}}
                          data-native-key="field-activity-803"
                        ></span>
                      </div>
                      {ui.text("field-activity-804", "\n      ")}
                      <div
                        className={ui.className("field-activity-805", "body")}
                        data-native-key="field-activity-805"
                      >
                        <div
                          className={ui.className("field-activity-806", "row")}
                          data-native-key="field-activity-806"
                        >
                          <div
                            className={ui.className("field-activity-807", "ti")}
                            style={{}}
                            data-native-key="field-activity-807"
                          >
                            {ui.text("field-activity-808", "Vasavi Ladies Hostel · Kothapet")}
                          </div>
                          <span
                            className={ui.className("field-activity-809", "tchip")}
                            style={{ background: "#1B5E3F", color: "#fff" }}
                            data-native-key="field-activity-809"
                          >
                            {ui.text("field-activity-810", "34 min · live")}
                          </span>
                        </div>
                        <div
                          className={ui.className("field-activity-811", "sub")}
                          data-native-key="field-activity-811"
                        >
                          {ui.text("field-activity-812", "Arrived 12:41 · still on site")}
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("field-activity-813", "tli ")}
                      role={"listitem"}
                      data-native-key="field-activity-813"
                      onClick={(event) => ui.activate("field-activity-813", event)}
                    >
                      <div
                        className={ui.className("field-activity-814", "t")}
                        data-native-key="field-activity-814"
                      >
                        {ui.text("field-activity-815", "14:00")}
                      </div>
                      <div
                        className={ui.className("field-activity-816", "rail")}
                        data-native-key="field-activity-816"
                      >
                        <span
                          className={ui.className("field-activity-817", "dot")}
                          style={{ background: "#fff", border: "2px dashed #8A847C" }}
                          data-native-key="field-activity-817"
                        ></span>
                        <span
                          className={ui.className("field-activity-818", "line ")}
                          style={{ background: "transparent" }}
                          data-native-key="field-activity-818"
                        ></span>
                      </div>
                      {ui.text("field-activity-819", "\n      ")}
                      <div
                        className={ui.className("field-activity-820", "body")}
                        data-native-key="field-activity-820"
                      >
                        <div
                          className={ui.className("field-activity-821", "row")}
                          data-native-key="field-activity-821"
                        >
                          <div
                            className={ui.className("field-activity-822", "ti")}
                            style={{ color: "#4A453F" }}
                            data-native-key="field-activity-822"
                          >
                            {ui.text("field-activity-823", "Next: Maryadha Ramana · Dilsukhnagar")}
                          </div>
                        </div>
                        <div
                          className={ui.className("field-activity-824", "sub")}
                          data-native-key="field-activity-824"
                        >
                          {ui.text("field-activity-825", "Planned visit · 3.1 km away")}
                        </div>
                      </div>
                    </div>
                  </div>
                  {ui.text("field-activity-826", "\n    ")}
                  <div
                    className={ui.className("field-activity-827", "dayfoot")}
                    data-native-key="field-activity-827"
                  >
                    <button
                      className={ui.className("field-activity-828", "btn")}
                      data-toast={"Calls Ravi Kumar — sample person, no real number in this mockup."}
                      type={"button"}
                      data-native-key="field-activity-828"
                      onClick={(event) => ui.activate("field-activity-828", event)}
                    >
                      {ui.text("field-activity-829", "Call")}
                    </button>
                    <button
                      className={ui.className("field-activity-830", "btn")}
                      data-toast={
                        "Opens a WhatsApp chat with Ravi Kumar — sample person, no real number in this mockup."
                      }
                      type={"button"}
                      data-native-key="field-activity-830"
                      onClick={(event) => ui.activate("field-activity-830", event)}
                    >
                      {ui.text("field-activity-831", "WhatsApp")}
                    </button>
                    <button
                      className={ui.className("field-activity-832", "btn primary")}
                      data-view={"report"}
                      style={{ marginLeft: "auto" }}
                      type={"button"}
                      data-native-key="field-activity-832"
                      onClick={(event) => ui.activate("field-activity-832", event)}
                    >
                      {ui.text("field-activity-833", "Full day report →")}
                    </button>
                  </div>
                </aside>
                {ui.text("field-activity-834", "\n        ")}
              </div>
              {ui.text("field-activity-835", "\n      ")}
            </div>
            {ui.text("field-activity-836", "\n    ")}
          </div>
          {ui.text("field-activity-837", "\n\n    ")}
          {ui.text("field-activity-839", "\n    ")}
          <div
            className={ui.className("field-activity-840", "pane")}
            id={"p-checkins"}
            data-native-key="field-activity-840"
          >
            {ui.text("field-activity-841", "\n      ")}
            <header
              className={ui.className("field-activity-842", "topbar")}
              data-native-key="field-activity-842"
            >
              {ui.text("field-activity-843", "\n        ")}
              <div data-native-key="field-activity-844">
                {ui.text("field-activity-845", "\n          ")}
                <div
                  className={ui.className("field-activity-846", "crumb")}
                  data-native-key="field-activity-846"
                >
                  {ui.text("field-activity-847", "Workspace › ")}
                  <b data-native-key="field-activity-848">
                    {ui.text("field-activity-849", "Field Activity")}
                  </b>
                  {ui.text("field-activity-850", " › Today's check-ins")}
                </div>
                {ui.text("field-activity-851", "\n          ")}
                <div
                  className={ui.className("field-activity-852", "hrow")}
                  data-native-key="field-activity-852"
                >
                  <h1
                    className={ui.className("field-activity-853", "h1")}
                    data-native-key="field-activity-853"
                  >
                    {ui.heading("field-activity-854", "Who has ")}
                    <em data-native-key="field-activity-855">
                      {ui.text("field-activity-856", "checked in")}
                    </em>
                    {ui.heading("field-activity-857", " today?")}
                  </h1>
                  <span
                    className={ui.className("field-activity-858", "mk")}
                    data-native-key="field-activity-858"
                  >
                    {ui.text("field-activity-859", "8")}
                  </span>
                  <span
                    className={ui.className("field-activity-860", "badge sample")}
                    data-native-key="field-activity-860"
                  >
                    {ui.text("field-activity-861", "Sample data")}
                  </span>
                </div>
                {ui.text("field-activity-862", "\n        ")}
              </div>
              {ui.text("field-activity-863", "\n        ")}
              <div
                className={ui.className("field-activity-864", "seg")}
                role={"group"}
                aria-label={"Field Activity views"}
                data-native-key="field-activity-864"
                onClick={(event) => ui.activate("field-activity-864", event)}
              >
                <button
                  data-view={"live"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-865"
                  onClick={(event) => ui.activate("field-activity-865", event)}
                >
                  {ui.text("field-activity-866", "Live map")}
                </button>
                <button
                  className={ui.className("field-activity-867", "on")}
                  data-view={"checkins"}
                  aria-pressed={"true"}
                  type={"button"}
                  data-native-key="field-activity-867"
                  onClick={(event) => ui.activate("field-activity-867", event)}
                >
                  {ui.text("field-activity-868", "Today's check-ins")}
                </button>
                <button
                  data-view={"report"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-869"
                  onClick={(event) => ui.activate("field-activity-869", event)}
                >
                  {ui.text("field-activity-870", "Day report")}
                </button>
                <button
                  data-view={"perf"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-871"
                  onClick={(event) => ui.activate("field-activity-871", event)}
                >
                  {ui.text("field-activity-872", "Daily performance")}
                </button>
              </div>
              <span className={ui.className("field-activity-873", "mk")} data-native-key="field-activity-873">
                {ui.text("field-activity-874", "1")}
              </span>
              {ui.text("field-activity-875", "\n        ")}
              <div
                className={ui.className("field-activity-876", "hright")}
                data-native-key="field-activity-876"
              >
                <label
                  className={ui.className("field-activity-877", "v7date")}
                  data-native-key="field-activity-877"
                >
                  {ui.text("field-activity-878", "Date ")}
                  <input
                    defaultTime={"23:59"}
                    id={"v7cidate"}
                    min={ui.fieldActivityDateLimits().min}
                    max={ui.fieldActivityDateLimits().max}
                    data-native-key="field-activity-879"
                    value={ui.value("field-activity-879", "2026-12-03")}
                    onChange={(event) => ui.change("field-activity-879", event.target.value, event)}
                  />
                </label>
                {ui.text("field-activity-880", "\n          ")}
                <span
                  className={ui.className("field-activity-881", "livechip")}
                  data-native-key="field-activity-881"
                >
                  <span
                    className={ui.className("field-activity-882", "livedot")}
                    data-native-key="field-activity-882"
                  ></span>
                  <span
                    className={ui.className("field-activity-883", "upd")}
                    data-native-key="field-activity-883"
                  >
                    {ui.text("field-activity-884", "Live · updated 0 s ago")}
                  </span>
                </span>
                {ui.text("field-activity-885", "\n          ")}
                <button
                  className={ui.className("field-activity-886", "btn primary")}
                  data-act={"remind"}
                  id={"remindTop"}
                  type={"button"}
                  data-native-key="field-activity-886"
                  onClick={(event) => ui.activate("field-activity-886", event)}
                >
                  {ui.text("field-activity-887", "Send reminder · 1")}
                </button>
                {ui.text("field-activity-888", "\n        ")}
              </div>
              {ui.text("field-activity-889", "\n      ")}
            </header>
            {ui.text("field-activity-890", "\n      ")}
            <div
              className={ui.className("field-activity-891", "content")}
              data-native-key="field-activity-891"
            >
              {ui.text("field-activity-892", "\n        ")}
              <section
                className={ui.className("field-activity-893", "kpis")}
                id={"ciKpis"}
                aria-label={"Attendance today"}
                data-native-key="field-activity-893"
              >
                <button
                  className={ui.className("field-activity-894", "kpi ")}
                  data-cfilter={"office"}
                  type={"button"}
                  data-native-key="field-activity-894"
                  onClick={(event) => ui.activate("field-activity-894", event)}
                >
                  <div
                    className={ui.className("field-activity-895", "v")}
                    style={{ color: "var(--primary)" }}
                    data-native-key="field-activity-895"
                  >
                    {ui.text("field-activity-896", "5")}
                  </div>
                  <div
                    className={ui.className("field-activity-897", "l")}
                    data-native-key="field-activity-897"
                  >
                    <span
                      className={ui.className("field-activity-898", "sw visit")}
                      data-native-key="field-activity-898"
                    ></span>
                    {ui.text("field-activity-899", "Inside the office")}
                  </div>
                  <div
                    className={ui.className("field-activity-900", "s")}
                    data-native-key="field-activity-900"
                  >
                    {ui.text("field-activity-901", "of 6 office staff · 120 m radius")}
                  </div>
                </button>
                <button
                  className={ui.className("field-activity-902", "kpi ")}
                  data-cfilter={"field"}
                  type={"button"}
                  data-native-key="field-activity-902"
                  onClick={(event) => ui.activate("field-activity-902", event)}
                >
                  <div
                    className={ui.className("field-activity-903", "v")}
                    style={{ color: "var(--blue)" }}
                    data-native-key="field-activity-903"
                  >
                    {ui.text("field-activity-904", "5")}
                  </div>
                  <div
                    className={ui.className("field-activity-905", "l")}
                    data-native-key="field-activity-905"
                  >
                    <span
                      className={ui.className("field-activity-906", "sw travel")}
                      data-native-key="field-activity-906"
                    ></span>
                    {ui.text("field-activity-907", "In the field")}
                  </div>
                  <div
                    className={ui.className("field-activity-908", "s")}
                    data-native-key="field-activity-908"
                  >
                    {ui.text("field-activity-909", "of 6 field staff · tracked live")}
                  </div>
                </button>
                <button
                  className={ui.className("field-activity-910", "kpi ")}
                  data-cfilter={"attn"}
                  type={"button"}
                  data-native-key="field-activity-910"
                  onClick={(event) => ui.activate("field-activity-910", event)}
                >
                  <div
                    className={ui.className("field-activity-911", "v")}
                    style={{ color: "var(--amber)" }}
                    data-native-key="field-activity-911"
                  >
                    {ui.text("field-activity-912", "1")}
                  </div>
                  <div
                    className={ui.className("field-activity-913", "l")}
                    data-native-key="field-activity-913"
                  >
                    <span
                      className={ui.className("field-activity-914", "sw idle")}
                      data-native-key="field-activity-914"
                    ></span>
                    {ui.text("field-activity-915", "Late today")}
                  </div>
                  <div
                    className={ui.className("field-activity-916", "s")}
                    data-native-key="field-activity-916"
                  >
                    {ui.text("field-activity-917", "checked in after 09:30")}
                  </div>
                </button>
                <button
                  className={ui.className("field-activity-918", "kpi ")}
                  data-cfilter={"attn"}
                  type={"button"}
                  data-native-key="field-activity-918"
                  onClick={(event) => ui.activate("field-activity-918", event)}
                >
                  <div
                    className={ui.className("field-activity-919", "v")}
                    style={{ color: "var(--red)" }}
                    data-native-key="field-activity-919"
                  >
                    {ui.text("field-activity-920", "1")}
                  </div>
                  <div
                    className={ui.className("field-activity-921", "l")}
                    data-native-key="field-activity-921"
                  >
                    <span
                      className={ui.className("field-activity-922", "sw miss")}
                      data-native-key="field-activity-922"
                    ></span>
                    {ui.text("field-activity-923", "Not checked in")}
                  </div>
                  <div
                    className={ui.className("field-activity-924", "s")}
                    data-native-key="field-activity-924"
                  >
                    {ui.text("field-activity-925", "Amit Patil · due 09:30")}
                  </div>
                </button>
                <button
                  className={ui.className("field-activity-926", "kpi on")}
                  data-cfilter={"all"}
                  type={"button"}
                  data-native-key="field-activity-926"
                  onClick={(event) => ui.activate("field-activity-926", event)}
                >
                  <div
                    className={ui.className("field-activity-927", "v")}
                    style={{ color: "var(--grey)" }}
                    data-native-key="field-activity-927"
                  >
                    {ui.text("field-activity-928", "1")}
                  </div>
                  <div
                    className={ui.className("field-activity-929", "l")}
                    data-native-key="field-activity-929"
                  >
                    <span
                      className={ui.className("field-activity-930", "sw off")}
                      data-native-key="field-activity-930"
                    ></span>
                    {ui.text("field-activity-931", "On leave / absent")}
                  </div>
                  <div
                    className={ui.className("field-activity-932", "s")}
                    data-native-key="field-activity-932"
                  >
                    {ui.text("field-activity-933", "Naveen Kumar S · casual leave")}
                  </div>
                </button>
                <button
                  className={ui.className("field-activity-934", "kpi on")}
                  data-cfilter={"all"}
                  type={"button"}
                  data-native-key="field-activity-934"
                  onClick={(event) => ui.activate("field-activity-934", event)}
                >
                  <div
                    className={ui.className("field-activity-935", "v")}
                    style={{ color: "var(--charcoal)" }}
                    data-native-key="field-activity-935"
                  >
                    {ui.text("field-activity-936", "0")}
                  </div>
                  <div
                    className={ui.className("field-activity-937", "l")}
                    data-native-key="field-activity-937"
                  >
                    {ui.text("field-activity-938", "Checked out")}
                  </div>
                  <div
                    className={ui.className("field-activity-939", "s")}
                    data-native-key="field-activity-939"
                  >
                    {ui.text("field-activity-940", "day not over yet")}
                  </div>
                </button>
              </section>
              {ui.text("field-activity-941", "\n        ")}
              <section
                className={ui.className("field-activity-942", "alerts")}
                id={"ciAlerts"}
                aria-label={"Attendance alerts"}
                data-native-key="field-activity-942"
              >
                <span
                  className={ui.className("field-activity-943", "ttl")}
                  data-native-key="field-activity-943"
                >
                  <svg
                    width={"16"}
                    height={"16"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="field-activity-944"
                  >
                    <path
                      d={
                        "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"
                      }
                      data-native-key="field-activity-945"
                    ></path>
                  </svg>
                  {ui.text("field-activity-946", "2 need attention")}
                </span>
                <span style={{ fontSize: "12.5px" }} data-native-key="field-activity-947">
                  {ui.text("field-activity-948", "Dhiraj checked in 22 min late (09:52)")}
                </span>
                <button
                  className={ui.className("field-activity-949", "ab")}
                  data-act={"late"}
                  type={"button"}
                  data-native-key="field-activity-949"
                  onClick={(event) => ui.activate("field-activity-949", event)}
                >
                  {ui.text("field-activity-950", "Ask for late reason")}
                </button>
                <span style={{ fontSize: "12.5px" }} data-native-key="field-activity-951">
                  {ui.text("field-activity-952", "· Amit Patil hasn't checked in (due 09:30)")}
                </span>
                <button
                  className={ui.className("field-activity-953", "ab")}
                  data-act={"remind"}
                  type={"button"}
                  data-native-key="field-activity-953"
                  onClick={(event) => ui.activate("field-activity-953", event)}
                >
                  {ui.text("field-activity-954", "Send WhatsApp reminder")}
                </button>
                <button
                  className={ui.className("field-activity-955", "ab")}
                  data-act={"absent"}
                  type={"button"}
                  data-native-key="field-activity-955"
                  onClick={(event) => ui.activate("field-activity-955", event)}
                >
                  {ui.text("field-activity-956", "Mark absent")}
                </button>
              </section>
              {ui.text("field-activity-957", "\n        ")}
              <div
                className={ui.className("field-activity-958", "filters")}
                style={{ justifyContent: "space-between" }}
                data-native-key="field-activity-958"
              >
                {ui.text("field-activity-959", "\n          ")}
                <div
                  className={ui.className("field-activity-960", "filters")}
                  id={"ciFilters"}
                  data-native-key="field-activity-960"
                >
                  <span
                    className={ui.className("field-activity-961", "eyebrow")}
                    style={{ marginRight: "4px" }}
                    data-native-key="field-activity-961"
                  >
                    {ui.text("field-activity-962", "Show")}
                  </span>
                  <button
                    className={ui.className("field-activity-963", "chip on")}
                    data-cfilter={"all"}
                    aria-pressed={"true"}
                    type={"button"}
                    data-native-key="field-activity-963"
                    onClick={(event) => ui.activate("field-activity-963", event)}
                  >
                    {ui.text("field-activity-964", "Everyone ")}
                    <span
                      className={ui.className("field-activity-965", "cnt")}
                      data-native-key="field-activity-965"
                    >
                      {ui.text("field-activity-966", "12")}
                    </span>
                  </button>
                  <button
                    className={ui.className("field-activity-967", "chip ")}
                    data-cfilter={"office"}
                    aria-pressed={"false"}
                    type={"button"}
                    data-native-key="field-activity-967"
                    onClick={(event) => ui.activate("field-activity-967", event)}
                  >
                    {ui.text("field-activity-968", "Office ")}
                    <span
                      className={ui.className("field-activity-969", "cnt")}
                      data-native-key="field-activity-969"
                    >
                      {ui.text("field-activity-970", "6")}
                    </span>
                  </button>
                  <button
                    className={ui.className("field-activity-971", "chip ")}
                    data-cfilter={"field"}
                    aria-pressed={"false"}
                    type={"button"}
                    data-native-key="field-activity-971"
                    onClick={(event) => ui.activate("field-activity-971", event)}
                  >
                    {ui.text("field-activity-972", "Field ")}
                    <span
                      className={ui.className("field-activity-973", "cnt")}
                      data-native-key="field-activity-973"
                    >
                      {ui.text("field-activity-974", "6")}
                    </span>
                  </button>
                  <button
                    className={ui.className("field-activity-975", "chip ")}
                    data-cfilter={"attn"}
                    aria-pressed={"false"}
                    type={"button"}
                    data-native-key="field-activity-975"
                    onClick={(event) => ui.activate("field-activity-975", event)}
                  >
                    {ui.text("field-activity-976", "Needs attention ")}
                    <span
                      className={ui.className("field-activity-977", "cnt")}
                      data-native-key="field-activity-977"
                    >
                      {ui.text("field-activity-978", "4")}
                    </span>
                  </button>
                </div>
                {ui.text("field-activity-979", "\n          ")}
                <DateTimeFilterInput
                  className={ui.className("field-activity-980", "input")}
                  id={"ciSearch"}
                  type={"search"}
                  placeholder={"Search name or role…"}
                  aria-label={"Search people"}
                  data-native-key="field-activity-980"
                  value={ui.value("field-activity-980", "")}
                  onChange={(event) => ui.change("field-activity-980", event.target.value, event)}
                />
                {ui.text("field-activity-981", "\n        ")}
              </div>
              {ui.text("field-activity-982", "\n        ")}
              <div className={ui.className("field-activity-983", "two")} data-native-key="field-activity-983">
                {ui.text("field-activity-984", "\n          ")}
                <section
                  className={ui.className("field-activity-985", "card v11box")}
                  aria-label={"Office attendance"}
                  data-native-key="field-activity-985"
                >
                  {ui.text("field-activity-986", "\n            ")}
                  <div
                    className={ui.className("field-activity-987", "cardhead v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="field-activity-987"
                  >
                    <h2
                      data-native-key="field-activity-988"
                      onClick={(event) => ui.fold("field-activity-988", event)}
                    >
                      {ui.text(
                        "field-activity-989",
                        "Clear Energy offices · Mansoorabad, Bengaluru, Bhubaneswar",
                      )}
                    </h2>
                    <span
                      className={ui.className("field-activity-990", "pill st-in")}
                      id={"ciOfficeTag"}
                      data-native-key="field-activity-990"
                    >
                      {ui.text("field-activity-991", "5 inside · 120 m radius")}
                    </span>
                    <button
                      type={"button"}
                      className={ui.className("field-activity-992", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="field-activity-992"
                      onClick={(event) => ui.activate("field-activity-992", event)}
                    ></button>
                  </div>
                  {ui.text("field-activity-993", "\n            ")}
                  <div id={"ciOffice"} data-native-key="field-activity-994">
                    <div
                      className={ui.className("field-activity-995", "crow ")}
                      data-native-key="field-activity-995"
                    >
                      <span
                        className={ui.className("field-activity-996", "av s st-in")}
                        data-native-key="field-activity-996"
                      >
                        {ui.text("field-activity-997", "RR")}
                      </span>
                      <div data-native-key="field-activity-998">
                        <b data-native-key="field-activity-999">
                          {ui.text("field-activity-1000", "Rajender Reddy")}
                        </b>
                        <small data-native-key="field-activity-1001">
                          {ui.text("field-activity-1002", "Founder & MD · Mansoorabad")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1003", "pill st-in")}
                        data-native-key="field-activity-1003"
                      >
                        {ui.text("field-activity-1004", "In office")}
                      </span>
                      <span
                        className={ui.className("field-activity-1005", "t")}
                        data-native-key="field-activity-1005"
                      >
                        {ui.text("field-activity-1006", "09:18")}
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1007", "crow ")}
                      data-native-key="field-activity-1007"
                    >
                      <span
                        className={ui.className("field-activity-1008", "av s st-in")}
                        data-native-key="field-activity-1008"
                      >
                        {ui.text("field-activity-1009", "SR")}
                      </span>
                      <div data-native-key="field-activity-1010">
                        <b data-native-key="field-activity-1011">
                          {ui.text("field-activity-1012", "Swapnil Rawal")}
                        </b>
                        <small data-native-key="field-activity-1013">
                          {ui.text("field-activity-1014", "Accounts · Mansoorabad")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1015", "pill st-in")}
                        data-native-key="field-activity-1015"
                      >
                        {ui.text("field-activity-1016", "In office")}
                      </span>
                      <span
                        className={ui.className("field-activity-1017", "t")}
                        data-native-key="field-activity-1017"
                      >
                        {ui.text("field-activity-1018", "08:52")}
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1019", "crow ")}
                      data-native-key="field-activity-1019"
                    >
                      <span
                        className={ui.className("field-activity-1020", "av s st-in")}
                        data-native-key="field-activity-1020"
                      >
                        {ui.text("field-activity-1021", "RT")}
                      </span>
                      <div data-native-key="field-activity-1022">
                        <b data-native-key="field-activity-1023">
                          {ui.text("field-activity-1024", "Ravi Teja")}
                        </b>
                        <small data-native-key="field-activity-1025">
                          {ui.text("field-activity-1026", "Sales · Bengaluru office")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1027", "pill st-in")}
                        data-native-key="field-activity-1027"
                      >
                        {ui.text("field-activity-1028", "In office")}
                      </span>
                      <span
                        className={ui.className("field-activity-1029", "t")}
                        data-native-key="field-activity-1029"
                      >
                        {ui.text("field-activity-1030", "09:22")}
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1031", "crow ")}
                      data-native-key="field-activity-1031"
                    >
                      <span
                        className={ui.className("field-activity-1032", "av s st-in")}
                        data-native-key="field-activity-1032"
                      >
                        {ui.text("field-activity-1033", "BN")}
                      </span>
                      <div data-native-key="field-activity-1034">
                        <b data-native-key="field-activity-1035">
                          {ui.text("field-activity-1036", "Bijay Nayak")}
                        </b>
                        <small data-native-key="field-activity-1037">
                          {ui.text("field-activity-1038", "Sales · Bhubaneswar office")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1039", "pill st-in")}
                        data-native-key="field-activity-1039"
                      >
                        {ui.text("field-activity-1040", "In office")}
                      </span>
                      <span
                        className={ui.className("field-activity-1041", "t")}
                        data-native-key="field-activity-1041"
                      >
                        {ui.text("field-activity-1042", "08:58")}
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1043", "crow hl")}
                      data-native-key="field-activity-1043"
                    >
                      <span
                        className={ui.className("field-activity-1044", "av s st-late")}
                        data-native-key="field-activity-1044"
                      >
                        {ui.text("field-activity-1045", "D")}
                      </span>
                      <div data-native-key="field-activity-1046">
                        <b data-native-key="field-activity-1047">
                          {ui.text("field-activity-1048", "Dhiraj")}
                        </b>
                        <small data-native-key="field-activity-1049">
                          {ui.text("field-activity-1050", "Sales Manager · Industrial · 22 min late")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1051", "pill st-late")}
                        data-native-key="field-activity-1051"
                      >
                        {ui.text("field-activity-1052", "Late")}
                      </span>
                      <span
                        className={ui.className("field-activity-1053", "t")}
                        data-native-key="field-activity-1053"
                      >
                        {ui.text("field-activity-1054", "09:52")}
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1055", "crow ")}
                      data-native-key="field-activity-1055"
                    >
                      <span
                        className={ui.className("field-activity-1056", "av s st-leave")}
                        data-native-key="field-activity-1056"
                      >
                        {ui.text("field-activity-1057", "NK")}
                      </span>
                      <div data-native-key="field-activity-1058">
                        <b data-native-key="field-activity-1059">
                          {ui.text("field-activity-1060", "Naveen Kumar S")}
                        </b>
                        <small data-native-key="field-activity-1061">
                          {ui.text("field-activity-1062", "Head of Operations · Casual leave · 3 – 4 Dec")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1063", "pill st-leave")}
                        data-native-key="field-activity-1063"
                      >
                        {ui.text("field-activity-1064", "On leave")}
                      </span>
                      <span
                        className={ui.className("field-activity-1065", "t")}
                        data-native-key="field-activity-1065"
                      >
                        {ui.text("field-activity-1066", "—")}
                      </span>
                    </div>
                  </div>
                  {ui.text("field-activity-1067", "\n          ")}
                </section>
                {ui.text("field-activity-1068", "\n          ")}
                <section
                  className={ui.className("field-activity-1069", "card v11box")}
                  aria-label={"Field staff"}
                  data-native-key="field-activity-1069"
                >
                  {ui.text("field-activity-1070", "\n            ")}
                  <div
                    className={ui.className("field-activity-1071", "cardhead v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="field-activity-1071"
                  >
                    <h2
                      data-native-key="field-activity-1072"
                      onClick={(event) => ui.fold("field-activity-1072", event)}
                    >
                      {ui.text("field-activity-1073", "Field staff · live")}
                    </h2>
                    <span
                      className={ui.className("field-activity-1074", "livechip")}
                      style={{ padding: "3px 9px", fontSize: "11px" }}
                      data-native-key="field-activity-1074"
                    >
                      <span
                        className={ui.className("field-activity-1075", "livedot")}
                        data-native-key="field-activity-1075"
                      ></span>
                      {ui.text("field-activity-1076", "tracked while on duty")}
                    </span>
                    <button
                      type={"button"}
                      className={ui.className("field-activity-1077", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="field-activity-1077"
                      onClick={(event) => ui.activate("field-activity-1077", event)}
                    ></button>
                  </div>
                  {ui.text("field-activity-1078", "\n            ")}
                  <div id={"ciField"} data-native-key="field-activity-1079">
                    <div
                      className={ui.className("field-activity-1080", "crow f ")}
                      data-native-key="field-activity-1080"
                    >
                      <span
                        className={ui.className("field-activity-1081", "av s st-visit")}
                        data-native-key="field-activity-1081"
                      >
                        {ui.text("field-activity-1082", "RK")}
                      </span>
                      <div data-native-key="field-activity-1083">
                        <b data-native-key="field-activity-1084">
                          {ui.text("field-activity-1085", "Ravi Kumar")}
                        </b>
                        <small data-native-key="field-activity-1086">
                          {ui.text(
                            "field-activity-1087",
                            "Vasavi Ladies Hostel · Kothapet · Since 12:41 · 34 min on site",
                          )}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1088", "pill st-visit")}
                        data-native-key="field-activity-1088"
                      >
                        {ui.text("field-activity-1089", "On a visit")}
                      </span>
                      <span
                        className={ui.className("field-activity-1090", "t")}
                        data-native-key="field-activity-1090"
                      >
                        {ui.text("field-activity-1091", "08:47")}
                      </span>
                      <span
                        className={ui.className("field-activity-1092", "acts")}
                        data-native-key="field-activity-1092"
                      >
                        <button
                          className={ui.className("field-activity-1093", "btn sm")}
                          data-id={"ravi"}
                          data-view={"live"}
                          type={"button"}
                          data-native-key="field-activity-1093"
                          onClick={(event) => ui.activate("field-activity-1093", event)}
                        >
                          {ui.text("field-activity-1094", "Map")}
                        </button>
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1095", "crow f ")}
                      data-native-key="field-activity-1095"
                    >
                      <span
                        className={ui.className("field-activity-1096", "av s st-travel")}
                        data-native-key="field-activity-1096"
                      >
                        {ui.text("field-activity-1097", "A")}
                      </span>
                      <div data-native-key="field-activity-1098">
                        <b data-native-key="field-activity-1099">
                          {ui.text("field-activity-1100", "Akshay")}
                        </b>
                        <small data-native-key="field-activity-1101">
                          {ui.text(
                            "field-activity-1102",
                            "On NH 65 towards Hayathnagar · Moving · 34 km/h · 24 min",
                          )}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1103", "pill st-travel")}
                        data-native-key="field-activity-1103"
                      >
                        {ui.text("field-activity-1104", "Travelling")}
                      </span>
                      <span
                        className={ui.className("field-activity-1105", "t")}
                        data-native-key="field-activity-1105"
                      >
                        {ui.text("field-activity-1106", "08:56")}
                      </span>
                      <span
                        className={ui.className("field-activity-1107", "acts")}
                        data-native-key="field-activity-1107"
                      >
                        <button
                          className={ui.className("field-activity-1108", "btn sm")}
                          data-id={"anil"}
                          data-view={"live"}
                          type={"button"}
                          data-native-key="field-activity-1108"
                          onClick={(event) => ui.activate("field-activity-1108", event)}
                        >
                          {ui.text("field-activity-1109", "Map")}
                        </button>
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1110", "crow f ")}
                      data-native-key="field-activity-1110"
                    >
                      <span
                        className={ui.className("field-activity-1111", "av s st-visit")}
                        data-native-key="field-activity-1111"
                      >
                        {ui.text("field-activity-1112", "SV")}
                      </span>
                      <div data-native-key="field-activity-1113">
                        <b data-native-key="field-activity-1114">
                          {ui.text("field-activity-1115", "Sneha Verma")}
                        </b>
                        <small data-native-key="field-activity-1116">
                          {ui.text(
                            "field-activity-1117",
                            "Khadyam Tiffins · Uppal · Since 13:02 · 13 min on site",
                          )}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1118", "pill st-visit")}
                        data-native-key="field-activity-1118"
                      >
                        {ui.text("field-activity-1119", "On a visit")}
                      </span>
                      <span
                        className={ui.className("field-activity-1120", "t")}
                        data-native-key="field-activity-1120"
                      >
                        {ui.text("field-activity-1121", "09:05")}
                      </span>
                      <span
                        className={ui.className("field-activity-1122", "acts")}
                        data-native-key="field-activity-1122"
                      >
                        <button
                          className={ui.className("field-activity-1123", "btn sm")}
                          data-id={"priya"}
                          data-view={"live"}
                          type={"button"}
                          data-native-key="field-activity-1123"
                          onClick={(event) => ui.activate("field-activity-1123", event)}
                        >
                          {ui.text("field-activity-1124", "Map")}
                        </button>
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1125", "crow f ")}
                      data-native-key="field-activity-1125"
                    >
                      <span
                        className={ui.className("field-activity-1126", "av s st-idle")}
                        data-native-key="field-activity-1126"
                      >
                        {ui.text("field-activity-1127", "A")}
                      </span>
                      <div data-native-key="field-activity-1128">
                        <b data-native-key="field-activity-1129">{ui.text("field-activity-1130", "Anil")}</b>
                        <small data-native-key="field-activity-1131">
                          {ui.text(
                            "field-activity-1132",
                            "B.N. Reddy Nagar · no customer nearby · Stopped for 22 min",
                          )}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1133", "pill st-idle")}
                        data-native-key="field-activity-1133"
                      >
                        {ui.text("field-activity-1134", "Unplanned stop")}
                      </span>
                      <span
                        className={ui.className("field-activity-1135", "t")}
                        data-native-key="field-activity-1135"
                      >
                        {ui.text("field-activity-1136", "07:55")}
                      </span>
                      <span
                        className={ui.className("field-activity-1137", "acts")}
                        data-native-key="field-activity-1137"
                      >
                        <button
                          className={ui.className("field-activity-1138", "btn sm")}
                          data-id={"kiran"}
                          data-view={"live"}
                          type={"button"}
                          data-native-key="field-activity-1138"
                          onClick={(event) => ui.activate("field-activity-1138", event)}
                        >
                          {ui.text("field-activity-1139", "Map")}
                        </button>
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1140", "crow f ")}
                      data-native-key="field-activity-1140"
                    >
                      <span
                        className={ui.className("field-activity-1141", "av s st-off")}
                        data-native-key="field-activity-1141"
                      >
                        {ui.text("field-activity-1142", "P")}
                      </span>
                      <div data-native-key="field-activity-1143">
                        <b data-native-key="field-activity-1144">{ui.text("field-activity-1145", "Priya")}</b>
                        <small data-native-key="field-activity-1146">
                          {ui.text(
                            "field-activity-1147",
                            "Last seen near Saroornagar · No location since 11:48 · 1 h 27 m",
                          )}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1148", "pill st-off")}
                        data-native-key="field-activity-1148"
                      >
                        {ui.text("field-activity-1149", "No signal")}
                      </span>
                      <span
                        className={ui.className("field-activity-1150", "t")}
                        data-native-key="field-activity-1150"
                      >
                        {ui.text("field-activity-1151", "09:30")}
                      </span>
                      <span
                        className={ui.className("field-activity-1152", "acts")}
                        data-native-key="field-activity-1152"
                      >
                        <button
                          className={ui.className("field-activity-1153", "btn sm")}
                          data-id={"suresh"}
                          data-view={"live"}
                          type={"button"}
                          data-native-key="field-activity-1153"
                          onClick={(event) => ui.activate("field-activity-1153", event)}
                        >
                          {ui.text("field-activity-1154", "Map")}
                        </button>
                      </span>
                    </div>
                    <div
                      className={ui.className("field-activity-1155", "crow f hl")}
                      data-native-key="field-activity-1155"
                    >
                      <span
                        className={ui.className("field-activity-1156", "av s st-miss")}
                        data-native-key="field-activity-1156"
                      >
                        {ui.text("field-activity-1157", "AP")}
                      </span>
                      <div data-native-key="field-activity-1158">
                        <b data-native-key="field-activity-1159">
                          {ui.text("field-activity-1160", "Amit Patil")}
                        </b>
                        <small data-native-key="field-activity-1161">
                          {ui.text("field-activity-1162", "Not checked in · due 09:30 · No Start my day yet")}
                        </small>
                      </div>
                      <span
                        className={ui.className("field-activity-1163", "pill st-miss")}
                        data-native-key="field-activity-1163"
                      >
                        {ui.text("field-activity-1164", "Not checked in")}
                      </span>
                      <span
                        className={ui.className("field-activity-1165", "t")}
                        data-native-key="field-activity-1165"
                      >
                        {ui.text("field-activity-1166", "—")}
                      </span>
                      <span
                        className={ui.className("field-activity-1167", "acts")}
                        data-native-key="field-activity-1167"
                      >
                        <button
                          className={ui.className("field-activity-1168", "btn sm")}
                          data-act={"remind"}
                          type={"button"}
                          data-native-key="field-activity-1168"
                          onClick={(event) => ui.activate("field-activity-1168", event)}
                        >
                          {ui.text("field-activity-1169", "Remind")}
                        </button>
                        <button
                          className={ui.className("field-activity-1170", "btn sm warn")}
                          data-act={"absent"}
                          type={"button"}
                          data-native-key="field-activity-1170"
                          onClick={(event) => ui.activate("field-activity-1170", event)}
                        >
                          {ui.text("field-activity-1171", "Absent")}
                        </button>
                      </span>
                    </div>
                  </div>
                  {ui.text("field-activity-1172", "\n          ")}
                </section>
                {ui.text("field-activity-1173", "\n        ")}
              </div>
              {ui.text("field-activity-1174", "\n        ")}
              <section
                className={ui.className("field-activity-1175", "rules")}
                data-native-key="field-activity-1175"
              >
                <h2
                  style={{ fontSize: "14px", color: "var(--charcoal)" }}
                  data-native-key="field-activity-1176"
                  onClick={(event) => ui.fold("field-activity-1176", event)}
                >
                  {ui.text("field-activity-1177", "How check-in works")}
                </h2>
                {ui.text("field-activity-1178", "\n          ")}
                <div data-native-key="field-activity-1179">
                  <b style={{ color: "var(--primary)" }} data-native-key="field-activity-1180">
                    {ui.text("field-activity-1181", "Office staff:")}
                  </b>
                  {ui.text(
                    "field-activity-1182",
                    " check in from inside the office's 120 m radius. After 09:00 there is a 30-minute grace; later check-ins are marked late.",
                  )}
                </div>
                {ui.text("field-activity-1183", "\n          ")}
                <div data-native-key="field-activity-1184">
                  <b style={{ color: "var(--blue)" }} data-native-key="field-activity-1185">
                    {ui.text("field-activity-1186", "Field staff:")}
                  </b>
                  {ui.text(
                    "field-activity-1187",
                    " tap Start my day at the office or at the first customer. Grid shares their location until End my day; visits are logged at each customer.",
                  )}
                </div>
                {ui.text("field-activity-1188", "\n          ")}
                <div data-native-key="field-activity-1189">
                  <b style={{ color: "var(--red)" }} data-native-key="field-activity-1190">
                    {ui.text("field-activity-1191", "Not checked in:")}
                  </b>
                  {ui.text(
                    "field-activity-1192",
                    " flagged 30 minutes after the person's start time. Send a WhatsApp reminder or mark them absent for the day.",
                  )}
                </div>
                {ui.text("field-activity-1193", "\n        ")}
              </section>
              {ui.text("field-activity-1194", "\n      ")}
            </div>
            {ui.text("field-activity-1195", "\n    ")}
          </div>
          {ui.text("field-activity-1196", "\n\n    ")}
          {ui.text("field-activity-1198", "\n    ")}
          <div
            className={ui.className("field-activity-1199", "pane")}
            id={"p-report"}
            data-native-key="field-activity-1199"
          >
            {ui.text("field-activity-1200", "\n      ")}
            <header
              className={ui.className("field-activity-1201", "topbar")}
              data-native-key="field-activity-1201"
            >
              {ui.text("field-activity-1202", "\n        ")}
              <div data-native-key="field-activity-1203">
                {ui.text("field-activity-1204", "\n          ")}
                <div
                  className={ui.className("field-activity-1205", "crumb")}
                  data-native-key="field-activity-1205"
                >
                  {ui.text("field-activity-1206", "Workspace › ")}
                  <b data-native-key="field-activity-1207">
                    {ui.text("field-activity-1208", "Field Activity")}
                  </b>
                  {ui.text("field-activity-1209", " › Day report")}
                </div>
                {ui.text("field-activity-1210", "\n          ")}
                <div
                  className={ui.className("field-activity-1211", "hrow")}
                  data-native-key="field-activity-1211"
                >
                  <h1
                    className={ui.className("field-activity-1212", "h1")}
                    data-native-key="field-activity-1212"
                  >
                    {ui.heading("field-activity-1213", "Day report · ")}
                    <em id={"repTitle"} data-native-key="field-activity-1214">
                      {ui.text("field-activity-1215", "Thu 3 Dec")}
                    </em>
                  </h1>
                  <span
                    className={ui.className("field-activity-1216", "mk")}
                    data-native-key="field-activity-1216"
                  >
                    {ui.text("field-activity-1217", "9")}
                  </span>
                  <span
                    className={ui.className("field-activity-1218", "badge sample")}
                    id={"repBadge"}
                    data-native-key="field-activity-1218"
                  >
                    {ui.text("field-activity-1219", "Sample data · up to 1:15 PM")}
                  </span>
                </div>
                {ui.text("field-activity-1220", "\n        ")}
              </div>
              {ui.text("field-activity-1221", "\n        ")}
              <div
                className={ui.className("field-activity-1222", "seg")}
                role={"group"}
                aria-label={"Field Activity views"}
                data-native-key="field-activity-1222"
                onClick={(event) => ui.activate("field-activity-1222", event)}
              >
                <button
                  data-view={"live"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-1223"
                  onClick={(event) => ui.activate("field-activity-1223", event)}
                >
                  {ui.text("field-activity-1224", "Live map")}
                </button>
                <button
                  data-view={"checkins"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-1225"
                  onClick={(event) => ui.activate("field-activity-1225", event)}
                >
                  {ui.text("field-activity-1226", "Today's check-ins")}
                </button>
                <button
                  className={ui.className("field-activity-1227", "on")}
                  data-view={"report"}
                  aria-pressed={"true"}
                  type={"button"}
                  data-native-key="field-activity-1227"
                  onClick={(event) => ui.activate("field-activity-1227", event)}
                >
                  {ui.text("field-activity-1228", "Day report")}
                </button>
                <button
                  data-view={"perf"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-1229"
                  onClick={(event) => ui.activate("field-activity-1229", event)}
                >
                  {ui.text("field-activity-1230", "Daily performance")}
                </button>
              </div>
              <span
                className={ui.className("field-activity-1231", "mk")}
                data-native-key="field-activity-1231"
              >
                {ui.text("field-activity-1232", "1")}
              </span>
              {ui.text("field-activity-1233", "\n        ")}
              <div
                className={ui.className("field-activity-1234", "hright")}
                data-native-key="field-activity-1234"
              >
                {ui.text("field-activity-1235", "\n          ")}
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12px",
                    color: "var(--grey)",
                  }}
                  data-native-key="field-activity-1236"
                >
                  {ui.text("field-activity-1237", "Date ")}
                  <input
                    defaultTime={"00:00"}
                    id={"repDate"}
                    min={ui.fieldActivityDateLimits().min}
                    max={ui.fieldActivityDateLimits().max}
                    style={{
                      minHeight: "36px",
                      border: "1px solid var(--border)",
                      borderRadius: "9px",
                      padding: "0 10px",
                      font: "inherit",
                      background: "var(--cream)",
                    }}
                    data-native-key="field-activity-1238"
                    value={ui.value("field-activity-1238", "2026-12-03")}
                    onChange={(event) => ui.change("field-activity-1238", event.target.value, event)}
                  />
                </label>
                {ui.text("field-activity-1239", "\n          ")}
                <button
                  className={ui.className("field-activity-1240", "btn")}
                  data-act={"csv"}
                  type={"button"}
                  data-native-key="field-activity-1240"
                  onClick={(event) => ui.activate("field-activity-1240", event)}
                >
                  {ui.text("field-activity-1241", "Download Excel")}
                </button>
                {ui.text("field-activity-1242", "\n          ")}
                <button
                  className={ui.className("field-activity-1243", "btn primary")}
                  data-act={"pdf"}
                  type={"button"}
                  data-native-key="field-activity-1243"
                  onClick={(event) => ui.activate("field-activity-1243", event)}
                >
                  {ui.text("field-activity-1244", "Download PDF")}
                </button>
                <span
                  className={ui.className("field-activity-1245", "mk")}
                  data-native-key="field-activity-1245"
                >
                  {ui.text("field-activity-1246", "10")}
                </span>
                {ui.text("field-activity-1247", "\n        ")}
              </div>
              {ui.text("field-activity-1248", "\n      ")}
            </header>
            {ui.text("field-activity-1249", "\n      ")}
            <div
              className={ui.className("field-activity-1250", "content")}
              id={"repBody"}
              data-native-key="field-activity-1250"
            >
              {ui.text("field-activity-1251", "\n    ")}
              <section
                className={ui.className("field-activity-1252", "card v11box")}
                data-native-key="field-activity-1252"
              >
                <div
                  className={ui.className("field-activity-1253", "cardhead v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="field-activity-1253"
                >
                  <h2
                    data-native-key="field-activity-1254"
                    onClick={(event) => ui.fold("field-activity-1254", event)}
                  >
                    {ui.text("field-activity-1255", "Summary by person")}
                  </h2>
                  <span
                    style={{ fontSize: "11.5px", color: "var(--muted)" }}
                    data-native-key="field-activity-1256"
                  >
                    {ui.text(
                      "field-activity-1257",
                      "Travel time = moving between stops · Time at customers = inside a customer's 200 m radius",
                    )}
                  </span>
                  <button
                    type={"button"}
                    className={ui.className("field-activity-1258", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="field-activity-1258"
                    onClick={(event) => ui.activate("field-activity-1258", event)}
                  ></button>
                </div>
                {ui.text("field-activity-1259", "\n      ")}
                <div
                  className={ui.className("field-activity-1260", "scroll")}
                  data-native-key="field-activity-1260"
                >
                  <table style={{ minWidth: "940px" }} data-native-key="field-activity-1261">
                    <thead data-native-key="field-activity-1262">
                      <tr
                        data-native-key="field-activity-1263"
                        onClick={(event) => ui.activate("field-activity-1263", event)}
                      >
                        <th
                          data-native-key="field-activity-1264"
                          onClick={(event) => ui.activate("field-activity-1264", event)}
                        >
                          {ui.text("field-activity-1265", "Person")}
                        </th>
                        <th
                          data-native-key="field-activity-1266"
                          onClick={(event) => ui.activate("field-activity-1266", event)}
                        >
                          {ui.text("field-activity-1267", "Checked in")}
                        </th>
                        <th
                          data-native-key="field-activity-1268"
                          onClick={(event) => ui.activate("field-activity-1268", event)}
                        >
                          {ui.text("field-activity-1269", "Checked out")}
                        </th>
                        <th
                          className={ui.className("field-activity-1270", "r")}
                          data-native-key="field-activity-1270"
                          onClick={(event) => ui.activate("field-activity-1270", event)}
                        >
                          {ui.text("field-activity-1271", "Distance")}
                        </th>
                        <th
                          className={ui.className("field-activity-1272", "r")}
                          data-native-key="field-activity-1272"
                          onClick={(event) => ui.activate("field-activity-1272", event)}
                        >
                          {ui.text("field-activity-1273", "Travel time")}
                        </th>
                        <th
                          className={ui.className("field-activity-1274", "r")}
                          data-native-key="field-activity-1274"
                          onClick={(event) => ui.activate("field-activity-1274", event)}
                        >
                          {ui.text("field-activity-1275", "Time at customers")}
                        </th>
                        <th
                          className={ui.className("field-activity-1276", "r")}
                          data-native-key="field-activity-1276"
                          onClick={(event) => ui.activate("field-activity-1276", event)}
                        >
                          {ui.text("field-activity-1277", "Stops / no signal")}
                        </th>
                        <th
                          className={ui.className("field-activity-1278", "r")}
                          data-native-key="field-activity-1278"
                          onClick={(event) => ui.activate("field-activity-1278", event)}
                        >
                          {ui.text("field-activity-1279", "Visits")}
                        </th>
                        <th
                          data-native-key="field-activity-1280"
                          onClick={(event) => ui.activate("field-activity-1280", event)}
                        >
                          {ui.text("field-activity-1281", "Now")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="field-activity-1283">
                      {ui.rows(
                        "field-activity-1283",
                        <>
                          {ui.visible("field-activity-1284") && (
                            <tr
                              data-native-key="field-activity-1284"
                              onClick={(event) => ui.activate("field-activity-1284", event)}
                            >
                              <th
                                scope={"row"}
                                style={{ fontWeight: "600" }}
                                data-native-key="field-activity-1285"
                                onClick={(event) => ui.activate("field-activity-1285", event)}
                              >
                                <a
                                  href={"#"}
                                  data-id={"ravi"}
                                  data-view={"live"}
                                  style={{ color: "inherit" }}
                                  data-native-key="field-activity-1286"
                                  onClick={(event) => ui.activate("field-activity-1286", event)}
                                >
                                  {ui.text("field-activity-1287", "Ravi Kumar")}
                                </a>
                                {ui.text("field-activity-1288", " ")}
                                <span
                                  style={{ fontWeight: "400", color: "var(--muted)" }}
                                  data-native-key="field-activity-1289"
                                >
                                  {ui.text("field-activity-1290", "· Field Sales Engineer")}
                                </span>
                              </th>
                              <td data-native-key="field-activity-1291">
                                {ui.text("field-activity-1292", "08:47")}
                              </td>
                              <td data-native-key="field-activity-1293">
                                {ui.text("field-activity-1294", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1295", "r")}
                                data-native-key="field-activity-1295"
                              >
                                {ui.text("field-activity-1296", "21.4 km")}
                              </td>
                              <td
                                className={ui.className("field-activity-1297", "r")}
                                data-native-key="field-activity-1297"
                              >
                                {ui.text("field-activity-1298", "1 h 40 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1299", "r")}
                                data-native-key="field-activity-1299"
                              >
                                {ui.text("field-activity-1300", "2 h 21 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1301", "r")}
                                style={{ color: "var(--muted)" }}
                                data-native-key="field-activity-1301"
                              >
                                {ui.text("field-activity-1302", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1303", "r")}
                                data-native-key="field-activity-1303"
                              >
                                {ui.text("field-activity-1304", "3 of 5")}
                              </td>
                              <td data-native-key="field-activity-1305">
                                <span
                                  className={ui.className("field-activity-1306", "pill st-visit")}
                                  data-native-key="field-activity-1306"
                                >
                                  {ui.text("field-activity-1307", "On a visit")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1308") && (
                            <tr
                              data-native-key="field-activity-1308"
                              onClick={(event) => ui.activate("field-activity-1308", event)}
                            >
                              <th
                                scope={"row"}
                                style={{ fontWeight: "600" }}
                                data-native-key="field-activity-1309"
                                onClick={(event) => ui.activate("field-activity-1309", event)}
                              >
                                <a
                                  href={"#"}
                                  data-id={"anil"}
                                  data-view={"live"}
                                  style={{ color: "inherit" }}
                                  data-native-key="field-activity-1310"
                                  onClick={(event) => ui.activate("field-activity-1310", event)}
                                >
                                  {ui.text("field-activity-1311", "Akshay")}
                                </a>
                                {ui.text("field-activity-1312", " ")}
                                <span
                                  style={{ fontWeight: "400", color: "var(--muted)" }}
                                  data-native-key="field-activity-1313"
                                >
                                  {ui.text("field-activity-1314", "· Field Sales Engineer")}
                                </span>
                              </th>
                              <td data-native-key="field-activity-1315">
                                {ui.text("field-activity-1316", "08:56")}
                              </td>
                              <td data-native-key="field-activity-1317">
                                {ui.text("field-activity-1318", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1319", "r")}
                                data-native-key="field-activity-1319"
                              >
                                {ui.text("field-activity-1320", "28.9 km")}
                              </td>
                              <td
                                className={ui.className("field-activity-1321", "r")}
                                data-native-key="field-activity-1321"
                              >
                                {ui.text("field-activity-1322", "1 h 27 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1323", "r")}
                                data-native-key="field-activity-1323"
                              >
                                {ui.text("field-activity-1324", "2 h 21 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1325", "r")}
                                style={{ color: "var(--muted)" }}
                                data-native-key="field-activity-1325"
                              >
                                {ui.text("field-activity-1326", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1327", "r")}
                                data-native-key="field-activity-1327"
                              >
                                {ui.text("field-activity-1328", "2 of 4")}
                              </td>
                              <td data-native-key="field-activity-1329">
                                <span
                                  className={ui.className("field-activity-1330", "pill st-travel")}
                                  data-native-key="field-activity-1330"
                                >
                                  {ui.text("field-activity-1331", "Travelling")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1332") && (
                            <tr
                              data-native-key="field-activity-1332"
                              onClick={(event) => ui.activate("field-activity-1332", event)}
                            >
                              <th
                                scope={"row"}
                                style={{ fontWeight: "600" }}
                                data-native-key="field-activity-1333"
                                onClick={(event) => ui.activate("field-activity-1333", event)}
                              >
                                <a
                                  href={"#"}
                                  data-id={"priya"}
                                  data-view={"live"}
                                  style={{ color: "inherit" }}
                                  data-native-key="field-activity-1334"
                                  onClick={(event) => ui.activate("field-activity-1334", event)}
                                >
                                  {ui.text("field-activity-1335", "Sneha Verma")}
                                </a>
                                {ui.text("field-activity-1336", " ")}
                                <span
                                  style={{ fontWeight: "400", color: "var(--muted)" }}
                                  data-native-key="field-activity-1337"
                                >
                                  {ui.text("field-activity-1338", "· Field Sales Engineer")}
                                </span>
                              </th>
                              <td data-native-key="field-activity-1339">
                                {ui.text("field-activity-1340", "09:05")}
                              </td>
                              <td data-native-key="field-activity-1341">
                                {ui.text("field-activity-1342", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1343", "r")}
                                data-native-key="field-activity-1343"
                              >
                                {ui.text("field-activity-1344", "15.4 km")}
                              </td>
                              <td
                                className={ui.className("field-activity-1345", "r")}
                                data-native-key="field-activity-1345"
                              >
                                {ui.text("field-activity-1346", "1 h 09 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1347", "r")}
                                data-native-key="field-activity-1347"
                              >
                                {ui.text("field-activity-1348", "2 h 45 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1349", "r")}
                                style={{ color: "var(--amber)" }}
                                data-native-key="field-activity-1349"
                              >
                                {ui.text("field-activity-1350", "14 min")}
                              </td>
                              <td
                                className={ui.className("field-activity-1351", "r")}
                                data-native-key="field-activity-1351"
                              >
                                {ui.text("field-activity-1352", "3 of 4")}
                              </td>
                              <td data-native-key="field-activity-1353">
                                <span
                                  className={ui.className("field-activity-1354", "pill st-visit")}
                                  data-native-key="field-activity-1354"
                                >
                                  {ui.text("field-activity-1355", "On a visit")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1356") && (
                            <tr
                              data-native-key="field-activity-1356"
                              onClick={(event) => ui.activate("field-activity-1356", event)}
                            >
                              <th
                                scope={"row"}
                                style={{ fontWeight: "600" }}
                                data-native-key="field-activity-1357"
                                onClick={(event) => ui.activate("field-activity-1357", event)}
                              >
                                <a
                                  href={"#"}
                                  data-id={"kiran"}
                                  data-view={"live"}
                                  style={{ color: "inherit" }}
                                  data-native-key="field-activity-1358"
                                  onClick={(event) => ui.activate("field-activity-1358", event)}
                                >
                                  {ui.text("field-activity-1359", "Anil")}
                                </a>
                                {ui.text("field-activity-1360", " ")}
                                <span
                                  style={{ fontWeight: "400", color: "var(--muted)" }}
                                  data-native-key="field-activity-1361"
                                >
                                  {ui.text("field-activity-1362", "· Site Engineer")}
                                </span>
                              </th>
                              <td data-native-key="field-activity-1363">
                                {ui.text("field-activity-1364", "07:55")}
                              </td>
                              <td data-native-key="field-activity-1365">
                                {ui.text("field-activity-1366", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1367", "r")}
                                data-native-key="field-activity-1367"
                              >
                                {ui.text("field-activity-1368", "18.3 km")}
                              </td>
                              <td
                                className={ui.className("field-activity-1369", "r")}
                                data-native-key="field-activity-1369"
                              >
                                {ui.text("field-activity-1370", "1 h 11 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1371", "r")}
                                data-native-key="field-activity-1371"
                              >
                                {ui.text("field-activity-1372", "2 h 50 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1373", "r")}
                                style={{ color: "var(--amber)" }}
                                data-native-key="field-activity-1373"
                              >
                                {ui.text("field-activity-1374", "22 min")}
                              </td>
                              <td
                                className={ui.className("field-activity-1375", "r")}
                                data-native-key="field-activity-1375"
                              >
                                {ui.text("field-activity-1376", "1 of 2")}
                              </td>
                              <td data-native-key="field-activity-1377">
                                <span
                                  className={ui.className("field-activity-1378", "pill st-idle")}
                                  data-native-key="field-activity-1378"
                                >
                                  {ui.text("field-activity-1379", "Unplanned stop")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1380") && (
                            <tr
                              data-native-key="field-activity-1380"
                              onClick={(event) => ui.activate("field-activity-1380", event)}
                            >
                              <th
                                scope={"row"}
                                style={{ fontWeight: "600" }}
                                data-native-key="field-activity-1381"
                                onClick={(event) => ui.activate("field-activity-1381", event)}
                              >
                                <a
                                  href={"#"}
                                  data-id={"suresh"}
                                  data-view={"live"}
                                  style={{ color: "inherit" }}
                                  data-native-key="field-activity-1382"
                                  onClick={(event) => ui.activate("field-activity-1382", event)}
                                >
                                  {ui.text("field-activity-1383", "Priya")}
                                </a>
                                {ui.text("field-activity-1384", " ")}
                                <span
                                  style={{ fontWeight: "400", color: "var(--muted)" }}
                                  data-native-key="field-activity-1385"
                                >
                                  {ui.text("field-activity-1386", "· Sales Manager · Commercial")}
                                </span>
                              </th>
                              <td data-native-key="field-activity-1387">
                                {ui.text("field-activity-1388", "09:30")}
                              </td>
                              <td data-native-key="field-activity-1389">
                                {ui.text("field-activity-1390", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1391", "r")}
                                data-native-key="field-activity-1391"
                              >
                                {ui.text("field-activity-1392", "10.6 km")}
                              </td>
                              <td
                                className={ui.className("field-activity-1393", "r")}
                                data-native-key="field-activity-1393"
                              >
                                {ui.text("field-activity-1394", "1 h 01 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1395", "r")}
                                data-native-key="field-activity-1395"
                              >
                                {ui.text("field-activity-1396", "1 h 15 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1397", "r")}
                                style={{ color: "var(--amber)" }}
                                data-native-key="field-activity-1397"
                              >
                                {ui.text("field-activity-1398", "1 h 27 m no signal")}
                              </td>
                              <td
                                className={ui.className("field-activity-1399", "r")}
                                data-native-key="field-activity-1399"
                              >
                                {ui.text("field-activity-1400", "1 of 4")}
                              </td>
                              <td data-native-key="field-activity-1401">
                                <span
                                  className={ui.className("field-activity-1402", "pill st-off")}
                                  data-native-key="field-activity-1402"
                                >
                                  {ui.text("field-activity-1403", "No signal")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1404") && (
                            <tr
                              data-native-key="field-activity-1404"
                              onClick={(event) => ui.activate("field-activity-1404", event)}
                            >
                              <th
                                scope={"row"}
                                style={{ fontWeight: "600" }}
                                data-native-key="field-activity-1405"
                                onClick={(event) => ui.activate("field-activity-1405", event)}
                              >
                                <a
                                  href={"#"}
                                  data-view={"checkins"}
                                  style={{ color: "inherit" }}
                                  data-native-key="field-activity-1406"
                                  onClick={(event) => ui.activate("field-activity-1406", event)}
                                >
                                  {ui.text("field-activity-1407", "Amit Patil")}
                                </a>
                                {ui.text("field-activity-1408", " ")}
                                <span
                                  style={{ fontWeight: "400", color: "var(--muted)" }}
                                  data-native-key="field-activity-1409"
                                >
                                  {ui.text("field-activity-1410", "· Field Sales Engineer · Maharashtra")}
                                </span>
                              </th>
                              <td data-native-key="field-activity-1411">
                                {ui.text("field-activity-1412", "—")}
                              </td>
                              <td data-native-key="field-activity-1413">
                                {ui.text("field-activity-1414", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1415", "r")}
                                data-native-key="field-activity-1415"
                              >
                                {ui.text("field-activity-1416", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1417", "r")}
                                data-native-key="field-activity-1417"
                              >
                                {ui.text("field-activity-1418", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1419", "r")}
                                data-native-key="field-activity-1419"
                              >
                                {ui.text("field-activity-1420", "—")}
                              </td>
                              <td
                                className={ui.className("field-activity-1421", "r")}
                                style={{ color: "var(--amber)" }}
                                data-native-key="field-activity-1421"
                              >
                                {ui.text("field-activity-1422", "not checked in")}
                              </td>
                              <td
                                className={ui.className("field-activity-1423", "r")}
                                data-native-key="field-activity-1423"
                              >
                                {ui.text("field-activity-1424", "—")}
                              </td>
                              <td data-native-key="field-activity-1425">
                                <span
                                  className={ui.className("field-activity-1426", "pill st-miss")}
                                  data-native-key="field-activity-1426"
                                >
                                  {ui.text("field-activity-1427", "Not checked in")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1428") && (
                            <tr
                              className={ui.className("field-activity-1428", "total")}
                              data-native-key="field-activity-1428"
                              onClick={(event) => ui.activate("field-activity-1428", event)}
                            >
                              <th
                                scope={"row"}
                                data-native-key="field-activity-1429"
                                onClick={(event) => ui.activate("field-activity-1429", event)}
                              >
                                {ui.text("field-activity-1430", "Team total")}
                              </th>
                              <td
                                style={{ color: "var(--muted)", fontWeight: "500" }}
                                data-native-key="field-activity-1431"
                              >
                                {ui.text("field-activity-1432", "5 of 6 on duty")}
                              </td>
                              <td data-native-key="field-activity-1433"></td>
                              <td
                                className={ui.className("field-activity-1434", "r")}
                                data-native-key="field-activity-1434"
                              >
                                {ui.text("field-activity-1435", "94.6 km")}
                              </td>
                              <td
                                className={ui.className("field-activity-1436", "r")}
                                data-native-key="field-activity-1436"
                              >
                                {ui.text("field-activity-1437", "6 h 28 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1438", "r")}
                                data-native-key="field-activity-1438"
                              >
                                {ui.text("field-activity-1439", "11 h 32 m")}
                              </td>
                              <td
                                className={ui.className("field-activity-1440", "r")}
                                data-native-key="field-activity-1440"
                              >
                                {ui.text("field-activity-1441", "4 flags")}
                              </td>
                              <td
                                className={ui.className("field-activity-1442", "r")}
                                data-native-key="field-activity-1442"
                              >
                                {ui.text("field-activity-1443", "10 of 19")}
                              </td>
                              <td data-native-key="field-activity-1444"></td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
              {ui.text("field-activity-1445", "\n    ")}
              <div
                className={ui.className("field-activity-1446", "split")}
                data-native-key="field-activity-1446"
              >
                {ui.text("field-activity-1447", "\n      ")}
                <section
                  className={ui.className("field-activity-1448", "card v11box")}
                  style={{ flex: "999 1 640px", minWidth: "0" }}
                  data-native-key="field-activity-1448"
                >
                  <div
                    className={ui.className("field-activity-1449", "cardhead v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="field-activity-1449"
                  >
                    <h2
                      data-native-key="field-activity-1450"
                      onClick={(event) => ui.fold("field-activity-1450", event)}
                    >
                      {ui.text("field-activity-1451", "Visit log · every customer stop")}
                    </h2>
                    <span
                      style={{ fontSize: "11.5px", color: "var(--muted)" }}
                      data-native-key="field-activity-1452"
                    >
                      {ui.text("field-activity-1453", "10 visits · sorted by arrival")}
                    </span>
                    <button
                      type={"button"}
                      className={ui.className("field-activity-1454", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="field-activity-1454"
                      onClick={(event) => ui.activate("field-activity-1454", event)}
                    ></button>
                  </div>
                  {ui.text("field-activity-1455", "\n        ")}
                  <div
                    className={ui.className("field-activity-1456", "scroll")}
                    data-native-key="field-activity-1456"
                  >
                    <table style={{ minWidth: "760px" }} data-native-key="field-activity-1457">
                      <thead data-native-key="field-activity-1458">
                        <tr
                          data-native-key="field-activity-1459"
                          onClick={(event) => ui.activate("field-activity-1459", event)}
                        >
                          <th
                            data-native-key="field-activity-1460"
                            onClick={(event) => ui.activate("field-activity-1460", event)}
                          >
                            {ui.text("field-activity-1461", "Person")}
                          </th>
                          <th
                            data-native-key="field-activity-1462"
                            onClick={(event) => ui.activate("field-activity-1462", event)}
                          >
                            {ui.text("field-activity-1463", "Customer")}
                          </th>
                          <th
                            data-native-key="field-activity-1464"
                            onClick={(event) => ui.activate("field-activity-1464", event)}
                          >
                            {ui.text("field-activity-1465", "Arrived")}
                          </th>
                          <th
                            data-native-key="field-activity-1466"
                            onClick={(event) => ui.activate("field-activity-1466", event)}
                          >
                            {ui.text("field-activity-1467", "Left")}
                          </th>
                          <th
                            className={ui.className("field-activity-1468", "r")}
                            data-native-key="field-activity-1468"
                            onClick={(event) => ui.activate("field-activity-1468", event)}
                          >
                            {ui.text("field-activity-1469", "Time on site")}
                          </th>
                          <th
                            className={ui.className("field-activity-1470", "r")}
                            data-native-key="field-activity-1470"
                            onClick={(event) => ui.activate("field-activity-1470", event)}
                          >
                            {ui.text("field-activity-1471", "Travel to get there")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="field-activity-1472">
                        {ui.rows(
                          "field-activity-1472",
                          <>
                            {ui.visible("field-activity-1473") && (
                              <tr
                                className={ui.className("field-activity-1473", "")}
                                data-native-key="field-activity-1473"
                                onClick={(event) => ui.activate("field-activity-1473", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1474">
                                  {ui.text("field-activity-1475", "Anil")}
                                </td>
                                <td data-native-key="field-activity-1476">
                                  {ui.text("field-activity-1477", "Krupa Tiffin Centre · Hayathnagar")}
                                </td>
                                <td data-native-key="field-activity-1478">
                                  {ui.text("field-activity-1479", "09:20")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1480">
                                  {ui.text("field-activity-1481", "12:10")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1482", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1482"
                                >
                                  {ui.text("field-activity-1483", "2 h 50 m")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1484", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1484"
                                >
                                  {ui.text("field-activity-1485", "28 min · 7.5 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1486") && (
                              <tr
                                className={ui.className("field-activity-1486", "")}
                                data-native-key="field-activity-1486"
                                onClick={(event) => ui.activate("field-activity-1486", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1487">
                                  {ui.text("field-activity-1488", "Ravi Kumar")}
                                </td>
                                <td data-native-key="field-activity-1489">
                                  {ui.text("field-activity-1490", "Nilachal Bakery · Vanasthalipuram")}
                                </td>
                                <td data-native-key="field-activity-1491">
                                  {ui.text("field-activity-1492", "09:38")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1493">
                                  {ui.text("field-activity-1494", "10:21")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1495", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1495"
                                >
                                  {ui.text("field-activity-1496", "43 min")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1497", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1497"
                                >
                                  {ui.text("field-activity-1498", "24 min · 6.2 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1499") && (
                              <tr
                                className={ui.className("field-activity-1499", "")}
                                data-native-key="field-activity-1499"
                                onClick={(event) => ui.activate("field-activity-1499", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1500">
                                  {ui.text("field-activity-1501", "Sneha Verma")}
                                </td>
                                <td data-native-key="field-activity-1502">
                                  {ui.text("field-activity-1503", "Sangam Dhaba · Nagole")}
                                </td>
                                <td data-native-key="field-activity-1504">
                                  {ui.text("field-activity-1505", "09:40")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1506">
                                  {ui.text("field-activity-1507", "10:32")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1508", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1508"
                                >
                                  {ui.text("field-activity-1509", "52 min")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1510", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1510"
                                >
                                  {ui.text("field-activity-1511", "33 min · 9.1 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1512") && (
                              <tr
                                className={ui.className("field-activity-1512", "")}
                                data-native-key="field-activity-1512"
                                onClick={(event) => ui.activate("field-activity-1512", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1513">
                                  {ui.text("field-activity-1514", "Akshay")}
                                </td>
                                <td data-native-key="field-activity-1515">
                                  {ui.text("field-activity-1516", "Sagar Biryani House · Dilsukhnagar")}
                                </td>
                                <td data-native-key="field-activity-1517">
                                  {ui.text("field-activity-1518", "09:52")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1519">
                                  {ui.text("field-activity-1520", "10:40")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1521", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1521"
                                >
                                  {ui.text("field-activity-1522", "48 min")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1523", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1523"
                                >
                                  {ui.text("field-activity-1524", "25 min · 7.8 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1525") && (
                              <tr
                                className={ui.className("field-activity-1525", "")}
                                data-native-key="field-activity-1525"
                                onClick={(event) => ui.activate("field-activity-1525", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1526">
                                  {ui.text("field-activity-1527", "Priya")}
                                </td>
                                <td data-native-key="field-activity-1528">
                                  {ui.text("field-activity-1529", "Karachi Bakery · Saroornagar")}
                                </td>
                                <td data-native-key="field-activity-1530">
                                  {ui.text("field-activity-1531", "10:05")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1532">
                                  {ui.text("field-activity-1533", "11:20")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1534", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1534"
                                >
                                  {ui.text("field-activity-1535", "1 h 15 m")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1536", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1536"
                                >
                                  {ui.text("field-activity-1537", "33 min · 8.0 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1538") && (
                              <tr
                                className={ui.className("field-activity-1538", "")}
                                data-native-key="field-activity-1538"
                                onClick={(event) => ui.activate("field-activity-1538", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1539">
                                  {ui.text("field-activity-1540", "Sneha Verma")}
                                </td>
                                <td data-native-key="field-activity-1541">
                                  {ui.text("field-activity-1542", "Deccan Alloys · Cherlapally")}
                                </td>
                                <td data-native-key="field-activity-1543">
                                  {ui.text("field-activity-1544", "10:51")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1545">
                                  {ui.text("field-activity-1546", "12:31")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1547", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1547"
                                >
                                  {ui.text("field-activity-1548", "1 h 40 m")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1549", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1549"
                                >
                                  {ui.text("field-activity-1550", "19 min · 4.2 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1551") && (
                              <tr
                                className={ui.className("field-activity-1551", "")}
                                data-native-key="field-activity-1551"
                                onClick={(event) => ui.activate("field-activity-1551", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1552">
                                  {ui.text("field-activity-1553", "Ravi Kumar")}
                                </td>
                                <td data-native-key="field-activity-1554">
                                  {ui.text("field-activity-1555", "City Care Clinic · Nagole")}
                                </td>
                                <td data-native-key="field-activity-1556">
                                  {ui.text("field-activity-1557", "10:58")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1558">
                                  {ui.text("field-activity-1559", "12:02")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1560", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1560"
                                >
                                  {ui.text("field-activity-1561", "1 h 04 m")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1562", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1562"
                                >
                                  {ui.text("field-activity-1563", "37 min · 8.9 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1564") && (
                              <tr
                                className={ui.className("field-activity-1564", "")}
                                data-native-key="field-activity-1564"
                                onClick={(event) => ui.activate("field-activity-1564", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1565">
                                  {ui.text("field-activity-1566", "Akshay")}
                                </td>
                                <td data-native-key="field-activity-1567">
                                  {ui.text("field-activity-1568", "Hotel Krishna Residency · Saroornagar")}
                                </td>
                                <td data-native-key="field-activity-1569">
                                  {ui.text("field-activity-1570", "11:18")}
                                </td>
                                <td style={{}} data-native-key="field-activity-1571">
                                  {ui.text("field-activity-1572", "12:51")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1573", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1573"
                                >
                                  {ui.text("field-activity-1574", "1 h 33 m")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1575", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1575"
                                >
                                  {ui.text("field-activity-1576", "38 min · 9.6 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1577") && (
                              <tr
                                className={ui.className("field-activity-1577", "live")}
                                data-native-key="field-activity-1577"
                                onClick={(event) => ui.activate("field-activity-1577", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1578">
                                  {ui.text("field-activity-1579", "Ravi Kumar")}
                                </td>
                                <td data-native-key="field-activity-1580">
                                  {ui.text("field-activity-1581", "Vasavi Ladies Hostel · Kothapet")}
                                </td>
                                <td data-native-key="field-activity-1582">
                                  {ui.text("field-activity-1583", "12:41")}
                                </td>
                                <td
                                  style={{ color: "var(--primary)", fontWeight: "600" }}
                                  data-native-key="field-activity-1584"
                                >
                                  {ui.text("field-activity-1585", "on site")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1586", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1586"
                                >
                                  {ui.text("field-activity-1587", "34 min · live")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1588", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1588"
                                >
                                  {ui.text("field-activity-1589", "39 min · 6.3 km")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("field-activity-1590") && (
                              <tr
                                className={ui.className("field-activity-1590", "live")}
                                data-native-key="field-activity-1590"
                                onClick={(event) => ui.activate("field-activity-1590", event)}
                              >
                                <td style={{ fontWeight: "600" }} data-native-key="field-activity-1591">
                                  {ui.text("field-activity-1592", "Sneha Verma")}
                                </td>
                                <td data-native-key="field-activity-1593">
                                  {ui.text("field-activity-1594", "Khadyam Tiffins · Uppal")}
                                </td>
                                <td data-native-key="field-activity-1595">
                                  {ui.text("field-activity-1596", "13:02")}
                                </td>
                                <td
                                  style={{ color: "var(--primary)", fontWeight: "600" }}
                                  data-native-key="field-activity-1597"
                                >
                                  {ui.text("field-activity-1598", "on site")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1599", "r")}
                                  style={{ fontWeight: "600", color: "var(--primary)" }}
                                  data-native-key="field-activity-1599"
                                >
                                  {ui.text("field-activity-1600", "13 min · live")}
                                </td>
                                <td
                                  className={ui.className("field-activity-1601", "r")}
                                  style={{ color: "var(--blue)" }}
                                  data-native-key="field-activity-1601"
                                >
                                  {ui.text("field-activity-1602", "17 min · 2.1 km + 14 m stop")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
                {ui.text("field-activity-1603", "\n      ")}
                <div
                  style={{
                    flex: "1 1 300px",
                    minWidth: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                  data-native-key="field-activity-1604"
                >
                  {ui.text("field-activity-1605", "\n        ")}
                  <section
                    className={ui.className("field-activity-1606", "flags")}
                    data-native-key="field-activity-1606"
                  >
                    <h2
                      style={{ fontSize: "14px", color: "var(--amber)", marginBottom: "10px" }}
                      data-native-key="field-activity-1607"
                      onClick={(event) => ui.fold("field-activity-1607", event)}
                    >
                      {ui.text("field-activity-1608", "Flags to check · 4")}
                    </h2>
                    <div
                      style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                      data-native-key="field-activity-1609"
                    >
                      <div
                        className={ui.className("field-activity-1610", "flag")}
                        data-native-key="field-activity-1610"
                      >
                        <b data-native-key="field-activity-1611">
                          {ui.text("field-activity-1612", "Sneha Verma")}
                        </b>
                        {ui.text("field-activity-1613", " · unplanned stop ")}
                        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-1614">
                          {ui.text("field-activity-1615", "from 12:48 · 14 min")}
                        </span>
                        <div
                          className={ui.className("field-activity-1616", "s")}
                          data-native-key="field-activity-1616"
                        >
                          {ui.text("field-activity-1617", "No customer within 200 m · 12:48 – 13:02")}
                        </div>
                        <a
                          href={"#"}
                          data-id={"priya"}
                          data-view={"live"}
                          style={{ fontSize: "12px", fontWeight: "600" }}
                          data-native-key="field-activity-1618"
                          onClick={(event) => ui.activate("field-activity-1618", event)}
                        >
                          {ui.text("field-activity-1619", "See on map →")}
                        </a>
                      </div>
                      <div
                        className={ui.className("field-activity-1620", "flag")}
                        data-native-key="field-activity-1620"
                      >
                        <b data-native-key="field-activity-1621">{ui.text("field-activity-1622", "Anil")}</b>
                        {ui.text("field-activity-1623", " · unplanned stop ")}
                        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-1624">
                          {ui.text("field-activity-1625", "from 12:53 · 22 min · live")}
                        </span>
                        <div
                          className={ui.className("field-activity-1626", "s")}
                          data-native-key="field-activity-1626"
                        >
                          {ui.text("field-activity-1627", "No customer within 200 m · still stopped")}
                        </div>
                        <a
                          href={"#"}
                          data-id={"kiran"}
                          data-view={"live"}
                          style={{ fontSize: "12px", fontWeight: "600" }}
                          data-native-key="field-activity-1628"
                          onClick={(event) => ui.activate("field-activity-1628", event)}
                        >
                          {ui.text("field-activity-1629", "See on map →")}
                        </a>
                      </div>
                      <div
                        className={ui.className("field-activity-1630", "flag")}
                        data-native-key="field-activity-1630"
                      >
                        <b data-native-key="field-activity-1631">{ui.text("field-activity-1632", "Priya")}</b>
                        {ui.text("field-activity-1633", " · no signal ")}
                        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-1634">
                          {ui.text("field-activity-1635", "from 11:48 · 1 h 27 m")}
                        </span>
                        <div
                          className={ui.className("field-activity-1636", "s")}
                          data-native-key="field-activity-1636"
                        >
                          {ui.text(
                            "field-activity-1637",
                            "Phone stopped sending location · last point near Saroornagar",
                          )}
                        </div>
                        <a
                          href={"#"}
                          data-id={"suresh"}
                          data-view={"live"}
                          style={{ fontSize: "12px", fontWeight: "600" }}
                          data-native-key="field-activity-1638"
                          onClick={(event) => ui.activate("field-activity-1638", event)}
                        >
                          {ui.text("field-activity-1639", "See on map →")}
                        </a>
                      </div>
                      <div
                        className={ui.className("field-activity-1640", "flag")}
                        data-native-key="field-activity-1640"
                      >
                        <b data-native-key="field-activity-1641">
                          {ui.text("field-activity-1642", "Amit Patil")}
                        </b>
                        {ui.text("field-activity-1643", " · not checked in ")}
                        <span style={{ color: "var(--muted)" }} data-native-key="field-activity-1644">
                          {ui.text("field-activity-1645", "from 09:30 · 3 h 45 m")}
                        </span>
                        <div
                          className={ui.className("field-activity-1646", "s")}
                          data-native-key="field-activity-1646"
                        >
                          {ui.text("field-activity-1647", "Not checked in · was due at 09:30")}
                        </div>
                        <a
                          href={"#"}
                          data-view={"checkins"}
                          style={{ fontSize: "12px", fontWeight: "600" }}
                          data-native-key="field-activity-1648"
                          onClick={(event) => ui.activate("field-activity-1648", event)}
                        >
                          {ui.text("field-activity-1649", "Open check-ins →")}
                        </a>
                      </div>
                    </div>
                  </section>
                  {ui.text("field-activity-1650", "\n        ")}
                  <section
                    className={ui.className("field-activity-1651", "rules")}
                    data-native-key="field-activity-1651"
                  >
                    <h2
                      style={{ fontSize: "14px", color: "var(--charcoal)" }}
                      data-native-key="field-activity-1652"
                      onClick={(event) => ui.fold("field-activity-1652", event)}
                    >
                      {ui.text("field-activity-1653", "How the times are worked out")}
                    </h2>
                    {ui.text("field-activity-1654", "\n          ")}
                    <div data-native-key="field-activity-1655">
                      <b style={{ color: "var(--primary)" }} data-native-key="field-activity-1656">
                        {ui.text("field-activity-1657", "Time on site:")}
                      </b>
                      {ui.text(
                        "field-activity-1658",
                        " from entering a customer's 200 m radius (or tapping Check in) to leaving it (or tapping Check out).",
                      )}
                    </div>
                    {ui.text("field-activity-1659", "\n          ")}
                    <div data-native-key="field-activity-1660">
                      <b style={{ color: "var(--blue)" }} data-native-key="field-activity-1661">
                        {ui.text("field-activity-1662", "Travel time:")}
                      </b>
                      {ui.text(
                        "field-activity-1663",
                        " from leaving one stop to arriving at the next, with distance measured along the GPS trail.",
                      )}
                    </div>
                    {ui.text("field-activity-1664", "\n          ")}
                    <div data-native-key="field-activity-1665">
                      <b style={{ color: "var(--amber)" }} data-native-key="field-activity-1666">
                        {ui.text("field-activity-1667", "Unplanned stop:")}
                      </b>
                      {ui.text(
                        "field-activity-1668",
                        " stayed in one place for 10 minutes or more with no customer within 200 m.",
                      )}
                    </div>
                    {ui.text("field-activity-1669", "\n          ")}
                    <div data-native-key="field-activity-1670">
                      <b style={{ color: "var(--grey)" }} data-native-key="field-activity-1671">
                        {ui.text("field-activity-1672", "No signal:")}
                      </b>
                      {ui.text(
                        "field-activity-1673",
                        " no location from the phone for 15 minutes while on duty.",
                      )}
                    </div>
                    {ui.text("field-activity-1674", "\n        ")}
                  </section>
                  {ui.text("field-activity-1675", "\n      ")}
                </div>
                {ui.text("field-activity-1676", "\n    ")}
              </div>
            </div>
            {ui.text("field-activity-1677", "\n    ")}
          </div>
          <div
            className={ui.className("field-activity-1678", "pane")}
            id={"p-perf"}
            data-native-key="field-activity-1678"
          >
            <header
              className={ui.className("field-activity-1679", "topbar")}
              data-native-key="field-activity-1679"
            >
              <div data-native-key="field-activity-1680">
                <div
                  className={ui.className("field-activity-1681", "crumb")}
                  data-native-key="field-activity-1681"
                >
                  {ui.text("field-activity-1682", "Workspace › ")}
                  <b data-native-key="field-activity-1683">
                    {ui.text("field-activity-1684", "Field Activity")}
                  </b>
                  {ui.text("field-activity-1685", " › Daily performance")}
                </div>
                <div
                  className={ui.className("field-activity-1686", "hrow")}
                  data-native-key="field-activity-1686"
                >
                  <h1
                    className={ui.className("field-activity-1687", "h1")}
                    data-native-key="field-activity-1687"
                  >
                    {ui.heading("field-activity-1688", "Daily ")}
                    <em data-native-key="field-activity-1689">
                      {ui.text("field-activity-1690", "performance")}
                    </em>
                    {ui.heading("field-activity-1691", " · ")}
                    <span id={"pfTitle"} data-native-key="field-activity-1692">
                      {ui.text("field-activity-1693", "Thu 3 Dec")}
                    </span>
                  </h1>
                  <span
                    className={ui.className("field-activity-1694", "badge sample")}
                    id={"pfBadge"}
                    data-native-key="field-activity-1694"
                  >
                    {ui.text("field-activity-1695", "Sample data · up to 1:15 PM")}
                  </span>
                </div>
              </div>
              <div
                className={ui.className("field-activity-1696", "seg")}
                role={"group"}
                aria-label={"Field Activity views"}
                data-native-key="field-activity-1696"
                onClick={(event) => ui.activate("field-activity-1696", event)}
              >
                <button
                  data-view={"live"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-1697"
                  onClick={(event) => ui.activate("field-activity-1697", event)}
                >
                  {ui.text("field-activity-1698", "Live map")}
                </button>
                <button
                  data-view={"checkins"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-1699"
                  onClick={(event) => ui.activate("field-activity-1699", event)}
                >
                  {ui.text("field-activity-1700", "Today's check-ins")}
                </button>
                <button
                  data-view={"report"}
                  aria-pressed={"false"}
                  type={"button"}
                  data-native-key="field-activity-1701"
                  onClick={(event) => ui.activate("field-activity-1701", event)}
                >
                  {ui.text("field-activity-1702", "Day report")}
                </button>
                <button
                  data-view={"perf"}
                  aria-pressed={"true"}
                  className={ui.className("field-activity-1703", "on")}
                  type={"button"}
                  data-native-key="field-activity-1703"
                  onClick={(event) => ui.activate("field-activity-1703", event)}
                >
                  {ui.text("field-activity-1704", "Daily performance")}
                </button>
              </div>
              {ui.text("field-activity-1705", "\n    ")}
              <div
                className={ui.className("field-activity-1706", "hright")}
                data-native-key="field-activity-1706"
              >
                <button
                  className={ui.className("field-activity-1707", "btn")}
                  data-pfdl={"xls"}
                  type={"button"}
                  data-native-key="field-activity-1707"
                  onClick={(event) => ui.activate("field-activity-1707", event)}
                >
                  {ui.text("field-activity-1708", "Download Excel")}
                </button>
                <button
                  className={ui.className("field-activity-1709", "btn")}
                  data-pfdl={"pdf"}
                  type={"button"}
                  data-native-key="field-activity-1709"
                  onClick={(event) => ui.activate("field-activity-1709", event)}
                >
                  {ui.text("field-activity-1710", "Download PDF")}
                </button>
              </div>
            </header>
            {ui.text("field-activity-1711", "\n    ")}
            <div
              className={ui.className("field-activity-1712", "content")}
              data-native-key="field-activity-1712"
            >
              {ui.text("field-activity-1713", "\n      ")}
              <div
                className={ui.className("field-activity-1714", "pfbar")}
                data-native-key="field-activity-1714"
              >
                {ui.text("field-activity-1715", "\n        ")}
                <div
                  className={ui.className("field-activity-1716", "pfpre")}
                  id={"pfPre"}
                  role={"group"}
                  aria-label={"Dates"}
                  data-native-key="field-activity-1716"
                  onClick={(event) => ui.activate("field-activity-1716", event)}
                >
                  <button
                    data-pre={"today"}
                    className={ui.className("field-activity-1717", "on")}
                    type={"button"}
                    data-native-key="field-activity-1717"
                    onClick={(event) => ui.activate("field-activity-1717", event)}
                  >
                    {ui.text("field-activity-1718", "Today")}
                  </button>
                  <button
                    data-pre={"yday"}
                    type={"button"}
                    data-native-key="field-activity-1719"
                    onClick={(event) => ui.activate("field-activity-1719", event)}
                  >
                    {ui.text("field-activity-1720", "Yesterday")}
                  </button>
                  <button
                    data-pre={"date"}
                    type={"button"}
                    data-native-key="field-activity-1721"
                    onClick={(event) => ui.activate("field-activity-1721", event)}
                  >
                    {ui.text("field-activity-1722", "Pick a date")}
                  </button>
                  <button
                    data-pre={"week"}
                    type={"button"}
                    data-native-key="field-activity-1723"
                    onClick={(event) => ui.activate("field-activity-1723", event)}
                  >
                    {ui.text("field-activity-1724", "This week")}
                  </button>
                  <button
                    data-pre={"7d"}
                    type={"button"}
                    data-native-key="field-activity-1725"
                    onClick={(event) => ui.activate("field-activity-1725", event)}
                  >
                    {ui.text("field-activity-1726", "Last 7 days")}
                  </button>
                  <button
                    data-pre={"range"}
                    type={"button"}
                    data-native-key="field-activity-1727"
                    onClick={(event) => ui.activate("field-activity-1727", event)}
                  >
                    {ui.text("field-activity-1728", "Date range")}
                  </button>
                </div>
                {ui.text("field-activity-1729", "\n        ")}
                <label
                  className={ui.className("field-activity-1730", "pff")}
                  id={"pfDay"}
                  data-native-key="field-activity-1730"
                >
                  {ui.text("field-activity-1731", "Date ")}
                  <DateTimeFilterInput
                    defaultTime={"23:59"}
                    id={"pfDate"}
                    min={ui.fieldActivityDateLimits().min}
                    max={ui.fieldActivityDateLimits().max}
                    data-native-key="field-activity-1732"
                    value={ui.value("field-activity-1732", "")}
                    onChange={(event) => ui.change("field-activity-1732", event.target.value, event)}
                  />
                </label>
                {ui.text("field-activity-1733", "\n        ")}
                <span
                  className={ui.className("field-activity-1734", "pff")}
                  id={"pfRange"}
                  hidden={true}
                  data-native-key="field-activity-1734"
                >
                  <label data-native-key="field-activity-1735">
                    {ui.text("field-activity-1736", "From ")}
                    <DateTimeFilterInput
                      defaultTime={"00:00"}
                      id={"pfFrom"}
                      min={ui.fieldActivityDateLimits().min}
                      max={ui.fieldActivityDateLimits().max}
                      data-native-key="field-activity-1737"
                      value={ui.value("field-activity-1737", "")}
                      onChange={(event) => ui.change("field-activity-1737", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="field-activity-1738">
                    {ui.text("field-activity-1739", "To ")}
                    <DateTimeFilterInput
                      defaultTime={"23:59"}
                      id={"pfTo"}
                      min={ui.fieldActivityDateLimits().min}
                      max={ui.fieldActivityDateLimits().max}
                      data-native-key="field-activity-1740"
                      value={ui.value("field-activity-1740", "")}
                      onChange={(event) => ui.change("field-activity-1740", event.target.value, event)}
                    />
                  </label>
                </span>
                {ui.text("field-activity-1741", "\n        ")}
                <span
                  className={ui.className("field-activity-1742", "pfgrow")}
                  data-native-key="field-activity-1742"
                ></span>
                {ui.text("field-activity-1743", "\n        ")}
                <label
                  className={ui.className("field-activity-1744", "pff")}
                  data-native-key="field-activity-1744"
                >
                  {ui.text("field-activity-1745", "Viewing as ")}
                  <select
                    id={"pfAs"}
                    data-native-key="field-activity-1746"
                    value={ui.value("field-activity-1746", "admin")}
                    onChange={(event) => ui.change("field-activity-1746", event.target.value, event)}
                  >
                    <option data-native-key="field-activity-1747">
                      {ui.text("field-activity-1748", "Admin · Rajender Reddy")}
                    </option>
                    <option data-native-key="field-activity-1749">
                      {ui.text("field-activity-1750", "Manager · Dhiraj")}
                    </option>
                    <option data-native-key="field-activity-1751">
                      {ui.text("field-activity-1752", "Member · Sneha Verma")}
                    </option>
                  </select>
                </label>
                {ui.text("field-activity-1753", "\n      ")}
              </div>
              {ui.text("field-activity-1754", "\n      ")}
              <div
                className={ui.className("field-activity-1755", "pfbar")}
                data-native-key="field-activity-1755"
              >
                {ui.text("field-activity-1756", "\n        ")}
                <input
                  className={ui.className("field-activity-1757", "input")}
                  id={"pfQ"}
                  type={"search"}
                  placeholder={"Search a name…"}
                  aria-label={"Search people"}
                  style={{ minWidth: "200px" }}
                  data-native-key="field-activity-1757"
                  value={ui.value("field-activity-1757", "")}
                  onChange={(event) => ui.change("field-activity-1757", event.target.value, event)}
                />
                {ui.text("field-activity-1758", "\n        ")}
                <label
                  className={ui.className("field-activity-1759", "pff")}
                  data-native-key="field-activity-1759"
                >
                  {ui.text("field-activity-1760", "Office ")}
                  <select
                    id={"pfOffice"}
                    data-native-key="field-activity-1761"
                    value={ui.value("field-activity-1761", "")}
                    onChange={(event) => ui.change("field-activity-1761", event.target.value, event)}
                  >
                    <option data-native-key="field-activity-1762">
                      {ui.text("field-activity-1763", "All offices")}
                    </option>
                    <option data-native-key="field-activity-1764">
                      {ui.text("field-activity-1765", "Mansoorabad")}
                    </option>
                    <option data-native-key="field-activity-1766">
                      {ui.text("field-activity-1767", "Pashamylaram site")}
                    </option>
                    <option data-native-key="field-activity-1768">
                      {ui.text("field-activity-1769", "Nashik")}
                    </option>
                  </select>
                </label>
                {ui.text("field-activity-1770", "\n        ")}
                <label
                  className={ui.className("field-activity-1771", "pff")}
                  data-native-key="field-activity-1771"
                >
                  {ui.text("field-activity-1772", "Manager ")}
                  <select
                    id={"pfMgr"}
                    data-native-key="field-activity-1773"
                    value={ui.value("field-activity-1773", "")}
                    onChange={(event) => ui.change("field-activity-1773", event.target.value, event)}
                  >
                    <option data-native-key="field-activity-1774" value="">
                      {ui.text("field-activity-1775", "All managers")}
                    </option>
                    <option data-native-key="field-activity-1776" value={ui.fieldActivityManagerValue(0)}>
                      {ui.text("field-activity-1777", "Dhiraj")}
                    </option>
                    <option data-native-key="field-activity-1778" value={ui.fieldActivityManagerValue(1)}>
                      {ui.text("field-activity-1779", "Priya")}
                    </option>
                    <option data-native-key="field-activity-1780" value={ui.fieldActivityManagerValue(2)}>
                      {ui.text("field-activity-1781", "Rajender Reddy")}
                    </option>
                  </select>
                </label>
                {ui.text("field-activity-1782", "\n        ")}
                <label
                  className={ui.className("field-activity-1783", "pff")}
                  data-native-key="field-activity-1783"
                >
                  {ui.text("field-activity-1784", "Show ")}
                  <select
                    id={"pfSt"}
                    data-native-key="field-activity-1785"
                    value={ui.value("field-activity-1785", "")}
                    onChange={(event) => ui.change("field-activity-1785", event.target.value, event)}
                  >
                    <option data-native-key="field-activity-1786">
                      {ui.text("field-activity-1787", "Everyone")}
                    </option>
                    <option data-native-key="field-activity-1788">
                      {ui.text("field-activity-1789", "Checked in")}
                    </option>
                    <option data-native-key="field-activity-1790">
                      {ui.text("field-activity-1791", "Needs attention")}
                    </option>
                    <option data-native-key="field-activity-1792">
                      {ui.text("field-activity-1793", "Not in / on leave")}
                    </option>
                  </select>
                </label>
                {ui.text("field-activity-1794", "\n        ")}
                <span
                  className={ui.className("field-activity-1795", "pfgrow")}
                  data-native-key="field-activity-1795"
                ></span>
                <span
                  className={ui.className("field-activity-1796", "pfmut")}
                  id={"pfScope"}
                  data-native-key="field-activity-1796"
                >
                  {ui.text("field-activity-1797", "Admin sees everyone")}
                </span>
                <span
                  className={ui.className("field-activity-1798", "pfmut")}
                  id={"pfCount"}
                  data-native-key="field-activity-1798"
                >
                  {ui.text("field-activity-1799", "6 of 6 people")}
                </span>
                {ui.text("field-activity-1800", "\n      ")}
              </div>
              {ui.text("field-activity-1801", "\n      ")}
              <section
                className={ui.className("field-activity-1802", "pfstrip")}
                id={"pfStrip"}
                aria-label={"Team summary"}
                data-native-key="field-activity-1802"
              >
                <button
                  className={ui.className("field-activity-1803", "pfk")}
                  data-pfs={"present"}
                  type={"button"}
                  data-native-key="field-activity-1803"
                  onClick={(event) => ui.activate("field-activity-1803", event)}
                >
                  <b data-native-key="field-activity-1804">
                    {ui.text("field-activity-1805", "5")}
                    <small data-native-key="field-activity-1806">
                      {ui.text("field-activity-1807", " of 6")}
                    </small>
                  </b>
                  <span data-native-key="field-activity-1808">
                    {ui.text("field-activity-1809", "Present")}
                  </span>
                  <small data-native-key="field-activity-1810">
                    {ui.text("field-activity-1811", "checked in today")}
                  </small>
                </button>
                <button
                  className={ui.className("field-activity-1812", "pfk warn")}
                  data-pfs={"flag"}
                  type={"button"}
                  data-native-key="field-activity-1812"
                  onClick={(event) => ui.activate("field-activity-1812", event)}
                >
                  <b data-native-key="field-activity-1813">{ui.text("field-activity-1814", "1")}</b>
                  <span data-native-key="field-activity-1815">{ui.text("field-activity-1816", "Late")}</span>
                  <small data-native-key="field-activity-1817">
                    {ui.text("field-activity-1818", "Priya")}
                  </small>
                </button>
                <button
                  className={ui.className("field-activity-1819", "pfk bad")}
                  data-pfs={"away"}
                  type={"button"}
                  data-native-key="field-activity-1819"
                  onClick={(event) => ui.activate("field-activity-1819", event)}
                >
                  <b data-native-key="field-activity-1820">{ui.text("field-activity-1821", "1")}</b>
                  <span data-native-key="field-activity-1822">
                    {ui.text("field-activity-1823", "Not checked in")}
                  </span>
                  <small data-native-key="field-activity-1824">
                    {ui.text("field-activity-1825", "Amit")}
                  </small>
                </button>
                <button
                  className={ui.className("field-activity-1826", "pfk")}
                  data-pfs={"away"}
                  type={"button"}
                  data-native-key="field-activity-1826"
                  onClick={(event) => ui.activate("field-activity-1826", event)}
                >
                  <b data-native-key="field-activity-1827">{ui.text("field-activity-1828", "0")}</b>
                  <span data-native-key="field-activity-1829">
                    {ui.text("field-activity-1830", "On leave")}
                  </span>
                  <small data-native-key="field-activity-1831">
                    {ui.text("field-activity-1832", "none")}
                  </small>
                </button>
                <button
                  className={ui.className("field-activity-1833", "pfk")}
                  type={"button"}
                  data-native-key="field-activity-1833"
                  onClick={(event) => ui.activate("field-activity-1833", event)}
                >
                  <b data-native-key="field-activity-1834">
                    {ui.text("field-activity-1835", "10")}
                    <small data-native-key="field-activity-1836">
                      {ui.text("field-activity-1837", " of 19")}
                    </small>
                  </b>
                  <span data-native-key="field-activity-1838">
                    {ui.text("field-activity-1839", "Visits done")}
                  </span>
                  <small data-native-key="field-activity-1840">
                    {ui.text("field-activity-1841", "planned for the day")}
                  </small>
                </button>
                <button
                  className={ui.className("field-activity-1842", "pfk")}
                  type={"button"}
                  data-native-key="field-activity-1842"
                  onClick={(event) => ui.activate("field-activity-1842", event)}
                >
                  <b data-native-key="field-activity-1843">
                    {ui.text("field-activity-1844", "94.6")}
                    <small data-native-key="field-activity-1845">
                      {ui.text("field-activity-1846", " km")}
                    </small>
                  </b>
                  <span data-native-key="field-activity-1847">
                    {ui.text("field-activity-1848", "Team distance")}
                  </span>
                </button>
                <button
                  className={ui.className("field-activity-1849", "pfk warn")}
                  data-pfs={"flag"}
                  type={"button"}
                  data-native-key="field-activity-1849"
                  onClick={(event) => ui.activate("field-activity-1849", event)}
                >
                  <b data-native-key="field-activity-1850">{ui.text("field-activity-1851", "5")}</b>
                  <span data-native-key="field-activity-1852">
                    {ui.text("field-activity-1853", "Follow-ups missed")}
                  </span>
                  <small data-native-key="field-activity-1854">
                    {ui.text("field-activity-1855", "overdue at day end")}
                  </small>
                </button>
                <button
                  className={ui.className("field-activity-1856", "pfk warn")}
                  data-pfs={"flag"}
                  type={"button"}
                  data-native-key="field-activity-1856"
                  onClick={(event) => ui.activate("field-activity-1856", event)}
                >
                  <b data-native-key="field-activity-1857">{ui.text("field-activity-1858", "1")}</b>
                  <span data-native-key="field-activity-1859">
                    {ui.text("field-activity-1860", "GPS gaps")}
                  </span>
                  <small data-native-key="field-activity-1861">
                    {ui.text("field-activity-1862", "Priya 1 h 27 m")}
                  </small>
                </button>
              </section>
              {ui.text("field-activity-1863", "\n      ")}
              <section
                className={ui.className("field-activity-1864", "card")}
                data-native-key="field-activity-1864"
              >
                <div
                  className={ui.className("field-activity-1865", "scroll")}
                  data-native-key="field-activity-1865"
                >
                  <table
                    className={ui.className("field-activity-1866", "pft")}
                    data-native-key="field-activity-1866"
                  >
                    <thead id={"pfHead"} data-native-key="field-activity-1867">
                      <tr
                        data-native-key="field-activity-1868"
                        onClick={(event) => ui.activate("field-activity-1868", event)}
                      >
                        <th
                          data-native-key="field-activity-1869"
                          onClick={(event) => ui.activate("field-activity-1869", event)}
                        >
                          {ui.text("field-activity-1870", "Person")}
                        </th>
                        <th
                          data-native-key="field-activity-1871"
                          onClick={(event) => ui.activate("field-activity-1871", event)}
                        >
                          {ui.text("field-activity-1872", "Check-in")}
                        </th>
                        <th
                          data-native-key="field-activity-1873"
                          onClick={(event) => ui.activate("field-activity-1873", event)}
                        >
                          {ui.text("field-activity-1874", "Check-out · hours")}
                        </th>
                        <th
                          data-native-key="field-activity-1875"
                          onClick={(event) => ui.activate("field-activity-1875", event)}
                        >
                          {ui.text("field-activity-1876", "Visits")}
                        </th>
                        <th
                          data-native-key="field-activity-1877"
                          onClick={(event) => ui.activate("field-activity-1877", event)}
                        >
                          {ui.text("field-activity-1878", "Leads · follow-ups")}
                        </th>
                        <th
                          data-native-key="field-activity-1879"
                          onClick={(event) => ui.activate("field-activity-1879", event)}
                        >
                          {ui.text("field-activity-1880", "Tasks")}
                        </th>
                        <th
                          data-native-key="field-activity-1881"
                          onClick={(event) => ui.activate("field-activity-1881", event)}
                        >
                          {ui.text("field-activity-1882", "Distance")}
                        </th>
                        <th
                          data-native-key="field-activity-1883"
                          onClick={(event) => ui.activate("field-activity-1883", event)}
                        >
                          {ui.text("field-activity-1884", "GPS · phone")}
                        </th>
                        <th
                          data-native-key="field-activity-1885"
                          onClick={(event) => ui.activate("field-activity-1885", event)}
                        >
                          {ui.text("field-activity-1886", "Status")}
                        </th>
                      </tr>
                    </thead>
                    <tbody id={"pfBody"} data-native-key="field-activity-1887">
                      {ui.rows(
                        "field-activity-1887",
                        <>
                          {ui.visible("field-activity-1888") && (
                            <tr
                              className={ui.className("field-activity-1888", "pfr")}
                              data-pid={"ravi"}
                              tabIndex={"0"}
                              aria-expanded={"false"}
                              data-native-key="field-activity-1888"
                              onClick={(event) => ui.activate("field-activity-1888", event)}
                            >
                              {ui.text("field-activity-1889", "\n      ")}
                              <th
                                scope={"row"}
                                data-native-key="field-activity-1890"
                                onClick={(event) => ui.activate("field-activity-1890", event)}
                              >
                                <div
                                  className={ui.className("field-activity-1891", "pfp")}
                                  data-native-key="field-activity-1891"
                                >
                                  <span
                                    className={ui.className("field-activity-1892", "pfav")}
                                    style={{ background: "#1B5E3F" }}
                                    data-native-key="field-activity-1892"
                                  >
                                    {ui.text("field-activity-1893", "RK")}
                                  </span>
                                  <div data-native-key="field-activity-1894">
                                    <b data-native-key="field-activity-1895">
                                      {ui.text("field-activity-1896", "Ravi Kumar")}
                                    </b>
                                    <small data-native-key="field-activity-1897">
                                      {ui.text("field-activity-1898", "Field Sales Engineer · Mansoorabad")}
                                    </small>
                                  </div>
                                </div>
                              </th>
                              {ui.text("field-activity-1899", "\n      ")}
                              <td data-native-key="field-activity-1900">
                                <b
                                  className={ui.className("field-activity-1901", "pfg")}
                                  data-native-key="field-activity-1901"
                                >
                                  {ui.text("field-activity-1902", "08:47")}
                                </b>
                                <span
                                  className={ui.className("field-activity-1903", "pftag ok")}
                                  data-native-key="field-activity-1903"
                                >
                                  {ui.text("field-activity-1904", "on time")}
                                </span>
                                <small data-native-key="field-activity-1905">
                                  {ui.text("field-activity-1906", "Office · due 09:00")}
                                </small>
                              </td>
                              {ui.text("field-activity-1907", "\n      ")}
                              <td data-native-key="field-activity-1908">
                                <span
                                  className={ui.className("field-activity-1909", "pfmut")}
                                  data-native-key="field-activity-1909"
                                >
                                  {ui.text("field-activity-1910", "on duty")}
                                </span>
                                <small data-native-key="field-activity-1911">
                                  {ui.text("field-activity-1912", "4 h 28 m so far")}
                                </small>
                              </td>
                              {ui.text("field-activity-1913", "\n      ")}
                              <td data-native-key="field-activity-1914">
                                <div
                                  className={ui.className("field-activity-1915", "pfvh")}
                                  data-native-key="field-activity-1915"
                                >
                                  <b data-native-key="field-activity-1916">
                                    {ui.text("field-activity-1917", "3 of 5")}
                                  </b>
                                  <span
                                    className={ui.className("field-activity-1918", "pfmut")}
                                    data-native-key="field-activity-1918"
                                  >
                                    {ui.text("field-activity-1919", "3 of 3 in 200 m")}
                                  </span>
                                </div>
                                <div
                                  className={ui.className("field-activity-1920", "pfv")}
                                  data-native-key="field-activity-1920"
                                >
                                  <span
                                    className={ui.className("field-activity-1921", "pfvc")}
                                    title={
                                      "Nilachal Bakery · Vanasthalipuram · arrived 09:38 · Refill / order booked"
                                    }
                                    data-native-key="field-activity-1921"
                                  >
                                    <i data-native-key="field-activity-1922">
                                      {ui.text("field-activity-1923", "●")}
                                    </i>
                                    <b data-native-key="field-activity-1924">
                                      {ui.text("field-activity-1925", "Nilachal Bakery")}
                                    </b>
                                    <span data-native-key="field-activity-1926">
                                      {ui.text("field-activity-1927", "43 min · Refill / order booked")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("field-activity-1928", "pfvc")}
                                    title={"City Care Clinic · Nagole · arrived 10:58 · Decision maker away"}
                                    data-native-key="field-activity-1928"
                                  >
                                    <i data-native-key="field-activity-1929">
                                      {ui.text("field-activity-1930", "●")}
                                    </i>
                                    <b data-native-key="field-activity-1931">
                                      {ui.text("field-activity-1932", "City Care Clinic")}
                                    </b>
                                    <span data-native-key="field-activity-1933">
                                      {ui.text("field-activity-1934", "1 h 04 m · Decision maker away")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("field-activity-1935", "pfvc live")}
                                    title={"Vasavi Ladies Hostel · Kothapet · arrived 12:41 · On site now"}
                                    data-native-key="field-activity-1935"
                                  >
                                    <i data-native-key="field-activity-1936">
                                      {ui.text("field-activity-1937", "●")}
                                    </i>
                                    <b data-native-key="field-activity-1938">
                                      {ui.text("field-activity-1939", "Vasavi Ladies Hostel")}
                                    </b>
                                    <span data-native-key="field-activity-1940">
                                      {ui.text("field-activity-1941", "34 min · live · On site now")}
                                    </span>
                                  </span>
                                </div>
                              </td>
                              {ui.text("field-activity-1942", "\n      ")}
                              <td data-native-key="field-activity-1943">
                                <span
                                  className={ui.className("field-activity-1944", "pfl")}
                                  data-native-key="field-activity-1944"
                                >
                                  {ui.text("field-activity-1945", "0 new · 1 moved")}
                                </span>
                                <small data-native-key="field-activity-1946">
                                  {ui.text("field-activity-1947", "Follow-ups 1 done · 1 due · ")}
                                  <b
                                    className={ui.className("field-activity-1948", "pfw")}
                                    data-native-key="field-activity-1948"
                                  >
                                    {ui.text("field-activity-1949", "1 missed")}
                                  </b>
                                </small>
                              </td>
                              {ui.text("field-activity-1950", "\n      ")}
                              <td data-native-key="field-activity-1951">
                                <span
                                  className={ui.className("field-activity-1952", "pfl")}
                                  data-native-key="field-activity-1952"
                                >
                                  {ui.text("field-activity-1953", "0 done")}
                                </span>
                                <small
                                  className={ui.className("field-activity-1954", "pfw")}
                                  data-native-key="field-activity-1954"
                                >
                                  {ui.text("field-activity-1955", "2 overdue")}
                                </small>
                              </td>
                              {ui.text("field-activity-1956", "\n      ")}
                              <td data-native-key="field-activity-1957">
                                <b data-native-key="field-activity-1958">
                                  {ui.text("field-activity-1959", "21.4 km")}
                                </b>
                                <small data-native-key="field-activity-1960">
                                  {ui.text("field-activity-1961", "1 h 40 m travel")}
                                </small>
                              </td>
                              {ui.text("field-activity-1962", "\n      ")}
                              <td data-native-key="field-activity-1963">
                                <span
                                  className={ui.className("field-activity-1964", "pfmut")}
                                  data-native-key="field-activity-1964"
                                >
                                  {ui.text("field-activity-1965", "no gaps")}
                                </span>
                                <small data-native-key="field-activity-1966">
                                  {ui.text("field-activity-1967", "last 13:14 · 🔋 36%")}
                                </small>
                              </td>
                              {ui.text("field-activity-1968", "\n      ")}
                              <td data-native-key="field-activity-1969">
                                <span
                                  className={ui.className("field-activity-1970", "pill st-visit")}
                                  data-native-key="field-activity-1970"
                                >
                                  {ui.text("field-activity-1971", "At a site")}
                                </span>
                                <small
                                  className={ui.className("field-activity-1972", "pfw")}
                                  data-native-key="field-activity-1972"
                                >
                                  {ui.text("field-activity-1973", "1 flag")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-1974") && (
                            <tr
                              className={ui.className("field-activity-1974", "pfr")}
                              data-pid={"anil"}
                              tabIndex={"0"}
                              aria-expanded={"false"}
                              data-native-key="field-activity-1974"
                              onClick={(event) => ui.activate("field-activity-1974", event)}
                            >
                              {ui.text("field-activity-1975", "\n      ")}
                              <th
                                scope={"row"}
                                data-native-key="field-activity-1976"
                                onClick={(event) => ui.activate("field-activity-1976", event)}
                              >
                                <div
                                  className={ui.className("field-activity-1977", "pfp")}
                                  data-native-key="field-activity-1977"
                                >
                                  <span
                                    className={ui.className("field-activity-1978", "pfav")}
                                    style={{ background: "#B5462B" }}
                                    data-native-key="field-activity-1978"
                                  >
                                    {ui.text("field-activity-1979", "A")}
                                  </span>
                                  <div data-native-key="field-activity-1980">
                                    <b data-native-key="field-activity-1981">
                                      {ui.text("field-activity-1982", "Akshay")}
                                    </b>
                                    <small data-native-key="field-activity-1983">
                                      {ui.text("field-activity-1984", "Field Sales Engineer · Mansoorabad")}
                                    </small>
                                  </div>
                                </div>
                              </th>
                              {ui.text("field-activity-1985", "\n      ")}
                              <td data-native-key="field-activity-1986">
                                <b
                                  className={ui.className("field-activity-1987", "pfg")}
                                  data-native-key="field-activity-1987"
                                >
                                  {ui.text("field-activity-1988", "08:56")}
                                </b>
                                <span
                                  className={ui.className("field-activity-1989", "pftag ok")}
                                  data-native-key="field-activity-1989"
                                >
                                  {ui.text("field-activity-1990", "on time")}
                                </span>
                                <small data-native-key="field-activity-1991">
                                  {ui.text("field-activity-1992", "Office · due 09:00")}
                                </small>
                              </td>
                              {ui.text("field-activity-1993", "\n      ")}
                              <td data-native-key="field-activity-1994">
                                <span
                                  className={ui.className("field-activity-1995", "pfmut")}
                                  data-native-key="field-activity-1995"
                                >
                                  {ui.text("field-activity-1996", "on duty")}
                                </span>
                                <small data-native-key="field-activity-1997">
                                  {ui.text("field-activity-1998", "4 h 19 m so far")}
                                </small>
                              </td>
                              {ui.text("field-activity-1999", "\n      ")}
                              <td data-native-key="field-activity-2000">
                                <div
                                  className={ui.className("field-activity-2001", "pfvh")}
                                  data-native-key="field-activity-2001"
                                >
                                  <b data-native-key="field-activity-2002">
                                    {ui.text("field-activity-2003", "2 of 4")}
                                  </b>
                                  <span
                                    className={ui.className("field-activity-2004", "pfmut")}
                                    data-native-key="field-activity-2004"
                                  >
                                    {ui.text("field-activity-2005", "2 of 2 in 200 m")}
                                  </span>
                                </div>
                                <div
                                  className={ui.className("field-activity-2006", "pfv")}
                                  data-native-key="field-activity-2006"
                                >
                                  <span
                                    className={ui.className("field-activity-2007", "pfvc")}
                                    title={
                                      "Sagar Biryani House · Dilsukhnagar · arrived 09:52 · Follow-up fixed"
                                    }
                                    data-native-key="field-activity-2007"
                                  >
                                    <i data-native-key="field-activity-2008">
                                      {ui.text("field-activity-2009", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2010">
                                      {ui.text("field-activity-2011", "Sagar Biryani House")}
                                    </b>
                                    <span data-native-key="field-activity-2012">
                                      {ui.text("field-activity-2013", "48 min · Follow-up fixed")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("field-activity-2014", "pfvc")}
                                    title={
                                      "Hotel Krishna Residency · Saroornagar · arrived 11:18 · Refill / order booked"
                                    }
                                    data-native-key="field-activity-2014"
                                  >
                                    <i data-native-key="field-activity-2015">
                                      {ui.text("field-activity-2016", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2017">
                                      {ui.text("field-activity-2018", "Hotel Krishna Residency")}
                                    </b>
                                    <span data-native-key="field-activity-2019">
                                      {ui.text("field-activity-2020", "1 h 33 m · Refill / order booked")}
                                    </span>
                                  </span>
                                </div>
                              </td>
                              {ui.text("field-activity-2021", "\n      ")}
                              <td data-native-key="field-activity-2022">
                                <span
                                  className={ui.className("field-activity-2023", "pfl")}
                                  data-native-key="field-activity-2023"
                                >
                                  {ui.text("field-activity-2024", "0 new · 2 moved · 1 proposal")}
                                </span>
                                <small data-native-key="field-activity-2025">
                                  {ui.text("field-activity-2026", "Follow-ups 1 done · 0 due · ")}
                                  <b
                                    className={ui.className("field-activity-2027", "pfw")}
                                    data-native-key="field-activity-2027"
                                  >
                                    {ui.text("field-activity-2028", "1 missed")}
                                  </b>
                                </small>
                              </td>
                              {ui.text("field-activity-2029", "\n      ")}
                              <td data-native-key="field-activity-2030">
                                <span
                                  className={ui.className("field-activity-2031", "pfl")}
                                  data-native-key="field-activity-2031"
                                >
                                  {ui.text("field-activity-2032", "1 done")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2033", "pfw")}
                                  data-native-key="field-activity-2033"
                                >
                                  {ui.text("field-activity-2034", "2 overdue")}
                                </small>
                              </td>
                              {ui.text("field-activity-2035", "\n      ")}
                              <td data-native-key="field-activity-2036">
                                <b data-native-key="field-activity-2037">
                                  {ui.text("field-activity-2038", "28.9 km")}
                                </b>
                                <small data-native-key="field-activity-2039">
                                  {ui.text("field-activity-2040", "1 h 27 m travel")}
                                </small>
                              </td>
                              {ui.text("field-activity-2041", "\n      ")}
                              <td data-native-key="field-activity-2042">
                                <span
                                  className={ui.className("field-activity-2043", "pfmut")}
                                  data-native-key="field-activity-2043"
                                >
                                  {ui.text("field-activity-2044", "no gaps")}
                                </span>
                                <small data-native-key="field-activity-2045">
                                  {ui.text("field-activity-2046", "last 13:14 · 🔋 83%")}
                                </small>
                              </td>
                              {ui.text("field-activity-2047", "\n      ")}
                              <td data-native-key="field-activity-2048">
                                <span
                                  className={ui.className("field-activity-2049", "pill st-travel")}
                                  data-native-key="field-activity-2049"
                                >
                                  {ui.text("field-activity-2050", "On the move")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2051", "pfw")}
                                  data-native-key="field-activity-2051"
                                >
                                  {ui.text("field-activity-2052", "1 flag")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-2053") && (
                            <tr
                              className={ui.className("field-activity-2053", "pfr")}
                              data-pid={"priya"}
                              tabIndex={"0"}
                              aria-expanded={"false"}
                              data-native-key="field-activity-2053"
                              onClick={(event) => ui.activate("field-activity-2053", event)}
                            >
                              {ui.text("field-activity-2054", "\n      ")}
                              <th
                                scope={"row"}
                                data-native-key="field-activity-2055"
                                onClick={(event) => ui.activate("field-activity-2055", event)}
                              >
                                <div
                                  className={ui.className("field-activity-2056", "pfp")}
                                  data-native-key="field-activity-2056"
                                >
                                  <span
                                    className={ui.className("field-activity-2057", "pfav")}
                                    style={{ background: "#C9A14A" }}
                                    data-native-key="field-activity-2057"
                                  >
                                    {ui.text("field-activity-2058", "SV")}
                                  </span>
                                  <div data-native-key="field-activity-2059">
                                    <b data-native-key="field-activity-2060">
                                      {ui.text("field-activity-2061", "Sneha Verma")}
                                    </b>
                                    <small data-native-key="field-activity-2062">
                                      {ui.text("field-activity-2063", "Field Sales Engineer · Mansoorabad")}
                                    </small>
                                  </div>
                                </div>
                              </th>
                              {ui.text("field-activity-2064", "\n      ")}
                              <td data-native-key="field-activity-2065">
                                <b
                                  className={ui.className("field-activity-2066", "pfg")}
                                  data-native-key="field-activity-2066"
                                >
                                  {ui.text("field-activity-2067", "09:05")}
                                </b>
                                <span
                                  className={ui.className("field-activity-2068", "pftag ok")}
                                  data-native-key="field-activity-2068"
                                >
                                  {ui.text("field-activity-2069", "on time")}
                                </span>
                                <small data-native-key="field-activity-2070">
                                  {ui.text("field-activity-2071", "Office · due 09:00")}
                                </small>
                              </td>
                              {ui.text("field-activity-2072", "\n      ")}
                              <td data-native-key="field-activity-2073">
                                <span
                                  className={ui.className("field-activity-2074", "pfmut")}
                                  data-native-key="field-activity-2074"
                                >
                                  {ui.text("field-activity-2075", "on duty")}
                                </span>
                                <small data-native-key="field-activity-2076">
                                  {ui.text("field-activity-2077", "4 h 10 m so far")}
                                </small>
                              </td>
                              {ui.text("field-activity-2078", "\n      ")}
                              <td data-native-key="field-activity-2079">
                                <div
                                  className={ui.className("field-activity-2080", "pfvh")}
                                  data-native-key="field-activity-2080"
                                >
                                  <b data-native-key="field-activity-2081">
                                    {ui.text("field-activity-2082", "3 of 4")}
                                  </b>
                                  <span
                                    className={ui.className("field-activity-2083", "pfmut")}
                                    data-native-key="field-activity-2083"
                                  >
                                    {ui.text("field-activity-2084", "3 of 3 in 200 m")}
                                  </span>
                                </div>
                                <div
                                  className={ui.className("field-activity-2085", "pfv")}
                                  data-native-key="field-activity-2085"
                                >
                                  <span
                                    className={ui.className("field-activity-2086", "pfvc")}
                                    title={"Sangam Dhaba · Nagole · arrived 09:40 · Decision maker away"}
                                    data-native-key="field-activity-2086"
                                  >
                                    <i data-native-key="field-activity-2087">
                                      {ui.text("field-activity-2088", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2089">
                                      {ui.text("field-activity-2090", "Sangam Dhaba")}
                                    </b>
                                    <span data-native-key="field-activity-2091">
                                      {ui.text("field-activity-2092", "52 min · Decision maker away")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("field-activity-2093", "pfvc")}
                                    title={
                                      "Deccan Alloys · Cherlapally · arrived 10:51 · Decision maker away"
                                    }
                                    data-native-key="field-activity-2093"
                                  >
                                    <i data-native-key="field-activity-2094">
                                      {ui.text("field-activity-2095", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2096">
                                      {ui.text("field-activity-2097", "Deccan Alloys")}
                                    </b>
                                    <span data-native-key="field-activity-2098">
                                      {ui.text("field-activity-2099", "1 h 40 m · Decision maker away")}
                                    </span>
                                  </span>
                                  <span
                                    className={ui.className("field-activity-2100", "pfvc live")}
                                    title={"Khadyam Tiffins · Uppal · arrived 13:02 · On site now"}
                                    data-native-key="field-activity-2100"
                                  >
                                    <i data-native-key="field-activity-2101">
                                      {ui.text("field-activity-2102", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2103">
                                      {ui.text("field-activity-2104", "Khadyam Tiffins")}
                                    </b>
                                    <span data-native-key="field-activity-2105">
                                      {ui.text("field-activity-2106", "13 min · live · On site now")}
                                    </span>
                                  </span>
                                </div>
                              </td>
                              {ui.text("field-activity-2107", "\n      ")}
                              <td data-native-key="field-activity-2108">
                                <span
                                  className={ui.className("field-activity-2109", "pfl")}
                                  data-native-key="field-activity-2109"
                                >
                                  {ui.text("field-activity-2110", "1 new · 2 moved")}
                                </span>
                                <small data-native-key="field-activity-2111">
                                  {ui.text("field-activity-2112", "Follow-ups 2 done · 1 due · ")}
                                  <b
                                    className={ui.className("field-activity-2113", "pfw")}
                                    data-native-key="field-activity-2113"
                                  >
                                    {ui.text("field-activity-2114", "2 missed")}
                                  </b>
                                </small>
                              </td>
                              {ui.text("field-activity-2115", "\n      ")}
                              <td data-native-key="field-activity-2116">
                                <span
                                  className={ui.className("field-activity-2117", "pfl")}
                                  data-native-key="field-activity-2117"
                                >
                                  {ui.text("field-activity-2118", "1 done")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2119", "pfw")}
                                  data-native-key="field-activity-2119"
                                >
                                  {ui.text("field-activity-2120", "2 overdue")}
                                </small>
                              </td>
                              {ui.text("field-activity-2121", "\n      ")}
                              <td data-native-key="field-activity-2122">
                                <b data-native-key="field-activity-2123">
                                  {ui.text("field-activity-2124", "15.4 km")}
                                </b>
                                <small data-native-key="field-activity-2125">
                                  {ui.text("field-activity-2126", "1 h 09 m travel")}
                                </small>
                              </td>
                              {ui.text("field-activity-2127", "\n      ")}
                              <td data-native-key="field-activity-2128">
                                <span
                                  className={ui.className("field-activity-2129", "pfmut")}
                                  data-native-key="field-activity-2129"
                                >
                                  {ui.text("field-activity-2130", "no gaps")}
                                </span>
                                <small data-native-key="field-activity-2131">
                                  {ui.text("field-activity-2132", "last 13:15 · 🔋 64%")}
                                </small>
                              </td>
                              {ui.text("field-activity-2133", "\n      ")}
                              <td data-native-key="field-activity-2134">
                                <span
                                  className={ui.className("field-activity-2135", "pill st-visit")}
                                  data-native-key="field-activity-2135"
                                >
                                  {ui.text("field-activity-2136", "At a site")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2137", "pfw")}
                                  data-native-key="field-activity-2137"
                                >
                                  {ui.text("field-activity-2138", "2 flags")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-2139") && (
                            <tr
                              className={ui.className("field-activity-2139", "pfr")}
                              data-pid={"kiran"}
                              tabIndex={"0"}
                              aria-expanded={"false"}
                              data-native-key="field-activity-2139"
                              onClick={(event) => ui.activate("field-activity-2139", event)}
                            >
                              {ui.text("field-activity-2140", "\n      ")}
                              <th
                                scope={"row"}
                                data-native-key="field-activity-2141"
                                onClick={(event) => ui.activate("field-activity-2141", event)}
                              >
                                <div
                                  className={ui.className("field-activity-2142", "pfp")}
                                  data-native-key="field-activity-2142"
                                >
                                  <span
                                    className={ui.className("field-activity-2143", "pfav")}
                                    style={{ background: "#2F5D8A" }}
                                    data-native-key="field-activity-2143"
                                  >
                                    {ui.text("field-activity-2144", "A")}
                                  </span>
                                  <div data-native-key="field-activity-2145">
                                    <b data-native-key="field-activity-2146">
                                      {ui.text("field-activity-2147", "Anil")}
                                    </b>
                                    <small data-native-key="field-activity-2148">
                                      {ui.text("field-activity-2149", "Site Engineer · Pashamylaram site")}
                                    </small>
                                  </div>
                                </div>
                              </th>
                              {ui.text("field-activity-2150", "\n      ")}
                              <td data-native-key="field-activity-2151">
                                <b
                                  className={ui.className("field-activity-2152", "pfg")}
                                  data-native-key="field-activity-2152"
                                >
                                  {ui.text("field-activity-2153", "07:55")}
                                </b>
                                <span
                                  className={ui.className("field-activity-2154", "pftag ok")}
                                  data-native-key="field-activity-2154"
                                >
                                  {ui.text("field-activity-2155", "on time")}
                                </span>
                                <small data-native-key="field-activity-2156">
                                  {ui.text("field-activity-2157", "At site · due 08:00")}
                                </small>
                              </td>
                              {ui.text("field-activity-2158", "\n      ")}
                              <td data-native-key="field-activity-2159">
                                <span
                                  className={ui.className("field-activity-2160", "pfmut")}
                                  data-native-key="field-activity-2160"
                                >
                                  {ui.text("field-activity-2161", "on duty")}
                                </span>
                                <small data-native-key="field-activity-2162">
                                  {ui.text("field-activity-2163", "5 h 20 m so far")}
                                </small>
                              </td>
                              {ui.text("field-activity-2164", "\n      ")}
                              <td data-native-key="field-activity-2165">
                                <div
                                  className={ui.className("field-activity-2166", "pfvh")}
                                  data-native-key="field-activity-2166"
                                >
                                  <b data-native-key="field-activity-2167">
                                    {ui.text("field-activity-2168", "1 of 2")}
                                  </b>
                                  <span
                                    className={ui.className("field-activity-2169", "pfmut")}
                                    data-native-key="field-activity-2169"
                                  >
                                    {ui.text("field-activity-2170", "1 of 1 in 200 m")}
                                  </span>
                                </div>
                                <div
                                  className={ui.className("field-activity-2171", "pfv")}
                                  data-native-key="field-activity-2171"
                                >
                                  <span
                                    className={ui.className("field-activity-2172", "pfvc")}
                                    title={
                                      "Krupa Tiffin Centre · Hayathnagar · arrived 09:20 · Refill / order booked"
                                    }
                                    data-native-key="field-activity-2172"
                                  >
                                    <i data-native-key="field-activity-2173">
                                      {ui.text("field-activity-2174", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2175">
                                      {ui.text("field-activity-2176", "Krupa Tiffin Centre")}
                                    </b>
                                    <span data-native-key="field-activity-2177">
                                      {ui.text("field-activity-2178", "2 h 50 m · Refill / order booked")}
                                    </span>
                                  </span>
                                </div>
                              </td>
                              {ui.text("field-activity-2179", "\n      ")}
                              <td data-native-key="field-activity-2180">
                                <span
                                  className={ui.className("field-activity-2181", "pfl")}
                                  data-native-key="field-activity-2181"
                                >
                                  {ui.text("field-activity-2182", "0 new · 0 moved")}
                                </span>
                                <small data-native-key="field-activity-2183">
                                  {ui.text("field-activity-2184", "Follow-ups 1 done · 0 due · ")}
                                  <b
                                    className={ui.className("field-activity-2185", "pfw")}
                                    data-native-key="field-activity-2185"
                                  >
                                    {ui.text("field-activity-2186", "1 missed")}
                                  </b>
                                </small>
                              </td>
                              {ui.text("field-activity-2187", "\n      ")}
                              <td data-native-key="field-activity-2188">
                                <span
                                  className={ui.className("field-activity-2189", "pfl")}
                                  data-native-key="field-activity-2189"
                                >
                                  {ui.text("field-activity-2190", "1 done")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2191", "pfw")}
                                  data-native-key="field-activity-2191"
                                >
                                  {ui.text("field-activity-2192", "1 overdue")}
                                </small>
                              </td>
                              {ui.text("field-activity-2193", "\n      ")}
                              <td data-native-key="field-activity-2194">
                                <b data-native-key="field-activity-2195">
                                  {ui.text("field-activity-2196", "18.3 km")}
                                </b>
                                <small data-native-key="field-activity-2197">
                                  {ui.text("field-activity-2198", "1 h 11 m travel")}
                                </small>
                              </td>
                              {ui.text("field-activity-2199", "\n      ")}
                              <td data-native-key="field-activity-2200">
                                <span
                                  className={ui.className("field-activity-2201", "pfmut")}
                                  data-native-key="field-activity-2201"
                                >
                                  {ui.text("field-activity-2202", "no gaps")}
                                </span>
                                <small data-native-key="field-activity-2203">
                                  {ui.text("field-activity-2204", "last 13:15 · 🔋 83%")}
                                </small>
                              </td>
                              {ui.text("field-activity-2205", "\n      ")}
                              <td data-native-key="field-activity-2206">
                                <span
                                  className={ui.className("field-activity-2207", "pill st-idle")}
                                  data-native-key="field-activity-2207"
                                >
                                  {ui.text("field-activity-2208", "Stopped · 22 min")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2209", "pfw")}
                                  data-native-key="field-activity-2209"
                                >
                                  {ui.text("field-activity-2210", "2 flags")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-2211") && (
                            <tr
                              className={ui.className("field-activity-2211", "pfr")}
                              data-pid={"suresh"}
                              tabIndex={"0"}
                              aria-expanded={"false"}
                              data-native-key="field-activity-2211"
                              onClick={(event) => ui.activate("field-activity-2211", event)}
                            >
                              {ui.text("field-activity-2212", "\n      ")}
                              <th
                                scope={"row"}
                                data-native-key="field-activity-2213"
                                onClick={(event) => ui.activate("field-activity-2213", event)}
                              >
                                <div
                                  className={ui.className("field-activity-2214", "pfp")}
                                  data-native-key="field-activity-2214"
                                >
                                  <span
                                    className={ui.className("field-activity-2215", "pfav")}
                                    style={{ background: "#6B4E8C" }}
                                    data-native-key="field-activity-2215"
                                  >
                                    {ui.text("field-activity-2216", "P")}
                                  </span>
                                  <div data-native-key="field-activity-2217">
                                    <b data-native-key="field-activity-2218">
                                      {ui.text("field-activity-2219", "Priya")}
                                    </b>
                                    <small data-native-key="field-activity-2220">
                                      {ui.text(
                                        "field-activity-2221",
                                        "Sales Manager · Commercial · Mansoorabad",
                                      )}
                                    </small>
                                  </div>
                                </div>
                              </th>
                              {ui.text("field-activity-2222", "\n      ")}
                              <td data-native-key="field-activity-2223">
                                <b
                                  className={ui.className("field-activity-2224", "pfg")}
                                  data-native-key="field-activity-2224"
                                >
                                  {ui.text("field-activity-2225", "09:30")}
                                </b>
                                <span
                                  className={ui.className("field-activity-2226", "pftag warn")}
                                  data-native-key="field-activity-2226"
                                >
                                  {ui.text("field-activity-2227", "30 min late")}
                                </span>
                                <small data-native-key="field-activity-2228">
                                  {ui.text("field-activity-2229", "Office · due 09:00")}
                                </small>
                              </td>
                              {ui.text("field-activity-2230", "\n      ")}
                              <td data-native-key="field-activity-2231">
                                <span
                                  className={ui.className("field-activity-2232", "pfmut")}
                                  data-native-key="field-activity-2232"
                                >
                                  {ui.text("field-activity-2233", "on duty")}
                                </span>
                                <small data-native-key="field-activity-2234">
                                  {ui.text("field-activity-2235", "3 h 45 m so far")}
                                </small>
                              </td>
                              {ui.text("field-activity-2236", "\n      ")}
                              <td data-native-key="field-activity-2237">
                                <div
                                  className={ui.className("field-activity-2238", "pfvh")}
                                  data-native-key="field-activity-2238"
                                >
                                  <b data-native-key="field-activity-2239">
                                    {ui.text("field-activity-2240", "1 of 4")}
                                  </b>
                                  <span
                                    className={ui.className("field-activity-2241", "pfw")}
                                    data-native-key="field-activity-2241"
                                  >
                                    {ui.text("field-activity-2242", "0 of 1 in 200 m")}
                                  </span>
                                </div>
                                <div
                                  className={ui.className("field-activity-2243", "pfv")}
                                  data-native-key="field-activity-2243"
                                >
                                  <span
                                    className={ui.className("field-activity-2244", "pfvc out")}
                                    title={"Karachi Bakery · Saroornagar · arrived 10:05 · Follow-up fixed"}
                                    data-native-key="field-activity-2244"
                                  >
                                    <i data-native-key="field-activity-2245">
                                      {ui.text("field-activity-2246", "●")}
                                    </i>
                                    <b data-native-key="field-activity-2247">
                                      {ui.text("field-activity-2248", "Karachi Bakery")}
                                    </b>
                                    <span data-native-key="field-activity-2249">
                                      {ui.text(
                                        "field-activity-2250",
                                        "1 h 15 m · outside 200 m · Follow-up fixed",
                                      )}
                                    </span>
                                  </span>
                                </div>
                              </td>
                              {ui.text("field-activity-2251", "\n      ")}
                              <td data-native-key="field-activity-2252">
                                <span
                                  className={ui.className("field-activity-2253", "pfl")}
                                  data-native-key="field-activity-2253"
                                >
                                  {ui.text("field-activity-2254", "1 new · 2 moved")}
                                </span>
                                <small data-native-key="field-activity-2255">
                                  {ui.text("field-activity-2256", "Follow-ups 1 done · 0 due")}
                                </small>
                              </td>
                              {ui.text("field-activity-2257", "\n      ")}
                              <td data-native-key="field-activity-2258">
                                <span
                                  className={ui.className("field-activity-2259", "pfl")}
                                  data-native-key="field-activity-2259"
                                >
                                  {ui.text("field-activity-2260", "0 done")}
                                </span>
                                <small data-native-key="field-activity-2261">
                                  {ui.text("field-activity-2262", "0 overdue")}
                                </small>
                              </td>
                              {ui.text("field-activity-2263", "\n      ")}
                              <td data-native-key="field-activity-2264">
                                <b data-native-key="field-activity-2265">
                                  {ui.text("field-activity-2266", "10.6 km")}
                                </b>
                                <small data-native-key="field-activity-2267">
                                  {ui.text("field-activity-2268", "1 h 01 m travel")}
                                </small>
                              </td>
                              {ui.text("field-activity-2269", "\n      ")}
                              <td data-native-key="field-activity-2270">
                                <span
                                  className={ui.className("field-activity-2271", "pftag warn")}
                                  data-native-key="field-activity-2271"
                                >
                                  {ui.text("field-activity-2272", "gap 1 h 27 m")}
                                </span>
                                <small data-native-key="field-activity-2273">
                                  {ui.text("field-activity-2274", "last 11:48 · 🔋 6%")}
                                </small>
                              </td>
                              {ui.text("field-activity-2275", "\n      ")}
                              <td data-native-key="field-activity-2276">
                                <span
                                  className={ui.className("field-activity-2277", "pill st-off")}
                                  data-native-key="field-activity-2277"
                                >
                                  {ui.text("field-activity-2278", "Offline · 1 h 27 m")}
                                </span>
                                <small
                                  className={ui.className("field-activity-2279", "pfw")}
                                  data-native-key="field-activity-2279"
                                >
                                  {ui.text("field-activity-2280", "3 flags")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("field-activity-2281") && (
                            <tr
                              className={ui.className("field-activity-2281", "pfr dim")}
                              data-pid={"naresh"}
                              data-native-key="field-activity-2281"
                              onClick={(event) => ui.activate("field-activity-2281", event)}
                            >
                              <th
                                scope={"row"}
                                data-native-key="field-activity-2282"
                                onClick={(event) => ui.activate("field-activity-2282", event)}
                              >
                                <div
                                  className={ui.className("field-activity-2283", "pfp")}
                                  data-native-key="field-activity-2283"
                                >
                                  <span
                                    className={ui.className("field-activity-2284", "pfav")}
                                    style={{ background: "#3D7A6B" }}
                                    data-native-key="field-activity-2284"
                                  >
                                    {ui.text("field-activity-2285", "AP")}
                                  </span>
                                  <div data-native-key="field-activity-2286">
                                    <b data-native-key="field-activity-2287">
                                      {ui.text("field-activity-2288", "Amit Patil")}
                                    </b>
                                    <small data-native-key="field-activity-2289">
                                      {ui.text("field-activity-2290", "Field Sales Engineer · Maharashtra")}
                                    </small>
                                  </div>
                                </div>
                              </th>
                              <td
                                colSpan={"7"}
                                className={ui.className("field-activity-2291", "pfmut")}
                                data-native-key="field-activity-2291"
                              >
                                {ui.text(
                                  "field-activity-2292",
                                  "Not checked in · was due by 09:30 · reporting time 09:00",
                                )}
                              </td>
                              <td data-native-key="field-activity-2293">
                                <span
                                  className={ui.className("field-activity-2294", "pill st-miss")}
                                  data-native-key="field-activity-2294"
                                >
                                  {ui.text("field-activity-2295", "Not checked in")}
                                </span>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
              {ui.text("field-activity-2296", "\n      ")}
              <section
                className={ui.className("field-activity-2297", "rules")}
                data-native-key="field-activity-2297"
              >
                <h2
                  style={{ fontSize: "14px", color: "var(--charcoal)" }}
                  data-native-key="field-activity-2298"
                  onClick={(event) => ui.fold("field-activity-2298", event)}
                >
                  {ui.text("field-activity-2299", "How the figures are worked out")}
                </h2>
                {ui.text("field-activity-2300", "\n        ")}
                <div data-native-key="field-activity-2301">
                  <b style={{ color: "var(--amber)" }} data-native-key="field-activity-2302">
                    {ui.text("field-activity-2303", "Late:")}
                  </b>
                  {ui.text(
                    "field-activity-2304",
                    " check-in after the person's reporting time plus grace, both set per person in Settings › Reporting timings. Shown as minutes after the reporting time.",
                  )}
                </div>
                {ui.text("field-activity-2305", "\n        ")}
                <div data-native-key="field-activity-2306">
                  <b style={{ color: "var(--primary)" }} data-native-key="field-activity-2307">
                    {ui.text("field-activity-2308", "Visits:")}
                  </b>
                  {ui.text(
                    "field-activity-2309",
                    " done ÷ planned for the day (planned = visits on Today). “In 200 m” counts site check-ins made inside the customer's radius; online meetings are not counted.",
                  )}
                </div>
                {ui.text("field-activity-2310", "\n        ")}
                <div data-native-key="field-activity-2311">
                  <b style={{ color: "var(--blue)" }} data-native-key="field-activity-2312">
                    {ui.text("field-activity-2313", "Leads and follow-ups:")}
                  </b>
                  {ui.text(
                    "field-activity-2314",
                    " new leads, stage moves and proposals sent that day; follow-ups done, still due, and missed (overdue at the end of the day).",
                  )}
                </div>
                {ui.text("field-activity-2315", "\n        ")}
                <div data-native-key="field-activity-2316">
                  <b style={{ color: "var(--grey)" }} data-native-key="field-activity-2317">
                    {ui.text("field-activity-2318", "GPS:")}
                  </b>
                  {ui.text(
                    "field-activity-2319",
                    " a gap is 15 minutes or more on duty with no location from the phone; last ping and battery come from the Grid app.",
                  )}
                </div>
                {ui.text("field-activity-2320", "\n        ")}
                <div data-native-key="field-activity-2321">
                  <b style={{ color: "var(--red)" }} data-native-key="field-activity-2322">
                    {ui.text("field-activity-2323", "No check-out:")}
                  </b>
                  {ui.text(
                    "field-activity-2324",
                    " hours are counted to the person's end time and the day is flagged.",
                  )}
                </div>
                {ui.text("field-activity-2325", "\n      ")}
              </section>
              {ui.text("field-activity-2326", "\n    ")}
            </div>
          </div>
          {ui.text("field-activity-2327", "\n  ")}
        </div>
        {ui.text("field-activity-2328", "\n")}
      </div>
      {ui.text("field-activity-2329", "\n\n")}
      <div
        className={ui.className("field-activity-2330", "toast")}
        id={"toast"}
        role={"status"}
        aria-live={"polite"}
        data-native-key="field-activity-2330"
        onClick={(event) => ui.activate("field-activity-2330", event)}
      ></div>
      {ui.text("field-activity-2331", "\n\n\n\n\n\n")}
    </div>
  );
}
