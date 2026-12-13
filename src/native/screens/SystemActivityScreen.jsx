// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SystemActivityScreen({ ui }) {
  return (
    <div className="native-document native-activity" data-native-screen="system-activity">
      <aside className={ui.className("system-activity-1", "side")} data-native-key="system-activity-1">
        {ui.text("system-activity-2", "\n  ")}
        <div className={ui.className("system-activity-3", "brand")} data-native-key="system-activity-3">
          <img
            className={ui.className("system-activity-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="system-activity-4"
          />
        </div>
        {ui.text("system-activity-5", "\n  ")}
        <nav
          className={ui.className("system-activity-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="system-activity-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="system-activity-7"
            onClick={(event) => ui.activate("system-activity-7", event)}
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
              data-native-key="system-activity-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="system-activity-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="system-activity-10"></path>
            </svg>
            {ui.text("system-activity-11", "Today")}
            <span className={ui.className("system-activity-12", "nw")} data-native-key="system-activity-12">
              {ui.text("system-activity-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="system-activity-14"
            onClick={(event) => ui.activate("system-activity-14", event)}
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
              data-native-key="system-activity-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="system-activity-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="system-activity-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="system-activity-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="system-activity-19"></rect>
            </svg>
            {ui.text("system-activity-20", "Dashboard")}
            <span className={ui.className("system-activity-21", "nw")} data-native-key="system-activity-21">
              {ui.text("system-activity-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="system-activity-23"
            onClick={(event) => ui.activate("system-activity-23", event)}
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
              data-native-key="system-activity-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="system-activity-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="system-activity-26"></path>
            </svg>
            {ui.text("system-activity-27", "Tasks")}
            <span
              className={ui.className("system-activity-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="system-activity-28"
              onClick={(event) => ui.activate("system-activity-28", event)}
            >
              {ui.text("system-activity-29", "11")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="system-activity-30"
            onClick={(event) => ui.activate("system-activity-30", event)}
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
              data-native-key="system-activity-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="system-activity-32"></path>
            </svg>
            {ui.text("system-activity-33", "Leads")}
            <span
              className={ui.className("system-activity-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="system-activity-34"
              onClick={(event) => ui.activate("system-activity-34", event)}
            >
              {ui.text("system-activity-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="system-activity-36"
            onClick={(event) => ui.activate("system-activity-36", event)}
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
              data-native-key="system-activity-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="system-activity-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="system-activity-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="system-activity-40"></circle>
            </svg>
            {ui.text("system-activity-41", "Vendors")}
            <span
              className={ui.className("system-activity-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="system-activity-42"
              onClick={(event) => ui.activate("system-activity-42", event)}
            >
              {ui.text("system-activity-43", "11")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="system-activity-44"
            onClick={(event) => ui.activate("system-activity-44", event)}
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
              data-native-key="system-activity-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="system-activity-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="system-activity-47"></path>
            </svg>
            {ui.text("system-activity-48", "Inventory")}
            <span className={ui.className("system-activity-49", "nw")} data-native-key="system-activity-49">
              {ui.text("system-activity-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="system-activity-51"
            onClick={(event) => ui.activate("system-activity-51", event)}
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
              data-native-key="system-activity-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="system-activity-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="system-activity-54"
              ></path>
            </svg>
            {ui.text("system-activity-55", "People")}
            <span className={ui.className("system-activity-56", "nw")} data-native-key="system-activity-56">
              {ui.text("system-activity-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="system-activity-58"
            onClick={(event) => ui.activate("system-activity-58", event)}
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
              data-native-key="system-activity-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="system-activity-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="system-activity-61"></path>
            </svg>
            {ui.text("system-activity-62", "Leave")}
            <span className={ui.className("system-activity-63", "nw")} data-native-key="system-activity-63">
              {ui.text("system-activity-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="system-activity-65"
            onClick={(event) => ui.activate("system-activity-65", event)}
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
              data-native-key="system-activity-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="system-activity-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="system-activity-68"
              ></path>
            </svg>
            {ui.text("system-activity-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="system-activity-70"
            onClick={(event) => ui.activate("system-activity-70", event)}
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
              data-native-key="system-activity-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="system-activity-72"
              ></path>
            </svg>
            {ui.text("system-activity-73", "Announcements")}
            <span className={ui.className("system-activity-74", "nw")} data-native-key="system-activity-74">
              {ui.text("system-activity-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="system-activity-76"
            onClick={(event) => ui.activate("system-activity-76", event)}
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
              data-native-key="system-activity-77"
            >
              <path d={"M3 3v18h18"} data-native-key="system-activity-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="system-activity-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="system-activity-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="system-activity-81"></rect>
            </svg>
            {ui.text("system-activity-82", "Reports")}
          </a>
          <h6 data-native-key="system-activity-83">{ui.text("system-activity-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="system-activity-85"
            onClick={(event) => ui.activate("system-activity-85", event)}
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
              data-native-key="system-activity-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="system-activity-87"
              ></path>
            </svg>
            {ui.text("system-activity-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="system-activity-89"
            onClick={(event) => ui.activate("system-activity-89", event)}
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
              data-native-key="system-activity-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="system-activity-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="system-activity-92"
              ></path>
            </svg>
            {ui.text("system-activity-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="system-activity-94"
            onClick={(event) => ui.activate("system-activity-94", event)}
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
              data-native-key="system-activity-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="system-activity-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="system-activity-97"></path>
            </svg>
            {ui.text("system-activity-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="system-activity-99"
            onClick={(event) => ui.activate("system-activity-99", event)}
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
              data-native-key="system-activity-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="system-activity-101"
              ></path>
            </svg>
            {ui.text("system-activity-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            className={ui.className("system-activity-103", "on")}
            aria-current={"page"}
            title={"Opens the System activity tab"}
            data-native-key="system-activity-103"
            onClick={(event) => ui.activate("system-activity-103", event)}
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
              data-native-key="system-activity-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="system-activity-105"></path>
            </svg>
            {ui.text("system-activity-106", "System activity")}
            <span className={ui.className("system-activity-107", "nw")} data-native-key="system-activity-107">
              {ui.text("system-activity-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="system-activity-109"
            onClick={(event) => ui.activate("system-activity-109", event)}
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
              data-native-key="system-activity-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="system-activity-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="system-activity-112"></path>
            </svg>
            {ui.text("system-activity-113", "Reporting timings")}
            <span className={ui.className("system-activity-114", "nw")} data-native-key="system-activity-114">
              {ui.text("system-activity-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="system-activity-116"
            onClick={(event) => ui.activate("system-activity-116", event)}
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
              data-native-key="system-activity-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="system-activity-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="system-activity-119"
              ></path>
            </svg>
            {ui.text("system-activity-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="system-activity-121"
            onClick={(event) => ui.activate("system-activity-121", event)}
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
              data-native-key="system-activity-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="system-activity-123"
              ></path>
            </svg>
            {ui.text("system-activity-124", "Trash")}
            <span className={ui.className("system-activity-125", "nw")} data-native-key="system-activity-125">
              {ui.text("system-activity-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("system-activity-127", "\n  ")}
        <div
          className={ui.className("system-activity-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="system-activity-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("system-activity-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="system-activity-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="system-activity-131">
            <div
              className={ui.className("system-activity-132", "ws-name")}
              data-native-key="system-activity-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("system-activity-134", "ws-meta")}
              data-native-key="system-activity-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("system-activity-136", "\n")}
      </aside>
      {ui.text("system-activity-137", "\n\n")}
      <div className={ui.className("system-activity-138", "main")} data-native-key="system-activity-138">
        {ui.text("system-activity-139", "\n  ")}
        <header className={ui.className("system-activity-140", "top")} data-native-key="system-activity-140">
          {ui.text("system-activity-141", "\n    ")}
          <div
            className={ui.className("system-activity-142", "crumb")}
            id={"crumb"}
            data-native-key="system-activity-142"
          >
            {ui.text("system-activity-143", "Workspace › ")}
            <b data-native-key="system-activity-144">{ui.text("system-activity-145", "Activities")}</b>
          </div>
          {ui.text("system-activity-146", "\n    ")}
          <div
            className={ui.className("system-activity-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="system-activity-147"
            onClick={(event) => ui.activate("system-activity-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="system-activity-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="system-activity-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="system-activity-150"></path>
            </svg>
            {ui.text("system-activity-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("system-activity-152", "\n    ")}
          <div
            className={ui.className("system-activity-153", "me")}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="system-activity-153"
            onClick={(event) => ui.activate("system-activity-153", event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"var(--red)"}
              strokeWidth={"1.8"}
              data-native-key="system-activity-154"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="system-activity-155"
              ></path>
            </svg>
            <div className={ui.className("system-activity-156", "av")} data-native-key="system-activity-156">
              {ui.text("system-activity-157", "RR")}
            </div>
            <div data-native-key="system-activity-158">
              <b data-native-key="system-activity-159">{ui.text("system-activity-160", "Rajender Reddy")}</b>
              <small data-native-key="system-activity-161">{ui.text("system-activity-162", "Admin")}</small>
            </div>
          </div>
          {ui.text("system-activity-163", "\n  ")}
        </header>
        {ui.text("system-activity-164", "\n\n  ")}
        <div className={ui.className("system-activity-165", "wrap")} data-native-key="system-activity-165">
          {ui.text("system-activity-166", "\n   ")}
          <div id={"mainview"} data-native-key="system-activity-167">
            {ui.text("system-activity-168", "\n    ")}
            <div className={ui.className("system-activity-169", "hd")} data-native-key="system-activity-169">
              {ui.text("system-activity-170", "\n      ")}
              <div data-native-key="system-activity-171">
                {ui.text("system-activity-172", "\n        ")}
                <h1 data-native-key="system-activity-173">
                  {ui.heading("system-activity-174", "System ")}
                  <em data-native-key="system-activity-175">{ui.text("system-activity-176", "activity.")}</em>
                </h1>
                {ui.text("system-activity-177", "\n        ")}
                <div
                  className={ui.className("system-activity-178", "sub")}
                  id={"subline"}
                  data-native-key="system-activity-178"
                >
                  {ui.text("system-activity-179", "51 audit logs for 03 Dec 2026 · recorded automatically")}
                </div>
                {ui.text("system-activity-180", "\n      ")}
              </div>
              {ui.text("system-activity-181", "\n      ")}
              <div className={ui.className("system-activity-182", "r")} data-native-key="system-activity-182">
                {ui.text("system-activity-183", "\n        ")}
                <label
                  className={ui.className("system-activity-184", "pill")}
                  data-native-key="system-activity-184"
                >
                  <svg
                    width={"14"}
                    height={"14"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    data-native-key="system-activity-185"
                  >
                    <circle cx={"11"} cy={"11"} r={"7"} data-native-key="system-activity-186"></circle>
                    <path d={"m20 20-3.5-3.5"} data-native-key="system-activity-187"></path>
                  </svg>
                  <input
                    id={"q"}
                    placeholder={"Search logs…"}
                    autoComplete={"off"}
                    data-native-key="system-activity-188"
                    value={ui.value("system-activity-188", "")}
                    onChange={(event) => ui.change("system-activity-188", event.target.value, event)}
                  />
                </label>
                {ui.text("system-activity-189", "\n        ")}
                <button
                  className={ui.className("system-activity-190", "btn")}
                  id={"csv"}
                  type={"button"}
                  data-native-key="system-activity-190"
                  onClick={(event) => ui.activate("system-activity-190", event)}
                >
                  <svg
                    width={"14"}
                    height={"14"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    data-native-key="system-activity-191"
                  >
                    <path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key="system-activity-192"></path>
                  </svg>
                  {ui.text("system-activity-193", "Export filtered")}
                </button>
                {ui.text("system-activity-194", "\n        ")}
                <button
                  className={ui.className("system-activity-195", "btn pri")}
                  id={"dlall"}
                  type={"button"}
                  data-native-key="system-activity-195"
                  onClick={(event) => ui.activate("system-activity-195", event)}
                >
                  <svg
                    width={"14"}
                    height={"14"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    data-native-key="system-activity-196"
                  >
                    <path d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"} data-native-key="system-activity-197"></path>
                  </svg>
                  {ui.text("system-activity-198", "Download all activity")}
                </button>
                {ui.text("system-activity-199", "\n        ")}
                <button
                  className={ui.className("system-activity-200", "btn")}
                  id={"pdf"}
                  type={"button"}
                  data-native-key="system-activity-200"
                  onClick={(event) => ui.activate("system-activity-200", event)}
                >
                  <svg
                    width={"14"}
                    height={"14"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    data-native-key="system-activity-201"
                  >
                    <path d={"M6 2h9l5 5v15H6z"} data-native-key="system-activity-202"></path>
                    <path d={"M14 2v6h6"} data-native-key="system-activity-203"></path>
                  </svg>
                  {ui.text("system-activity-204", "Day report (PDF)")}
                </button>
                {ui.text("system-activity-205", "\n      ")}
              </div>
              {ui.text("system-activity-206", "\n    ")}
            </div>
            {ui.text("system-activity-207", "\n\n    ")}
            <div
              className={ui.className("system-activity-208", "admnote")}
              data-native-key="system-activity-208"
            >
              <svg
                width={"16"}
                height={"16"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.9"}
                data-native-key="system-activity-209"
              >
                <rect
                  x={"5"}
                  y={"11"}
                  width={"14"}
                  height={"9"}
                  rx={"2"}
                  data-native-key="system-activity-210"
                ></rect>
                <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="system-activity-211"></path>
              </svg>
              <span data-native-key="system-activity-212">
                <b data-native-key="system-activity-213">{ui.text("system-activity-214", "Admin only.")}</b>
                {ui.text(
                  "system-activity-215",
                  " Every action by members, managers and admins is written to this one log automatically. Entries cannot be edited or deleted, and they are kept for 12 months.",
                )}
              </span>
            </div>
            {ui.text("system-activity-216", "\n\n    ")}
            <div
              className={ui.className("system-activity-217", "tabs")}
              data-native-key="system-activity-217"
            >
              {ui.text("system-activity-218", "\n      ")}
              <button
                className={ui.className("system-activity-219", "tab on")}
                data-tab={"log"}
                type={"button"}
                data-native-key="system-activity-219"
                onClick={(event) => ui.activate("system-activity-219", event)}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                  data-native-key="system-activity-220"
                >
                  <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="system-activity-221"></path>
                </svg>
                {ui.text("system-activity-222", "Activity Log")}
              </button>
              {ui.text("system-activity-223", "\n      ")}
              <button
                className={ui.className("system-activity-224", "tab")}
                data-tab={"all"}
                type={"button"}
                data-native-key="system-activity-224"
                onClick={(event) => ui.activate("system-activity-224", event)}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  data-native-key="system-activity-225"
                >
                  <rect
                    x={"3"}
                    y={"4"}
                    width={"18"}
                    height={"16"}
                    rx={"2"}
                    data-native-key="system-activity-226"
                  ></rect>
                  <path d={"M3 10h18M9 4v16"} data-native-key="system-activity-227"></path>
                </svg>
                {ui.text("system-activity-228", "All data")}
              </button>
              {ui.text("system-activity-229", "\n      ")}
              <button
                className={ui.className("system-activity-230", "tab")}
                data-tab={"notif"}
                type={"button"}
                data-native-key="system-activity-230"
                onClick={(event) => ui.activate("system-activity-230", event)}
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  data-native-key="system-activity-231"
                >
                  <path
                    d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                    data-native-key="system-activity-232"
                  ></path>
                </svg>
                {ui.text("system-activity-233", "Notifications ")}
                <span
                  className={ui.className("system-activity-234", "b")}
                  id={"nb"}
                  data-native-key="system-activity-234"
                >
                  {ui.text("system-activity-235", "5")}
                </span>
              </button>
              {ui.text("system-activity-236", "\n    ")}
            </div>
            {ui.text("system-activity-237", "\n\n    ")}
            <section id={"p-log"} data-native-key="system-activity-238">
              {ui.text("system-activity-239", "\n      ")}
              <div
                className={ui.className("system-activity-240", "kpis")}
                id={"kpis"}
                data-native-key="system-activity-240"
              >
                <div
                  className={ui.className("system-activity-241", "kpi on")}
                  data-k={"all"}
                  data-native-key="system-activity-241"
                  onClick={(event) => ui.activate("system-activity-241", event)}
                >
                  <div
                    className={ui.className("system-activity-242", "l")}
                    data-native-key="system-activity-242"
                  >
                    {ui.text("system-activity-243", "Total activities")}
                  </div>
                  <div
                    className={ui.className("system-activity-244", "v")}
                    data-native-key="system-activity-244"
                  >
                    {ui.text("system-activity-245", "51")}
                  </div>
                  <div
                    className={ui.className("system-activity-246", "s")}
                    data-native-key="system-activity-246"
                  >
                    {ui.text("system-activity-247", "8 people active")}
                  </div>
                </div>
                <div
                  className={ui.className("system-activity-248", "kpi")}
                  data-k={"auth"}
                  data-native-key="system-activity-248"
                  onClick={(event) => ui.activate("system-activity-248", event)}
                >
                  <div
                    className={ui.className("system-activity-249", "l")}
                    data-native-key="system-activity-249"
                  >
                    {ui.text("system-activity-250", "Sign-ins & outs")}
                  </div>
                  <div
                    className={ui.className("system-activity-251", "v")}
                    data-native-key="system-activity-251"
                  >
                    {ui.text("system-activity-252", "15")}
                  </div>
                  <div
                    className={ui.className("system-activity-253", "s")}
                    data-native-key="system-activity-253"
                  >
                    {ui.text("system-activity-254", "1 failed")}
                  </div>
                </div>
                <div
                  className={ui.className("system-activity-255", "kpi")}
                  data-k={"changes"}
                  data-native-key="system-activity-255"
                  onClick={(event) => ui.activate("system-activity-255", event)}
                >
                  <div
                    className={ui.className("system-activity-256", "l")}
                    data-native-key="system-activity-256"
                  >
                    {ui.text("system-activity-257", "Records changed")}
                  </div>
                  <div
                    className={ui.className("system-activity-258", "v")}
                    data-native-key="system-activity-258"
                  >
                    {ui.text("system-activity-259", "19")}
                  </div>
                  <div
                    className={ui.className("system-activity-260", "s")}
                    data-native-key="system-activity-260"
                  >
                    {ui.text("system-activity-261", "create · edit · delete")}
                  </div>
                </div>
                <div
                  className={ui.className("system-activity-262", "kpi")}
                  data-k={"field"}
                  data-native-key="system-activity-262"
                  onClick={(event) => ui.activate("system-activity-262", event)}
                >
                  <div
                    className={ui.className("system-activity-263", "l")}
                    data-native-key="system-activity-263"
                  >
                    {ui.text("system-activity-264", "Field activity")}
                  </div>
                  <div
                    className={ui.className("system-activity-265", "v")}
                    data-native-key="system-activity-265"
                  >
                    {ui.text("system-activity-266", "10")}
                  </div>
                  <div
                    className={ui.className("system-activity-267", "s")}
                    data-native-key="system-activity-267"
                  >
                    {ui.text("system-activity-268", "check-ins & outs")}
                  </div>
                </div>
                <div
                  className={ui.className("system-activity-269", "kpi")}
                  data-k={"export"}
                  data-native-key="system-activity-269"
                  onClick={(event) => ui.activate("system-activity-269", event)}
                >
                  <div
                    className={ui.className("system-activity-270", "l")}
                    data-native-key="system-activity-270"
                  >
                    {ui.text("system-activity-271", "Exports")}
                  </div>
                  <div
                    className={ui.className("system-activity-272", "v")}
                    data-native-key="system-activity-272"
                  >
                    {ui.text("system-activity-273", "3")}
                  </div>
                  <div
                    className={ui.className("system-activity-274", "s")}
                    data-native-key="system-activity-274"
                  >
                    {ui.text("system-activity-275", "reports & data")}
                  </div>
                </div>
                <div
                  className={ui.className("system-activity-276", "kpi")}
                  data-k={"alerts"}
                  data-native-key="system-activity-276"
                  onClick={(event) => ui.activate("system-activity-276", event)}
                >
                  <div
                    className={ui.className("system-activity-277", "l")}
                    data-native-key="system-activity-277"
                  >
                    {ui.text("system-activity-278", "Needs a look")}
                  </div>
                  <div
                    className={ui.className("system-activity-279", "v")}
                    data-native-key="system-activity-279"
                  >
                    {ui.text("system-activity-280", "4")}
                  </div>
                  <div
                    className={ui.className("system-activity-281", "s")}
                    data-native-key="system-activity-281"
                  >
                    {ui.text("system-activity-282", "failed · deleted · settings")}
                  </div>
                </div>
              </div>
              {ui.text("system-activity-283", "\n\n      ")}
              <div
                className={ui.className("system-activity-284", "filters")}
                data-native-key="system-activity-284"
              >
                {ui.text("system-activity-285", "\n        ")}
                <div
                  className={ui.className("system-activity-286", "fl")}
                  data-native-key="system-activity-286"
                >
                  <label data-native-key="system-activity-287">
                    {ui.text("system-activity-288", "Date")}
                  </label>
                  <input
                    type={"date"}
                    id={"fdate"}
                    data-native-key="system-activity-289"
                    value={ui.value("system-activity-289", "2026-12-03")}
                    onChange={(event) => ui.change("system-activity-289", event.target.value, event)}
                  />
                </div>
                {ui.text("system-activity-290", "\n        ")}
                <div
                  className={ui.className("system-activity-291", "fl")}
                  data-native-key="system-activity-291"
                >
                  <label data-native-key="system-activity-292">
                    {ui.text("system-activity-293", "Role")}
                  </label>
                  <div
                    className={ui.className("system-activity-294", "chips")}
                    id={"roleChips"}
                    data-native-key="system-activity-294"
                  >
                    {ui.text("system-activity-295", "\n          ")}
                    <button
                      className={ui.className("system-activity-296", "chip on")}
                      data-r={"All"}
                      type={"button"}
                      data-native-key="system-activity-296"
                      onClick={(event) => ui.activate("system-activity-296", event)}
                    >
                      {ui.text("system-activity-297", "All")}
                    </button>
                    <button
                      className={ui.className("system-activity-298", "chip")}
                      data-r={"Member"}
                      type={"button"}
                      data-native-key="system-activity-298"
                      onClick={(event) => ui.activate("system-activity-298", event)}
                    >
                      {ui.text("system-activity-299", "Members")}
                    </button>
                    <button
                      className={ui.className("system-activity-300", "chip")}
                      data-r={"Manager"}
                      type={"button"}
                      data-native-key="system-activity-300"
                      onClick={(event) => ui.activate("system-activity-300", event)}
                    >
                      {ui.text("system-activity-301", "Managers")}
                    </button>
                    <button
                      className={ui.className("system-activity-302", "chip")}
                      data-r={"Admin"}
                      type={"button"}
                      data-native-key="system-activity-302"
                      onClick={(event) => ui.activate("system-activity-302", event)}
                    >
                      {ui.text("system-activity-303", "Admins")}
                    </button>
                  </div>
                </div>
                {ui.text("system-activity-304", "\n        ")}
                <div
                  className={ui.className("system-activity-305", "fl")}
                  data-native-key="system-activity-305"
                >
                  <label data-native-key="system-activity-306">
                    {ui.text("system-activity-307", "Person")}
                  </label>
                  <select
                    id={"fuser"}
                    data-native-key="system-activity-308"
                    value={ui.value("system-activity-308", "All")}
                    onChange={(event) => ui.change("system-activity-308", event.target.value, event)}
                  >
                    <option data-native-key="system-activity-309">
                      {ui.text("system-activity-310", "Everyone")}
                    </option>
                    <option data-native-key="system-activity-311">
                      {ui.text("system-activity-312", "Rajender Reddy")}
                    </option>
                    <option data-native-key="system-activity-313">
                      {ui.text("system-activity-314", "Sneha Verma")}
                    </option>
                    <option data-native-key="system-activity-315">
                      {ui.text("system-activity-316", "Dhiraj")}
                    </option>
                    <option data-native-key="system-activity-317">
                      {ui.text("system-activity-318", "Akshay")}
                    </option>
                    <option data-native-key="system-activity-319">
                      {ui.text("system-activity-320", "Ravi Kumar")}
                    </option>
                    <option data-native-key="system-activity-321">
                      {ui.text("system-activity-322", "Anil")}
                    </option>
                    <option data-native-key="system-activity-323">
                      {ui.text("system-activity-324", "Priya")}
                    </option>
                    <option data-native-key="system-activity-325">
                      {ui.text("system-activity-326", "Naveen Kumar S")}
                    </option>
                  </select>
                </div>
                {ui.text("system-activity-327", "\n        ")}
                <div
                  className={ui.className("system-activity-328", "fl")}
                  data-native-key="system-activity-328"
                >
                  <label data-native-key="system-activity-329">
                    {ui.text("system-activity-330", "Module")}
                  </label>
                  <select
                    id={"fmod"}
                    data-native-key="system-activity-331"
                    value={ui.value("system-activity-331", "All")}
                    onChange={(event) => ui.change("system-activity-331", event.target.value, event)}
                  >
                    <option data-native-key="system-activity-332">
                      {ui.text("system-activity-333", "All modules")}
                    </option>
                    <option data-native-key="system-activity-334">
                      {ui.text("system-activity-335", "Attendance")}
                    </option>
                    <option data-native-key="system-activity-336">
                      {ui.text("system-activity-337", "Auth")}
                    </option>
                    <option data-native-key="system-activity-338">
                      {ui.text("system-activity-339", "Field activity")}
                    </option>
                    <option data-native-key="system-activity-340">
                      {ui.text("system-activity-341", "Lead")}
                    </option>
                    <option data-native-key="system-activity-342">
                      {ui.text("system-activity-343", "Leave")}
                    </option>
                    <option data-native-key="system-activity-344">
                      {ui.text("system-activity-345", "People")}
                    </option>
                    <option data-native-key="system-activity-346">
                      {ui.text("system-activity-347", "Proposal")}
                    </option>
                    <option data-native-key="system-activity-348">
                      {ui.text("system-activity-349", "Reports")}
                    </option>
                    <option data-native-key="system-activity-350">
                      {ui.text("system-activity-351", "Settings")}
                    </option>
                    <option data-native-key="system-activity-352">
                      {ui.text("system-activity-353", "Task")}
                    </option>
                  </select>
                </div>
                {ui.text("system-activity-354", "\n        ")}
                <div
                  className={ui.className("system-activity-355", "fl")}
                  data-native-key="system-activity-355"
                >
                  <label data-native-key="system-activity-356">
                    {ui.text("system-activity-357", "Action")}
                  </label>
                  <select
                    id={"fact"}
                    data-native-key="system-activity-358"
                    value={ui.value("system-activity-358", "All")}
                    onChange={(event) => ui.change("system-activity-358", event.target.value, event)}
                  >
                    <option data-native-key="system-activity-359">
                      {ui.text("system-activity-360", "All actions")}
                    </option>
                    <option data-native-key="system-activity-361">
                      {ui.text("system-activity-362", "Login")}
                    </option>
                    <option data-native-key="system-activity-363">
                      {ui.text("system-activity-364", "Logout")}
                    </option>
                    <option data-native-key="system-activity-365">
                      {ui.text("system-activity-366", "Failed login")}
                    </option>
                    <option data-native-key="system-activity-367">
                      {ui.text("system-activity-368", "Created")}
                    </option>
                    <option data-native-key="system-activity-369">
                      {ui.text("system-activity-370", "Updated")}
                    </option>
                    <option data-native-key="system-activity-371">
                      {ui.text("system-activity-372", "Deleted")}
                    </option>
                    <option data-native-key="system-activity-373">
                      {ui.text("system-activity-374", "Approved")}
                    </option>
                    <option data-native-key="system-activity-375">
                      {ui.text("system-activity-376", "Check-in")}
                    </option>
                    <option data-native-key="system-activity-377">
                      {ui.text("system-activity-378", "Export")}
                    </option>
                    <option data-native-key="system-activity-379">
                      {ui.text("system-activity-380", "Settings")}
                    </option>
                    <option data-native-key="system-activity-381">
                      {ui.text("system-activity-382", "Leave")}
                    </option>
                    <option data-native-key="system-activity-383">
                      {ui.text("system-activity-384", "Day completed")}
                    </option>
                    <option data-native-key="system-activity-385">
                      {ui.text("system-activity-386", "Attendance")}
                    </option>
                  </select>
                </div>
                {ui.text("system-activity-387", "\n        ")}
                <div
                  className={ui.className("system-activity-388", "fl")}
                  data-native-key="system-activity-388"
                >
                  <label data-native-key="system-activity-389">
                    {ui.text("system-activity-390", "Time")}
                  </label>
                  <select
                    id={"ftime"}
                    data-native-key="system-activity-391"
                    value={ui.value("system-activity-391", "all")}
                    onChange={(event) => ui.change("system-activity-391", event.target.value, event)}
                  >
                    <option data-native-key="system-activity-392">
                      {ui.text("system-activity-393", "Whole day")}
                    </option>
                    <option data-native-key="system-activity-394">
                      {ui.text("system-activity-395", "Morning · before 12 pm")}
                    </option>
                    <option data-native-key="system-activity-396">
                      {ui.text("system-activity-397", "Afternoon · 12 – 5 pm")}
                    </option>
                    <option data-native-key="system-activity-398">
                      {ui.text("system-activity-399", "Evening · after 5 pm")}
                    </option>
                  </select>
                </div>
                {ui.text("system-activity-400", "\n        ")}
                <div
                  className={ui.className("system-activity-401", "fspace")}
                  data-native-key="system-activity-401"
                >
                  <button
                    className={ui.className("system-activity-402", "btn")}
                    id={"reset"}
                    type={"button"}
                    data-native-key="system-activity-402"
                    onClick={(event) => ui.activate("system-activity-402", event)}
                  >
                    {ui.text("system-activity-403", "Reset filters")}
                  </button>
                </div>
                {ui.text("system-activity-404", "\n      ")}
              </div>
              {ui.text("system-activity-405", "\n\n      ")}
              <div
                className={ui.className("system-activity-406", "cols")}
                data-native-key="system-activity-406"
              >
                {ui.text("system-activity-407", "\n        ")}
                <div data-native-key="system-activity-408">
                  {ui.text("system-activity-409", "\n          ")}
                  <div id={"feed"} data-native-key="system-activity-410">
                    <div
                      className={ui.className("system-activity-411", "day")}
                      data-native-key="system-activity-411"
                    >
                      {ui.text("system-activity-412", "Evening")}
                    </div>
                    <div
                      className={ui.className("system-activity-413", "ev")}
                      data-id={"EVT-48250"}
                      data-native-key="system-activity-413"
                      onClick={(event) => ui.activate("system-activity-413", event)}
                    >
                      <div
                        className={ui.className("system-activity-414", "ic")}
                        style={{ background: "#EEE7F6", borderColor: "#EEE7F6" }}
                        data-native-key="system-activity-414"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#6B4C9A"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-415"
                        >
                          <path
                            d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"}
                            data-native-key="system-activity-416"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-417", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-417"
                        onClick={(event) => ui.activate("system-activity-417", event)}
                      >
                        <div
                          className={ui.className("system-activity-418", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-418"
                        >
                          <b data-native-key="system-activity-419">
                            {ui.text("system-activity-420", "Rajender Reddy")}
                          </b>
                          <span
                            className={ui.className("system-activity-421", "role Admin")}
                            data-native-key="system-activity-421"
                          >
                            {ui.text("system-activity-422", "Admin")}
                          </span>
                          <span
                            className={ui.className("system-activity-423", "tag")}
                            style={{ background: "#EEE7F6", color: "#6B4C9A" }}
                            data-native-key="system-activity-423"
                          >
                            {ui.text("system-activity-424", "Export")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-425", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-425"
                            onClick={(event) => ui.activate("system-activity-425", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-426", "d")}
                          data-native-key="system-activity-426"
                        >
                          {ui.text(
                            "system-activity-427",
                            "Rajender Reddy downloaded today’s Field Activity report (PDF)",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-428", "obj")}
                          data-native-key="system-activity-428"
                        >
                          <span data-native-key="system-activity-429">
                            {ui.text("system-activity-430", "Report")}
                          </span>
                          {ui.text("system-activity-431", "Field Activity report")}
                        </div>
                        <div
                          className={ui.className("system-activity-432", "m")}
                          data-native-key="system-activity-432"
                        >
                          <span data-native-key="system-activity-433">
                            {ui.text("system-activity-434", "03 Dec 2026, 08:31 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-435", "sep")}
                            data-native-key="system-activity-435"
                          ></span>
                          <span data-native-key="system-activity-436">
                            {ui.text("system-activity-437", "Reports")}
                          </span>
                          <span
                            className={ui.className("system-activity-438", "sep")}
                            data-native-key="system-activity-438"
                          ></span>
                          <span
                            className={ui.className("system-activity-439", "rec")}
                            data-native-key="system-activity-439"
                          >
                            {ui.text("system-activity-440", "RPT-FIELD")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-441", "ev")}
                      data-id={"EVT-48249"}
                      data-native-key="system-activity-441"
                      onClick={(event) => ui.activate("system-activity-441", event)}
                    >
                      <div
                        className={ui.className("system-activity-442", "ic")}
                        style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
                        data-native-key="system-activity-442"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#6B7A99"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-443"
                        >
                          <path
                            d={"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"}
                            data-native-key="system-activity-444"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-445", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-445"
                        onClick={(event) => ui.activate("system-activity-445", event)}
                      >
                        <div
                          className={ui.className("system-activity-446", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-446"
                        >
                          <b data-native-key="system-activity-447">
                            {ui.text("system-activity-448", "Akshay")}
                          </b>
                          <span
                            className={ui.className("system-activity-449", "role Member")}
                            data-native-key="system-activity-449"
                          >
                            {ui.text("system-activity-450", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-451", "tag")}
                            style={{ background: "#EDEFF5", color: "#6B7A99" }}
                            data-native-key="system-activity-451"
                          >
                            {ui.text("system-activity-452", "Logout")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-453", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-453"
                            onClick={(event) => ui.activate("system-activity-453", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-454", "d")}
                          data-native-key="system-activity-454"
                        >
                          {ui.text("system-activity-455", "Akshay logged out")}
                        </div>
                        <div
                          className={ui.className("system-activity-456", "m")}
                          data-native-key="system-activity-456"
                        >
                          <span data-native-key="system-activity-457">
                            {ui.text("system-activity-458", "03 Dec 2026, 08:08 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-459", "sep")}
                            data-native-key="system-activity-459"
                          ></span>
                          <span data-native-key="system-activity-460">
                            {ui.text("system-activity-461", "Auth")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-462", "ev")}
                      data-id={"EVT-48248"}
                      data-native-key="system-activity-462"
                      onClick={(event) => ui.activate("system-activity-462", event)}
                    >
                      <div
                        className={ui.className("system-activity-463", "ic")}
                        style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
                        data-native-key="system-activity-463"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#6B7A99"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-464"
                        >
                          <path
                            d={"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"}
                            data-native-key="system-activity-465"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-466", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-466"
                        onClick={(event) => ui.activate("system-activity-466", event)}
                      >
                        <div
                          className={ui.className("system-activity-467", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-467"
                        >
                          <b data-native-key="system-activity-468">
                            {ui.text("system-activity-469", "Dhiraj")}
                          </b>
                          <span
                            className={ui.className("system-activity-470", "role Manager")}
                            data-native-key="system-activity-470"
                          >
                            {ui.text("system-activity-471", "Manager")}
                          </span>
                          <span
                            className={ui.className("system-activity-472", "tag")}
                            style={{ background: "#EDEFF5", color: "#6B7A99" }}
                            data-native-key="system-activity-472"
                          >
                            {ui.text("system-activity-473", "Logout")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-474", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-474"
                            onClick={(event) => ui.activate("system-activity-474", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-475", "d")}
                          data-native-key="system-activity-475"
                        >
                          {ui.text("system-activity-476", "Dhiraj logged out")}
                        </div>
                        <div
                          className={ui.className("system-activity-477", "m")}
                          data-native-key="system-activity-477"
                        >
                          <span data-native-key="system-activity-478">
                            {ui.text("system-activity-479", "03 Dec 2026, 07:59 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-480", "sep")}
                            data-native-key="system-activity-480"
                          ></span>
                          <span data-native-key="system-activity-481">
                            {ui.text("system-activity-482", "Auth")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-483", "ev")}
                      data-id={"EVT-48247"}
                      data-native-key="system-activity-483"
                      onClick={(event) => ui.activate("system-activity-483", event)}
                    >
                      <div
                        className={ui.className("system-activity-484", "ic")}
                        style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
                        data-native-key="system-activity-484"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#6B7A99"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-485"
                        >
                          <path
                            d={"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"}
                            data-native-key="system-activity-486"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-487", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-487"
                        onClick={(event) => ui.activate("system-activity-487", event)}
                      >
                        <div
                          className={ui.className("system-activity-488", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-488"
                        >
                          <b data-native-key="system-activity-489">
                            {ui.text("system-activity-490", "Rajender Reddy")}
                          </b>
                          <span
                            className={ui.className("system-activity-491", "role Admin")}
                            data-native-key="system-activity-491"
                          >
                            {ui.text("system-activity-492", "Admin")}
                          </span>
                          <span
                            className={ui.className("system-activity-493", "tag")}
                            style={{ background: "#EDEFF5", color: "#6B7A99" }}
                            data-native-key="system-activity-493"
                          >
                            {ui.text("system-activity-494", "Login")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-495", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-495"
                            onClick={(event) => ui.activate("system-activity-495", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-496", "d")}
                          data-native-key="system-activity-496"
                        >
                          {ui.text("system-activity-497", "Rajender Reddy logged in")}
                        </div>
                        <div
                          className={ui.className("system-activity-498", "m")}
                          data-native-key="system-activity-498"
                        >
                          <span data-native-key="system-activity-499">
                            {ui.text("system-activity-500", "03 Dec 2026, 07:46 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-501", "sep")}
                            data-native-key="system-activity-501"
                          ></span>
                          <span data-native-key="system-activity-502">
                            {ui.text("system-activity-503", "Auth")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-504", "ev")}
                      data-id={"EVT-48246"}
                      data-native-key="system-activity-504"
                      onClick={(event) => ui.activate("system-activity-504", event)}
                    >
                      <div
                        className={ui.className("system-activity-505", "ic")}
                        style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
                        data-native-key="system-activity-505"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#6B7A99"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-506"
                        >
                          <path
                            d={"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"}
                            data-native-key="system-activity-507"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-508", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-508"
                        onClick={(event) => ui.activate("system-activity-508", event)}
                      >
                        <div
                          className={ui.className("system-activity-509", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-509"
                        >
                          <b data-native-key="system-activity-510">
                            {ui.text("system-activity-511", "Sneha Verma")}
                          </b>
                          <span
                            className={ui.className("system-activity-512", "role Member")}
                            data-native-key="system-activity-512"
                          >
                            {ui.text("system-activity-513", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-514", "tag")}
                            style={{ background: "#EDEFF5", color: "#6B7A99" }}
                            data-native-key="system-activity-514"
                          >
                            {ui.text("system-activity-515", "Logout")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-516", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-516"
                            onClick={(event) => ui.activate("system-activity-516", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-517", "d")}
                          data-native-key="system-activity-517"
                        >
                          {ui.text("system-activity-518", "Sneha Verma logged out")}
                        </div>
                        <div
                          className={ui.className("system-activity-519", "m")}
                          data-native-key="system-activity-519"
                        >
                          <span data-native-key="system-activity-520">
                            {ui.text("system-activity-521", "03 Dec 2026, 07:20 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-522", "sep")}
                            data-native-key="system-activity-522"
                          ></span>
                          <span data-native-key="system-activity-523">
                            {ui.text("system-activity-524", "Auth")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-525", "ev")}
                      data-id={"EVT-48245"}
                      data-native-key="system-activity-525"
                      onClick={(event) => ui.activate("system-activity-525", event)}
                    >
                      <div
                        className={ui.className("system-activity-526", "ic")}
                        style={{ background: "#E3ECF5", borderColor: "#E3ECF5" }}
                        data-native-key="system-activity-526"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#2F5D8A"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-527"
                        >
                          <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="system-activity-528"></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-529", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-529"
                        onClick={(event) => ui.activate("system-activity-529", event)}
                      >
                        <div
                          className={ui.className("system-activity-530", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-530"
                        >
                          <b data-native-key="system-activity-531">
                            {ui.text("system-activity-532", "Priya")}
                          </b>
                          <span
                            className={ui.className("system-activity-533", "role Manager")}
                            data-native-key="system-activity-533"
                          >
                            {ui.text("system-activity-534", "Manager")}
                          </span>
                          <span
                            className={ui.className("system-activity-535", "tag")}
                            style={{ background: "#E3ECF5", color: "#2F5D8A" }}
                            data-native-key="system-activity-535"
                          >
                            {ui.text("system-activity-536", "Updated")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-537", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-537"
                            onClick={(event) => ui.activate("system-activity-537", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-538", "d")}
                          data-native-key="system-activity-538"
                        >
                          {ui.text(
                            "system-activity-539",
                            "Priya reassigned “Bharat Polymers” from Anil to Ravi Kumar",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-540", "obj")}
                          data-native-key="system-activity-540"
                        >
                          <span data-native-key="system-activity-541">
                            {ui.text("system-activity-542", "Lead")}
                          </span>
                          {ui.text("system-activity-543", "Bharat Polymers")}
                        </div>
                        <div
                          className={ui.className("system-activity-544", "m")}
                          data-native-key="system-activity-544"
                        >
                          <span data-native-key="system-activity-545">
                            {ui.text("system-activity-546", "03 Dec 2026, 06:53 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-547", "sep")}
                            data-native-key="system-activity-547"
                          ></span>
                          <span data-native-key="system-activity-548">
                            {ui.text("system-activity-549", "Lead")}
                          </span>
                          <span
                            className={ui.className("system-activity-550", "sep")}
                            data-native-key="system-activity-550"
                          ></span>
                          <span
                            className={ui.className("system-activity-551", "rec")}
                            data-native-key="system-activity-551"
                          >
                            {ui.text("system-activity-552", "L-0176")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-553", "ev")}
                      data-id={"EVT-48243"}
                      data-native-key="system-activity-553"
                      onClick={(event) => ui.activate("system-activity-553", event)}
                    >
                      <div
                        className={ui.className("system-activity-554", "ic")}
                        style={{ background: "#EDEFF5", borderColor: "#EDEFF5" }}
                        data-native-key="system-activity-554"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#6B7A99"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-555"
                        >
                          <path
                            d={"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"}
                            data-native-key="system-activity-556"
                          ></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-557", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-557"
                        onClick={(event) => ui.activate("system-activity-557", event)}
                      >
                        <div
                          className={ui.className("system-activity-558", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-558"
                        >
                          <b data-native-key="system-activity-559">
                            {ui.text("system-activity-560", "Ravi Kumar")}
                          </b>
                          <span
                            className={ui.className("system-activity-561", "role Member")}
                            data-native-key="system-activity-561"
                          >
                            {ui.text("system-activity-562", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-563", "tag")}
                            style={{ background: "#EDEFF5", color: "#6B7A99" }}
                            data-native-key="system-activity-563"
                          >
                            {ui.text("system-activity-564", "Logout")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-565", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-565"
                            onClick={(event) => ui.activate("system-activity-565", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-566", "d")}
                          data-native-key="system-activity-566"
                        >
                          {ui.text("system-activity-567", "Ravi Kumar logged out")}
                        </div>
                        <div
                          className={ui.className("system-activity-568", "m")}
                          data-native-key="system-activity-568"
                        >
                          <span data-native-key="system-activity-569">
                            {ui.text("system-activity-570", "03 Dec 2026, 06:12 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-571", "sep")}
                            data-native-key="system-activity-571"
                          ></span>
                          <span data-native-key="system-activity-572">
                            {ui.text("system-activity-573", "Auth")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-574", "ev")}
                      data-id={"EVT-48241"}
                      data-native-key="system-activity-574"
                      onClick={(event) => ui.activate("system-activity-574", event)}
                    >
                      <div
                        className={ui.className("system-activity-575", "ic")}
                        style={{ background: "#E2F1E8", borderColor: "#E2F1E8" }}
                        data-native-key="system-activity-575"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#2E7D4F"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-576"
                        >
                          <path d={"m5 13 4 4L19 7"} data-native-key="system-activity-577"></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-578", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-578"
                        onClick={(event) => ui.activate("system-activity-578", event)}
                      >
                        <div
                          className={ui.className("system-activity-579", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-579"
                        >
                          <b data-native-key="system-activity-580">
                            {ui.text("system-activity-581", "Dhiraj")}
                          </b>
                          <span
                            className={ui.className("system-activity-582", "role Manager")}
                            data-native-key="system-activity-582"
                          >
                            {ui.text("system-activity-583", "Manager")}
                          </span>
                          <span
                            className={ui.className("system-activity-584", "tag")}
                            style={{ background: "#E2F1E8", color: "#2E7D4F" }}
                            data-native-key="system-activity-584"
                          >
                            {ui.text("system-activity-585", "Approved")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-586", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-586"
                            onClick={(event) => ui.activate("system-activity-586", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-587", "d")}
                          data-native-key="system-activity-587"
                        >
                          {ui.text(
                            "system-activity-588",
                            "Dhiraj approved a 3% discount on proposal “LPG conversion – MRK Castings”",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-589", "obj")}
                          data-native-key="system-activity-589"
                        >
                          <span data-native-key="system-activity-590">
                            {ui.text("system-activity-591", "Proposal")}
                          </span>
                          {ui.text("system-activity-592", "LPG conversion – MRK Castings")}
                        </div>
                        <div
                          className={ui.className("system-activity-593", "m")}
                          data-native-key="system-activity-593"
                        >
                          <span data-native-key="system-activity-594">
                            {ui.text("system-activity-595", "03 Dec 2026, 06:01 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-596", "sep")}
                            data-native-key="system-activity-596"
                          ></span>
                          <span data-native-key="system-activity-597">
                            {ui.text("system-activity-598", "Proposal")}
                          </span>
                          <span
                            className={ui.className("system-activity-599", "sep")}
                            data-native-key="system-activity-599"
                          ></span>
                          <span
                            className={ui.className("system-activity-600", "rec")}
                            data-native-key="system-activity-600"
                          >
                            {ui.text("system-activity-601", "PROP-0087")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-602", "ev")}
                      data-id={"EVT-48240"}
                      data-native-key="system-activity-602"
                      onClick={(event) => ui.activate("system-activity-602", event)}
                    >
                      <div
                        className={ui.className("system-activity-603", "ic")}
                        style={{ background: "#E3ECF5", borderColor: "#E3ECF5" }}
                        data-native-key="system-activity-603"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#2F5D8A"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-604"
                        >
                          <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="system-activity-605"></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-606", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-606"
                        onClick={(event) => ui.activate("system-activity-606", event)}
                      >
                        <div
                          className={ui.className("system-activity-607", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-607"
                        >
                          <b data-native-key="system-activity-608">
                            {ui.text("system-activity-609", "Sneha Verma")}
                          </b>
                          <span
                            className={ui.className("system-activity-610", "role Member")}
                            data-native-key="system-activity-610"
                          >
                            {ui.text("system-activity-611", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-612", "tag")}
                            style={{ background: "#E3ECF5", color: "#2F5D8A" }}
                            data-native-key="system-activity-612"
                          >
                            {ui.text("system-activity-613", "Updated")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-614", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-614"
                            onClick={(event) => ui.activate("system-activity-614", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-615", "d")}
                          data-native-key="system-activity-615"
                        >
                          {ui.text(
                            "system-activity-616",
                            "Sneha Verma sent proposal “LPG conversion – Deccan Alloys Pvt Ltd” (v1) to the customer by email",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-617", "obj")}
                          data-native-key="system-activity-617"
                        >
                          <span data-native-key="system-activity-618">
                            {ui.text("system-activity-619", "Proposal")}
                          </span>
                          {ui.text("system-activity-620", "LPG conversion – Deccan Alloys Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("system-activity-621", "m")}
                          data-native-key="system-activity-621"
                        >
                          <span data-native-key="system-activity-622">
                            {ui.text("system-activity-623", "03 Dec 2026, 05:57 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-624", "sep")}
                            data-native-key="system-activity-624"
                          ></span>
                          <span data-native-key="system-activity-625">
                            {ui.text("system-activity-626", "Proposal")}
                          </span>
                          <span
                            className={ui.className("system-activity-627", "sep")}
                            data-native-key="system-activity-627"
                          ></span>
                          <span
                            className={ui.className("system-activity-628", "rec")}
                            data-native-key="system-activity-628"
                          >
                            {ui.text("system-activity-629", "PROP-0092")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-630", "ev")}
                      data-id={"EVT-48239"}
                      data-native-key="system-activity-630"
                      onClick={(event) => ui.activate("system-activity-630", event)}
                    >
                      <div
                        className={ui.className("system-activity-631", "ic")}
                        style={{ background: "#E2F1E8", borderColor: "#E2F1E8" }}
                        data-native-key="system-activity-631"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#2E7D4F"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-632"
                        >
                          <path d={"M12 5v14M5 12h14"} data-native-key="system-activity-633"></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-634", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-634"
                        onClick={(event) => ui.activate("system-activity-634", event)}
                      >
                        <div
                          className={ui.className("system-activity-635", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-635"
                        >
                          <b data-native-key="system-activity-636">
                            {ui.text("system-activity-637", "Sneha Verma")}
                          </b>
                          <span
                            className={ui.className("system-activity-638", "role Member")}
                            data-native-key="system-activity-638"
                          >
                            {ui.text("system-activity-639", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-640", "tag")}
                            style={{ background: "#E2F1E8", color: "#2E7D4F" }}
                            data-native-key="system-activity-640"
                          >
                            {ui.text("system-activity-641", "Created")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-642", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-642"
                            onClick={(event) => ui.activate("system-activity-642", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-643", "d")}
                          data-native-key="system-activity-643"
                        >
                          {ui.text(
                            "system-activity-644",
                            "Sneha Verma created proposal “LPG conversion – Deccan Alloys Pvt Ltd” from lead “Deccan Alloys Pvt Ltd” · ₹ 38.4 L",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-645", "obj")}
                          data-native-key="system-activity-645"
                        >
                          <span data-native-key="system-activity-646">
                            {ui.text("system-activity-647", "Proposal")}
                          </span>
                          {ui.text("system-activity-648", "LPG conversion – Deccan Alloys Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("system-activity-649", "m")}
                          data-native-key="system-activity-649"
                        >
                          <span data-native-key="system-activity-650">
                            {ui.text("system-activity-651", "03 Dec 2026, 05:51 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-652", "sep")}
                            data-native-key="system-activity-652"
                          ></span>
                          <span data-native-key="system-activity-653">
                            {ui.text("system-activity-654", "Proposal")}
                          </span>
                          <span
                            className={ui.className("system-activity-655", "sep")}
                            data-native-key="system-activity-655"
                          ></span>
                          <span
                            className={ui.className("system-activity-656", "rec")}
                            data-native-key="system-activity-656"
                          >
                            {ui.text("system-activity-657", "PROP-0092")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-658", "ev")}
                      data-id={"EVT-48238"}
                      data-native-key="system-activity-658"
                      onClick={(event) => ui.activate("system-activity-658", event)}
                    >
                      <div
                        className={ui.className("system-activity-659", "ic")}
                        style={{ background: "#E2F1E8", borderColor: "#E2F1E8" }}
                        data-native-key="system-activity-659"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#2E7D4F"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-660"
                        >
                          <path d={"M12 5v14M5 12h14"} data-native-key="system-activity-661"></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-662", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-662"
                        onClick={(event) => ui.activate("system-activity-662", event)}
                      >
                        <div
                          className={ui.className("system-activity-663", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-663"
                        >
                          <b data-native-key="system-activity-664">
                            {ui.text("system-activity-665", "Sneha Verma")}
                          </b>
                          <span
                            className={ui.className("system-activity-666", "role Member")}
                            data-native-key="system-activity-666"
                          >
                            {ui.text("system-activity-667", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-668", "tag")}
                            style={{ background: "#E2F1E8", color: "#2E7D4F" }}
                            data-native-key="system-activity-668"
                          >
                            {ui.text("system-activity-669", "Created")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-670", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-670"
                            onClick={(event) => ui.activate("system-activity-670", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-671", "d")}
                          data-native-key="system-activity-671"
                        >
                          {ui.text(
                            "system-activity-672",
                            "Sneha Verma created “Prepare LPG conversion proposal – Deccan Alloys”",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-673", "obj")}
                          data-native-key="system-activity-673"
                        >
                          <span data-native-key="system-activity-674">
                            {ui.text("system-activity-675", "Task")}
                          </span>
                          {ui.text("system-activity-676", "Prepare LPG conversion proposal – Deccan Alloys")}
                        </div>
                        <div
                          className={ui.className("system-activity-677", "m")}
                          data-native-key="system-activity-677"
                        >
                          <span data-native-key="system-activity-678">
                            {ui.text("system-activity-679", "03 Dec 2026, 05:41 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-680", "sep")}
                            data-native-key="system-activity-680"
                          ></span>
                          <span data-native-key="system-activity-681">
                            {ui.text("system-activity-682", "Task")}
                          </span>
                          <span
                            className={ui.className("system-activity-683", "sep")}
                            data-native-key="system-activity-683"
                          ></span>
                          <span
                            className={ui.className("system-activity-684", "rec")}
                            data-native-key="system-activity-684"
                          >
                            {ui.text("system-activity-685", "TSK-1884")}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={ui.className("system-activity-686", "ev")}
                      data-id={"EVT-48242"}
                      data-native-key="system-activity-686"
                      onClick={(event) => ui.activate("system-activity-686", event)}
                    >
                      <div
                        className={ui.className("system-activity-687", "ic")}
                        style={{ background: "#D9EBE2", borderColor: "#D9EBE2" }}
                        data-native-key="system-activity-687"
                      >
                        <svg
                          width={"15"}
                          height={"15"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"#0F4A3A"}
                          strokeWidth={"1.8"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          data-native-key="system-activity-688"
                        >
                          <path d={"M5 21V4M5 4h11l-2 4 2 4H5"} data-native-key="system-activity-689"></path>
                        </svg>
                      </div>
                      <div
                        className={ui.className("system-activity-690", "card v11box")}
                        tabIndex={"0"}
                        role={"button"}
                        data-native-key="system-activity-690"
                        onClick={(event) => ui.activate("system-activity-690", event)}
                      >
                        <div
                          className={ui.className("system-activity-691", "t v11h")}
                          aria-expanded={"true"}
                          tabIndex={"0"}
                          data-native-key="system-activity-691"
                        >
                          <b data-native-key="system-activity-692">
                            {ui.text("system-activity-693", "Ravi Kumar")}
                          </b>
                          <span
                            className={ui.className("system-activity-694", "role Member")}
                            data-native-key="system-activity-694"
                          >
                            {ui.text("system-activity-695", "Member")}
                          </span>
                          <span
                            className={ui.className("system-activity-696", "tag")}
                            style={{ background: "#D9EBE2", color: "#0F4A3A" }}
                            data-native-key="system-activity-696"
                          >
                            {ui.text("system-activity-697", "Day completed")}
                          </span>
                          <button
                            type={"button"}
                            className={ui.className("system-activity-698", "v11chev")}
                            aria-label={"Fold or open this box"}
                            tabIndex={"-1"}
                            data-native-key="system-activity-698"
                            onClick={(event) => ui.activate("system-activity-698", event)}
                          ></button>
                        </div>
                        <div
                          className={ui.className("system-activity-699", "d")}
                          data-native-key="system-activity-699"
                        >
                          {ui.text(
                            "system-activity-700",
                            "Ravi Kumar completed the day · 3 stops · 25 km · full day report ready",
                          )}
                        </div>
                        <div
                          className={ui.className("system-activity-701", "obj")}
                          data-native-key="system-activity-701"
                        >
                          <span data-native-key="system-activity-702">
                            {ui.text("system-activity-703", "Attendance")}
                          </span>
                          {ui.text("system-activity-704", "Ravi Kumar · day report")}
                        </div>
                        <div
                          className={ui.className("system-activity-705", "m")}
                          data-native-key="system-activity-705"
                        >
                          <span data-native-key="system-activity-706">
                            {ui.text("system-activity-707", "03 Dec 2026, 05:35 pm")}
                          </span>
                          <span
                            className={ui.className("system-activity-708", "sep")}
                            data-native-key="system-activity-708"
                          ></span>
                          <span data-native-key="system-activity-709">
                            {ui.text("system-activity-710", "Field activity")}
                          </span>
                          <span
                            className={ui.className("system-activity-711", "sep")}
                            data-native-key="system-activity-711"
                          ></span>
                          <span
                            className={ui.className("system-activity-712", "rec")}
                            data-native-key="system-activity-712"
                          >
                            {ui.text("system-activity-713", "ATT-2412")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {ui.text("system-activity-714", "\n          ")}
                  <div
                    className={ui.className("system-activity-715", "more")}
                    data-native-key="system-activity-715"
                  >
                    <button
                      className={ui.className("system-activity-716", "btn")}
                      id={"more"}
                      type={"button"}
                      data-native-key="system-activity-716"
                      onClick={(event) => ui.activate("system-activity-716", event)}
                    >
                      {ui.text("system-activity-717", "Load earlier activity (39 more)")}
                    </button>
                  </div>
                  {ui.text("system-activity-718", "\n        ")}
                </div>
                {ui.text("system-activity-719", "\n        ")}
                <aside data-native-key="system-activity-720">
                  {ui.text("system-activity-721", "\n          ")}
                  <div
                    className={ui.className("system-activity-722", "panel v11box")}
                    data-native-key="system-activity-722"
                  >
                    <h3
                      className={ui.className("system-activity-723", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="system-activity-723"
                      onClick={(event) => ui.fold("system-activity-723", event)}
                    >
                      {ui.text("system-activity-724", "Activity by hour")}
                      <button
                        type={"button"}
                        className={ui.className("system-activity-725", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="system-activity-725"
                        onClick={(event) => ui.activate("system-activity-725", event)}
                      ></button>
                    </h3>
                    <div
                      className={ui.className("system-activity-726", "spark")}
                      id={"spark"}
                      data-native-key="system-activity-726"
                    >
                      <i
                        title={"8:00 · 7 activities"}
                        style={{ height: "100%" }}
                        data-native-key="system-activity-727"
                      ></i>
                      <i
                        title={"9:00 · 6 activities"}
                        style={{ height: "86%" }}
                        data-native-key="system-activity-728"
                      ></i>
                      <i
                        title={"10:00 · 4 activities"}
                        style={{ height: "57%" }}
                        data-native-key="system-activity-729"
                      ></i>
                      <i
                        title={"11:00 · 4 activities"}
                        style={{ height: "57%" }}
                        data-native-key="system-activity-730"
                      ></i>
                      <i
                        title={"12:00 · 5 activities"}
                        style={{ height: "71%" }}
                        data-native-key="system-activity-731"
                      ></i>
                      <i
                        title={"13:00 · 2 activities"}
                        style={{ height: "29%" }}
                        data-native-key="system-activity-732"
                      ></i>
                      <i
                        title={"14:00 · 3 activities"}
                        style={{ height: "43%" }}
                        data-native-key="system-activity-733"
                      ></i>
                      <i
                        title={"15:00 · 2 activities"}
                        style={{ height: "29%" }}
                        data-native-key="system-activity-734"
                      ></i>
                      <i
                        title={"16:00 · 2 activities"}
                        style={{ height: "29%" }}
                        data-native-key="system-activity-735"
                      ></i>
                      <i
                        title={"17:00 · 6 activities"}
                        style={{ height: "86%" }}
                        data-native-key="system-activity-736"
                      ></i>
                      <i
                        title={"18:00 · 3 activities"}
                        style={{ height: "43%" }}
                        data-native-key="system-activity-737"
                      ></i>
                      <i
                        title={"19:00 · 3 activities"}
                        style={{ height: "43%" }}
                        data-native-key="system-activity-738"
                      ></i>
                      <i
                        title={"20:00 · 2 activities"}
                        style={{ height: "29%" }}
                        data-native-key="system-activity-739"
                      ></i>
                      <i
                        title={"21:00 · 0 activities"}
                        style={{ height: "3%" }}
                        className={ui.className("system-activity-740", "now")}
                        data-native-key="system-activity-740"
                      ></i>
                    </div>
                    <div
                      className={ui.className("system-activity-741", "axis")}
                      data-native-key="system-activity-741"
                    >
                      <span data-native-key="system-activity-742">
                        {ui.text("system-activity-743", "8 am")}
                      </span>
                      <span data-native-key="system-activity-744">
                        {ui.text("system-activity-745", "12 pm")}
                      </span>
                      <span data-native-key="system-activity-746">
                        {ui.text("system-activity-747", "4 pm")}
                      </span>
                      <span data-native-key="system-activity-748">
                        {ui.text("system-activity-749", "9 pm")}
                      </span>
                    </div>
                  </div>
                  {ui.text("system-activity-750", "\n          ")}
                  <div
                    className={ui.className("system-activity-751", "panel v11box")}
                    data-native-key="system-activity-751"
                  >
                    <h3
                      className={ui.className("system-activity-752", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="system-activity-752"
                      onClick={(event) => ui.fold("system-activity-752", event)}
                    >
                      {ui.text("system-activity-753", "Most active today")}
                      <button
                        type={"button"}
                        className={ui.className("system-activity-754", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="system-activity-754"
                        onClick={(event) => ui.activate("system-activity-754", event)}
                      ></button>
                    </h3>
                    <div id={"top"} data-native-key="system-activity-755">
                      <div
                        className={ui.className("system-activity-756", "bar")}
                        data-native-key="system-activity-756"
                      >
                        <span
                          className={ui.className("system-activity-757", "n lk")}
                          data-u={"Ravi Kumar"}
                          title={"View full day"}
                          data-native-key="system-activity-757"
                          onClick={(event) => ui.activate("system-activity-757", event)}
                        >
                          {ui.text("system-activity-758", "Ravi Kumar")}
                        </span>
                        <span
                          className={ui.className("system-activity-759", "tr")}
                          data-native-key="system-activity-759"
                        >
                          <i style={{ width: "100%" }} data-native-key="system-activity-760"></i>
                        </span>
                        <span
                          className={ui.className("system-activity-761", "c")}
                          data-native-key="system-activity-761"
                        >
                          {ui.text("system-activity-762", "11")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-763", "bar")}
                        data-native-key="system-activity-763"
                      >
                        <span
                          className={ui.className("system-activity-764", "n lk")}
                          data-u={"Sneha Verma"}
                          title={"View full day"}
                          data-native-key="system-activity-764"
                          onClick={(event) => ui.activate("system-activity-764", event)}
                        >
                          {ui.text("system-activity-765", "Sneha Verma")}
                        </span>
                        <span
                          className={ui.className("system-activity-766", "tr")}
                          data-native-key="system-activity-766"
                        >
                          <i style={{ width: "82%" }} data-native-key="system-activity-767"></i>
                        </span>
                        <span
                          className={ui.className("system-activity-768", "c")}
                          data-native-key="system-activity-768"
                        >
                          {ui.text("system-activity-769", "9")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-770", "bar")}
                        data-native-key="system-activity-770"
                      >
                        <span
                          className={ui.className("system-activity-771", "n lk")}
                          data-u={"Dhiraj"}
                          title={"View full day"}
                          data-native-key="system-activity-771"
                          onClick={(event) => ui.activate("system-activity-771", event)}
                        >
                          {ui.text("system-activity-772", "Dhiraj")}
                        </span>
                        <span
                          className={ui.className("system-activity-773", "tr")}
                          data-native-key="system-activity-773"
                        >
                          <i style={{ width: "64%" }} data-native-key="system-activity-774"></i>
                        </span>
                        <span
                          className={ui.className("system-activity-775", "c")}
                          data-native-key="system-activity-775"
                        >
                          {ui.text("system-activity-776", "7")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-777", "bar")}
                        data-native-key="system-activity-777"
                      >
                        <span
                          className={ui.className("system-activity-778", "n lk")}
                          data-u={"Anil"}
                          title={"View full day"}
                          data-native-key="system-activity-778"
                          onClick={(event) => ui.activate("system-activity-778", event)}
                        >
                          {ui.text("system-activity-779", "Anil")}
                        </span>
                        <span
                          className={ui.className("system-activity-780", "tr")}
                          data-native-key="system-activity-780"
                        >
                          <i style={{ width: "55%" }} data-native-key="system-activity-781"></i>
                        </span>
                        <span
                          className={ui.className("system-activity-782", "c")}
                          data-native-key="system-activity-782"
                        >
                          {ui.text("system-activity-783", "6")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-784", "bar")}
                        data-native-key="system-activity-784"
                      >
                        <span
                          className={ui.className("system-activity-785", "n lk")}
                          data-u={"Rajender Reddy"}
                          title={"View full day"}
                          data-native-key="system-activity-785"
                          onClick={(event) => ui.activate("system-activity-785", event)}
                        >
                          {ui.text("system-activity-786", "Rajender Reddy")}
                        </span>
                        <span
                          className={ui.className("system-activity-787", "tr")}
                          data-native-key="system-activity-787"
                        >
                          <i style={{ width: "55%" }} data-native-key="system-activity-788"></i>
                        </span>
                        <span
                          className={ui.className("system-activity-789", "c")}
                          data-native-key="system-activity-789"
                        >
                          {ui.text("system-activity-790", "6")}
                        </span>
                      </div>
                    </div>
                  </div>
                  {ui.text("system-activity-791", "\n          ")}
                  <div
                    className={ui.className("system-activity-792", "panel v11box")}
                    data-native-key="system-activity-792"
                  >
                    <h3
                      className={ui.className("system-activity-793", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="system-activity-793"
                      onClick={(event) => ui.fold("system-activity-793", event)}
                    >
                      {ui.text("system-activity-794", "By module")}
                      <button
                        type={"button"}
                        className={ui.className("system-activity-795", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="system-activity-795"
                        onClick={(event) => ui.activate("system-activity-795", event)}
                      ></button>
                    </h3>
                    <div id={"bymod"} data-native-key="system-activity-796">
                      <div
                        className={ui.className("system-activity-797", "bar")}
                        data-native-key="system-activity-797"
                      >
                        <span
                          className={ui.className("system-activity-798", "n")}
                          data-native-key="system-activity-798"
                        >
                          {ui.text("system-activity-799", "Auth")}
                        </span>
                        <span
                          className={ui.className("system-activity-800", "tr")}
                          data-native-key="system-activity-800"
                        >
                          <i
                            style={{ width: "100%", background: "var(--gold)" }}
                            data-native-key="system-activity-801"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-802", "c")}
                          data-native-key="system-activity-802"
                        >
                          {ui.text("system-activity-803", "15")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-804", "bar")}
                        data-native-key="system-activity-804"
                      >
                        <span
                          className={ui.className("system-activity-805", "n")}
                          data-native-key="system-activity-805"
                        >
                          {ui.text("system-activity-806", "Field activity")}
                        </span>
                        <span
                          className={ui.className("system-activity-807", "tr")}
                          data-native-key="system-activity-807"
                        >
                          <i
                            style={{ width: "67%", background: "var(--gold)" }}
                            data-native-key="system-activity-808"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-809", "c")}
                          data-native-key="system-activity-809"
                        >
                          {ui.text("system-activity-810", "10")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-811", "bar")}
                        data-native-key="system-activity-811"
                      >
                        <span
                          className={ui.className("system-activity-812", "n")}
                          data-native-key="system-activity-812"
                        >
                          {ui.text("system-activity-813", "Lead")}
                        </span>
                        <span
                          className={ui.className("system-activity-814", "tr")}
                          data-native-key="system-activity-814"
                        >
                          <i
                            style={{ width: "40%", background: "var(--gold)" }}
                            data-native-key="system-activity-815"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-816", "c")}
                          data-native-key="system-activity-816"
                        >
                          {ui.text("system-activity-817", "6")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-818", "bar")}
                        data-native-key="system-activity-818"
                      >
                        <span
                          className={ui.className("system-activity-819", "n")}
                          data-native-key="system-activity-819"
                        >
                          {ui.text("system-activity-820", "Attendance")}
                        </span>
                        <span
                          className={ui.className("system-activity-821", "tr")}
                          data-native-key="system-activity-821"
                        >
                          <i
                            style={{ width: "27%", background: "var(--gold)" }}
                            data-native-key="system-activity-822"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-823", "c")}
                          data-native-key="system-activity-823"
                        >
                          {ui.text("system-activity-824", "4")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-825", "bar")}
                        data-native-key="system-activity-825"
                      >
                        <span
                          className={ui.className("system-activity-826", "n")}
                          data-native-key="system-activity-826"
                        >
                          {ui.text("system-activity-827", "Task")}
                        </span>
                        <span
                          className={ui.className("system-activity-828", "tr")}
                          data-native-key="system-activity-828"
                        >
                          <i
                            style={{ width: "27%", background: "var(--gold)" }}
                            data-native-key="system-activity-829"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-830", "c")}
                          data-native-key="system-activity-830"
                        >
                          {ui.text("system-activity-831", "4")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-832", "bar")}
                        data-native-key="system-activity-832"
                      >
                        <span
                          className={ui.className("system-activity-833", "n")}
                          data-native-key="system-activity-833"
                        >
                          {ui.text("system-activity-834", "Leave")}
                        </span>
                        <span
                          className={ui.className("system-activity-835", "tr")}
                          data-native-key="system-activity-835"
                        >
                          <i
                            style={{ width: "20%", background: "var(--gold)" }}
                            data-native-key="system-activity-836"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-837", "c")}
                          data-native-key="system-activity-837"
                        >
                          {ui.text("system-activity-838", "3")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-839", "bar")}
                        data-native-key="system-activity-839"
                      >
                        <span
                          className={ui.className("system-activity-840", "n")}
                          data-native-key="system-activity-840"
                        >
                          {ui.text("system-activity-841", "Proposal")}
                        </span>
                        <span
                          className={ui.className("system-activity-842", "tr")}
                          data-native-key="system-activity-842"
                        >
                          <i
                            style={{ width: "20%", background: "var(--gold)" }}
                            data-native-key="system-activity-843"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-844", "c")}
                          data-native-key="system-activity-844"
                        >
                          {ui.text("system-activity-845", "3")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-846", "bar")}
                        data-native-key="system-activity-846"
                      >
                        <span
                          className={ui.className("system-activity-847", "n")}
                          data-native-key="system-activity-847"
                        >
                          {ui.text("system-activity-848", "Settings")}
                        </span>
                        <span
                          className={ui.className("system-activity-849", "tr")}
                          data-native-key="system-activity-849"
                        >
                          <i
                            style={{ width: "13%", background: "var(--gold)" }}
                            data-native-key="system-activity-850"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-851", "c")}
                          data-native-key="system-activity-851"
                        >
                          {ui.text("system-activity-852", "2")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-853", "bar")}
                        data-native-key="system-activity-853"
                      >
                        <span
                          className={ui.className("system-activity-854", "n")}
                          data-native-key="system-activity-854"
                        >
                          {ui.text("system-activity-855", "Reports")}
                        </span>
                        <span
                          className={ui.className("system-activity-856", "tr")}
                          data-native-key="system-activity-856"
                        >
                          <i
                            style={{ width: "13%", background: "var(--gold)" }}
                            data-native-key="system-activity-857"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-858", "c")}
                          data-native-key="system-activity-858"
                        >
                          {ui.text("system-activity-859", "2")}
                        </span>
                      </div>
                      <div
                        className={ui.className("system-activity-860", "bar")}
                        data-native-key="system-activity-860"
                      >
                        <span
                          className={ui.className("system-activity-861", "n")}
                          data-native-key="system-activity-861"
                        >
                          {ui.text("system-activity-862", "People")}
                        </span>
                        <span
                          className={ui.className("system-activity-863", "tr")}
                          data-native-key="system-activity-863"
                        >
                          <i
                            style={{ width: "13%", background: "var(--gold)" }}
                            data-native-key="system-activity-864"
                          ></i>
                        </span>
                        <span
                          className={ui.className("system-activity-865", "c")}
                          data-native-key="system-activity-865"
                        >
                          {ui.text("system-activity-866", "2")}
                        </span>
                      </div>
                    </div>
                  </div>
                  {ui.text("system-activity-867", "\n          ")}
                  <div
                    className={ui.className("system-activity-868", "panel simp v11box")}
                    data-native-key="system-activity-868"
                  >
                    <h3
                      className={ui.className("system-activity-869", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="system-activity-869"
                      onClick={(event) => ui.fold("system-activity-869", event)}
                    >
                      {ui.text("system-activity-870", "Try it · act as a field member")}
                      <button
                        type={"button"}
                        className={ui.className("system-activity-871", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="system-activity-871"
                        onClick={(event) => ui.activate("system-activity-871", event)}
                      ></button>
                    </h3>
                    {ui.text("system-activity-872", "\n            ")}
                    <p
                      className={ui.className("system-activity-873", "pol")}
                      style={{ padding: "0", margin: "0 0 10px" }}
                      data-native-key="system-activity-873"
                    >
                      {ui.text(
                        "system-activity-874",
                        "The log updates only when someone does something. Pick a person and check in, check out or complete the day.",
                      )}
                    </p>
                    {ui.text("system-activity-875", "\n            ")}
                    <select
                      id={"simu"}
                      style={{ width: "100%", marginBottom: "8px" }}
                      data-native-key="system-activity-876"
                      value={ui.value("system-activity-876", "Akshay")}
                      onChange={(event) => ui.change("system-activity-876", event.target.value, event)}
                    >
                      <option data-native-key="system-activity-877">
                        {ui.text("system-activity-878", "Akshay")}
                      </option>
                      <option data-native-key="system-activity-879">
                        {ui.text("system-activity-880", "Sneha Verma")}
                      </option>
                    </select>
                    {ui.text("system-activity-881", "\n            ")}
                    <div
                      className={ui.className("system-activity-882", "simst")}
                      id={"simst"}
                      data-native-key="system-activity-882"
                    >
                      {ui.text("system-activity-883", "Off duty. Checking in will also start the day.")}
                    </div>
                    {ui.text("system-activity-884", "\n            ")}
                    <div
                      style={{ display: "grid", gap: "7px", marginTop: "10px" }}
                      data-native-key="system-activity-885"
                    >
                      <button
                        className={ui.className("system-activity-886", "btn")}
                        id={"simin"}
                        type={"button"}
                        data-native-key="system-activity-886"
                        onClick={(event) => ui.activate("system-activity-886", event)}
                      >
                        {ui.text("system-activity-887", "Check in at next site")}
                      </button>
                      <button
                        className={ui.className("system-activity-888", "btn")}
                        id={"simout"}
                        disabled={ui.disabled("system-activity-888", true)}
                        type={"button"}
                        data-native-key="system-activity-888"
                        onClick={(event) => ui.activate("system-activity-888", event)}
                      >
                        {ui.text("system-activity-889", "Check out of site")}
                      </button>
                      <button
                        className={ui.className("system-activity-890", "btn pri")}
                        id={"simend"}
                        disabled={ui.disabled("system-activity-890", true)}
                        type={"button"}
                        data-native-key="system-activity-890"
                        onClick={(event) => ui.activate("system-activity-890", event)}
                      >
                        {ui.text("system-activity-891", "Complete my day")}
                      </button>
                    </div>
                  </div>
                  {ui.text("system-activity-892", "\n          ")}
                  <div
                    className={ui.className("system-activity-893", "panel v11box")}
                    data-native-key="system-activity-893"
                  >
                    <h3
                      className={ui.className("system-activity-894", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="system-activity-894"
                      onClick={(event) => ui.fold("system-activity-894", event)}
                    >
                      {ui.text("system-activity-895", "What gets recorded")}
                      <button
                        type={"button"}
                        className={ui.className("system-activity-896", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="system-activity-896"
                        onClick={(event) => ui.activate("system-activity-896", event)}
                      ></button>
                    </h3>
                    {ui.text("system-activity-897", "\n            ")}
                    <ul
                      className={ui.className("system-activity-898", "pol")}
                      data-native-key="system-activity-898"
                    >
                      <li data-native-key="system-activity-899">
                        {ui.text("system-activity-900", "Sign in, sign out and failed sign-ins")}
                      </li>
                      <li data-native-key="system-activity-901">
                        {ui.text(
                          "system-activity-902",
                          "Create, edit, delete and stage changes on leads, tasks and people",
                        )}
                      </li>
                      <li data-native-key="system-activity-903">
                        {ui.text("system-activity-904", "Field check-in, check-out and duty start / end")}
                      </li>
                      <li data-native-key="system-activity-905">
                        {ui.text("system-activity-906", "Leave, attendance and calendar changes")}
                      </li>
                      <li data-native-key="system-activity-907">
                        {ui.text("system-activity-908", "Report downloads and data exports")}
                      </li>
                      <li data-native-key="system-activity-909">
                        {ui.text("system-activity-910", "Settings, roles and permission changes")}
                      </li>
                    </ul>
                  </div>
                  {ui.text("system-activity-911", "\n        ")}
                </aside>
                {ui.text("system-activity-912", "\n      ")}
              </div>
              {ui.text("system-activity-913", "\n    ")}
            </section>
            {ui.text("system-activity-914", "\n\n    ")}
            <section id={"p-all"} hidden={true} data-native-key="system-activity-915">
              {ui.text("system-activity-916", "\n      ")}
              <div
                className={ui.className("system-activity-917", "panel")}
                style={{
                  padding: "16px 18px",
                  marginBottom: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  flexWrap: "wrap",
                }}
                data-native-key="system-activity-917"
              >
                {ui.text("system-activity-918", "\n        ")}
                <div style={{ flex: "1", minWidth: "220px" }} data-native-key="system-activity-919">
                  <h3
                    style={{ margin: "0 0 3px" }}
                    data-native-key="system-activity-920"
                    onClick={(event) => ui.fold("system-activity-920", event)}
                  >
                    {ui.text("system-activity-921", "All user activity · ")}
                    <span id={"allsub"} data-native-key="system-activity-922"></span>
                  </h3>
                  <div
                    className={ui.className("system-activity-923", "sub")}
                    data-native-key="system-activity-923"
                  >
                    {ui.text(
                      "system-activity-924",
                      "Every member, manager and admin together, ignoring filters. One click downloads it as a spreadsheet-ready CSV (summary per person + full log).",
                    )}
                  </div>
                </div>
                {ui.text("system-activity-925", "\n        ")}
                <button
                  className={ui.className("system-activity-926", "btn pri")}
                  id={"dlall2"}
                  type={"button"}
                  data-native-key="system-activity-926"
                  onClick={(event) => ui.activate("system-activity-926", event)}
                >
                  {ui.text("system-activity-927", "Download all activity")}
                </button>
                {ui.text("system-activity-928", "\n      ")}
              </div>
              {ui.text("system-activity-929", "\n      ")}
              <div
                className={ui.className("system-activity-930", "panel")}
                style={{ padding: "0", overflow: "auto", marginBottom: "14px" }}
                data-native-key="system-activity-930"
              >
                <table
                  className={ui.className("system-activity-931", "at")}
                  id={"alls"}
                  data-native-key="system-activity-931"
                ></table>
              </div>
              {ui.text("system-activity-932", "\n      ")}
              <div
                className={ui.className("system-activity-933", "panel")}
                style={{ padding: "0", overflow: "auto", maxHeight: "560px" }}
                data-native-key="system-activity-933"
              >
                <table
                  className={ui.className("system-activity-934", "at")}
                  id={"allt"}
                  data-native-key="system-activity-934"
                ></table>
              </div>
              {ui.text("system-activity-935", "\n    ")}
            </section>
            {ui.text("system-activity-936", "\n    ")}
            <section id={"p-notif"} hidden={true} data-native-key="system-activity-937">
              {ui.text("system-activity-938", "\n      ")}
              <div id={"nlist"} data-native-key="system-activity-939">
                <div
                  className={ui.className("system-activity-940", "nt unread")}
                  data-i={"0"}
                  data-native-key="system-activity-940"
                  onClick={(event) => ui.activate("system-activity-940", event)}
                >
                  <div
                    className={ui.className("system-activity-941", "ic")}
                    data-native-key="system-activity-941"
                  >
                    <svg
                      width={"15"}
                      height={"15"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#B5472B"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="system-activity-942"
                    >
                      <path
                        d={"M12 3 2 21h20zM12 10v5M12 18v.5"}
                        data-native-key="system-activity-943"
                      ></path>
                    </svg>
                  </div>
                  <div data-native-key="system-activity-944">
                    <b data-native-key="system-activity-945">{ui.text("system-activity-946", "Akshay")}</b>
                    <p data-native-key="system-activity-947">
                      {ui.text(
                        "system-activity-948",
                        "Failed login attempt · wrong password entered (attempt 1 of 5)",
                      )}
                    </p>
                    <small data-native-key="system-activity-949">
                      {ui.text("system-activity-950", "Today, 02:13 pm")}
                    </small>
                  </div>
                  <button
                    className={ui.className("system-activity-951", "btn x")}
                    type={"button"}
                    data-native-key="system-activity-951"
                    onClick={(event) => ui.activate("system-activity-951", event)}
                  >
                    {ui.text("system-activity-952", "Mark read")}
                  </button>
                </div>
                <div
                  className={ui.className("system-activity-953", "nt unread")}
                  data-i={"1"}
                  data-native-key="system-activity-953"
                  onClick={(event) => ui.activate("system-activity-953", event)}
                >
                  <div
                    className={ui.className("system-activity-954", "ic")}
                    data-native-key="system-activity-954"
                  >
                    <svg
                      width={"15"}
                      height={"15"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#B5472B"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="system-activity-955"
                    >
                      <circle cx={"12"} cy={"12"} r={"3"} data-native-key="system-activity-956"></circle>
                      <path
                        d={"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"}
                        data-native-key="system-activity-957"
                      ></path>
                    </svg>
                  </div>
                  <div data-native-key="system-activity-958">
                    <b data-native-key="system-activity-959">
                      {ui.text("system-activity-960", "Rajender Reddy")}
                    </b>
                    <p data-native-key="system-activity-961">
                      {ui.text("system-activity-962", "Turned on “Export field report” for Managers")}
                    </p>
                    <small data-native-key="system-activity-963">
                      {ui.text("system-activity-964", "Today, 09:11 am")}
                    </small>
                  </div>
                  <button
                    className={ui.className("system-activity-965", "btn x")}
                    type={"button"}
                    data-native-key="system-activity-965"
                    onClick={(event) => ui.activate("system-activity-965", event)}
                  >
                    {ui.text("system-activity-966", "Mark read")}
                  </button>
                </div>
                <div
                  className={ui.className("system-activity-967", "nt unread")}
                  data-i={"2"}
                  data-native-key="system-activity-967"
                  onClick={(event) => ui.activate("system-activity-967", event)}
                >
                  <div
                    className={ui.className("system-activity-968", "ic")}
                    data-native-key="system-activity-968"
                  >
                    <svg
                      width={"15"}
                      height={"15"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#B5472B"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="system-activity-969"
                    >
                      <path
                        d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                        data-native-key="system-activity-970"
                      ></path>
                    </svg>
                  </div>
                  <div data-native-key="system-activity-971">
                    <b data-native-key="system-activity-972">{ui.text("system-activity-973", "Priya")}</b>
                    <p data-native-key="system-activity-974">
                      {ui.text("system-activity-975", "Deleted duplicate task TSK-1860")}
                    </p>
                    <small data-native-key="system-activity-976">
                      {ui.text("system-activity-977", "Today, 12:16 pm")}
                    </small>
                  </div>
                  <button
                    className={ui.className("system-activity-978", "btn x")}
                    type={"button"}
                    data-native-key="system-activity-978"
                    onClick={(event) => ui.activate("system-activity-978", event)}
                  >
                    {ui.text("system-activity-979", "Mark read")}
                  </button>
                </div>
                <div
                  className={ui.className("system-activity-980", "nt unread")}
                  data-i={"3"}
                  data-native-key="system-activity-980"
                  onClick={(event) => ui.activate("system-activity-980", event)}
                >
                  <div
                    className={ui.className("system-activity-981", "ic")}
                    data-native-key="system-activity-981"
                  >
                    <svg
                      width={"15"}
                      height={"15"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#B5472B"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="system-activity-982"
                    >
                      <path
                        d={"M12 3v12m0 0-4-4m4 4 4-4M4 21h16"}
                        data-native-key="system-activity-983"
                      ></path>
                    </svg>
                  </div>
                  <div data-native-key="system-activity-984">
                    <b data-native-key="system-activity-985">{ui.text("system-activity-986", "Dhiraj")}</b>
                    <p data-native-key="system-activity-987">
                      {ui.text("system-activity-988", "Exported the member list (21 rows)")}
                    </p>
                    <small data-native-key="system-activity-989">
                      {ui.text("system-activity-990", "Today, 01:38 pm")}
                    </small>
                  </div>
                  <button
                    className={ui.className("system-activity-991", "btn x")}
                    type={"button"}
                    data-native-key="system-activity-991"
                    onClick={(event) => ui.activate("system-activity-991", event)}
                  >
                    {ui.text("system-activity-992", "Mark read")}
                  </button>
                </div>
                <div
                  className={ui.className("system-activity-993", "nt unread")}
                  data-i={"4"}
                  data-native-key="system-activity-993"
                  onClick={(event) => ui.activate("system-activity-993", event)}
                >
                  <div
                    className={ui.className("system-activity-994", "ic")}
                    data-native-key="system-activity-994"
                  >
                    <svg
                      width={"15"}
                      height={"15"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#B5472B"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="system-activity-995"
                    >
                      <circle cx={"12"} cy={"12"} r={"3"} data-native-key="system-activity-996"></circle>
                      <path
                        d={"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"}
                        data-native-key="system-activity-997"
                      ></path>
                    </svg>
                  </div>
                  <div data-native-key="system-activity-998">
                    <b data-native-key="system-activity-999">
                      {ui.text("system-activity-1000", "Naveen Kumar S")}
                    </b>
                    <p data-native-key="system-activity-1001">
                      {ui.text("system-activity-1002", "Added office “Pashamylaram Site Office”")}
                    </p>
                    <small data-native-key="system-activity-1003">
                      {ui.text("system-activity-1004", "Today, 01:22 pm")}
                    </small>
                  </div>
                  <button
                    className={ui.className("system-activity-1005", "btn x")}
                    type={"button"}
                    data-native-key="system-activity-1005"
                    onClick={(event) => ui.activate("system-activity-1005", event)}
                  >
                    {ui.text("system-activity-1006", "Mark read")}
                  </button>
                </div>
                <div
                  className={ui.className("system-activity-1007", "nt")}
                  data-i={"5"}
                  data-native-key="system-activity-1007"
                  onClick={(event) => ui.activate("system-activity-1007", event)}
                >
                  <div
                    className={ui.className("system-activity-1008", "ic")}
                    data-native-key="system-activity-1008"
                  >
                    <svg
                      width={"15"}
                      height={"15"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"#B5472B"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="system-activity-1009"
                    >
                      <circle cx={"12"} cy={"12"} r={"9"} data-native-key="system-activity-1010"></circle>
                      <path d={"M12 7v5l3 2"} data-native-key="system-activity-1011"></path>
                    </svg>
                  </div>
                  <div data-native-key="system-activity-1012">
                    <b data-native-key="system-activity-1013">{ui.text("system-activity-1014", "System")}</b>
                    <p data-native-key="system-activity-1015">
                      {ui.text(
                        "system-activity-1016",
                        "Yesterday’s activity log: 31 entries, 0 failed logins",
                      )}
                    </p>
                    <small data-native-key="system-activity-1017">
                      {ui.text("system-activity-1018", "Today, 08:00 am")}
                    </small>
                  </div>
                </div>
              </div>
              {ui.text("system-activity-1019", "\n    ")}
            </section>
            {ui.text("system-activity-1020", "\n   ")}
          </div>
          {ui.text("system-activity-1021", "\n   ")}
          <div id={"dayview"} hidden={true} data-native-key="system-activity-1022"></div>
          {ui.text("system-activity-1023", "\n  ")}
        </div>
        {ui.text("system-activity-1024", "\n")}
      </div>
      {ui.text("system-activity-1025", "\n\n")}
      <div
        className={ui.className("system-activity-1026", "toast")}
        id={"toast"}
        data-native-key="system-activity-1026"
      ></div>
      {ui.text("system-activity-1027", "\n\n\n\n\n\n")}
    </div>
  );
}
