// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsTimingsScreen({ ui }) {
  return (
    <div className="native-document native-shared" data-native-screen="settings-timings">
      <aside className={ui.className("settings-timings-1", "side")} data-native-key="settings-timings-1">
        {ui.text("settings-timings-2", "\n  ")}
        <div className={ui.className("settings-timings-3", "brand")} data-native-key="settings-timings-3">
          <img
            className={ui.className("settings-timings-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="settings-timings-4"
          />
        </div>
        {ui.text("settings-timings-5", "\n  ")}
        <nav
          className={ui.className("settings-timings-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="settings-timings-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="settings-timings-7"
            onClick={(event) => ui.activate("settings-timings-7", event)}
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
              data-native-key="settings-timings-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-timings-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="settings-timings-10"></path>
            </svg>
            {ui.text("settings-timings-11", "Today")}
            <span className={ui.className("settings-timings-12", "nw")} data-native-key="settings-timings-12">
              {ui.text("settings-timings-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="settings-timings-14"
            onClick={(event) => ui.activate("settings-timings-14", event)}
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
              data-native-key="settings-timings-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="settings-timings-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="settings-timings-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="settings-timings-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="settings-timings-19"></rect>
            </svg>
            {ui.text("settings-timings-20", "Dashboard")}
            <span className={ui.className("settings-timings-21", "nw")} data-native-key="settings-timings-21">
              {ui.text("settings-timings-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="settings-timings-23"
            onClick={(event) => ui.activate("settings-timings-23", event)}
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
              data-native-key="settings-timings-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="settings-timings-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="settings-timings-26"></path>
            </svg>
            {ui.text("settings-timings-27", "Tasks")}
            <span
              className={ui.className("settings-timings-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="settings-timings-28"
              onClick={(event) => ui.activate("settings-timings-28", event)}
            >
              {ui.text("settings-timings-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="settings-timings-30"
            onClick={(event) => ui.activate("settings-timings-30", event)}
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
              data-native-key="settings-timings-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-timings-32"></path>
            </svg>
            {ui.text("settings-timings-33", "Leads")}
            <span
              className={ui.className("settings-timings-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="settings-timings-34"
              onClick={(event) => ui.activate("settings-timings-34", event)}
            >
              {ui.text("settings-timings-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="settings-timings-36"
            onClick={(event) => ui.activate("settings-timings-36", event)}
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
              data-native-key="settings-timings-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-timings-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-timings-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-timings-40"></circle>
            </svg>
            {ui.text("settings-timings-41", "Vendors")}
            <span
              className={ui.className("settings-timings-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="settings-timings-42"
              onClick={(event) => ui.activate("settings-timings-42", event)}
            >
              {ui.text("settings-timings-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="settings-timings-44"
            onClick={(event) => ui.activate("settings-timings-44", event)}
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
              data-native-key="settings-timings-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-timings-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-timings-47"></path>
            </svg>
            {ui.text("settings-timings-48", "Inventory")}
            <span className={ui.className("settings-timings-49", "nw")} data-native-key="settings-timings-49">
              {ui.text("settings-timings-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="settings-timings-51"
            onClick={(event) => ui.activate("settings-timings-51", event)}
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
              data-native-key="settings-timings-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-timings-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="settings-timings-54"
              ></path>
            </svg>
            {ui.text("settings-timings-55", "People")}
            <span className={ui.className("settings-timings-56", "nw")} data-native-key="settings-timings-56">
              {ui.text("settings-timings-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="settings-timings-58"
            onClick={(event) => ui.activate("settings-timings-58", event)}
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
              data-native-key="settings-timings-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="settings-timings-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-timings-61"></path>
            </svg>
            {ui.text("settings-timings-62", "Leave")}
            <span className={ui.className("settings-timings-63", "nw")} data-native-key="settings-timings-63">
              {ui.text("settings-timings-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="settings-timings-65"
            onClick={(event) => ui.activate("settings-timings-65", event)}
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
              data-native-key="settings-timings-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-timings-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="settings-timings-68"
              ></path>
            </svg>
            {ui.text("settings-timings-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="settings-timings-70"
            onClick={(event) => ui.activate("settings-timings-70", event)}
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
              data-native-key="settings-timings-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="settings-timings-72"
              ></path>
            </svg>
            {ui.text("settings-timings-73", "Announcements")}
            <span className={ui.className("settings-timings-74", "nw")} data-native-key="settings-timings-74">
              {ui.text("settings-timings-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="settings-timings-76"
            onClick={(event) => ui.activate("settings-timings-76", event)}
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
              data-native-key="settings-timings-77"
            >
              <path d={"M3 3v18h18"} data-native-key="settings-timings-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-timings-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-timings-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-timings-81"></rect>
            </svg>
            {ui.text("settings-timings-82", "Reports")}
          </a>
          <h6 data-native-key="settings-timings-83">{ui.text("settings-timings-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="settings-timings-85"
            onClick={(event) => ui.activate("settings-timings-85", event)}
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
              data-native-key="settings-timings-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="settings-timings-87"
              ></path>
            </svg>
            {ui.text("settings-timings-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="settings-timings-89"
            onClick={(event) => ui.activate("settings-timings-89", event)}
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
              data-native-key="settings-timings-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-timings-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="settings-timings-92"
              ></path>
            </svg>
            {ui.text("settings-timings-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="settings-timings-94"
            onClick={(event) => ui.activate("settings-timings-94", event)}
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
              data-native-key="settings-timings-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="settings-timings-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="settings-timings-97"></path>
            </svg>
            {ui.text("settings-timings-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="settings-timings-99"
            onClick={(event) => ui.activate("settings-timings-99", event)}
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
              data-native-key="settings-timings-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="settings-timings-101"
              ></path>
            </svg>
            {ui.text("settings-timings-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="settings-timings-103"
            onClick={(event) => ui.activate("settings-timings-103", event)}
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
              data-native-key="settings-timings-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-timings-105"></path>
            </svg>
            {ui.text("settings-timings-106", "System activity")}
            <span
              className={ui.className("settings-timings-107", "nw")}
              data-native-key="settings-timings-107"
            >
              {ui.text("settings-timings-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            className={ui.className("settings-timings-109", "on")}
            aria-current={"page"}
            title={"Opens the Reporting timings tab"}
            data-native-key="settings-timings-109"
            onClick={(event) => ui.activate("settings-timings-109", event)}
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
              data-native-key="settings-timings-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-timings-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-timings-112"></path>
            </svg>
            {ui.text("settings-timings-113", "Reporting timings")}
            <span
              className={ui.className("settings-timings-114", "nw")}
              data-native-key="settings-timings-114"
            >
              {ui.text("settings-timings-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="settings-timings-116"
            onClick={(event) => ui.activate("settings-timings-116", event)}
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
              data-native-key="settings-timings-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-timings-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="settings-timings-119"
              ></path>
            </svg>
            {ui.text("settings-timings-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="settings-timings-121"
            onClick={(event) => ui.activate("settings-timings-121", event)}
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
              data-native-key="settings-timings-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="settings-timings-123"
              ></path>
            </svg>
            {ui.text("settings-timings-124", "Trash")}
            <span
              className={ui.className("settings-timings-125", "nw")}
              data-native-key="settings-timings-125"
            >
              {ui.text("settings-timings-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("settings-timings-127", "\n  ")}
        <div
          className={ui.className("settings-timings-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="settings-timings-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("settings-timings-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="settings-timings-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="settings-timings-131">
            <div
              className={ui.className("settings-timings-132", "ws-name")}
              data-native-key="settings-timings-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("settings-timings-134", "ws-meta")}
              data-native-key="settings-timings-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("settings-timings-136", "\n")}
      </aside>
      {ui.text("settings-timings-137", "\n")}
      <div className={ui.className("settings-timings-138", "main")} data-native-key="settings-timings-138">
        {ui.text("settings-timings-139", "\n  ")}
        <header
          className={ui.className("settings-timings-140", "top")}
          data-native-key="settings-timings-140"
        >
          {ui.text("settings-timings-141", "\n    ")}
          <div
            className={ui.className("settings-timings-142", "crumb")}
            id={"crumb"}
            data-native-key="settings-timings-142"
          >
            {ui.text("settings-timings-143", "Workspace › ")}
            <b data-native-key="settings-timings-144">{ui.text("settings-timings-145", "Settings")}</b>
          </div>
          {ui.text("settings-timings-146", "\n    ")}
          <div
            className={ui.className("settings-timings-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="settings-timings-147"
            onClick={(event) => ui.activate("settings-timings-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="settings-timings-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-timings-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="settings-timings-150"></path>
            </svg>
            {ui.text("settings-timings-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("settings-timings-152", "\n    ")}
          {ui.text("settings-timings-153", "\n    ")}
          <div
            className={ui.className("settings-timings-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="settings-timings-154"
            onClick={(event) => ui.account(event)}
          >
            <svg
              width={"18"}
              height={"18"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"#B5472B"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              data-native-key="settings-timings-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="settings-timings-156"
              ></path>
            </svg>
            <span
              className={ui.className("settings-timings-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="settings-timings-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="settings-timings-159">
              <b data-native-key="settings-timings-160">{ui.identity("name")}</b>
              <small data-native-key="settings-timings-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("settings-timings-164", "\n  ")}
        </header>
        {ui.text("settings-timings-165", "\n  ")}
        <div
          className={ui.className("settings-timings-166", "wrap")}
          id={"view"}
          data-native-key="settings-timings-166"
        >
          <div className={ui.className("settings-timings-167", "hd")} data-native-key="settings-timings-167">
            <div data-native-key="settings-timings-168">
              <h1 data-native-key="settings-timings-169">
                {ui.heading("settings-timings-170", "Set")}
                <em data-native-key="settings-timings-171">{ui.text("settings-timings-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-timings-173", "sub")}
                data-native-key="settings-timings-173"
              >
                {ui.text(
                  "settings-timings-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("settings-timings-175", "snav")}
            data-native-key="settings-timings-175"
          >
            <a
              data-st={"general"}
              data-native-key="settings-timings-176"
              onClick={(event) => ui.activate("settings-timings-176", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-timings-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-timings-179"
                ></path>
              </svg>
              {ui.text("settings-timings-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-timings-181"
              onClick={(event) => ui.activate("settings-timings-181", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-timings-183"
                ></path>
              </svg>
              {ui.text("settings-timings-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              className={ui.className("settings-timings-185", "on")}
              data-native-key="settings-timings-185"
              onClick={(event) => ui.activate("settings-timings-185", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-timings-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-timings-188"></path>
              </svg>
              {ui.text("settings-timings-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-timings-190"
              onClick={(event) => ui.activate("settings-timings-190", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-timings-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-timings-193"></path>
              </svg>
              {ui.text("settings-timings-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-timings-195"
              onClick={(event) => ui.activate("settings-timings-195", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-timings-197"
                ></path>
              </svg>
              {ui.text("settings-timings-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-timings-199"
              onClick={(event) => ui.activate("settings-timings-199", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-timings-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-timings-202"
                ></path>
              </svg>
              {ui.text("settings-timings-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              data-native-key="settings-timings-204"
              onClick={(event) => ui.activate("settings-timings-204", event)}
            >
              <svg
                width={"15"}
                height={"15"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="settings-timings-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-timings-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-timings-207"
                ></path>
              </svg>
              {ui.text("settings-timings-208", "Offices")}
            </a>
          </nav>
          <div
            className={ui.className("settings-timings-209", "panel")}
            style={{ padding: "18px 20px" }}
            data-native-key="settings-timings-209"
          >
            <h3
              style={{ marginBottom: "4px" }}
              data-native-key="settings-timings-210"
              onClick={(event) => ui.fold("settings-timings-210", event)}
            >
              {ui.text("settings-timings-211", "Reporting timings for each person")}
            </h3>
            <div
              className={ui.className("settings-timings-212", "note")}
              style={{ marginBottom: "12px" }}
              data-native-key="settings-timings-212"
            >
              {ui.text(
                "settings-timings-213",
                "Every user has their own reporting time, end time and grace period — not tied to their position. Attendance and Field Activity use these to mark ",
              )}
              <b data-native-key="settings-timings-214">{ui.text("settings-timings-215", "Late")}</b>
              {ui.text("settings-timings-216", " (check-in after the grace period) and ")}
              <b data-native-key="settings-timings-217">{ui.text("settings-timings-218", "Early leave")}</b>
              {ui.text(
                "settings-timings-219",
                " (check-out before the end time). A new user starts at 09:30 am – 06:30 pm with 15 min grace until you set their own timing.",
              )}
            </div>
            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                flexWrap: "wrap",
                marginBottom: "10px",
              }}
              data-native-key="settings-timings-220"
            >
              <label
                className={ui.className("settings-timings-221", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="settings-timings-221"
              >
                <svg
                  width={"13"}
                  height={"13"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="settings-timings-222"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-timings-223"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="settings-timings-224"></path>
                </svg>
                <input
                  id={"sq"}
                  placeholder={"Search name or office"}
                  style={{ width: "170px" }}
                  data-native-key="settings-timings-225"
                  value={ui.value("settings-timings-225", "")}
                  onChange={(event) => ui.change("settings-timings-225", event.target.value, event)}
                />
              </label>
              <div
                className={ui.className("settings-timings-226", "grp")}
                style={{ display: "flex", gap: "6px" }}
                data-native-key="settings-timings-226"
              >
                <button
                  className={ui.className("settings-timings-227", "pc on")}
                  data-srf={"All"}
                  type={"button"}
                  data-native-key="settings-timings-227"
                  onClick={(event) => ui.activate("settings-timings-227", event)}
                >
                  {ui.text("settings-timings-228", "Everyone")}
                </button>
                <button
                  className={ui.className("settings-timings-229", "pc")}
                  data-srf={"Admin"}
                  type={"button"}
                  data-native-key="settings-timings-229"
                  onClick={(event) => ui.activate("settings-timings-229", event)}
                >
                  {ui.text("settings-timings-230", "Admins")}
                </button>
                <button
                  className={ui.className("settings-timings-231", "pc")}
                  data-srf={"Manager"}
                  type={"button"}
                  data-native-key="settings-timings-231"
                  onClick={(event) => ui.activate("settings-timings-231", event)}
                >
                  {ui.text("settings-timings-232", "Managers")}
                </button>
                <button
                  className={ui.className("settings-timings-233", "pc")}
                  data-srf={"Member"}
                  type={"button"}
                  data-native-key="settings-timings-233"
                  onClick={(event) => ui.activate("settings-timings-233", event)}
                >
                  {ui.text("settings-timings-234", "Members")}
                </button>
              </div>
              <span style={{ flex: "1" }} data-native-key="settings-timings-235"></span>
              <span
                className={ui.className("settings-timings-236", "note")}
                data-native-key="settings-timings-236"
              >
                {ui.text("settings-timings-237", "12 of 12 people")}
              </span>
            </div>
            <div
              className={ui.className("settings-timings-238", "tw")}
              data-native-key="settings-timings-238"
            >
              <table
                className={ui.className("settings-timings-239", "at rt")}
                data-native-key="settings-timings-239"
              >
                <tbody data-native-key="settings-timings-240">
                  {ui.rows(
                    "settings-timings-240",
                    <>
                      <tr
                        data-native-key="settings-timings-241"
                        onClick={(event) => ui.activate("settings-timings-241", event)}
                      >
                        <th
                          style={{ width: "34px" }}
                          data-native-key="settings-timings-242"
                          onClick={(event) => ui.activate("settings-timings-242", event)}
                        >
                          <input
                            type={"checkbox"}
                            id={"sall"}
                            data-native-key="settings-timings-243"
                            checked={ui.checked("settings-timings-243", false)}
                            onChange={(event) =>
                              ui.change("settings-timings-243", event.target.checked, event)
                            }
                          />
                        </th>
                        <th
                          data-native-key="settings-timings-244"
                          onClick={(event) => ui.activate("settings-timings-244", event)}
                        >
                          {ui.text("settings-timings-245", "Person")}
                        </th>
                        <th
                          data-native-key="settings-timings-246"
                          onClick={(event) => ui.activate("settings-timings-246", event)}
                        >
                          {ui.text("settings-timings-247", "Reporting time")}
                        </th>
                        <th
                          data-native-key="settings-timings-248"
                          onClick={(event) => ui.activate("settings-timings-248", event)}
                        >
                          {ui.text("settings-timings-249", "Grace")}
                        </th>
                        <th
                          data-native-key="settings-timings-250"
                          onClick={(event) => ui.activate("settings-timings-250", event)}
                        >
                          {ui.text("settings-timings-251", "Late after")}
                        </th>
                        <th
                          data-native-key="settings-timings-252"
                          onClick={(event) => ui.activate("settings-timings-252", event)}
                        >
                          {ui.text("settings-timings-253", "End time")}
                        </th>
                        <th
                          data-native-key="settings-timings-254"
                          onClick={(event) => ui.activate("settings-timings-254", event)}
                        >
                          {ui.text("settings-timings-255", "Shift")}
                        </th>
                        <th
                          data-native-key="settings-timings-256"
                          onClick={(event) => ui.activate("settings-timings-256", event)}
                        >
                          {ui.text("settings-timings-257", "Working days")}
                        </th>
                        <th
                          data-native-key="settings-timings-258"
                          onClick={(event) => ui.activate("settings-timings-258", event)}
                        ></th>
                      </tr>
                      {ui.visible("settings-timings-259") && (
                        <tr
                          data-native-key="settings-timings-259"
                          onClick={(event) => ui.activate("settings-timings-259", event)}
                        >
                          <td data-native-key="settings-timings-260">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-261", "us")}
                              data-native-key="settings-timings-261"
                              checked={ui.checked("settings-timings-261", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-261", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-262">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-263"
                            >
                              <span
                                className={ui.className("settings-timings-264", "avt")}
                                title={"Rajender Reddy"}
                                style={{
                                  background: "#F29D1B",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-264"
                              >
                                {ui.text("settings-timings-265", "RR")}
                              </span>
                              <span data-native-key="settings-timings-266">
                                <b data-native-key="settings-timings-267">
                                  {ui.text("settings-timings-268", "Rajender Reddy")}
                                </b>
                                <small data-native-key="settings-timings-269">
                                  {ui.text("settings-timings-270", "Admin · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-271">
                            <b data-native-key="settings-timings-272">
                              {ui.text("settings-timings-273", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-274">
                            {ui.text("settings-timings-275", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-276"
                          >
                            {ui.text("settings-timings-277", "09:45 am")}
                          </td>
                          <td data-native-key="settings-timings-278">
                            <b data-native-key="settings-timings-279">
                              {ui.text("settings-timings-280", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-281">
                            {ui.text("settings-timings-282", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-283">
                            <span
                              className={ui.className("settings-timings-284", "days")}
                              data-native-key="settings-timings-284"
                            >
                              <span
                                className={ui.className("settings-timings-285", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-285"
                              >
                                {ui.text("settings-timings-286", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-287", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-287"
                              >
                                {ui.text("settings-timings-288", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-289", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-289"
                              >
                                {ui.text("settings-timings-290", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-291", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-291"
                              >
                                {ui.text("settings-timings-292", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-293", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-293"
                              >
                                {ui.text("settings-timings-294", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-295", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-295"
                              >
                                {ui.text("settings-timings-296", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-297">
                                {ui.text("settings-timings-298", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-299">
                            <button
                              className={ui.className("settings-timings-300", "btn sm")}
                              data-ted={"Rajender Reddy"}
                              type={"button"}
                              data-native-key="settings-timings-300"
                              onClick={(event) => ui.activate("settings-timings-300", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-301"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-302"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-303", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-304") && (
                        <tr
                          data-native-key="settings-timings-304"
                          onClick={(event) => ui.activate("settings-timings-304", event)}
                        >
                          <td data-native-key="settings-timings-305">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-306", "us")}
                              data-native-key="settings-timings-306"
                              checked={ui.checked("settings-timings-306", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-306", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-307">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-308"
                            >
                              <span
                                className={ui.className("settings-timings-309", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-309"
                              >
                                {ui.text("settings-timings-310", "NK")}
                              </span>
                              <span data-native-key="settings-timings-311">
                                <b data-native-key="settings-timings-312">
                                  {ui.text("settings-timings-313", "Naveen Kumar S")}
                                </b>
                                <small data-native-key="settings-timings-314">
                                  {ui.text("settings-timings-315", "Admin · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-316">
                            <b data-native-key="settings-timings-317">
                              {ui.text("settings-timings-318", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-319">
                            {ui.text("settings-timings-320", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-321"
                          >
                            {ui.text("settings-timings-322", "09:45 am")}
                          </td>
                          <td data-native-key="settings-timings-323">
                            <b data-native-key="settings-timings-324">
                              {ui.text("settings-timings-325", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-326">
                            {ui.text("settings-timings-327", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-328">
                            <span
                              className={ui.className("settings-timings-329", "days")}
                              data-native-key="settings-timings-329"
                            >
                              <span
                                className={ui.className("settings-timings-330", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-330"
                              >
                                {ui.text("settings-timings-331", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-332", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-332"
                              >
                                {ui.text("settings-timings-333", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-334", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-334"
                              >
                                {ui.text("settings-timings-335", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-336", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-336"
                              >
                                {ui.text("settings-timings-337", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-338", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-338"
                              >
                                {ui.text("settings-timings-339", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-340", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-340"
                              >
                                {ui.text("settings-timings-341", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-342">
                                {ui.text("settings-timings-343", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-344">
                            <button
                              className={ui.className("settings-timings-345", "btn sm")}
                              data-ted={"Naveen Kumar S"}
                              type={"button"}
                              data-native-key="settings-timings-345"
                              onClick={(event) => ui.activate("settings-timings-345", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-346"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-347"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-348", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-349") && (
                        <tr
                          data-native-key="settings-timings-349"
                          onClick={(event) => ui.activate("settings-timings-349", event)}
                        >
                          <td data-native-key="settings-timings-350">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-351", "us")}
                              data-native-key="settings-timings-351"
                              checked={ui.checked("settings-timings-351", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-351", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-352">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-353"
                            >
                              <span
                                className={ui.className("settings-timings-354", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-354"
                              >
                                {ui.text("settings-timings-355", "D")}
                              </span>
                              <span data-native-key="settings-timings-356">
                                <b data-native-key="settings-timings-357">
                                  {ui.text("settings-timings-358", "Dhiraj")}
                                </b>
                                <small data-native-key="settings-timings-359">
                                  {ui.text("settings-timings-360", "Manager · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-361">
                            <b data-native-key="settings-timings-362">
                              {ui.text("settings-timings-363", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-364">
                            {ui.text("settings-timings-365", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-366"
                          >
                            {ui.text("settings-timings-367", "09:45 am")}
                          </td>
                          <td data-native-key="settings-timings-368">
                            <b data-native-key="settings-timings-369">
                              {ui.text("settings-timings-370", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-371">
                            {ui.text("settings-timings-372", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-373">
                            <span
                              className={ui.className("settings-timings-374", "days")}
                              data-native-key="settings-timings-374"
                            >
                              <span
                                className={ui.className("settings-timings-375", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-375"
                              >
                                {ui.text("settings-timings-376", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-377", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-377"
                              >
                                {ui.text("settings-timings-378", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-379", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-379"
                              >
                                {ui.text("settings-timings-380", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-381", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-381"
                              >
                                {ui.text("settings-timings-382", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-383", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-383"
                              >
                                {ui.text("settings-timings-384", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-385", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-385"
                              >
                                {ui.text("settings-timings-386", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-387">
                                {ui.text("settings-timings-388", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-389">
                            <button
                              className={ui.className("settings-timings-390", "btn sm")}
                              data-ted={"Dhiraj"}
                              type={"button"}
                              data-native-key="settings-timings-390"
                              onClick={(event) => ui.activate("settings-timings-390", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-391"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-392"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-393", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-394") && (
                        <tr
                          data-native-key="settings-timings-394"
                          onClick={(event) => ui.activate("settings-timings-394", event)}
                        >
                          <td data-native-key="settings-timings-395">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-396", "us")}
                              data-native-key="settings-timings-396"
                              checked={ui.checked("settings-timings-396", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-396", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-397">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-398"
                            >
                              <span
                                className={ui.className("settings-timings-399", "avt")}
                                title={"Priya"}
                                style={{
                                  background: "#2F5D8A",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-399"
                              >
                                {ui.text("settings-timings-400", "P")}
                              </span>
                              <span data-native-key="settings-timings-401">
                                <b data-native-key="settings-timings-402">
                                  {ui.text("settings-timings-403", "Priya")}
                                </b>
                                <small data-native-key="settings-timings-404">
                                  {ui.text("settings-timings-405", "Manager · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-406">
                            <b data-native-key="settings-timings-407">
                              {ui.text("settings-timings-408", "10:00 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-409">
                            {ui.text("settings-timings-410", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-411"
                          >
                            {ui.text("settings-timings-412", "10:15 am")}
                          </td>
                          <td data-native-key="settings-timings-413">
                            <b data-native-key="settings-timings-414">
                              {ui.text("settings-timings-415", "07:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-416">
                            {ui.text("settings-timings-417", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-418">
                            <span
                              className={ui.className("settings-timings-419", "days")}
                              data-native-key="settings-timings-419"
                            >
                              <span
                                className={ui.className("settings-timings-420", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-420"
                              >
                                {ui.text("settings-timings-421", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-422", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-422"
                              >
                                {ui.text("settings-timings-423", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-424", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-424"
                              >
                                {ui.text("settings-timings-425", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-426", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-426"
                              >
                                {ui.text("settings-timings-427", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-428", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-428"
                              >
                                {ui.text("settings-timings-429", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-430", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-430"
                              >
                                {ui.text("settings-timings-431", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-432">
                                {ui.text("settings-timings-433", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-434">
                            <button
                              className={ui.className("settings-timings-435", "btn sm")}
                              data-ted={"Priya"}
                              type={"button"}
                              data-native-key="settings-timings-435"
                              onClick={(event) => ui.activate("settings-timings-435", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-436"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-437"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-438", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-439") && (
                        <tr
                          data-native-key="settings-timings-439"
                          onClick={(event) => ui.activate("settings-timings-439", event)}
                        >
                          <td data-native-key="settings-timings-440">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-441", "us")}
                              data-native-key="settings-timings-441"
                              checked={ui.checked("settings-timings-441", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-441", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-442">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-443"
                            >
                              <span
                                className={ui.className("settings-timings-444", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-444"
                              >
                                {ui.text("settings-timings-445", "SV")}
                              </span>
                              <span data-native-key="settings-timings-446">
                                <b data-native-key="settings-timings-447">
                                  {ui.text("settings-timings-448", "Sneha Verma")}
                                </b>
                                <small data-native-key="settings-timings-449">
                                  {ui.text(
                                    "settings-timings-450",
                                    "Member · Head office · LB Nagar · new timing from 01 Dec",
                                  )}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-451">
                            <b data-native-key="settings-timings-452">
                              {ui.text("settings-timings-453", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-454">
                            {ui.text("settings-timings-455", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-456"
                          >
                            {ui.text("settings-timings-457", "09:10 am")}
                          </td>
                          <td data-native-key="settings-timings-458">
                            <b data-native-key="settings-timings-459">
                              {ui.text("settings-timings-460", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-461">
                            {ui.text("settings-timings-462", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-463">
                            <span
                              className={ui.className("settings-timings-464", "days")}
                              data-native-key="settings-timings-464"
                            >
                              <span
                                className={ui.className("settings-timings-465", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-465"
                              >
                                {ui.text("settings-timings-466", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-467", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-467"
                              >
                                {ui.text("settings-timings-468", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-469", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-469"
                              >
                                {ui.text("settings-timings-470", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-471", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-471"
                              >
                                {ui.text("settings-timings-472", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-473", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-473"
                              >
                                {ui.text("settings-timings-474", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-475", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-475"
                              >
                                {ui.text("settings-timings-476", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-477">
                                {ui.text("settings-timings-478", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-479">
                            <button
                              className={ui.className("settings-timings-480", "btn sm")}
                              data-ted={"Sneha Verma"}
                              type={"button"}
                              data-native-key="settings-timings-480"
                              onClick={(event) => ui.activate("settings-timings-480", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-481"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-482"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-483", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-484") && (
                        <tr
                          data-native-key="settings-timings-484"
                          onClick={(event) => ui.activate("settings-timings-484", event)}
                        >
                          <td data-native-key="settings-timings-485">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-486", "us")}
                              data-native-key="settings-timings-486"
                              checked={ui.checked("settings-timings-486", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-486", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-487">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-488"
                            >
                              <span
                                className={ui.className("settings-timings-489", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-489"
                              >
                                {ui.text("settings-timings-490", "A")}
                              </span>
                              <span data-native-key="settings-timings-491">
                                <b data-native-key="settings-timings-492">
                                  {ui.text("settings-timings-493", "Akshay")}
                                </b>
                                <small data-native-key="settings-timings-494">
                                  {ui.text(
                                    "settings-timings-495",
                                    "Member · Jeedimetla branch · new timing from 01 Dec",
                                  )}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-496">
                            <b data-native-key="settings-timings-497">
                              {ui.text("settings-timings-498", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-499">
                            {ui.text("settings-timings-500", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-501"
                          >
                            {ui.text("settings-timings-502", "09:10 am")}
                          </td>
                          <td data-native-key="settings-timings-503">
                            <b data-native-key="settings-timings-504">
                              {ui.text("settings-timings-505", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-506">
                            {ui.text("settings-timings-507", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-508">
                            <span
                              className={ui.className("settings-timings-509", "days")}
                              data-native-key="settings-timings-509"
                            >
                              <span
                                className={ui.className("settings-timings-510", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-510"
                              >
                                {ui.text("settings-timings-511", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-512", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-512"
                              >
                                {ui.text("settings-timings-513", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-514", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-514"
                              >
                                {ui.text("settings-timings-515", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-516", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-516"
                              >
                                {ui.text("settings-timings-517", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-518", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-518"
                              >
                                {ui.text("settings-timings-519", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-520", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-520"
                              >
                                {ui.text("settings-timings-521", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-522">
                                {ui.text("settings-timings-523", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-524">
                            <button
                              className={ui.className("settings-timings-525", "btn sm")}
                              data-ted={"Akshay"}
                              type={"button"}
                              data-native-key="settings-timings-525"
                              onClick={(event) => ui.activate("settings-timings-525", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-526"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-527"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-528", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-529") && (
                        <tr
                          data-native-key="settings-timings-529"
                          onClick={(event) => ui.activate("settings-timings-529", event)}
                        >
                          <td data-native-key="settings-timings-530">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-531", "us")}
                              data-native-key="settings-timings-531"
                              checked={ui.checked("settings-timings-531", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-531", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-532">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-533"
                            >
                              <span
                                className={ui.className("settings-timings-534", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-534"
                              >
                                {ui.text("settings-timings-535", "RK")}
                              </span>
                              <span data-native-key="settings-timings-536">
                                <b data-native-key="settings-timings-537">
                                  {ui.text("settings-timings-538", "Ravi Kumar")}
                                </b>
                                <small data-native-key="settings-timings-539">
                                  {ui.text("settings-timings-540", "Member · Jeedimetla branch")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-541">
                            <b data-native-key="settings-timings-542">
                              {ui.text("settings-timings-543", "08:30 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-544">
                            {ui.text("settings-timings-545", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-546"
                          >
                            {ui.text("settings-timings-547", "08:40 am")}
                          </td>
                          <td data-native-key="settings-timings-548">
                            <b data-native-key="settings-timings-549">
                              {ui.text("settings-timings-550", "05:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-551">
                            {ui.text("settings-timings-552", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-553">
                            <span
                              className={ui.className("settings-timings-554", "days")}
                              data-native-key="settings-timings-554"
                            >
                              <span
                                className={ui.className("settings-timings-555", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-555"
                              >
                                {ui.text("settings-timings-556", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-557", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-557"
                              >
                                {ui.text("settings-timings-558", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-559", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-559"
                              >
                                {ui.text("settings-timings-560", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-561", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-561"
                              >
                                {ui.text("settings-timings-562", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-563", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-563"
                              >
                                {ui.text("settings-timings-564", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-565", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-565"
                              >
                                {ui.text("settings-timings-566", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-567">
                                {ui.text("settings-timings-568", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-569">
                            <button
                              className={ui.className("settings-timings-570", "btn sm")}
                              data-ted={"Ravi Kumar"}
                              type={"button"}
                              data-native-key="settings-timings-570"
                              onClick={(event) => ui.activate("settings-timings-570", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-571"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-572"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-573", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-574") && (
                        <tr
                          data-native-key="settings-timings-574"
                          onClick={(event) => ui.activate("settings-timings-574", event)}
                        >
                          <td data-native-key="settings-timings-575">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-576", "us")}
                              data-native-key="settings-timings-576"
                              checked={ui.checked("settings-timings-576", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-576", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-577">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-578"
                            >
                              <span
                                className={ui.className("settings-timings-579", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-579"
                              >
                                {ui.text("settings-timings-580", "A")}
                              </span>
                              <span data-native-key="settings-timings-581">
                                <b data-native-key="settings-timings-582">
                                  {ui.text("settings-timings-583", "Anil")}
                                </b>
                                <small data-native-key="settings-timings-584">
                                  {ui.text("settings-timings-585", "Member · Pashamylaram Site Office")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-586">
                            <b data-native-key="settings-timings-587">
                              {ui.text("settings-timings-588", "08:00 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-589">
                            {ui.text("settings-timings-590", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-591"
                          >
                            {ui.text("settings-timings-592", "08:10 am")}
                          </td>
                          <td data-native-key="settings-timings-593">
                            <b data-native-key="settings-timings-594">
                              {ui.text("settings-timings-595", "05:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-596">
                            {ui.text("settings-timings-597", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-598">
                            <span
                              className={ui.className("settings-timings-599", "days")}
                              data-native-key="settings-timings-599"
                            >
                              <span
                                className={ui.className("settings-timings-600", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-600"
                              >
                                {ui.text("settings-timings-601", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-602", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-602"
                              >
                                {ui.text("settings-timings-603", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-604", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-604"
                              >
                                {ui.text("settings-timings-605", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-606", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-606"
                              >
                                {ui.text("settings-timings-607", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-608", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-608"
                              >
                                {ui.text("settings-timings-609", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-610", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-610"
                              >
                                {ui.text("settings-timings-611", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-612">
                                {ui.text("settings-timings-613", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-614">
                            <button
                              className={ui.className("settings-timings-615", "btn sm")}
                              data-ted={"Anil"}
                              type={"button"}
                              data-native-key="settings-timings-615"
                              onClick={(event) => ui.activate("settings-timings-615", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-616"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-617"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-618", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-619") && (
                        <tr
                          data-native-key="settings-timings-619"
                          onClick={(event) => ui.activate("settings-timings-619", event)}
                        >
                          <td data-native-key="settings-timings-620">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-621", "us")}
                              data-native-key="settings-timings-621"
                              checked={ui.checked("settings-timings-621", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-621", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-622">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-623"
                            >
                              <span
                                className={ui.className("settings-timings-624", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-624"
                              >
                                {ui.text("settings-timings-625", "SR")}
                              </span>
                              <span data-native-key="settings-timings-626">
                                <b data-native-key="settings-timings-627">
                                  {ui.text("settings-timings-628", "Swapnil Rawal")}
                                </b>
                                <small data-native-key="settings-timings-629">
                                  {ui.text("settings-timings-630", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-631">
                            <b data-native-key="settings-timings-632">
                              {ui.text("settings-timings-633", "10:00 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-634">
                            {ui.text("settings-timings-635", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-636"
                          >
                            {ui.text("settings-timings-637", "10:15 am")}
                          </td>
                          <td data-native-key="settings-timings-638">
                            <b data-native-key="settings-timings-639">
                              {ui.text("settings-timings-640", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-641">
                            {ui.text("settings-timings-642", "8 h 30 min")}
                          </td>
                          <td data-native-key="settings-timings-643">
                            <span
                              className={ui.className("settings-timings-644", "days")}
                              data-native-key="settings-timings-644"
                            >
                              <span
                                className={ui.className("settings-timings-645", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-645"
                              >
                                {ui.text("settings-timings-646", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-647", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-647"
                              >
                                {ui.text("settings-timings-648", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-649", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-649"
                              >
                                {ui.text("settings-timings-650", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-651", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-651"
                              >
                                {ui.text("settings-timings-652", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-653", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-653"
                              >
                                {ui.text("settings-timings-654", "F")}
                              </span>
                              <span title={"Sat"} data-native-key="settings-timings-655">
                                {ui.text("settings-timings-656", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-657">
                                {ui.text("settings-timings-658", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-659">
                            <button
                              className={ui.className("settings-timings-660", "btn sm")}
                              data-ted={"Swapnil Rawal"}
                              type={"button"}
                              data-native-key="settings-timings-660"
                              onClick={(event) => ui.activate("settings-timings-660", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-661"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-662"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-663", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-664") && (
                        <tr
                          data-native-key="settings-timings-664"
                          onClick={(event) => ui.activate("settings-timings-664", event)}
                        >
                          <td data-native-key="settings-timings-665">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-666", "us")}
                              data-native-key="settings-timings-666"
                              checked={ui.checked("settings-timings-666", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-666", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-667">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-668"
                            >
                              <span
                                className={ui.className("settings-timings-669", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-669"
                              >
                                {ui.text("settings-timings-670", "RT")}
                              </span>
                              <span data-native-key="settings-timings-671">
                                <b data-native-key="settings-timings-672">
                                  {ui.text("settings-timings-673", "Ravi Teja")}
                                </b>
                                <small data-native-key="settings-timings-674">
                                  {ui.text("settings-timings-675", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-676">
                            <b data-native-key="settings-timings-677">
                              {ui.text("settings-timings-678", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-679">
                            {ui.text("settings-timings-680", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-681"
                          >
                            {ui.text("settings-timings-682", "09:45 am")}
                          </td>
                          <td data-native-key="settings-timings-683">
                            <b data-native-key="settings-timings-684">
                              {ui.text("settings-timings-685", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-686">
                            {ui.text("settings-timings-687", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-688">
                            <span
                              className={ui.className("settings-timings-689", "days")}
                              data-native-key="settings-timings-689"
                            >
                              <span
                                className={ui.className("settings-timings-690", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-690"
                              >
                                {ui.text("settings-timings-691", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-692", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-692"
                              >
                                {ui.text("settings-timings-693", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-694", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-694"
                              >
                                {ui.text("settings-timings-695", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-696", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-696"
                              >
                                {ui.text("settings-timings-697", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-698", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-698"
                              >
                                {ui.text("settings-timings-699", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-700", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-700"
                              >
                                {ui.text("settings-timings-701", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-702">
                                {ui.text("settings-timings-703", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-704">
                            <button
                              className={ui.className("settings-timings-705", "btn sm")}
                              data-ted={"Ravi Teja"}
                              type={"button"}
                              data-native-key="settings-timings-705"
                              onClick={(event) => ui.activate("settings-timings-705", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-706"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-707"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-708", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-709") && (
                        <tr
                          data-native-key="settings-timings-709"
                          onClick={(event) => ui.activate("settings-timings-709", event)}
                        >
                          <td data-native-key="settings-timings-710">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-711", "us")}
                              data-native-key="settings-timings-711"
                              checked={ui.checked("settings-timings-711", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-711", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-712">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-713"
                            >
                              <span
                                className={ui.className("settings-timings-714", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-714"
                              >
                                {ui.text("settings-timings-715", "BN")}
                              </span>
                              <span data-native-key="settings-timings-716">
                                <b data-native-key="settings-timings-717">
                                  {ui.text("settings-timings-718", "Bijay Nayak")}
                                </b>
                                <small data-native-key="settings-timings-719">
                                  {ui.text("settings-timings-720", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-721">
                            <b data-native-key="settings-timings-722">
                              {ui.text("settings-timings-723", "09:00 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-724">
                            {ui.text("settings-timings-725", "10 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-726"
                          >
                            {ui.text("settings-timings-727", "09:10 am")}
                          </td>
                          <td data-native-key="settings-timings-728">
                            <b data-native-key="settings-timings-729">
                              {ui.text("settings-timings-730", "06:00 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-731">
                            {ui.text("settings-timings-732", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-733">
                            <span
                              className={ui.className("settings-timings-734", "days")}
                              data-native-key="settings-timings-734"
                            >
                              <span
                                className={ui.className("settings-timings-735", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-735"
                              >
                                {ui.text("settings-timings-736", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-737", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-737"
                              >
                                {ui.text("settings-timings-738", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-739", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-739"
                              >
                                {ui.text("settings-timings-740", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-741", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-741"
                              >
                                {ui.text("settings-timings-742", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-743", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-743"
                              >
                                {ui.text("settings-timings-744", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-745", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-745"
                              >
                                {ui.text("settings-timings-746", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-747">
                                {ui.text("settings-timings-748", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-749">
                            <button
                              className={ui.className("settings-timings-750", "btn sm")}
                              data-ted={"Bijay Nayak"}
                              type={"button"}
                              data-native-key="settings-timings-750"
                              onClick={(event) => ui.activate("settings-timings-750", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-751"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-752"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-753", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("settings-timings-754") && (
                        <tr
                          data-native-key="settings-timings-754"
                          onClick={(event) => ui.activate("settings-timings-754", event)}
                        >
                          <td data-native-key="settings-timings-755">
                            <input
                              type={"checkbox"}
                              className={ui.className("settings-timings-756", "us")}
                              data-native-key="settings-timings-756"
                              checked={ui.checked("settings-timings-756", false)}
                              onChange={(event) =>
                                ui.change("settings-timings-756", event.target.checked, event)
                              }
                            />
                          </td>
                          <td data-native-key="settings-timings-757">
                            <span
                              style={{ display: "inline-flex", gap: "9px", alignItems: "center" }}
                              data-native-key="settings-timings-758"
                            >
                              <span
                                className={ui.className("settings-timings-759", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "28px",
                                  height: "28px",
                                  fontSize: "11px",
                                }}
                                data-native-key="settings-timings-759"
                              >
                                {ui.text("settings-timings-760", "AP")}
                              </span>
                              <span data-native-key="settings-timings-761">
                                <b data-native-key="settings-timings-762">
                                  {ui.text("settings-timings-763", "Amit Patil")}
                                </b>
                                <small data-native-key="settings-timings-764">
                                  {ui.text("settings-timings-765", "Member · Head office · LB Nagar")}
                                </small>
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-766">
                            <b data-native-key="settings-timings-767">
                              {ui.text("settings-timings-768", "09:30 am")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-769">
                            {ui.text("settings-timings-770", "15 min")}
                          </td>
                          <td
                            style={{ color: "var(--red)", fontWeight: "600" }}
                            data-native-key="settings-timings-771"
                          >
                            {ui.text("settings-timings-772", "09:45 am")}
                          </td>
                          <td data-native-key="settings-timings-773">
                            <b data-native-key="settings-timings-774">
                              {ui.text("settings-timings-775", "06:30 pm")}
                            </b>
                          </td>
                          <td data-native-key="settings-timings-776">
                            {ui.text("settings-timings-777", "9 h ")}
                          </td>
                          <td data-native-key="settings-timings-778">
                            <span
                              className={ui.className("settings-timings-779", "days")}
                              data-native-key="settings-timings-779"
                            >
                              <span
                                className={ui.className("settings-timings-780", "on")}
                                title={"Mon"}
                                data-native-key="settings-timings-780"
                              >
                                {ui.text("settings-timings-781", "M")}
                              </span>
                              <span
                                className={ui.className("settings-timings-782", "on")}
                                title={"Tue"}
                                data-native-key="settings-timings-782"
                              >
                                {ui.text("settings-timings-783", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-784", "on")}
                                title={"Wed"}
                                data-native-key="settings-timings-784"
                              >
                                {ui.text("settings-timings-785", "W")}
                              </span>
                              <span
                                className={ui.className("settings-timings-786", "on")}
                                title={"Thu"}
                                data-native-key="settings-timings-786"
                              >
                                {ui.text("settings-timings-787", "T")}
                              </span>
                              <span
                                className={ui.className("settings-timings-788", "on")}
                                title={"Fri"}
                                data-native-key="settings-timings-788"
                              >
                                {ui.text("settings-timings-789", "F")}
                              </span>
                              <span
                                className={ui.className("settings-timings-790", "on")}
                                title={"Sat"}
                                data-native-key="settings-timings-790"
                              >
                                {ui.text("settings-timings-791", "S")}
                              </span>
                              <span title={"Sun"} data-native-key="settings-timings-792">
                                {ui.text("settings-timings-793", "S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="settings-timings-794">
                            <button
                              className={ui.className("settings-timings-795", "btn sm")}
                              data-ted={"Amit Patil"}
                              type={"button"}
                              data-native-key="settings-timings-795"
                              onClick={(event) => ui.activate("settings-timings-795", event)}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"1.8"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                data-native-key="settings-timings-796"
                              >
                                <path
                                  d={"M4 20h4L19 9l-4-4L4 16z"}
                                  data-native-key="settings-timings-797"
                                ></path>
                              </svg>
                              {ui.text("settings-timings-798", "Edit")}
                            </button>
                          </td>
                        </tr>
                      )}
                    </>,
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: "16px" }}
            data-native-key="settings-timings-799"
          >
            <div
              className={ui.className("settings-timings-800", "panel glance")}
              style={{ padding: "16px 18px" }}
              data-native-key="settings-timings-800"
            >
              <h3
                data-native-key="settings-timings-801"
                onClick={(event) => ui.fold("settings-timings-801", event)}
              >
                {ui.text("settings-timings-802", "Day at a glance")}
              </h3>
              <div
                className={ui.className("settings-timings-803", "gr")}
                data-native-key="settings-timings-803"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-804"
                >
                  <span
                    className={ui.className("settings-timings-805", "avt")}
                    title={"Rajender Reddy"}
                    style={{ background: "#F29D1B", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-805"
                  >
                    {ui.text("settings-timings-806", "RR")}
                  </span>
                  {ui.text("settings-timings-807", "Rajender Reddy")}
                </span>
                <div
                  className={ui.className("settings-timings-808", "gt")}
                  data-native-key="settings-timings-808"
                >
                  <div
                    className={ui.className("settings-timings-809", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="settings-timings-809"
                  >
                    {ui.text("settings-timings-810", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-811", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-811"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-812", "gr")}
                data-native-key="settings-timings-812"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-813"
                >
                  <span
                    className={ui.className("settings-timings-814", "avt")}
                    title={"Naveen Kumar S"}
                    style={{ background: "#6B5BD6", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-814"
                  >
                    {ui.text("settings-timings-815", "NK")}
                  </span>
                  {ui.text("settings-timings-816", "Naveen Kumar S")}
                </span>
                <div
                  className={ui.className("settings-timings-817", "gt")}
                  data-native-key="settings-timings-817"
                >
                  <div
                    className={ui.className("settings-timings-818", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="settings-timings-818"
                  >
                    {ui.text("settings-timings-819", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-820", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-820"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-821", "gr")}
                data-native-key="settings-timings-821"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-822"
                >
                  <span
                    className={ui.className("settings-timings-823", "avt")}
                    title={"Dhiraj"}
                    style={{ background: "#E0574F", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-823"
                  >
                    {ui.text("settings-timings-824", "D")}
                  </span>
                  {ui.text("settings-timings-825", "Dhiraj")}
                </span>
                <div
                  className={ui.className("settings-timings-826", "gt")}
                  data-native-key="settings-timings-826"
                >
                  <div
                    className={ui.className("settings-timings-827", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="settings-timings-827"
                  >
                    {ui.text("settings-timings-828", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-829", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-829"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-830", "gr")}
                data-native-key="settings-timings-830"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-831"
                >
                  <span
                    className={ui.className("settings-timings-832", "avt")}
                    title={"Priya"}
                    style={{ background: "#2F5D8A", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-832"
                  >
                    {ui.text("settings-timings-833", "P")}
                  </span>
                  {ui.text("settings-timings-834", "Priya")}
                </span>
                <div
                  className={ui.className("settings-timings-835", "gt")}
                  data-native-key="settings-timings-835"
                >
                  <div
                    className={ui.className("settings-timings-836", "gs")}
                    style={{ left: "26.666666666666668%", width: "60%" }}
                    data-native-key="settings-timings-836"
                  >
                    {ui.text("settings-timings-837", "10:00 am – 07:00 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-838", "gg")}
                    style={{ left: "26.666666666666668%", width: "1.6666666666666643%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-838"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-839", "gr")}
                data-native-key="settings-timings-839"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-840"
                >
                  <span
                    className={ui.className("settings-timings-841", "avt")}
                    title={"Sneha Verma"}
                    style={{ background: "#3B82F6", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-841"
                  >
                    {ui.text("settings-timings-842", "SV")}
                  </span>
                  {ui.text("settings-timings-843", "Sneha Verma")}
                </span>
                <div
                  className={ui.className("settings-timings-844", "gt")}
                  data-native-key="settings-timings-844"
                >
                  <div
                    className={ui.className("settings-timings-845", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="settings-timings-845"
                  >
                    {ui.text("settings-timings-846", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-847", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-847"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-848", "gr")}
                data-native-key="settings-timings-848"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-849"
                >
                  <span
                    className={ui.className("settings-timings-850", "avt")}
                    title={"Akshay"}
                    style={{ background: "#A855F7", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-850"
                  >
                    {ui.text("settings-timings-851", "A")}
                  </span>
                  {ui.text("settings-timings-852", "Akshay")}
                </span>
                <div
                  className={ui.className("settings-timings-853", "gt")}
                  data-native-key="settings-timings-853"
                >
                  <div
                    className={ui.className("settings-timings-854", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="settings-timings-854"
                  >
                    {ui.text("settings-timings-855", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-856", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-856"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-857", "gr")}
                data-native-key="settings-timings-857"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-858"
                >
                  <span
                    className={ui.className("settings-timings-859", "avt")}
                    title={"Ravi Kumar"}
                    style={{ background: "#0F766E", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-859"
                  >
                    {ui.text("settings-timings-860", "RK")}
                  </span>
                  {ui.text("settings-timings-861", "Ravi Kumar")}
                </span>
                <div
                  className={ui.className("settings-timings-862", "gt")}
                  data-native-key="settings-timings-862"
                >
                  <div
                    className={ui.className("settings-timings-863", "gs")}
                    style={{ left: "16.666666666666664%", width: "60.00000000000001%" }}
                    data-native-key="settings-timings-863"
                  >
                    {ui.text("settings-timings-864", "08:30 am – 05:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-865", "gg")}
                    style={{ left: "16.666666666666664%", width: "1.1111111111111143%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-865"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-866", "gr")}
                data-native-key="settings-timings-866"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-867"
                >
                  <span
                    className={ui.className("settings-timings-868", "avt")}
                    title={"Anil"}
                    style={{ background: "#C2410C", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-868"
                  >
                    {ui.text("settings-timings-869", "A")}
                  </span>
                  {ui.text("settings-timings-870", "Anil")}
                </span>
                <div
                  className={ui.className("settings-timings-871", "gt")}
                  data-native-key="settings-timings-871"
                >
                  <div
                    className={ui.className("settings-timings-872", "gs")}
                    style={{ left: "13.333333333333334%", width: "59.99999999999999%" }}
                    data-native-key="settings-timings-872"
                  >
                    {ui.text("settings-timings-873", "08:00 am – 05:00 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-874", "gg")}
                    style={{ left: "13.333333333333334%", width: "1.111111111111109%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-874"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-875", "gr")}
                data-native-key="settings-timings-875"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-876"
                >
                  <span
                    className={ui.className("settings-timings-877", "avt")}
                    title={"Swapnil Rawal"}
                    style={{ background: "#2563EB", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-877"
                  >
                    {ui.text("settings-timings-878", "SR")}
                  </span>
                  {ui.text("settings-timings-879", "Swapnil Rawal")}
                </span>
                <div
                  className={ui.className("settings-timings-880", "gt")}
                  data-native-key="settings-timings-880"
                >
                  <div
                    className={ui.className("settings-timings-881", "gs")}
                    style={{ left: "26.666666666666668%", width: "56.66666666666667%" }}
                    data-native-key="settings-timings-881"
                  >
                    {ui.text("settings-timings-882", "10:00 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-883", "gg")}
                    style={{ left: "26.666666666666668%", width: "1.6666666666666643%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-883"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-884", "gr")}
                data-native-key="settings-timings-884"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-885"
                >
                  <span
                    className={ui.className("settings-timings-886", "avt")}
                    title={"Ravi Teja"}
                    style={{ background: "#B45309", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-886"
                  >
                    {ui.text("settings-timings-887", "RT")}
                  </span>
                  {ui.text("settings-timings-888", "Ravi Teja")}
                </span>
                <div
                  className={ui.className("settings-timings-889", "gt")}
                  data-native-key="settings-timings-889"
                >
                  <div
                    className={ui.className("settings-timings-890", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="settings-timings-890"
                  >
                    {ui.text("settings-timings-891", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-892", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-892"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-893", "gr")}
                data-native-key="settings-timings-893"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-894"
                >
                  <span
                    className={ui.className("settings-timings-895", "avt")}
                    title={"Bijay Nayak"}
                    style={{ background: "#0E7490", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-895"
                  >
                    {ui.text("settings-timings-896", "BN")}
                  </span>
                  {ui.text("settings-timings-897", "Bijay Nayak")}
                </span>
                <div
                  className={ui.className("settings-timings-898", "gt")}
                  data-native-key="settings-timings-898"
                >
                  <div
                    className={ui.className("settings-timings-899", "gs")}
                    style={{ left: "20%", width: "60%" }}
                    data-native-key="settings-timings-899"
                  >
                    {ui.text("settings-timings-900", "09:00 am – 06:00 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-901", "gg")}
                    style={{ left: "20%", width: "1.1111111111111107%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-901"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-902", "gr")}
                data-native-key="settings-timings-902"
              >
                <span
                  style={{
                    display: "flex",
                    gap: "7px",
                    alignItems: "center",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  data-native-key="settings-timings-903"
                >
                  <span
                    className={ui.className("settings-timings-904", "avt")}
                    title={"Amit Patil"}
                    style={{ background: "#9D174D", width: "18px", height: "18px", fontSize: "8px" }}
                    data-native-key="settings-timings-904"
                  >
                    {ui.text("settings-timings-905", "AP")}
                  </span>
                  {ui.text("settings-timings-906", "Amit Patil")}
                </span>
                <div
                  className={ui.className("settings-timings-907", "gt")}
                  data-native-key="settings-timings-907"
                >
                  <div
                    className={ui.className("settings-timings-908", "gs")}
                    style={{ left: "23.333333333333332%", width: "60.000000000000014%" }}
                    data-native-key="settings-timings-908"
                  >
                    {ui.text("settings-timings-909", "09:30 am – 06:30 pm")}
                  </div>
                  <div
                    className={ui.className("settings-timings-910", "gg")}
                    style={{ left: "23.333333333333332%", width: "1.6666666666666679%" }}
                    title={"Grace period"}
                    data-native-key="settings-timings-910"
                  ></div>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-911", "gax")}
                data-native-key="settings-timings-911"
              >
                <span data-native-key="settings-timings-912"></span>
                <div data-native-key="settings-timings-913">
                  <span data-native-key="settings-timings-914">
                    {ui.text("settings-timings-915", "6 am")}
                  </span>
                  <span data-native-key="settings-timings-916">
                    {ui.text("settings-timings-917", "9 am")}
                  </span>
                  <span data-native-key="settings-timings-918">
                    {ui.text("settings-timings-919", "12 pm")}
                  </span>
                  <span data-native-key="settings-timings-920">
                    {ui.text("settings-timings-921", "3 pm")}
                  </span>
                  <span data-native-key="settings-timings-922">
                    {ui.text("settings-timings-923", "6 pm")}
                  </span>
                  <span data-native-key="settings-timings-924">
                    {ui.text("settings-timings-925", "9 pm")}
                  </span>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-926", "lg2")}
                data-native-key="settings-timings-926"
              >
                <span data-native-key="settings-timings-927">
                  <i style={{ background: "var(--primary)" }} data-native-key="settings-timings-928"></i>
                  {ui.text("settings-timings-929", "Working hours")}
                </span>
                <span data-native-key="settings-timings-930">
                  <i style={{ background: "var(--gold)" }} data-native-key="settings-timings-931"></i>
                  {ui.text("settings-timings-932", "Grace period")}
                </span>
              </div>
            </div>
            <div
              className={ui.className("settings-timings-933", "panel")}
              style={{ padding: "16px 18px" }}
              data-native-key="settings-timings-933"
            >
              <h3
                data-native-key="settings-timings-934"
                onClick={(event) => ui.fold("settings-timings-934", event)}
              >
                {ui.text("settings-timings-935", "Check how a day will be marked")}
              </h3>
              <div
                style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gap: "8px" }}
                data-native-key="settings-timings-936"
              >
                <div
                  className={ui.className("settings-timings-937", "fl")}
                  data-native-key="settings-timings-937"
                >
                  <label data-native-key="settings-timings-938">
                    {ui.text("settings-timings-939", "Person")}
                  </label>
                  <select
                    className={ui.className("settings-timings-940", "sel")}
                    id={"ckr"}
                    data-native-key="settings-timings-940"
                    value={ui.value("settings-timings-940", "Sneha Verma")}
                    onChange={(event) => ui.change("settings-timings-940", event.target.value, event)}
                  >
                    <option data-native-key="settings-timings-941">
                      {ui.text("settings-timings-942", "Rajender Reddy")}
                    </option>
                    <option data-native-key="settings-timings-943">
                      {ui.text("settings-timings-944", "Naveen Kumar S")}
                    </option>
                    <option data-native-key="settings-timings-945">
                      {ui.text("settings-timings-946", "Dhiraj")}
                    </option>
                    <option data-native-key="settings-timings-947">
                      {ui.text("settings-timings-948", "Priya")}
                    </option>
                    <option data-native-key="settings-timings-949">
                      {ui.text("settings-timings-950", "Sneha Verma")}
                    </option>
                    <option data-native-key="settings-timings-951">
                      {ui.text("settings-timings-952", "Akshay")}
                    </option>
                    <option data-native-key="settings-timings-953">
                      {ui.text("settings-timings-954", "Ravi Kumar")}
                    </option>
                    <option data-native-key="settings-timings-955">
                      {ui.text("settings-timings-956", "Anil")}
                    </option>
                    <option data-native-key="settings-timings-957">
                      {ui.text("settings-timings-958", "Swapnil Rawal")}
                    </option>
                    <option data-native-key="settings-timings-959">
                      {ui.text("settings-timings-960", "Ravi Teja")}
                    </option>
                    <option data-native-key="settings-timings-961">
                      {ui.text("settings-timings-962", "Bijay Nayak")}
                    </option>
                    <option data-native-key="settings-timings-963">
                      {ui.text("settings-timings-964", "Amit Patil")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("settings-timings-965", "fl")}
                  data-native-key="settings-timings-965"
                >
                  <label data-native-key="settings-timings-966">
                    {ui.text("settings-timings-967", "Check-in")}
                  </label>
                  <input
                    type={"time"}
                    className={ui.className("settings-timings-968", "inp")}
                    id={"cki"}
                    data-native-key="settings-timings-968"
                    value={ui.value("settings-timings-968", "09:14")}
                    onChange={(event) => ui.change("settings-timings-968", event.target.value, event)}
                  />
                </div>
                <div
                  className={ui.className("settings-timings-969", "fl")}
                  data-native-key="settings-timings-969"
                >
                  <label data-native-key="settings-timings-970">
                    {ui.text("settings-timings-971", "Check-out")}
                  </label>
                  <input
                    type={"time"}
                    className={ui.className("settings-timings-972", "inp")}
                    id={"cko"}
                    data-native-key="settings-timings-972"
                    value={ui.value("settings-timings-972", "17:40")}
                    onChange={(event) => ui.change("settings-timings-972", event.target.value, event)}
                  />
                </div>
              </div>
              <div
                className={ui.className("settings-timings-973", "note")}
                style={{ marginTop: "8px" }}
                data-native-key="settings-timings-973"
              >
                {ui.text("settings-timings-974", "Sneha Verma · 09:00 am – 06:00 pm · 10 min grace")}
              </div>
              <div
                className={ui.className("settings-timings-975", "res late")}
                data-native-key="settings-timings-975"
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="settings-timings-976"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="settings-timings-977"></path>
                </svg>
                {ui.text("settings-timings-978", "Late by 14 min — Sneha’s grace ended at 09:10 am")}
              </div>
              <div
                className={ui.className("settings-timings-979", "res late")}
                data-native-key="settings-timings-979"
              >
                <svg
                  width={"14"}
                  height={"14"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  data-native-key="settings-timings-980"
                >
                  <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="settings-timings-981"></path>
                </svg>
                {ui.text("settings-timings-982", "Early leave by 20 min — Sneha’s shift ends 06:00 pm")}
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-timings-983", "panel")}
            style={{ padding: "16px 18px" }}
            data-native-key="settings-timings-983"
          >
            <h3
              data-native-key="settings-timings-984"
              onClick={(event) => ui.fold("settings-timings-984", event)}
            >
              {ui.text("settings-timings-985", "Change history")}
            </h3>
            <div
              className={ui.className("settings-timings-986", "hist")}
              data-native-key="settings-timings-986"
            >
              <div
                className={ui.className("settings-timings-987", "hi")}
                data-native-key="settings-timings-987"
              >
                <span
                  className={ui.className("settings-timings-988", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="settings-timings-988"
                >
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="settings-timings-989"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-timings-990"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="settings-timings-991"></path>
                  </svg>
                </span>
                <div data-native-key="settings-timings-992">
                  <b data-native-key="settings-timings-993">
                    {ui.text("settings-timings-994", "Rajender Reddy")}
                  </b>
                  {ui.text("settings-timings-995", " changed ")}
                  <b data-native-key="settings-timings-996">
                    {ui.text("settings-timings-997", "Sneha Verma")}
                  </b>
                  {ui.text(
                    "settings-timings-998",
                    " · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
                  )}
                  <small data-native-key="settings-timings-999">
                    {ui.text("settings-timings-1000", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-1001", "hi")}
                data-native-key="settings-timings-1001"
              >
                <span
                  className={ui.className("settings-timings-1002", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="settings-timings-1002"
                >
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="settings-timings-1003"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-timings-1004"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="settings-timings-1005"></path>
                  </svg>
                </span>
                <div data-native-key="settings-timings-1006">
                  <b data-native-key="settings-timings-1007">
                    {ui.text("settings-timings-1008", "Rajender Reddy")}
                  </b>
                  {ui.text("settings-timings-1009", " changed ")}
                  <b data-native-key="settings-timings-1010">{ui.text("settings-timings-1011", "Akshay")}</b>
                  {ui.text(
                    "settings-timings-1012",
                    " · reporting time 09:30 am → 09:00 am · grace period 15 → 10 min",
                  )}
                  <small data-native-key="settings-timings-1013">
                    {ui.text("settings-timings-1014", "30 Nov 2026, 05:40 pm · applies from 01 Dec 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-1015", "hi")}
                data-native-key="settings-timings-1015"
              >
                <span
                  className={ui.className("settings-timings-1016", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="settings-timings-1016"
                >
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="settings-timings-1017"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-timings-1018"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="settings-timings-1019"></path>
                  </svg>
                </span>
                <div data-native-key="settings-timings-1020">
                  <b data-native-key="settings-timings-1021">{ui.text("settings-timings-1022", "Priya")}</b>
                  {ui.text("settings-timings-1023", " changed ")}
                  <b data-native-key="settings-timings-1024">{ui.text("settings-timings-1025", "Anil")}</b>
                  {ui.text(
                    "settings-timings-1026",
                    " · reporting time 09:00 am → 08:00 am · end time 06:00 pm → 05:00 pm (Pashamylaram site shift)",
                  )}
                  <small data-native-key="settings-timings-1027">
                    {ui.text("settings-timings-1028", "15 Nov 2026, 06:10 pm · applies from 17 Nov 2026")}
                  </small>
                </div>
              </div>
              <div
                className={ui.className("settings-timings-1029", "hi")}
                data-native-key="settings-timings-1029"
              >
                <span
                  className={ui.className("settings-timings-1030", "bi")}
                  style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                  data-native-key="settings-timings-1030"
                >
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="settings-timings-1031"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-timings-1032"></circle>
                    <path d={"M12 7v5l3 2"} data-native-key="settings-timings-1033"></path>
                  </svg>
                </span>
                <div data-native-key="settings-timings-1034">
                  <b data-native-key="settings-timings-1035">
                    {ui.text("settings-timings-1036", "Naveen Kumar S")}
                  </b>
                  {ui.text("settings-timings-1037", " changed ")}
                  <b data-native-key="settings-timings-1038">
                    {ui.text("settings-timings-1039", "Swapnil Rawal")}
                  </b>
                  {ui.text("settings-timings-1040", " · end time 06:00 pm → 06:30 pm")}
                  <small data-native-key="settings-timings-1041">
                    {ui.text("settings-timings-1042", "02 Oct 2026, 11:05 am · applies from 05 Oct 2026")}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("settings-timings-1043", "\n")}
      </div>
      {ui.text("settings-timings-1044", "\n")}
      <div
        className={ui.className("settings-timings-1045", "toast")}
        id={"toast"}
        data-native-key="settings-timings-1045"
      ></div>
      {ui.text("settings-timings-1046", "\n\n\n\n")}
    </div>
  );
}
