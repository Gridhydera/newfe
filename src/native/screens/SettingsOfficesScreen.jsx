// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function SettingsOfficesScreen({ ui }) {
  return (
    <div className="native-document native-shared" data-native-screen="settings-offices">
      <aside className={ui.className("settings-offices-1", "side")} data-native-key="settings-offices-1">
        {ui.text("settings-offices-2", "\n  ")}
        <div className={ui.className("settings-offices-3", "brand")} data-native-key="settings-offices-3">
          <img
            className={ui.className("settings-offices-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="settings-offices-4"
          />
        </div>
        {ui.text("settings-offices-5", "\n  ")}
        <nav
          className={ui.className("settings-offices-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="settings-offices-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="settings-offices-7"
            onClick={(event) => ui.activate("settings-offices-7", event)}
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
              data-native-key="settings-offices-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="settings-offices-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="settings-offices-10"></path>
            </svg>
            {ui.text("settings-offices-11", "Today")}
            <span className={ui.className("settings-offices-12", "nw")} data-native-key="settings-offices-12">
              {ui.text("settings-offices-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="settings-offices-14"
            onClick={(event) => ui.activate("settings-offices-14", event)}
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
              data-native-key="settings-offices-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="settings-offices-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="settings-offices-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="settings-offices-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="settings-offices-19"></rect>
            </svg>
            {ui.text("settings-offices-20", "Dashboard")}
            <span className={ui.className("settings-offices-21", "nw")} data-native-key="settings-offices-21">
              {ui.text("settings-offices-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="settings-offices-23"
            onClick={(event) => ui.activate("settings-offices-23", event)}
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
              data-native-key="settings-offices-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="settings-offices-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="settings-offices-26"></path>
            </svg>
            {ui.text("settings-offices-27", "Tasks")}
            <span
              className={ui.className("settings-offices-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="settings-offices-28"
              onClick={(event) => ui.activate("settings-offices-28", event)}
            >
              {ui.text("settings-offices-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="settings-offices-30"
            onClick={(event) => ui.activate("settings-offices-30", event)}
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
              data-native-key="settings-offices-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="settings-offices-32"></path>
            </svg>
            {ui.text("settings-offices-33", "Leads")}
            <span
              className={ui.className("settings-offices-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="settings-offices-34"
              onClick={(event) => ui.activate("settings-offices-34", event)}
            >
              {ui.text("settings-offices-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="settings-offices-36"
            onClick={(event) => ui.activate("settings-offices-36", event)}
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
              data-native-key="settings-offices-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="settings-offices-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="settings-offices-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="settings-offices-40"></circle>
            </svg>
            {ui.text("settings-offices-41", "Vendors")}
            <span
              className={ui.className("settings-offices-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="settings-offices-42"
              onClick={(event) => ui.activate("settings-offices-42", event)}
            >
              {ui.text("settings-offices-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="settings-offices-44"
            onClick={(event) => ui.activate("settings-offices-44", event)}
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
              data-native-key="settings-offices-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="settings-offices-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="settings-offices-47"></path>
            </svg>
            {ui.text("settings-offices-48", "Inventory")}
            <span className={ui.className("settings-offices-49", "nw")} data-native-key="settings-offices-49">
              {ui.text("settings-offices-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="settings-offices-51"
            onClick={(event) => ui.activate("settings-offices-51", event)}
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
              data-native-key="settings-offices-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="settings-offices-53"></circle>
              <path
                d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                data-native-key="settings-offices-54"
              ></path>
            </svg>
            {ui.text("settings-offices-55", "People")}
            <span className={ui.className("settings-offices-56", "nw")} data-native-key="settings-offices-56">
              {ui.text("settings-offices-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="settings-offices-58"
            onClick={(event) => ui.activate("settings-offices-58", event)}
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
              data-native-key="settings-offices-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="settings-offices-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="settings-offices-61"></path>
            </svg>
            {ui.text("settings-offices-62", "Leave")}
            <span className={ui.className("settings-offices-63", "nw")} data-native-key="settings-offices-63">
              {ui.text("settings-offices-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="settings-offices-65"
            onClick={(event) => ui.activate("settings-offices-65", event)}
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
              data-native-key="settings-offices-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="settings-offices-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="settings-offices-68"
              ></path>
            </svg>
            {ui.text("settings-offices-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="settings-offices-70"
            onClick={(event) => ui.activate("settings-offices-70", event)}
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
              data-native-key="settings-offices-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="settings-offices-72"
              ></path>
            </svg>
            {ui.text("settings-offices-73", "Announcements")}
            <span className={ui.className("settings-offices-74", "nw")} data-native-key="settings-offices-74">
              {ui.text("settings-offices-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="settings-offices-76"
            onClick={(event) => ui.activate("settings-offices-76", event)}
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
              data-native-key="settings-offices-77"
            >
              <path d={"M3 3v18h18"} data-native-key="settings-offices-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="settings-offices-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="settings-offices-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="settings-offices-81"></rect>
            </svg>
            {ui.text("settings-offices-82", "Reports")}
          </a>
          <h6 data-native-key="settings-offices-83">{ui.text("settings-offices-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="settings-offices-85"
            onClick={(event) => ui.activate("settings-offices-85", event)}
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
              data-native-key="settings-offices-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="settings-offices-87"
              ></path>
            </svg>
            {ui.text("settings-offices-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="settings-offices-89"
            onClick={(event) => ui.activate("settings-offices-89", event)}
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
              data-native-key="settings-offices-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="settings-offices-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="settings-offices-92"
              ></path>
            </svg>
            {ui.text("settings-offices-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="settings-offices-94"
            onClick={(event) => ui.activate("settings-offices-94", event)}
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
              data-native-key="settings-offices-95"
            >
              <path
                d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                data-native-key="settings-offices-96"
              ></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="settings-offices-97"></path>
            </svg>
            {ui.text("settings-offices-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            className={ui.className("settings-offices-99", "on")}
            aria-current={"page"}
            title={"Opens the Offices tab"}
            data-native-key="settings-offices-99"
            onClick={(event) => ui.activate("settings-offices-99", event)}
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
              data-native-key="settings-offices-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="settings-offices-101"
              ></path>
            </svg>
            {ui.text("settings-offices-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="settings-offices-103"
            onClick={(event) => ui.activate("settings-offices-103", event)}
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
              data-native-key="settings-offices-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="settings-offices-105"></path>
            </svg>
            {ui.text("settings-offices-106", "System activity")}
            <span
              className={ui.className("settings-offices-107", "nw")}
              data-native-key="settings-offices-107"
            >
              {ui.text("settings-offices-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="settings-offices-109"
            onClick={(event) => ui.activate("settings-offices-109", event)}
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
              data-native-key="settings-offices-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="settings-offices-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="settings-offices-112"></path>
            </svg>
            {ui.text("settings-offices-113", "Reporting timings")}
            <span
              className={ui.className("settings-offices-114", "nw")}
              data-native-key="settings-offices-114"
            >
              {ui.text("settings-offices-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="settings-offices-116"
            onClick={(event) => ui.activate("settings-offices-116", event)}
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
              data-native-key="settings-offices-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-offices-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="settings-offices-119"
              ></path>
            </svg>
            {ui.text("settings-offices-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="settings-offices-121"
            onClick={(event) => ui.activate("settings-offices-121", event)}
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
              data-native-key="settings-offices-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="settings-offices-123"
              ></path>
            </svg>
            {ui.text("settings-offices-124", "Trash")}
            <span
              className={ui.className("settings-offices-125", "nw")}
              data-native-key="settings-offices-125"
            >
              {ui.text("settings-offices-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("settings-offices-127", "\n  ")}
        <div
          className={ui.className("settings-offices-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="settings-offices-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("settings-offices-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="settings-offices-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="settings-offices-131">
            <div
              className={ui.className("settings-offices-132", "ws-name")}
              data-native-key="settings-offices-132"
            >
              {ui.identity("name")}
            </div>
            <div
              className={ui.className("settings-offices-134", "ws-meta")}
              data-native-key="settings-offices-134"
            >
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("settings-offices-136", "\n")}
      </aside>
      {ui.text("settings-offices-137", "\n")}
      <div className={ui.className("settings-offices-138", "main")} data-native-key="settings-offices-138">
        {ui.text("settings-offices-139", "\n  ")}
        <header
          className={ui.className("settings-offices-140", "top")}
          data-native-key="settings-offices-140"
        >
          {ui.text("settings-offices-141", "\n    ")}
          <div
            className={ui.className("settings-offices-142", "crumb")}
            id={"crumb"}
            data-native-key="settings-offices-142"
          >
            {ui.text("settings-offices-143", "Workspace › ")}
            <b data-native-key="settings-offices-144">{ui.text("settings-offices-145", "Settings")}</b>
          </div>
          {ui.text("settings-offices-146", "\n    ")}
          <div
            className={ui.className("settings-offices-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="settings-offices-147"
            onClick={(event) => ui.activate("settings-offices-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="settings-offices-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="settings-offices-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="settings-offices-150"></path>
            </svg>
            {ui.text("settings-offices-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("settings-offices-152", "\n    ")}
          {ui.text("settings-offices-153", "\n    ")}
          <div
            className={ui.className("settings-offices-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="settings-offices-154"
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
              data-native-key="settings-offices-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="settings-offices-156"
              ></path>
            </svg>
            <span
              className={ui.className("settings-offices-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="settings-offices-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="settings-offices-159">
              <b data-native-key="settings-offices-160">{ui.identity("name")}</b>
              <small data-native-key="settings-offices-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("settings-offices-164", "\n  ")}
        </header>
        {ui.text("settings-offices-165", "\n  ")}
        <div
          className={ui.className("settings-offices-166", "wrap")}
          id={"view"}
          data-native-key="settings-offices-166"
        >
          <div className={ui.className("settings-offices-167", "hd")} data-native-key="settings-offices-167">
            <div data-native-key="settings-offices-168">
              <h1 data-native-key="settings-offices-169">
                {ui.heading("settings-offices-170", "Set")}
                <em data-native-key="settings-offices-171">{ui.text("settings-offices-172", "tings.")}</em>
              </h1>
              <div
                className={ui.className("settings-offices-173", "sub")}
                data-native-key="settings-offices-173"
              >
                {ui.text(
                  "settings-offices-174",
                  "Company-wide settings for Grid. Changes are recorded in System Activity.",
                )}
              </div>
            </div>
          </div>
          <nav
            className={ui.className("settings-offices-175", "snav")}
            data-native-key="settings-offices-175"
          >
            <a
              data-st={"general"}
              data-native-key="settings-offices-176"
              onClick={(event) => ui.activate("settings-offices-176", event)}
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
                data-native-key="settings-offices-177"
              >
                <circle cx={"12"} cy={"12"} r={"3"} data-native-key="settings-offices-178"></circle>
                <path
                  d={
                    "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
                  }
                  data-native-key="settings-offices-179"
                ></path>
              </svg>
              {ui.text("settings-offices-180", "General")}
            </a>
            <a
              data-st={"roles"}
              data-native-key="settings-offices-181"
              onClick={(event) => ui.activate("settings-offices-181", event)}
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
                data-native-key="settings-offices-182"
              >
                <path
                  d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                  data-native-key="settings-offices-183"
                ></path>
              </svg>
              {ui.text("settings-offices-184", "Roles & permissions")}
            </a>
            <a
              data-st={"timings"}
              data-native-key="settings-offices-185"
              onClick={(event) => ui.activate("settings-offices-185", event)}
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
                data-native-key="settings-offices-186"
              >
                <circle cx={"12"} cy={"12"} r={"9"} data-native-key="settings-offices-187"></circle>
                <path d={"M12 7v5l3 2"} data-native-key="settings-offices-188"></path>
              </svg>
              {ui.text("settings-offices-189", "Reporting timings")}
            </a>
            <a
              data-st={"leave"}
              data-native-key="settings-offices-190"
              onClick={(event) => ui.activate("settings-offices-190", event)}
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
                data-native-key="settings-offices-191"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="settings-offices-192"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="settings-offices-193"></path>
              </svg>
              {ui.text("settings-offices-194", "Leave policy")}
            </a>
            <a
              data-st={"notif"}
              data-native-key="settings-offices-195"
              onClick={(event) => ui.activate("settings-offices-195", event)}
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
                data-native-key="settings-offices-196"
              >
                <path
                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                  data-native-key="settings-offices-197"
                ></path>
              </svg>
              {ui.text("settings-offices-198", "Notifications")}
            </a>
            <a
              data-st={"channels"}
              data-native-key="settings-offices-199"
              onClick={(event) => ui.activate("settings-offices-199", event)}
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
                data-native-key="settings-offices-200"
              >
                <path d={"M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"} data-native-key="settings-offices-201"></path>
                <path
                  d={"M9 9.5c0 3 2.5 5.5 5.5 5.5l1.5-1.5-2-1-1 1a4 4 0 0 1-2.5-2.5l1-1-1-2z"}
                  data-native-key="settings-offices-202"
                ></path>
              </svg>
              {ui.text("settings-offices-203", "Email & WhatsApp")}
            </a>
            <a
              data-st={"offices"}
              className={ui.className("settings-offices-204", "on")}
              data-native-key="settings-offices-204"
              onClick={(event) => ui.activate("settings-offices-204", event)}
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
                data-native-key="settings-offices-205"
              >
                <rect
                  x={"5"}
                  y={"3"}
                  width={"14"}
                  height={"18"}
                  rx={"1"}
                  data-native-key="settings-offices-206"
                ></rect>
                <path
                  d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                  data-native-key="settings-offices-207"
                ></path>
              </svg>
              {ui.text("settings-offices-208", "Offices")}
            </a>
          </nav>
          <div
            data-v4set={"offices"}
            data-native-key="settings-offices-209"
            onClick={(event) => ui.activate("settings-offices-209", event)}
          >
            <div
              className={ui.className("settings-offices-210", "panel v4p")}
              data-native-key="settings-offices-210"
            >
              <h3
                data-native-key="settings-offices-211"
                onClick={(event) => ui.fold("settings-offices-211", event)}
              >
                {ui.text("settings-offices-212", "Offices")}
              </h3>
              <div
                className={ui.className("settings-offices-213", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-offices-213"
              >
                {ui.text(
                  "settings-offices-214",
                  "Office staff are checked in inside their office’s radius. Field Activity and Attendance use these. Map pins are sample positions.",
                )}
              </div>
              <div
                className={ui.className("settings-offices-215", "v4off")}
                data-native-key="settings-offices-215"
              >
                <svg
                  className={ui.className("settings-offices-216", "v4map")}
                  viewBox={"0 0 120 120"}
                  aria-hidden={"true"}
                  data-native-key="settings-offices-216"
                >
                  <rect
                    width={"120"}
                    height={"120"}
                    rx={"12"}
                    fill={"#F3EEDF"}
                    data-native-key="settings-offices-217"
                  ></rect>
                  <path
                    d={"M0 70 C30 60 60 85 120 64"}
                    stroke={"#E5DCC4"}
                    strokeWidth={"7"}
                    fill={"none"}
                    data-native-key="settings-offices-218"
                  ></path>
                  <path
                    d={"M48 0 L60 120"}
                    stroke={"#E5DCC4"}
                    strokeWidth={"5"}
                    data-native-key="settings-offices-219"
                  ></path>
                  <circle
                    cx={"60"}
                    cy={"60"}
                    r={"20"}
                    fill={"rgba(27,94,63,.12)"}
                    stroke={"#1B5E3F"}
                    strokeDasharray={"4 3"}
                    data-native-key="settings-offices-220"
                  ></circle>
                  <circle
                    cx={"60"}
                    cy={"60"}
                    r={"6"}
                    fill={"#1B5E3F"}
                    data-native-key="settings-offices-221"
                  ></circle>
                </svg>
                <div
                  className={ui.className("settings-offices-222", "v4grid")}
                  style={{ flex: "1" }}
                  data-native-key="settings-offices-222"
                >
                  <div
                    className={ui.className("settings-offices-223", "fl")}
                    data-native-key="settings-offices-223"
                  >
                    <label data-native-key="settings-offices-224">
                      {ui.text("settings-offices-225", "Office name")}
                    </label>
                    <input
                      className={ui.className("settings-offices-226", "inp")}
                      data-k={"offices.list.0.n"}
                      data-native-key="settings-offices-226"
                      value={ui.value("settings-offices-226", "Head office · LB Nagar")}
                      onChange={(event) => ui.change("settings-offices-226", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-227", "fl")}
                    data-native-key="settings-offices-227"
                  >
                    <label data-native-key="settings-offices-228">
                      {ui.text("settings-offices-229", "Address")}
                    </label>
                    <input
                      className={ui.className("settings-offices-230", "inp")}
                      data-k={"offices.list.0.a"}
                      data-native-key="settings-offices-230"
                      value={ui.value("settings-offices-230", "LB Nagar, Hyderabad, Telangana")}
                      onChange={(event) => ui.change("settings-offices-230", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-231", "fl")}
                    data-native-key="settings-offices-231"
                  >
                    <label data-native-key="settings-offices-232">
                      {ui.text("settings-offices-233", "Map pin (lat, long)")}
                    </label>
                    <input
                      className={ui.className("settings-offices-234", "inp mono")}
                      data-k={"offices.list.0.ll"}
                      data-native-key="settings-offices-234"
                      value={ui.value("settings-offices-234", "17.346, 78.552")}
                      onChange={(event) => ui.change("settings-offices-234", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-235", "fl")}
                    data-native-key="settings-offices-235"
                  >
                    <label data-native-key="settings-offices-236">
                      {ui.text("settings-offices-237", "Check-in radius · ")}
                      <b id={"v4rr0"} data-native-key="settings-offices-238">
                        {ui.text("settings-offices-239", "120 m")}
                      </b>
                    </label>
                    <input
                      type={"range"}
                      min={"50"}
                      max={"500"}
                      step={"10"}
                      data-k={"offices.list.0.r"}
                      data-num={"1"}
                      data-rr={"0"}
                      data-native-key="settings-offices-240"
                      value={ui.value("settings-offices-240", "120")}
                      onChange={(event) => ui.change("settings-offices-240", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-241", "fl")}
                    data-native-key="settings-offices-241"
                  >
                    <label data-native-key="settings-offices-242">
                      {ui.text("settings-offices-243", "People")}
                    </label>
                    <b style={{ padding: "7px 0" }} data-native-key="settings-offices-244">
                      {ui.text("settings-offices-245", "9 · default timings in ")}
                      <a
                        href={"#"}
                        className={ui.className("settings-offices-246", "v4a")}
                        data-st={"timings"}
                        data-native-key="settings-offices-246"
                        onClick={(event) => ui.activate("settings-offices-246", event)}
                      >
                        {ui.text("settings-offices-247", "Reporting timings")}
                      </a>
                    </b>
                  </div>
                  <div
                    className={ui.className("settings-offices-248", "fl")}
                    data-native-key="settings-offices-248"
                  >
                    <label data-native-key="settings-offices-249">
                      {ui.text("settings-offices-250", "Outside the radius")}
                    </label>
                    <span
                      style={{ display: "flex", gap: "8px", alignItems: "center", paddingTop: "4px" }}
                      data-native-key="settings-offices-251"
                    >
                      <button
                        type={"button"}
                        className={ui.className("settings-offices-252", "v4sw")}
                        data-k={"offices.list.0.out"}
                        data-sw={"1"}
                        role={"switch"}
                        aria-label={"Allow check-in outside the radius"}
                        data-native-key="settings-offices-252"
                        onClick={(event) => ui.activate("settings-offices-252", event)}
                      ></button>
                      <small data-native-key="settings-offices-253">
                        {ui.text("settings-offices-254", "Not allowed")}
                      </small>
                    </span>
                  </div>
                </div>
                <button
                  className={ui.className("settings-offices-255", "btn sm")}
                  data-offdel={"0"}
                  disabled={ui.disabled("settings-offices-255", true)}
                  title={"Move its 9 people to another office first"}
                  type={"button"}
                  data-native-key="settings-offices-255"
                  onClick={(event) => ui.activate("settings-offices-255", event)}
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
                    data-native-key="settings-offices-256"
                  >
                    <path
                      d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                      data-native-key="settings-offices-257"
                    ></path>
                  </svg>
                  {ui.text("settings-offices-258", "Remove")}
                </button>
              </div>
              <div
                className={ui.className("settings-offices-259", "v4off")}
                data-native-key="settings-offices-259"
              >
                <svg
                  className={ui.className("settings-offices-260", "v4map")}
                  viewBox={"0 0 120 120"}
                  aria-hidden={"true"}
                  data-native-key="settings-offices-260"
                >
                  <rect
                    width={"120"}
                    height={"120"}
                    rx={"12"}
                    fill={"#F3EEDF"}
                    data-native-key="settings-offices-261"
                  ></rect>
                  <path
                    d={"M0 70 C30 60 60 85 120 64"}
                    stroke={"#E5DCC4"}
                    strokeWidth={"7"}
                    fill={"none"}
                    data-native-key="settings-offices-262"
                  ></path>
                  <path
                    d={"M48 0 L60 120"}
                    stroke={"#E5DCC4"}
                    strokeWidth={"5"}
                    data-native-key="settings-offices-263"
                  ></path>
                  <circle
                    cx={"60"}
                    cy={"60"}
                    r={"25"}
                    fill={"rgba(27,94,63,.12)"}
                    stroke={"#1B5E3F"}
                    strokeDasharray={"4 3"}
                    data-native-key="settings-offices-264"
                  ></circle>
                  <circle
                    cx={"60"}
                    cy={"60"}
                    r={"6"}
                    fill={"#1B5E3F"}
                    data-native-key="settings-offices-265"
                  ></circle>
                </svg>
                <div
                  className={ui.className("settings-offices-266", "v4grid")}
                  style={{ flex: "1" }}
                  data-native-key="settings-offices-266"
                >
                  <div
                    className={ui.className("settings-offices-267", "fl")}
                    data-native-key="settings-offices-267"
                  >
                    <label data-native-key="settings-offices-268">
                      {ui.text("settings-offices-269", "Office name")}
                    </label>
                    <input
                      className={ui.className("settings-offices-270", "inp")}
                      data-k={"offices.list.1.n"}
                      data-native-key="settings-offices-270"
                      value={ui.value("settings-offices-270", "Jeedimetla branch")}
                      onChange={(event) => ui.change("settings-offices-270", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-271", "fl")}
                    data-native-key="settings-offices-271"
                  >
                    <label data-native-key="settings-offices-272">
                      {ui.text("settings-offices-273", "Address")}
                    </label>
                    <input
                      className={ui.className("settings-offices-274", "inp")}
                      data-k={"offices.list.1.a"}
                      data-native-key="settings-offices-274"
                      value={ui.value("settings-offices-274", "Jeedimetla, Hyderabad, Telangana")}
                      onChange={(event) => ui.change("settings-offices-274", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-275", "fl")}
                    data-native-key="settings-offices-275"
                  >
                    <label data-native-key="settings-offices-276">
                      {ui.text("settings-offices-277", "Map pin (lat, long)")}
                    </label>
                    <input
                      className={ui.className("settings-offices-278", "inp mono")}
                      data-k={"offices.list.1.ll"}
                      data-native-key="settings-offices-278"
                      value={ui.value("settings-offices-278", "17.511, 78.459")}
                      onChange={(event) => ui.change("settings-offices-278", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-279", "fl")}
                    data-native-key="settings-offices-279"
                  >
                    <label data-native-key="settings-offices-280">
                      {ui.text("settings-offices-281", "Check-in radius · ")}
                      <b id={"v4rr1"} data-native-key="settings-offices-282">
                        {ui.text("settings-offices-283", "150 m")}
                      </b>
                    </label>
                    <input
                      type={"range"}
                      min={"50"}
                      max={"500"}
                      step={"10"}
                      data-k={"offices.list.1.r"}
                      data-num={"1"}
                      data-rr={"1"}
                      data-native-key="settings-offices-284"
                      value={ui.value("settings-offices-284", "150")}
                      onChange={(event) => ui.change("settings-offices-284", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-285", "fl")}
                    data-native-key="settings-offices-285"
                  >
                    <label data-native-key="settings-offices-286">
                      {ui.text("settings-offices-287", "People")}
                    </label>
                    <b style={{ padding: "7px 0" }} data-native-key="settings-offices-288">
                      {ui.text("settings-offices-289", "2 · default timings in ")}
                      <a
                        href={"#"}
                        className={ui.className("settings-offices-290", "v4a")}
                        data-st={"timings"}
                        data-native-key="settings-offices-290"
                        onClick={(event) => ui.activate("settings-offices-290", event)}
                      >
                        {ui.text("settings-offices-291", "Reporting timings")}
                      </a>
                    </b>
                  </div>
                  <div
                    className={ui.className("settings-offices-292", "fl")}
                    data-native-key="settings-offices-292"
                  >
                    <label data-native-key="settings-offices-293">
                      {ui.text("settings-offices-294", "Outside the radius")}
                    </label>
                    <span
                      style={{ display: "flex", gap: "8px", alignItems: "center", paddingTop: "4px" }}
                      data-native-key="settings-offices-295"
                    >
                      <button
                        type={"button"}
                        className={ui.className("settings-offices-296", "v4sw")}
                        data-k={"offices.list.1.out"}
                        data-sw={"1"}
                        role={"switch"}
                        aria-label={"Allow check-in outside the radius"}
                        data-native-key="settings-offices-296"
                        onClick={(event) => ui.activate("settings-offices-296", event)}
                      ></button>
                      <small data-native-key="settings-offices-297">
                        {ui.text("settings-offices-298", "Not allowed")}
                      </small>
                    </span>
                  </div>
                </div>
                <button
                  className={ui.className("settings-offices-299", "btn sm")}
                  data-offdel={"1"}
                  disabled={ui.disabled("settings-offices-299", true)}
                  title={"Move its 2 people to another office first"}
                  type={"button"}
                  data-native-key="settings-offices-299"
                  onClick={(event) => ui.activate("settings-offices-299", event)}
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
                    data-native-key="settings-offices-300"
                  >
                    <path
                      d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                      data-native-key="settings-offices-301"
                    ></path>
                  </svg>
                  {ui.text("settings-offices-302", "Remove")}
                </button>
              </div>
              <div
                className={ui.className("settings-offices-303", "v4off")}
                data-native-key="settings-offices-303"
              >
                <svg
                  className={ui.className("settings-offices-304", "v4map")}
                  viewBox={"0 0 120 120"}
                  aria-hidden={"true"}
                  data-native-key="settings-offices-304"
                >
                  <rect
                    width={"120"}
                    height={"120"}
                    rx={"12"}
                    fill={"#F3EEDF"}
                    data-native-key="settings-offices-305"
                  ></rect>
                  <path
                    d={"M0 70 C30 60 60 85 120 64"}
                    stroke={"#E5DCC4"}
                    strokeWidth={"7"}
                    fill={"none"}
                    data-native-key="settings-offices-306"
                  ></path>
                  <path
                    d={"M48 0 L60 120"}
                    stroke={"#E5DCC4"}
                    strokeWidth={"5"}
                    data-native-key="settings-offices-307"
                  ></path>
                  <circle
                    cx={"60"}
                    cy={"60"}
                    r={"41.666666666666664"}
                    fill={"rgba(27,94,63,.12)"}
                    stroke={"#1B5E3F"}
                    strokeDasharray={"4 3"}
                    data-native-key="settings-offices-308"
                  ></circle>
                  <circle
                    cx={"60"}
                    cy={"60"}
                    r={"6"}
                    fill={"#1B5E3F"}
                    data-native-key="settings-offices-309"
                  ></circle>
                </svg>
                <div
                  className={ui.className("settings-offices-310", "v4grid")}
                  style={{ flex: "1" }}
                  data-native-key="settings-offices-310"
                >
                  <div
                    className={ui.className("settings-offices-311", "fl")}
                    data-native-key="settings-offices-311"
                  >
                    <label data-native-key="settings-offices-312">
                      {ui.text("settings-offices-313", "Office name")}
                    </label>
                    <input
                      className={ui.className("settings-offices-314", "inp")}
                      data-k={"offices.list.2.n"}
                      data-native-key="settings-offices-314"
                      value={ui.value("settings-offices-314", "Pashamylaram Site Office")}
                      onChange={(event) => ui.change("settings-offices-314", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-315", "fl")}
                    data-native-key="settings-offices-315"
                  >
                    <label data-native-key="settings-offices-316">
                      {ui.text("settings-offices-317", "Address")}
                    </label>
                    <input
                      className={ui.className("settings-offices-318", "inp")}
                      data-k={"offices.list.2.a"}
                      data-native-key="settings-offices-318"
                      value={ui.value("settings-offices-318", "Pashamylaram, Sangareddy, Telangana")}
                      onChange={(event) => ui.change("settings-offices-318", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-319", "fl")}
                    data-native-key="settings-offices-319"
                  >
                    <label data-native-key="settings-offices-320">
                      {ui.text("settings-offices-321", "Map pin (lat, long)")}
                    </label>
                    <input
                      className={ui.className("settings-offices-322", "inp mono")}
                      data-k={"offices.list.2.ll"}
                      data-native-key="settings-offices-322"
                      value={ui.value("settings-offices-322", "17.530, 78.190")}
                      onChange={(event) => ui.change("settings-offices-322", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-323", "fl")}
                    data-native-key="settings-offices-323"
                  >
                    <label data-native-key="settings-offices-324">
                      {ui.text("settings-offices-325", "Check-in radius · ")}
                      <b id={"v4rr2"} data-native-key="settings-offices-326">
                        {ui.text("settings-offices-327", "250 m")}
                      </b>
                    </label>
                    <input
                      type={"range"}
                      min={"50"}
                      max={"500"}
                      step={"10"}
                      data-k={"offices.list.2.r"}
                      data-num={"1"}
                      data-rr={"2"}
                      data-native-key="settings-offices-328"
                      value={ui.value("settings-offices-328", "250")}
                      onChange={(event) => ui.change("settings-offices-328", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("settings-offices-329", "fl")}
                    data-native-key="settings-offices-329"
                  >
                    <label data-native-key="settings-offices-330">
                      {ui.text("settings-offices-331", "People")}
                    </label>
                    <b style={{ padding: "7px 0" }} data-native-key="settings-offices-332">
                      {ui.text("settings-offices-333", "1 · default timings in ")}
                      <a
                        href={"#"}
                        className={ui.className("settings-offices-334", "v4a")}
                        data-st={"timings"}
                        data-native-key="settings-offices-334"
                        onClick={(event) => ui.activate("settings-offices-334", event)}
                      >
                        {ui.text("settings-offices-335", "Reporting timings")}
                      </a>
                    </b>
                  </div>
                  <div
                    className={ui.className("settings-offices-336", "fl")}
                    data-native-key="settings-offices-336"
                  >
                    <label data-native-key="settings-offices-337">
                      {ui.text("settings-offices-338", "Outside the radius")}
                    </label>
                    <span
                      style={{ display: "flex", gap: "8px", alignItems: "center", paddingTop: "4px" }}
                      data-native-key="settings-offices-339"
                    >
                      <button
                        type={"button"}
                        className={ui.className("settings-offices-340", "v4sw on")}
                        data-k={"offices.list.2.out"}
                        data-sw={"1"}
                        role={"switch"}
                        aria-label={"Allow check-in outside the radius"}
                        data-native-key="settings-offices-340"
                        onClick={(event) => ui.activate("settings-offices-340", event)}
                      ></button>
                      <small data-native-key="settings-offices-341">
                        {ui.text("settings-offices-342", "Allowed, marked Off site")}
                      </small>
                    </span>
                  </div>
                </div>
                <button
                  className={ui.className("settings-offices-343", "btn sm")}
                  data-offdel={"2"}
                  disabled={ui.disabled("settings-offices-343", true)}
                  title={"Move its 1 people to another office first"}
                  type={"button"}
                  data-native-key="settings-offices-343"
                  onClick={(event) => ui.activate("settings-offices-343", event)}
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
                    data-native-key="settings-offices-344"
                  >
                    <path
                      d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                      data-native-key="settings-offices-345"
                    ></path>
                  </svg>
                  {ui.text("settings-offices-346", "Remove")}
                </button>
              </div>
              <button
                className={ui.className("settings-offices-347", "btn sm")}
                id={"v4offnew"}
                style={{ marginTop: "12px" }}
                type={"button"}
                data-native-key="settings-offices-347"
                onClick={(event) => ui.activate("settings-offices-347", event)}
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
                  data-native-key="settings-offices-348"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="settings-offices-349"></path>
                </svg>
                {ui.text("settings-offices-350", "Add an office")}
              </button>
            </div>
            <div
              className={ui.className("settings-offices-351", "v4cols")}
              data-native-key="settings-offices-351"
            >
              <div
                className={ui.className("settings-offices-352", "panel v4p")}
                data-native-key="settings-offices-352"
              >
                <h3
                  data-native-key="settings-offices-353"
                  onClick={(event) => ui.fold("settings-offices-353", event)}
                >
                  {ui.text("settings-offices-354", "Customer visits")}
                </h3>
                <div
                  className={ui.className("settings-offices-355", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-offices-355"
                >
                  {ui.text(
                    "settings-offices-356",
                    "Field staff are “on a visit” inside this distance of a customer’s pin.",
                  )}
                </div>
                <div
                  className={ui.className("settings-offices-357", "fl")}
                  data-native-key="settings-offices-357"
                >
                  <label data-native-key="settings-offices-358">
                    {ui.text("settings-offices-359", "Customer visit radius")}
                  </label>
                  <span
                    className={ui.className("settings-offices-360", "v4num")}
                    data-native-key="settings-offices-360"
                  >
                    <input
                      className={ui.className("settings-offices-361", "inp")}
                      type={"number"}
                      data-k={"offices.cust"}
                      data-num={"1"}
                      min={"50"}
                      max={"1000"}
                      data-native-key="settings-offices-361"
                      value={ui.value("settings-offices-361", "200")}
                      onChange={(event) => ui.change("settings-offices-361", event.target.value, event)}
                    />
                    <small data-native-key="settings-offices-362">
                      {ui.text("settings-offices-363", "metres")}
                    </small>
                  </span>
                </div>
              </div>
              <div
                className={ui.className("settings-offices-364", "panel v4p")}
                data-native-key="settings-offices-364"
              >
                <h3
                  data-native-key="settings-offices-365"
                  onClick={(event) => ui.fold("settings-offices-365", event)}
                >
                  {ui.text("settings-offices-366", "Location while on duty")}
                </h3>
                <div
                  className={ui.className("settings-offices-367", "note")}
                  style={{ margin: "-4px 0 12px" }}
                  data-native-key="settings-offices-367"
                >
                  {ui.text(
                    "settings-offices-368",
                    "Phones send location only between check-in and check-out.",
                  )}
                </div>
                <div
                  className={ui.className("settings-offices-369", "fl")}
                  data-native-key="settings-offices-369"
                >
                  <label data-native-key="settings-offices-370">
                    {ui.text("settings-offices-371", "How often phones send location")}
                  </label>
                  <select
                    className={ui.className("settings-offices-372", "sel")}
                    data-k={"offices.gps"}
                    data-native-key="settings-offices-372"
                    value={ui.value("settings-offices-372", "Every 2 min while on duty")}
                    onChange={(event) => ui.change("settings-offices-372", event.target.value, event)}
                  >
                    <option data-native-key="settings-offices-373">
                      {ui.text("settings-offices-374", "Every 1 min while on duty")}
                    </option>
                    <option data-native-key="settings-offices-375">
                      {ui.text("settings-offices-376", "Every 2 min while on duty")}
                    </option>
                    <option data-native-key="settings-offices-377">
                      {ui.text("settings-offices-378", "Every 5 min while on duty")}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div
              className={ui.className("settings-offices-379", "panel v4p")}
              data-native-key="settings-offices-379"
            >
              <h3
                data-native-key="settings-offices-380"
                onClick={(event) => ui.fold("settings-offices-380", event)}
              >
                {ui.text("settings-offices-381", "Change history")}
              </h3>
              <div
                className={ui.className("settings-offices-382", "note")}
                style={{ margin: "-4px 0 12px" }}
                data-native-key="settings-offices-382"
              >
                {ui.text("settings-offices-383", "Every change here is also written to System Activity.")}
              </div>
              <div
                className={ui.className("settings-offices-384", "hist")}
                data-native-key="settings-offices-384"
              >
                <div
                  className={ui.className("settings-offices-385", "hi")}
                  data-native-key="settings-offices-385"
                >
                  <span
                    className={ui.className("settings-offices-386", "bi")}
                    style={{ background: "var(--primary-soft)", color: "var(--primary)" }}
                    data-native-key="settings-offices-386"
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
                      data-native-key="settings-offices-387"
                    >
                      <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="settings-offices-388"></path>
                    </svg>
                  </span>
                  <div data-native-key="settings-offices-389">
                    <b data-native-key="settings-offices-390">
                      {ui.text("settings-offices-391", "Rajender Reddy")}
                    </b>
                    {ui.text("settings-offices-392", " · Pashamylaram Site Office radius: 200 → 250 m")}
                    <small data-native-key="settings-offices-393">
                      {ui.text("settings-offices-394", "25 Oct 2026, 10:15 am")}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={ui.className("settings-offices-395", "v4bar")}
            id={"v4bar"}
            data-native-key="settings-offices-395"
          >
            <span data-native-key="settings-offices-396">
              {ui.text("settings-offices-397", "All changes saved")}
            </span>
            <span
              className={ui.className("settings-offices-398", "err")}
              id={"v4err"}
              data-native-key="settings-offices-398"
            ></span>
            <span style={{ flex: "1" }} data-native-key="settings-offices-399"></span>
            <button
              className={ui.className("settings-offices-400", "btn sm")}
              id={"v4disc"}
              disabled={ui.disabled("settings-offices-400", true)}
              type={"button"}
              data-native-key="settings-offices-400"
              onClick={(event) => ui.activate("settings-offices-400", event)}
            >
              {ui.text("settings-offices-401", "Discard")}
            </button>
            <button
              className={ui.className("settings-offices-402", "btn pri sm")}
              id={"v4save"}
              disabled={ui.disabled("settings-offices-402", true)}
              type={"button"}
              data-native-key="settings-offices-402"
              onClick={(event) => ui.activate("settings-offices-402", event)}
            >
              {ui.text("settings-offices-403", "Save changes")}
            </button>
          </div>
        </div>
        {ui.text("settings-offices-404", "\n")}
      </div>
      {ui.text("settings-offices-405", "\n")}
      <div
        className={ui.className("settings-offices-406", "toast")}
        id={"toast"}
        data-native-key="settings-offices-406"
      ></div>
      {ui.text("settings-offices-407", "\n\n\n\n")}
    </div>
  );
}
