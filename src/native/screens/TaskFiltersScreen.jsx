// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TaskFiltersScreen({ ui, shell = false }) {
  if (shell) return <TaskFiltersContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="task-filters">
      <aside className={ui.className("task-filters-1", "side")} data-native-key="task-filters-1">
        {ui.text("task-filters-2", "\n  ")}
        <div className={ui.className("task-filters-3", "brand")} data-native-key="task-filters-3">
          <img
            className={ui.className("task-filters-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="task-filters-4"
          />
        </div>
        {ui.text("task-filters-5", "\n  ")}
        <nav
          className={ui.className("task-filters-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="task-filters-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="task-filters-7"
            onClick={(event) => ui.activate("task-filters-7", event)}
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
              data-native-key="task-filters-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="task-filters-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="task-filters-10"></path>
            </svg>
            {ui.text("task-filters-11", "Today")}
            <span className={ui.className("task-filters-12", "nw")} data-native-key="task-filters-12">
              {ui.text("task-filters-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="task-filters-14"
            onClick={(event) => ui.activate("task-filters-14", event)}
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
              data-native-key="task-filters-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="task-filters-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="task-filters-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="task-filters-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="task-filters-19"></rect>
            </svg>
            {ui.text("task-filters-20", "Dashboard")}
            <span className={ui.className("task-filters-21", "nw")} data-native-key="task-filters-21">
              {ui.text("task-filters-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            className={ui.className("task-filters-23", "on")}
            aria-current={"page"}
            title={"Opens the Tasks tab"}
            data-native-key="task-filters-23"
            onClick={(event) => ui.activate("task-filters-23", event)}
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
              data-native-key="task-filters-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="task-filters-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="task-filters-26"></path>
            </svg>
            {ui.text("task-filters-27", "Tasks")}
            <span
              className={ui.className("task-filters-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="task-filters-28"
              onClick={(event) => ui.activate("task-filters-28", event)}
            >
              {ui.text("task-filters-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="task-filters-30"
            onClick={(event) => ui.activate("task-filters-30", event)}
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
              data-native-key="task-filters-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="task-filters-32"></path>
            </svg>
            {ui.text("task-filters-33", "Leads")}
            <span
              className={ui.className("task-filters-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="task-filters-34"
              onClick={(event) => ui.activate("task-filters-34", event)}
            >
              {ui.text("task-filters-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="task-filters-36"
            onClick={(event) => ui.activate("task-filters-36", event)}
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
              data-native-key="task-filters-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="task-filters-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="task-filters-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="task-filters-40"></circle>
            </svg>
            {ui.text("task-filters-41", "Vendors")}
            <span
              className={ui.className("task-filters-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="task-filters-42"
              onClick={(event) => ui.activate("task-filters-42", event)}
            >
              {ui.text("task-filters-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="task-filters-44"
            onClick={(event) => ui.activate("task-filters-44", event)}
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
              data-native-key="task-filters-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="task-filters-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="task-filters-47"></path>
            </svg>
            {ui.text("task-filters-48", "Inventory")}
            <span className={ui.className("task-filters-49", "nw")} data-native-key="task-filters-49">
              {ui.text("task-filters-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="task-filters-51"
            onClick={(event) => ui.activate("task-filters-51", event)}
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
              data-native-key="task-filters-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="task-filters-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="task-filters-54"></path>
            </svg>
            {ui.text("task-filters-55", "People")}
            <span className={ui.className("task-filters-56", "nw")} data-native-key="task-filters-56">
              {ui.text("task-filters-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="task-filters-58"
            onClick={(event) => ui.activate("task-filters-58", event)}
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
              data-native-key="task-filters-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="task-filters-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="task-filters-61"></path>
            </svg>
            {ui.text("task-filters-62", "Leave")}
            <span className={ui.className("task-filters-63", "nw")} data-native-key="task-filters-63">
              {ui.text("task-filters-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="task-filters-65"
            onClick={(event) => ui.activate("task-filters-65", event)}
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
              data-native-key="task-filters-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="task-filters-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="task-filters-68"
              ></path>
            </svg>
            {ui.text("task-filters-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="task-filters-70"
            onClick={(event) => ui.activate("task-filters-70", event)}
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
              data-native-key="task-filters-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="task-filters-72"
              ></path>
            </svg>
            {ui.text("task-filters-73", "Announcements")}
            <span className={ui.className("task-filters-74", "nw")} data-native-key="task-filters-74">
              {ui.text("task-filters-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="task-filters-76"
            onClick={(event) => ui.activate("task-filters-76", event)}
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
              data-native-key="task-filters-77"
            >
              <path d={"M3 3v18h18"} data-native-key="task-filters-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="task-filters-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="task-filters-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="task-filters-81"></rect>
            </svg>
            {ui.text("task-filters-82", "Reports")}
          </a>
          <h6 data-native-key="task-filters-83">{ui.text("task-filters-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="task-filters-85"
            onClick={(event) => ui.activate("task-filters-85", event)}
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
              data-native-key="task-filters-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="task-filters-87"
              ></path>
            </svg>
            {ui.text("task-filters-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="task-filters-89"
            onClick={(event) => ui.activate("task-filters-89", event)}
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
              data-native-key="task-filters-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="task-filters-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="task-filters-92"
              ></path>
            </svg>
            {ui.text("task-filters-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="task-filters-94"
            onClick={(event) => ui.activate("task-filters-94", event)}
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
              data-native-key="task-filters-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="task-filters-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="task-filters-97"></path>
            </svg>
            {ui.text("task-filters-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="task-filters-99"
            onClick={(event) => ui.activate("task-filters-99", event)}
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
              data-native-key="task-filters-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="task-filters-101"
              ></path>
            </svg>
            {ui.text("task-filters-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="task-filters-103"
            onClick={(event) => ui.activate("task-filters-103", event)}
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
              data-native-key="task-filters-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="task-filters-105"></path>
            </svg>
            {ui.text("task-filters-106", "System activity")}
            <span className={ui.className("task-filters-107", "nw")} data-native-key="task-filters-107">
              {ui.text("task-filters-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="task-filters-109"
            onClick={(event) => ui.activate("task-filters-109", event)}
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
              data-native-key="task-filters-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="task-filters-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="task-filters-112"></path>
            </svg>
            {ui.text("task-filters-113", "Reporting timings")}
            <span className={ui.className("task-filters-114", "nw")} data-native-key="task-filters-114">
              {ui.text("task-filters-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="task-filters-116"
            onClick={(event) => ui.activate("task-filters-116", event)}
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
              data-native-key="task-filters-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="task-filters-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="task-filters-119"
              ></path>
            </svg>
            {ui.text("task-filters-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="task-filters-121"
            onClick={(event) => ui.activate("task-filters-121", event)}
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
              data-native-key="task-filters-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="task-filters-123"
              ></path>
            </svg>
            {ui.text("task-filters-124", "Trash")}
            <span className={ui.className("task-filters-125", "nw")} data-native-key="task-filters-125">
              {ui.text("task-filters-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("task-filters-127", "\n  ")}
        <div
          className={ui.className("task-filters-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="task-filters-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("task-filters-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="task-filters-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="task-filters-131">
            <div className={ui.className("task-filters-132", "ws-name")} data-native-key="task-filters-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("task-filters-134", "ws-meta")} data-native-key="task-filters-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("task-filters-136", "\n")}
      </aside>
      {ui.text("task-filters-137", "\n")}
      <div className={ui.className("task-filters-138", "main")} data-native-key="task-filters-138">
        {ui.text("task-filters-139", "\n  ")}
        <header className={ui.className("task-filters-140", "top")} data-native-key="task-filters-140">
          {ui.text("task-filters-141", "\n    ")}
          <div
            className={ui.className("task-filters-142", "crumb")}
            id={"crumb"}
            data-native-key="task-filters-142"
          >
            {ui.text("task-filters-143", "Workspace › ")}
            <b data-native-key="task-filters-144">{ui.text("task-filters-145", "Tasks")}</b>
          </div>
          {ui.text("task-filters-146", "\n    ")}
          <div
            className={ui.className("task-filters-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="task-filters-147"
            onClick={(event) => ui.activate("task-filters-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="task-filters-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="task-filters-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="task-filters-150"></path>
            </svg>
            {ui.text("task-filters-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("task-filters-152", "\n    ")}
          {ui.text("task-filters-153", "\n    ")}
          <div
            className={ui.className("task-filters-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="task-filters-154"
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
              data-native-key="task-filters-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="task-filters-156"
              ></path>
            </svg>
            <span
              className={ui.className("task-filters-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="task-filters-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="task-filters-159">
              <b data-native-key="task-filters-160">{ui.identity("name")}</b>
              <small data-native-key="task-filters-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("task-filters-164", "\n  ")}
        </header>
        {ui.text("task-filters-165", "\n  ")}
        <TaskFiltersContent ui={ui} />
        {ui.text("task-filters-1631", "\n")}
      </div>
      {ui.text("task-filters-1632", "\n")}
      <div
        className={ui.className("task-filters-1633", "toast")}
        id={"toast"}
        data-native-key="task-filters-1633"
      ></div>
      {ui.text("task-filters-1634", "\n\n\n\n")}
    </div>
  );
}
function TaskFiltersContent({ ui }) {
  return (
        <div
          className={ui.className("task-filters-166", "wrap")}
          id={"view"}
          data-native-key="task-filters-166"
        >
          <button
            className={ui.className("task-filters-167", "back")}
            id={"tback"}
            type={"button"}
            data-native-key="task-filters-167"
            onClick={(event) => ui.activate("task-filters-167", event)}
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
              data-native-key="task-filters-168"
            >
              <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="task-filters-169"></path>
            </svg>
            {ui.text("task-filters-170", " Back to Today")}
          </button>
          <div className={ui.className("task-filters-171", "vt")} data-native-key="task-filters-171">
            <button
              data-v={"board"}
              className={ui.className("task-filters-172", "on")}
              type={"button"}
              data-native-key="task-filters-172"
              onClick={(event) => ui.activate("task-filters-172", event)}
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
                data-native-key="task-filters-173"
              >
                <rect
                  x={"3"}
                  y={"4"}
                  width={"5"}
                  height={"16"}
                  rx={"1"}
                  data-native-key="task-filters-174"
                ></rect>
                <rect
                  x={"10"}
                  y={"4"}
                  width={"5"}
                  height={"11"}
                  rx={"1"}
                  data-native-key="task-filters-175"
                ></rect>
                <rect
                  x={"17"}
                  y={"4"}
                  width={"4"}
                  height={"7"}
                  rx={"1"}
                  data-native-key="task-filters-176"
                ></rect>
              </svg>
              {ui.text("task-filters-177", "Board")}
            </button>
            <button
              data-v={"list"}
              type={"button"}
              data-native-key="task-filters-178"
              onClick={(event) => ui.activate("task-filters-178", event)}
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
                data-native-key="task-filters-179"
              >
                <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="task-filters-180"></path>
              </svg>
              {ui.text("task-filters-181", "List")}
            </button>
            <button
              data-v={"cal"}
              type={"button"}
              data-native-key="task-filters-182"
              onClick={(event) => ui.activate("task-filters-182", event)}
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
                data-native-key="task-filters-183"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="task-filters-184"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-185"></path>
              </svg>
              {ui.text("task-filters-186", "Calendar")}
            </button>
            <button
              data-v={"tl"}
              type={"button"}
              data-native-key="task-filters-187"
              onClick={(event) => ui.activate("task-filters-187", event)}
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
                data-native-key="task-filters-188"
              >
                <path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="task-filters-189"></path>
              </svg>
              {ui.text("task-filters-190", "Timeline")}
            </button>
            <div className={ui.className("task-filters-191", "r")} data-native-key="task-filters-191">
              <button
                className={ui.className("task-filters-192", "btn ghost")}
                id={"ttrash"}
                type={"button"}
                data-native-key="task-filters-192"
                onClick={(event) => ui.activate("task-filters-192", event)}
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
                  data-native-key="task-filters-193"
                >
                  <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="task-filters-194"></path>
                </svg>
                {ui.text("task-filters-195", "Trash · 1")}
              </button>
              <button
                className={ui.className("task-filters-196", "btn pri")}
                id={"tnew"}
                type={"button"}
                data-native-key="task-filters-196"
                onClick={(event) => ui.activate("task-filters-196", event)}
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
                  data-native-key="task-filters-197"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="task-filters-198"></path>
                </svg>
                {ui.text("task-filters-199", "New task")}
              </button>
            </div>
          </div>
          <div className={ui.className("task-filters-200", "fbar")} data-native-key="task-filters-200">
            <div className={ui.className("task-filters-201", "fl")} data-native-key="task-filters-201">
              <label data-native-key="task-filters-202">{ui.text("task-filters-203", "Search")}</label>
              <label
                className={ui.className("task-filters-204", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="task-filters-204"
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
                  data-native-key="task-filters-205"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="task-filters-206"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="task-filters-207"></path>
                </svg>
                <input
                  id={"tq"}
                  placeholder={"Task or customer"}
                  style={{ width: "150px" }}
                  data-native-key="task-filters-208"
                  value={ui.value("task-filters-208", "")}
                  onChange={(event) => ui.change("task-filters-208", event.target.value, event)}
                />
              </label>
            </div>
            <div className={ui.className("task-filters-209", "fl")} data-native-key="task-filters-209">
              <label data-native-key="task-filters-210">{ui.text("task-filters-211", "Date")}</label>
              <div className={ui.className("task-filters-212", "grp")} data-native-key="task-filters-212">
                <select
                  className={ui.className("task-filters-213", "sel")}
                  id={"tfield"}
                  data-native-key="task-filters-213"
                  value={ui.value("task-filters-213", "due")}
                  onChange={(event) => ui.change("task-filters-213", event.target.value, event)}
                >
                  <option data-native-key="task-filters-214">
                    {ui.text("task-filters-215", "Due date")}
                  </option>
                  <option data-native-key="task-filters-216">
                    {ui.text("task-filters-217", "Created date")}
                  </option>
                  <option data-native-key="task-filters-218">
                    {ui.text("task-filters-219", "Last modified")}
                  </option>
                </select>
                <select
                  className={ui.className("task-filters-220", "sel")}
                  id={"tdate"}
                  data-native-key="task-filters-220"
                  value={ui.value("task-filters-220", "any")}
                  onChange={(event) => ui.change("task-filters-220", event.target.value, event)}
                >
                  <option data-native-key="task-filters-221">
                    {ui.text("task-filters-222", "Any time")}
                  </option>
                  <option data-native-key="task-filters-223">{ui.text("task-filters-224", "Overdue")}</option>
                  <option data-native-key="task-filters-225">
                    {ui.text("task-filters-226", "Due today")}
                  </option>
                  <option data-native-key="task-filters-227">
                    {ui.text("task-filters-228", "Due this week")}
                  </option>
                  <option data-native-key="task-filters-229">
                    {ui.text("task-filters-230", "Next 7 days")}
                  </option>
                  <option data-native-key="task-filters-231">
                    {ui.text("task-filters-232", "This month")}
                  </option>
                  <option data-native-key="task-filters-233">
                    {ui.text("task-filters-234", "Custom range")}
                  </option>
                </select>
              </div>
            </div>
            <div className={ui.className("task-filters-235", "fl")} data-native-key="task-filters-235">
              <label title={"Days since the task was created"} data-native-key="task-filters-236">
                {ui.text("task-filters-237", "Age · days open")}
              </label>
              <select
                className={ui.className("task-filters-238", "sel")}
                id={"tage"}
                data-native-key="task-filters-238"
                value={ui.value("task-filters-238", "any")}
                onChange={(event) => ui.change("task-filters-238", event.target.value, event)}
              >
                <option data-native-key="task-filters-239">{ui.text("task-filters-240", "Any age")}</option>
                <option data-native-key="task-filters-241">
                  {ui.text("task-filters-242", "0 – 7 days")}
                </option>
                <option data-native-key="task-filters-243">
                  {ui.text("task-filters-244", "8 – 15 days")}
                </option>
                <option data-native-key="task-filters-245">
                  {ui.text("task-filters-246", "16 – 30 days")}
                </option>
                <option data-native-key="task-filters-247">
                  {ui.text("task-filters-248", "More than 30 days")}
                </option>
              </select>
            </div>
            <div className={ui.className("task-filters-249", "fl")} data-native-key="task-filters-249">
              <label data-native-key="task-filters-250">{ui.text("task-filters-251", "Member name")}</label>
              <div className={ui.className("task-filters-252", "mdd")} data-native-key="task-filters-252">
                <button
                  className={ui.className("task-filters-253", "mbtn")}
                  id={"tmem"}
                  type={"button"}
                  data-native-key="task-filters-253"
                  onClick={(event) => ui.activate("task-filters-253", event)}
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
                    data-native-key="task-filters-254"
                  >
                    <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="task-filters-255"></circle>
                    <path
                      d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                      data-native-key="task-filters-256"
                    ></path>
                  </svg>
                  {ui.text("task-filters-257", "All members")}
                  <svg
                    width={"13"}
                    height={"13"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="task-filters-258"
                  >
                    <path d={"m6 9 6 6 6-6"} data-native-key="task-filters-259"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className={ui.className("task-filters-260", "fl")} data-native-key="task-filters-260">
              <label data-native-key="task-filters-261">{ui.text("task-filters-262", "Priority")}</label>
              <div className={ui.className("task-filters-263", "grp")} data-native-key="task-filters-263">
                <button
                  className={ui.className("task-filters-264", "pc")}
                  data-pri={"Urgent"}
                  type={"button"}
                  data-native-key="task-filters-264"
                  onClick={(event) => ui.activate("task-filters-264", event)}
                >
                  <i style={{ background: "#B5472B" }} data-native-key="task-filters-265"></i>
                  {ui.text("task-filters-266", "Urgent")}
                </button>
                <button
                  className={ui.className("task-filters-267", "pc")}
                  data-pri={"High"}
                  type={"button"}
                  data-native-key="task-filters-267"
                  onClick={(event) => ui.activate("task-filters-267", event)}
                >
                  <i style={{ background: "#C9A14A" }} data-native-key="task-filters-268"></i>
                  {ui.text("task-filters-269", "High")}
                </button>
                <button
                  className={ui.className("task-filters-270", "pc")}
                  data-pri={"Medium"}
                  type={"button"}
                  data-native-key="task-filters-270"
                  onClick={(event) => ui.activate("task-filters-270", event)}
                >
                  <i style={{ background: "#2F5D8A" }} data-native-key="task-filters-271"></i>
                  {ui.text("task-filters-272", "Medium")}
                </button>
                <button
                  className={ui.className("task-filters-273", "pc")}
                  data-pri={"Low"}
                  type={"button"}
                  data-native-key="task-filters-273"
                  onClick={(event) => ui.activate("task-filters-273", event)}
                >
                  <i style={{ background: "#9AA19C" }} data-native-key="task-filters-274"></i>
                  {ui.text("task-filters-275", "Low")}
                </button>
              </div>
            </div>
          </div>
          <div id={"tres"} data-native-key="task-filters-276">
            <div className={ui.className("task-filters-277", "afl")} data-native-key="task-filters-277">
              <span data-native-key="task-filters-278">
                {ui.text("task-filters-279", "Showing ")}
                <b style={{ color: "var(--ink)" }} data-native-key="task-filters-280">
                  {ui.text("task-filters-281", "55")}
                </b>
                {ui.text("task-filters-282", " of 55 tasks")}
              </span>
            </div>
            {ui.taskTrashOpen ? ui.renderTaskTrash() : (
            <div className={ui.className("task-filters-283", "board")} data-native-key="task-filters-283">
              <div className={ui.className("task-filters-284", "colm")} data-native-key="task-filters-284">
                {ui.boardColumn(
                  "task-filters-284",
                  "To-Do23",
                  <>
                    <h4
                      data-native-key="task-filters-285"
                      onClick={(event) => ui.fold("task-filters-285", event)}
                    >
                      <i style={{ background: "#6E7470" }} data-native-key="task-filters-286"></i>
                      {ui.text("task-filters-287", "To-Do")}
                      <small data-native-key="task-filters-288">{ui.text("task-filters-289", "23")}</small>
                    </h4>
                    {ui.visible("task-filters-290") && (
                      <div
                        className={ui.className("task-filters-290", "tc")}
                        data-t={"TSK-1902"}
                        data-native-key="task-filters-290"
                        onClick={(event) => ui.activate("task-filters-290", event)}
                      >
                        <button
                          className={ui.className("task-filters-291", "qb")}
                          data-rem={"TSK-1902"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-291"
                          onClick={(event) => ui.activate("task-filters-291", event)}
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
                            data-native-key="task-filters-292"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-293"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-294", "tt")}
                          data-native-key="task-filters-294"
                        >
                          {ui.text("task-filters-295", "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
                        </div>
                        <div
                          className={ui.className("task-filters-296", "mod")}
                          data-native-key="task-filters-296"
                        >
                          {ui.text("task-filters-297", "Modified: 24 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-298", "mt")}
                          data-native-key="task-filters-298"
                        >
                          <span
                            className={ui.className("task-filters-299", "pr High")}
                            data-native-key="task-filters-299"
                          >
                            {ui.text("task-filters-300", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-301", "age old")}
                            title={"Created 16 Oct 2026"}
                            data-native-key="task-filters-301"
                          >
                            {ui.text("task-filters-302", "48 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-303", "ft")}
                          data-native-key="task-filters-303"
                        >
                          <span
                            className={ui.className("task-filters-304", "due over")}
                            data-native-key="task-filters-304"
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
                              data-native-key="task-filters-305"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-306"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-307"></path>
                            </svg>
                            {ui.text("task-filters-308", "28 Nov 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-309", "sp")}
                            data-native-key="task-filters-309"
                          ></span>
                          <span
                            className={ui.className("task-filters-310", "icc")}
                            title={"Comments"}
                            data-native-key="task-filters-310"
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
                              data-native-key="task-filters-311"
                            >
                              <path
                                d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                                data-native-key="task-filters-312"
                              ></path>
                            </svg>
                            {ui.text("task-filters-313", "1")}
                          </span>
                          <span
                            className={ui.className("task-filters-314", "icc bl")}
                            title={"Reminders sent"}
                            data-native-key="task-filters-314"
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
                              data-native-key="task-filters-315"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="task-filters-316"
                              ></path>
                            </svg>
                            {ui.text("task-filters-317", "1")}
                          </span>
                          <span
                            className={ui.className("task-filters-318", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-318"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-319"
                            >
                              <span
                                className={ui.className("task-filters-320", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-320"
                              >
                                {ui.text("task-filters-321", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-322") && (
                      <div
                        className={ui.className("task-filters-322", "tc")}
                        data-t={"TSK-1905"}
                        data-native-key="task-filters-322"
                        onClick={(event) => ui.activate("task-filters-322", event)}
                      >
                        <button
                          className={ui.className("task-filters-323", "qb")}
                          data-rem={"TSK-1905"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-323"
                          onClick={(event) => ui.activate("task-filters-323", event)}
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
                            data-native-key="task-filters-324"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-325"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-326", "tt")}
                          data-native-key="task-filters-326"
                        >
                          {ui.text("task-filters-327", "Follow up · Hyderabad Forgings")}
                        </div>
                        <div
                          className={ui.className("task-filters-328", "mod")}
                          data-native-key="task-filters-328"
                        >
                          {ui.text("task-filters-329", "Modified: 25 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-330", "mt")}
                          data-native-key="task-filters-330"
                        >
                          <span
                            className={ui.className("task-filters-331", "pr Medium")}
                            data-native-key="task-filters-331"
                          >
                            {ui.text("task-filters-332", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-333", "age")}
                            title={"Created 25 Nov 2026"}
                            data-native-key="task-filters-333"
                          >
                            {ui.text("task-filters-334", "8 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-335", "ft")}
                          data-native-key="task-filters-335"
                        >
                          <span
                            className={ui.className("task-filters-336", "due over")}
                            data-native-key="task-filters-336"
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
                              data-native-key="task-filters-337"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-338"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-339"></path>
                            </svg>
                            {ui.text("task-filters-340", "29 Nov 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-341", "sp")}
                            data-native-key="task-filters-341"
                          ></span>
                          <span
                            className={ui.className("task-filters-342", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-342"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-343"
                            >
                              <span
                                className={ui.className("task-filters-344", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-344"
                              >
                                {ui.text("task-filters-345", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-346") && (
                      <div
                        className={ui.className("task-filters-346", "tc")}
                        data-t={"TSK-1899"}
                        data-native-key="task-filters-346"
                        onClick={(event) => ui.activate("task-filters-346", event)}
                      >
                        <button
                          className={ui.className("task-filters-347", "qb")}
                          data-rem={"TSK-1899"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-347"
                          onClick={(event) => ui.activate("task-filters-347", event)}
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
                            data-native-key="task-filters-348"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-349"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-350", "tt")}
                          data-native-key="task-filters-350"
                        >
                          {ui.text("task-filters-351", "Sri Balaji Family Dhaba – first cylinder delivery")}
                        </div>
                        <div
                          className={ui.className("task-filters-352", "mod")}
                          data-native-key="task-filters-352"
                        >
                          {ui.text("task-filters-353", "Modified: 29 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-354", "mt")}
                          data-native-key="task-filters-354"
                        >
                          <span
                            className={ui.className("task-filters-355", "pr Medium")}
                            data-native-key="task-filters-355"
                          >
                            {ui.text("task-filters-356", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-357", "age old")}
                            title={"Created 15 Oct 2026"}
                            data-native-key="task-filters-357"
                          >
                            {ui.text("task-filters-358", "49 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-359", "ft")}
                          data-native-key="task-filters-359"
                        >
                          <span
                            className={ui.className("task-filters-360", "due over")}
                            data-native-key="task-filters-360"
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
                              data-native-key="task-filters-361"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-362"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-363"></path>
                            </svg>
                            {ui.text("task-filters-364", "01 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-365", "sp")}
                            data-native-key="task-filters-365"
                          ></span>
                          <span
                            className={ui.className("task-filters-366", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-366"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-367"
                            >
                              <span
                                className={ui.className("task-filters-368", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-368"
                              >
                                {ui.text("task-filters-369", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-370") && (
                      <div
                        className={ui.className("task-filters-370", "tc")}
                        data-t={"TSK-1906"}
                        data-native-key="task-filters-370"
                        onClick={(event) => ui.activate("task-filters-370", event)}
                      >
                        <button
                          className={ui.className("task-filters-371", "qb")}
                          data-rem={"TSK-1906"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-371"
                          onClick={(event) => ui.activate("task-filters-371", event)}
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
                            data-native-key="task-filters-372"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-373"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-374", "tt")}
                          data-native-key="task-filters-374"
                        >
                          {ui.text("task-filters-375", "Follow up · Bharat Polymers")}
                        </div>
                        <div
                          className={ui.className("task-filters-376", "mod")}
                          data-native-key="task-filters-376"
                        >
                          {ui.text("task-filters-377", "Modified: 28 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-378", "mt")}
                          data-native-key="task-filters-378"
                        >
                          <span
                            className={ui.className("task-filters-379", "pr Medium")}
                            data-native-key="task-filters-379"
                          >
                            {ui.text("task-filters-380", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-381", "age")}
                            title={"Created 28 Nov 2026"}
                            data-native-key="task-filters-381"
                          >
                            {ui.text("task-filters-382", "5 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-383", "ft")}
                          data-native-key="task-filters-383"
                        >
                          <span
                            className={ui.className("task-filters-384", "due over")}
                            data-native-key="task-filters-384"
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
                              data-native-key="task-filters-385"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-386"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-387"></path>
                            </svg>
                            {ui.text("task-filters-388", "01 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-389", "sp")}
                            data-native-key="task-filters-389"
                          ></span>
                          <span
                            className={ui.className("task-filters-390", "avs")}
                            title={"Ravi Kumar"}
                            data-native-key="task-filters-390"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-391"
                            >
                              <span
                                className={ui.className("task-filters-392", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-392"
                              >
                                {ui.text("task-filters-393", "RK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-394") && (
                      <div
                        className={ui.className("task-filters-394", "tc")}
                        data-t={"TSK-1907"}
                        data-native-key="task-filters-394"
                        onClick={(event) => ui.activate("task-filters-394", event)}
                      >
                        <button
                          className={ui.className("task-filters-395", "qb")}
                          data-rem={"TSK-1907"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-395"
                          onClick={(event) => ui.activate("task-filters-395", event)}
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
                            data-native-key="task-filters-396"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-397"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-398", "tt")}
                          data-native-key="task-filters-398"
                        >
                          {ui.text("task-filters-399", "Follow up · Cuttack Agro Oils Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-400", "mod")}
                          data-native-key="task-filters-400"
                        >
                          {ui.text("task-filters-401", "Modified: 28 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-402", "mt")}
                          data-native-key="task-filters-402"
                        >
                          <span
                            className={ui.className("task-filters-403", "pr High")}
                            data-native-key="task-filters-403"
                          >
                            {ui.text("task-filters-404", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-405", "age")}
                            title={"Created 28 Nov 2026"}
                            data-native-key="task-filters-405"
                          >
                            {ui.text("task-filters-406", "5 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-407", "ft")}
                          data-native-key="task-filters-407"
                        >
                          <span
                            className={ui.className("task-filters-408", "due over")}
                            data-native-key="task-filters-408"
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
                              data-native-key="task-filters-409"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-410"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-411"></path>
                            </svg>
                            {ui.text("task-filters-412", "01 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-413", "sp")}
                            data-native-key="task-filters-413"
                          ></span>
                          <span
                            className={ui.className("task-filters-414", "avs")}
                            title={"Bijay Nayak"}
                            data-native-key="task-filters-414"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-415"
                            >
                              <span
                                className={ui.className("task-filters-416", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-416"
                              >
                                {ui.text("task-filters-417", "BN")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-418") && (
                      <div
                        className={ui.className("task-filters-418", "tc")}
                        data-t={"TSK-1908"}
                        data-native-key="task-filters-418"
                        onClick={(event) => ui.activate("task-filters-418", event)}
                      >
                        <button
                          className={ui.className("task-filters-419", "qb")}
                          data-rem={"TSK-1908"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-419"
                          onClick={(event) => ui.activate("task-filters-419", event)}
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
                            data-native-key="task-filters-420"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-421"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-422", "tt")}
                          data-native-key="task-filters-422"
                        >
                          {ui.text("task-filters-423", "Follow up · KNR Constructions Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-424", "mod")}
                          data-native-key="task-filters-424"
                        >
                          {ui.text("task-filters-425", "Modified: 29 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-426", "mt")}
                          data-native-key="task-filters-426"
                        >
                          <span
                            className={ui.className("task-filters-427", "pr High")}
                            data-native-key="task-filters-427"
                          >
                            {ui.text("task-filters-428", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-429", "age")}
                            title={"Created 29 Nov 2026"}
                            data-native-key="task-filters-429"
                          >
                            {ui.text("task-filters-430", "4 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-431", "ft")}
                          data-native-key="task-filters-431"
                        >
                          <span
                            className={ui.className("task-filters-432", "due over")}
                            data-native-key="task-filters-432"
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
                              data-native-key="task-filters-433"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-434"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-435"></path>
                            </svg>
                            {ui.text("task-filters-436", "02 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-437", "sp")}
                            data-native-key="task-filters-437"
                          ></span>
                          <span
                            className={ui.className("task-filters-438", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-438"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-439"
                            >
                              <span
                                className={ui.className("task-filters-440", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-440"
                              >
                                {ui.text("task-filters-441", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-442") && (
                      <div
                        className={ui.className("task-filters-442", "tc")}
                        data-t={"TSK-1909"}
                        data-native-key="task-filters-442"
                        onClick={(event) => ui.activate("task-filters-442", event)}
                      >
                        <button
                          className={ui.className("task-filters-443", "qb")}
                          data-rem={"TSK-1909"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-443"
                          onClick={(event) => ui.activate("task-filters-443", event)}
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
                            data-native-key="task-filters-444"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-445"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-446", "tt")}
                          data-native-key="task-filters-446"
                        >
                          {ui.text("task-filters-447", "Follow up · Nellore Aqua Feeds Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-448", "mod")}
                          data-native-key="task-filters-448"
                        >
                          {ui.text("task-filters-449", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-450", "mt")}
                          data-native-key="task-filters-450"
                        >
                          <span
                            className={ui.className("task-filters-451", "pr Low")}
                            data-native-key="task-filters-451"
                          >
                            {ui.text("task-filters-452", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-453", "age")}
                            title={"Created 30 Nov 2026"}
                            data-native-key="task-filters-453"
                          >
                            {ui.text("task-filters-454", "3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-455", "ft")}
                          data-native-key="task-filters-455"
                        >
                          <span
                            className={ui.className("task-filters-456", "due over")}
                            data-native-key="task-filters-456"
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
                              data-native-key="task-filters-457"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-458"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-459"></path>
                            </svg>
                            {ui.text("task-filters-460", "02 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-461", "sp")}
                            data-native-key="task-filters-461"
                          ></span>
                          <span
                            className={ui.className("task-filters-462", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-462"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-463"
                            >
                              <span
                                className={ui.className("task-filters-464", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-464"
                              >
                                {ui.text("task-filters-465", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-466") && (
                      <div
                        className={ui.className("task-filters-466", "tc")}
                        data-t={"TSK-1866"}
                        data-native-key="task-filters-466"
                        onClick={(event) => ui.activate("task-filters-466", event)}
                      >
                        <button
                          className={ui.className("task-filters-467", "qb")}
                          data-rem={"TSK-1866"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-467"
                          onClick={(event) => ui.activate("task-filters-467", event)}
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
                            data-native-key="task-filters-468"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-469"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-470", "tt")}
                          data-native-key="task-filters-470"
                        >
                          {ui.text("task-filters-471", "Site survey – Bharat Polymers, Jeedimetla")}
                        </div>
                        <div
                          className={ui.className("task-filters-472", "mod")}
                          data-native-key="task-filters-472"
                        >
                          {ui.text("task-filters-473", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-474", "mt")}
                          data-native-key="task-filters-474"
                        >
                          <span
                            className={ui.className("task-filters-475", "pr High")}
                            data-native-key="task-filters-475"
                          >
                            {ui.text("task-filters-476", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-477", "age")}
                            title={"Created 20 Nov 2026"}
                            data-native-key="task-filters-477"
                          >
                            {ui.text("task-filters-478", "13 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-479", "ft")}
                          data-native-key="task-filters-479"
                        >
                          <span
                            className={ui.className("task-filters-480", "due")}
                            data-native-key="task-filters-480"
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
                              data-native-key="task-filters-481"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-482"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-483"></path>
                            </svg>
                            {ui.text("task-filters-484", "03 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-485", "sp")}
                            data-native-key="task-filters-485"
                          ></span>
                          <span
                            className={ui.className("task-filters-486", "icc")}
                            title={"Comments"}
                            data-native-key="task-filters-486"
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
                              data-native-key="task-filters-487"
                            >
                              <path
                                d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                                data-native-key="task-filters-488"
                              ></path>
                            </svg>
                            {ui.text("task-filters-489", "1")}
                          </span>
                          <span
                            className={ui.className("task-filters-490", "avs")}
                            title={"Ravi Kumar"}
                            data-native-key="task-filters-490"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-491"
                            >
                              <span
                                className={ui.className("task-filters-492", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-492"
                              >
                                {ui.text("task-filters-493", "RK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-494") && (
                      <div
                        className={ui.className("task-filters-494", "tc")}
                        data-t={"TSK-1937"}
                        data-native-key="task-filters-494"
                        onClick={(event) => ui.activate("task-filters-494", event)}
                      >
                        <button
                          className={ui.className("task-filters-495", "qb")}
                          data-rem={"TSK-1937"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-495"
                          onClick={(event) => ui.activate("task-filters-495", event)}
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
                            data-native-key="task-filters-496"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-497"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-498", "tt")}
                          data-native-key="task-filters-498"
                        >
                          {ui.text(
                            "task-filters-499",
                            "Godavari Rice Industries – call back after the harvest week",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-500", "mod")}
                          data-native-key="task-filters-500"
                        >
                          {ui.text("task-filters-501", "Modified: 29 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-502", "mt")}
                          data-native-key="task-filters-502"
                        >
                          <span
                            className={ui.className("task-filters-503", "pr Medium")}
                            data-native-key="task-filters-503"
                          >
                            {ui.text("task-filters-504", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-505", "age")}
                            title={"Created 29 Nov 2026"}
                            data-native-key="task-filters-505"
                          >
                            {ui.text("task-filters-506", "4 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-507", "ft")}
                          data-native-key="task-filters-507"
                        >
                          <span
                            className={ui.className("task-filters-508", "due")}
                            data-native-key="task-filters-508"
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
                              data-native-key="task-filters-509"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-510"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-511"></path>
                            </svg>
                            {ui.text("task-filters-512", "03 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-513", "sp")}
                            data-native-key="task-filters-513"
                          ></span>
                          <span
                            className={ui.className("task-filters-514", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-514"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-515"
                            >
                              <span
                                className={ui.className("task-filters-516", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-516"
                              >
                                {ui.text("task-filters-517", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-518") && (
                      <div
                        className={ui.className("task-filters-518", "tc")}
                        data-t={"TSK-1873"}
                        data-native-key="task-filters-518"
                        onClick={(event) => ui.activate("task-filters-518", event)}
                      >
                        <button
                          className={ui.className("task-filters-519", "qb")}
                          data-rem={"TSK-1873"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-519"
                          onClick={(event) => ui.activate("task-filters-519", event)}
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
                            data-native-key="task-filters-520"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-521"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-522", "tt")}
                          data-native-key="task-filters-522"
                        >
                          {ui.text("task-filters-523", "Send revised quote to MRK Castings")}
                        </div>
                        <div
                          className={ui.className("task-filters-524", "mod")}
                          data-native-key="task-filters-524"
                        >
                          {ui.text("task-filters-525", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-526", "mt")}
                          data-native-key="task-filters-526"
                        >
                          <span
                            className={ui.className("task-filters-527", "pr Urgent")}
                            data-native-key="task-filters-527"
                          >
                            {ui.text("task-filters-528", "Urgent")}
                          </span>
                          <span
                            className={ui.className("task-filters-529", "age")}
                            title={"Created 27 Nov 2026"}
                            data-native-key="task-filters-529"
                          >
                            {ui.text("task-filters-530", "6 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-531", "ft")}
                          data-native-key="task-filters-531"
                        >
                          <span
                            className={ui.className("task-filters-532", "due")}
                            data-native-key="task-filters-532"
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
                              data-native-key="task-filters-533"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-534"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-535"></path>
                            </svg>
                            {ui.text("task-filters-536", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-537", "sp")}
                            data-native-key="task-filters-537"
                          ></span>
                          <span
                            className={ui.className("task-filters-538", "icc")}
                            title={"Comments"}
                            data-native-key="task-filters-538"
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
                              data-native-key="task-filters-539"
                            >
                              <path
                                d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                                data-native-key="task-filters-540"
                              ></path>
                            </svg>
                            {ui.text("task-filters-541", "3")}
                          </span>
                          <span
                            className={ui.className("task-filters-542", "icc bl")}
                            title={"Reminders sent"}
                            data-native-key="task-filters-542"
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
                              data-native-key="task-filters-543"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="task-filters-544"
                              ></path>
                            </svg>
                            {ui.text("task-filters-545", "1")}
                          </span>
                          <span
                            className={ui.className("task-filters-546", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-546"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-547"
                            >
                              <span
                                className={ui.className("task-filters-548", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-548"
                              >
                                {ui.text("task-filters-549", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-550") && (
                      <div
                        className={ui.className("task-filters-550", "tc")}
                        data-t={"TSK-1903"}
                        data-native-key="task-filters-550"
                        onClick={(event) => ui.activate("task-filters-550", event)}
                      >
                        <button
                          className={ui.className("task-filters-551", "qb")}
                          data-rem={"TSK-1903"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-551"
                          onClick={(event) => ui.activate("task-filters-551", event)}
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
                            data-native-key="task-filters-552"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-553"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-554", "tt")}
                          data-native-key="task-filters-554"
                        >
                          {ui.text("task-filters-555", "Sangam Dhaba – commercial LPG pitch")}
                        </div>
                        <div
                          className={ui.className("task-filters-556", "mod")}
                          data-native-key="task-filters-556"
                        >
                          {ui.text("task-filters-557", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-558", "mt")}
                          data-native-key="task-filters-558"
                        >
                          <span
                            className={ui.className("task-filters-559", "pr Medium")}
                            data-native-key="task-filters-559"
                          >
                            {ui.text("task-filters-560", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-561", "age old")}
                            title={"Created 16 Oct 2026"}
                            data-native-key="task-filters-561"
                          >
                            {ui.text("task-filters-562", "48 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-563", "ft")}
                          data-native-key="task-filters-563"
                        >
                          <span
                            className={ui.className("task-filters-564", "due")}
                            data-native-key="task-filters-564"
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
                              data-native-key="task-filters-565"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-566"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-567"></path>
                            </svg>
                            {ui.text("task-filters-568", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-569", "sp")}
                            data-native-key="task-filters-569"
                          ></span>
                          <span
                            className={ui.className("task-filters-570", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-570"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-571"
                            >
                              <span
                                className={ui.className("task-filters-572", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-572"
                              >
                                {ui.text("task-filters-573", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-574") && (
                      <div
                        className={ui.className("task-filters-574", "tc")}
                        data-t={"TSK-1881"}
                        data-native-key="task-filters-574"
                        onClick={(event) => ui.activate("task-filters-574", event)}
                      >
                        <button
                          className={ui.className("task-filters-575", "qb")}
                          data-rem={"TSK-1881"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-575"
                          onClick={(event) => ui.activate("task-filters-575", event)}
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
                            data-native-key="task-filters-576"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-577"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-578", "tt")}
                          data-native-key="task-filters-578"
                        >
                          {ui.text("task-filters-579", "Collect GST certificate from Kakatiya Foods")}
                        </div>
                        <div
                          className={ui.className("task-filters-580", "mod")}
                          data-native-key="task-filters-580"
                        >
                          {ui.text("task-filters-581", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-582", "mt")}
                          data-native-key="task-filters-582"
                        >
                          <span
                            className={ui.className("task-filters-583", "pr Medium")}
                            data-native-key="task-filters-583"
                          >
                            {ui.text("task-filters-584", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-585", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-585"
                          >
                            {ui.text("task-filters-586", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-587", "ft")}
                          data-native-key="task-filters-587"
                        >
                          <span
                            className={ui.className("task-filters-588", "due")}
                            data-native-key="task-filters-588"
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
                              data-native-key="task-filters-589"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-590"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-591"></path>
                            </svg>
                            {ui.text("task-filters-592", "06 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-593", "sp")}
                            data-native-key="task-filters-593"
                          ></span>
                          <span
                            className={ui.className("task-filters-594", "avs")}
                            title={"Ravi Kumar"}
                            data-native-key="task-filters-594"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-595"
                            >
                              <span
                                className={ui.className("task-filters-596", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-596"
                              >
                                {ui.text("task-filters-597", "RK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-598") && (
                      <div
                        className={ui.className("task-filters-598", "tc")}
                        data-t={"TSK-1923"}
                        data-native-key="task-filters-598"
                        onClick={(event) => ui.activate("task-filters-598", event)}
                      >
                        <button
                          className={ui.className("task-filters-599", "qb")}
                          data-rem={"TSK-1923"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-599"
                          onClick={(event) => ui.activate("task-filters-599", event)}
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
                            data-native-key="task-filters-600"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-601"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-602", "tt")}
                          data-native-key="task-filters-602"
                        >
                          {ui.text("task-filters-603", "Follow up · Rourkela Steel Re-Rolling Mills Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-604", "mod")}
                          data-native-key="task-filters-604"
                        >
                          {ui.text("task-filters-605", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-606", "mt")}
                          data-native-key="task-filters-606"
                        >
                          <span
                            className={ui.className("task-filters-607", "pr High")}
                            data-native-key="task-filters-607"
                          >
                            {ui.text("task-filters-608", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-609", "age")}
                            title={"Created 30 Nov 2026"}
                            data-native-key="task-filters-609"
                          >
                            {ui.text("task-filters-610", "3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-611", "ft")}
                          data-native-key="task-filters-611"
                        >
                          <span
                            className={ui.className("task-filters-612", "due")}
                            data-native-key="task-filters-612"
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
                              data-native-key="task-filters-613"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-614"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-615"></path>
                            </svg>
                            {ui.text("task-filters-616", "07 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-617", "sp")}
                            data-native-key="task-filters-617"
                          ></span>
                          <span
                            className={ui.className("task-filters-618", "avs")}
                            title={"Bijay Nayak"}
                            data-native-key="task-filters-618"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-619"
                            >
                              <span
                                className={ui.className("task-filters-620", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-620"
                              >
                                {ui.text("task-filters-621", "BN")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-622") && (
                      <div
                        className={ui.className("task-filters-622", "tc")}
                        data-t={"TSK-1924"}
                        data-native-key="task-filters-622"
                        onClick={(event) => ui.activate("task-filters-622", event)}
                      >
                        <button
                          className={ui.className("task-filters-623", "qb")}
                          data-rem={"TSK-1924"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-623"
                          onClick={(event) => ui.activate("task-filters-623", event)}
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
                            data-native-key="task-filters-624"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-625"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-626", "tt")}
                          data-native-key="task-filters-626"
                        >
                          {ui.text("task-filters-627", "Follow up · Nashik Bio Pharma Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-628", "mod")}
                          data-native-key="task-filters-628"
                        >
                          {ui.text("task-filters-629", "Modified: 04 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-630", "mt")}
                          data-native-key="task-filters-630"
                        >
                          <span
                            className={ui.className("task-filters-631", "pr Medium")}
                            data-native-key="task-filters-631"
                          >
                            {ui.text("task-filters-632", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-633", "age")}
                            title={"Created 04 Dec 2026"}
                            data-native-key="task-filters-633"
                          >
                            {ui.text("task-filters-634", "-1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-635", "ft")}
                          data-native-key="task-filters-635"
                        >
                          <span
                            className={ui.className("task-filters-636", "due")}
                            data-native-key="task-filters-636"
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
                              data-native-key="task-filters-637"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-638"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-639"></path>
                            </svg>
                            {ui.text("task-filters-640", "07 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-641", "sp")}
                            data-native-key="task-filters-641"
                          ></span>
                          <span
                            className={ui.className("task-filters-642", "avs")}
                            title={"Amit Patil"}
                            data-native-key="task-filters-642"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-643"
                            >
                              <span
                                className={ui.className("task-filters-644", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-644"
                              >
                                {ui.text("task-filters-645", "AP")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-646") && (
                      <div
                        className={ui.className("task-filters-646", "tc")}
                        data-t={"TSK-1925"}
                        data-native-key="task-filters-646"
                        onClick={(event) => ui.activate("task-filters-646", event)}
                      >
                        <button
                          className={ui.className("task-filters-647", "qb")}
                          data-rem={"TSK-1925"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-647"
                          onClick={(event) => ui.activate("task-filters-647", event)}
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
                            data-native-key="task-filters-648"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-649"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-650", "tt")}
                          data-native-key="task-filters-650"
                        >
                          {ui.text("task-filters-651", "Follow up · Venus Polymers")}
                        </div>
                        <div
                          className={ui.className("task-filters-652", "mod")}
                          data-native-key="task-filters-652"
                        >
                          {ui.text("task-filters-653", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-654", "mt")}
                          data-native-key="task-filters-654"
                        >
                          <span
                            className={ui.className("task-filters-655", "pr High")}
                            data-native-key="task-filters-655"
                          >
                            {ui.text("task-filters-656", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-657", "age")}
                            title={"Created 30 Nov 2026"}
                            data-native-key="task-filters-657"
                          >
                            {ui.text("task-filters-658", "3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-659", "ft")}
                          data-native-key="task-filters-659"
                        >
                          <span
                            className={ui.className("task-filters-660", "due")}
                            data-native-key="task-filters-660"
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
                              data-native-key="task-filters-661"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-662"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-663"></path>
                            </svg>
                            {ui.text("task-filters-664", "08 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-665", "sp")}
                            data-native-key="task-filters-665"
                          ></span>
                          <span
                            className={ui.className("task-filters-666", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-666"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-667"
                            >
                              <span
                                className={ui.className("task-filters-668", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-668"
                              >
                                {ui.text("task-filters-669", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-670") && (
                      <div
                        className={ui.className("task-filters-670", "tc")}
                        data-t={"TSK-1926"}
                        data-native-key="task-filters-670"
                        onClick={(event) => ui.activate("task-filters-670", event)}
                      >
                        <button
                          className={ui.className("task-filters-671", "qb")}
                          data-rem={"TSK-1926"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-671"
                          onClick={(event) => ui.activate("task-filters-671", event)}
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
                            data-native-key="task-filters-672"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-673"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-674", "tt")}
                          data-native-key="task-filters-674"
                        >
                          {ui.text("task-filters-675", "Assign an owner · Ciro Pharma Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-676", "mod")}
                          data-native-key="task-filters-676"
                        >
                          {ui.text("task-filters-677", "Modified: 06 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-678", "mt")}
                          data-native-key="task-filters-678"
                        >
                          <span
                            className={ui.className("task-filters-679", "pr Low")}
                            data-native-key="task-filters-679"
                          >
                            {ui.text("task-filters-680", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-681", "age")}
                            title={"Created 06 Dec 2026"}
                            data-native-key="task-filters-681"
                          >
                            {ui.text("task-filters-682", "-3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-683", "ft")}
                          data-native-key="task-filters-683"
                        >
                          <span
                            className={ui.className("task-filters-684", "due")}
                            data-native-key="task-filters-684"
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
                              data-native-key="task-filters-685"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-686"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-687"></path>
                            </svg>
                            {ui.text("task-filters-688", "08 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-689", "sp")}
                            data-native-key="task-filters-689"
                          ></span>
                          <span
                            className={ui.className("task-filters-690", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-690"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-691"
                            >
                              <span
                                className={ui.className("task-filters-692", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-692"
                              >
                                {ui.text("task-filters-693", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-694") && (
                      <div
                        className={ui.className("task-filters-694", "tc")}
                        data-t={"TSK-1927"}
                        data-native-key="task-filters-694"
                        onClick={(event) => ui.activate("task-filters-694", event)}
                      >
                        <button
                          className={ui.className("task-filters-695", "qb")}
                          data-rem={"TSK-1927"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-695"
                          onClick={(event) => ui.activate("task-filters-695", event)}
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
                            data-native-key="task-filters-696"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-697"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-698", "tt")}
                          data-native-key="task-filters-698"
                        >
                          {ui.text("task-filters-699", "Follow up · Guntur Spices & Foods")}
                        </div>
                        <div
                          className={ui.className("task-filters-700", "mod")}
                          data-native-key="task-filters-700"
                        >
                          {ui.text("task-filters-701", "Modified: 01 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-702", "mt")}
                          data-native-key="task-filters-702"
                        >
                          <span
                            className={ui.className("task-filters-703", "pr Medium")}
                            data-native-key="task-filters-703"
                          >
                            {ui.text("task-filters-704", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-705", "age")}
                            title={"Created 01 Dec 2026"}
                            data-native-key="task-filters-705"
                          >
                            {ui.text("task-filters-706", "2 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-707", "ft")}
                          data-native-key="task-filters-707"
                        >
                          <span
                            className={ui.className("task-filters-708", "due")}
                            data-native-key="task-filters-708"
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
                              data-native-key="task-filters-709"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-710"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-711"></path>
                            </svg>
                            {ui.text("task-filters-712", "08 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-713", "sp")}
                            data-native-key="task-filters-713"
                          ></span>
                          <span
                            className={ui.className("task-filters-714", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-714"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-715"
                            >
                              <span
                                className={ui.className("task-filters-716", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-716"
                              >
                                {ui.text("task-filters-717", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-718") && (
                      <div
                        className={ui.className("task-filters-718", "tc")}
                        data-t={"TSK-1928"}
                        data-native-key="task-filters-718"
                        onClick={(event) => ui.activate("task-filters-718", event)}
                      >
                        <button
                          className={ui.className("task-filters-719", "qb")}
                          data-rem={"TSK-1928"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-719"
                          onClick={(event) => ui.activate("task-filters-719", event)}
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
                            data-native-key="task-filters-720"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-721"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-722", "tt")}
                          data-native-key="task-filters-722"
                        >
                          {ui.text("task-filters-723", "Follow up · Hubli Textile Processors")}
                        </div>
                        <div
                          className={ui.className("task-filters-724", "mod")}
                          data-native-key="task-filters-724"
                        >
                          {ui.text("task-filters-725", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-726", "mt")}
                          data-native-key="task-filters-726"
                        >
                          <span
                            className={ui.className("task-filters-727", "pr High")}
                            data-native-key="task-filters-727"
                          >
                            {ui.text("task-filters-728", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-729", "age")}
                            title={"Created 02 Dec 2026"}
                            data-native-key="task-filters-729"
                          >
                            {ui.text("task-filters-730", "1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-731", "ft")}
                          data-native-key="task-filters-731"
                        >
                          <span
                            className={ui.className("task-filters-732", "due")}
                            data-native-key="task-filters-732"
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
                              data-native-key="task-filters-733"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-734"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-735"></path>
                            </svg>
                            {ui.text("task-filters-736", "09 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-737", "sp")}
                            data-native-key="task-filters-737"
                          ></span>
                          <span
                            className={ui.className("task-filters-738", "avs")}
                            title={"Ravi Teja"}
                            data-native-key="task-filters-738"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-739"
                            >
                              <span
                                className={ui.className("task-filters-740", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-740"
                              >
                                {ui.text("task-filters-741", "RT")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-742") && (
                      <div
                        className={ui.className("task-filters-742", "tc")}
                        data-t={"TSK-1904"}
                        data-native-key="task-filters-742"
                        onClick={(event) => ui.activate("task-filters-742", event)}
                      >
                        <button
                          className={ui.className("task-filters-743", "qb")}
                          data-rem={"TSK-1904"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-743"
                          onClick={(event) => ui.activate("task-filters-743", event)}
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
                            data-native-key="task-filters-744"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-745"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-746", "tt")}
                          data-native-key="task-filters-746"
                        >
                          {ui.text("task-filters-747", "Khadyam Tiffins – collect KYC documents")}
                        </div>
                        <div
                          className={ui.className("task-filters-748", "mod")}
                          data-native-key="task-filters-748"
                        >
                          {ui.text("task-filters-749", "Modified: 20 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-750", "mt")}
                          data-native-key="task-filters-750"
                        >
                          <span
                            className={ui.className("task-filters-751", "pr Low")}
                            data-native-key="task-filters-751"
                          >
                            {ui.text("task-filters-752", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-753", "age old")}
                            title={"Created 16 Oct 2026"}
                            data-native-key="task-filters-753"
                          >
                            {ui.text("task-filters-754", "48 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-755", "ft")}
                          data-native-key="task-filters-755"
                        >
                          <span
                            className={ui.className("task-filters-756", "due")}
                            data-native-key="task-filters-756"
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
                              data-native-key="task-filters-757"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-758"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-759"></path>
                            </svg>
                            {ui.text("task-filters-760", "10 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-761", "sp")}
                            data-native-key="task-filters-761"
                          ></span>
                          <span
                            className={ui.className("task-filters-762", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-762"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-763"
                            >
                              <span
                                className={ui.className("task-filters-764", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-764"
                              >
                                {ui.text("task-filters-765", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-766") && (
                      <div
                        className={ui.className("task-filters-766", "tc")}
                        data-t={"TSK-1929"}
                        data-native-key="task-filters-766"
                        onClick={(event) => ui.activate("task-filters-766", event)}
                      >
                        <button
                          className={ui.className("task-filters-767", "qb")}
                          data-rem={"TSK-1929"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-767"
                          onClick={(event) => ui.activate("task-filters-767", event)}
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
                            data-native-key="task-filters-768"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-769"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-770", "tt")}
                          data-native-key="task-filters-770"
                        >
                          {ui.text("task-filters-771", "Follow up · Utkal Dairy Cooperative")}
                        </div>
                        <div
                          className={ui.className("task-filters-772", "mod")}
                          data-native-key="task-filters-772"
                        >
                          {ui.text("task-filters-773", "Modified: 08 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-774", "mt")}
                          data-native-key="task-filters-774"
                        >
                          <span
                            className={ui.className("task-filters-775", "pr Low")}
                            data-native-key="task-filters-775"
                          >
                            {ui.text("task-filters-776", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-777", "age")}
                            title={"Created 08 Dec 2026"}
                            data-native-key="task-filters-777"
                          >
                            {ui.text("task-filters-778", "-5 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-779", "ft")}
                          data-native-key="task-filters-779"
                        >
                          <span
                            className={ui.className("task-filters-780", "due")}
                            data-native-key="task-filters-780"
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
                              data-native-key="task-filters-781"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-782"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-783"></path>
                            </svg>
                            {ui.text("task-filters-784", "10 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-785", "sp")}
                            data-native-key="task-filters-785"
                          ></span>
                          <span
                            className={ui.className("task-filters-786", "avs")}
                            title={"Bijay Nayak"}
                            data-native-key="task-filters-786"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-787"
                            >
                              <span
                                className={ui.className("task-filters-788", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-788"
                              >
                                {ui.text("task-filters-789", "BN")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-790") && (
                      <div
                        className={ui.className("task-filters-790", "tc")}
                        data-t={"TSK-1879"}
                        data-native-key="task-filters-790"
                        onClick={(event) => ui.activate("task-filters-790", event)}
                      >
                        <button
                          className={ui.className("task-filters-791", "qb")}
                          data-rem={"TSK-1879"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-791"
                          onClick={(event) => ui.activate("task-filters-791", event)}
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
                            data-native-key="task-filters-792"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-793"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-794", "tt")}
                          data-native-key="task-filters-794"
                        >
                          {ui.text("task-filters-795", "Vendor KYC – Shree Gas Equipments")}
                        </div>
                        <div
                          className={ui.className("task-filters-796", "mod")}
                          data-native-key="task-filters-796"
                        >
                          {ui.text("task-filters-797", "Modified: 25 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-798", "mt")}
                          data-native-key="task-filters-798"
                        >
                          <span
                            className={ui.className("task-filters-799", "pr Low")}
                            data-native-key="task-filters-799"
                          >
                            {ui.text("task-filters-800", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-801", "age")}
                            title={"Created 25 Nov 2026"}
                            data-native-key="task-filters-801"
                          >
                            {ui.text("task-filters-802", "8 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-803", "ft")}
                          data-native-key="task-filters-803"
                        >
                          <span
                            className={ui.className("task-filters-804", "due")}
                            data-native-key="task-filters-804"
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
                              data-native-key="task-filters-805"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-806"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-807"></path>
                            </svg>
                            {ui.text("task-filters-808", "12 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-809", "sp")}
                            data-native-key="task-filters-809"
                          ></span>
                          <span
                            className={ui.className("task-filters-810", "avs")}
                            title={"Swapnil Rawal"}
                            data-native-key="task-filters-810"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-811"
                            >
                              <span
                                className={ui.className("task-filters-812", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-812"
                              >
                                {ui.text("task-filters-813", "SR")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-814") && (
                      <div
                        className={ui.className("task-filters-814", "tc")}
                        data-t={"TSK-1840"}
                        data-native-key="task-filters-814"
                        onClick={(event) => ui.activate("task-filters-814", event)}
                      >
                        <button
                          className={ui.className("task-filters-815", "qb")}
                          data-rem={"TSK-1840"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-815"
                          onClick={(event) => ui.activate("task-filters-815", event)}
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
                            data-native-key="task-filters-816"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-817"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-818", "tt")}
                          data-native-key="task-filters-818"
                        >
                          {ui.text("task-filters-819", "Renew PESO licence documents")}
                        </div>
                        <div
                          className={ui.className("task-filters-820", "mod")}
                          data-native-key="task-filters-820"
                        >
                          {ui.text("task-filters-821", "Modified: 28 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-822", "mt")}
                          data-native-key="task-filters-822"
                        >
                          <span
                            className={ui.className("task-filters-823", "pr High")}
                            data-native-key="task-filters-823"
                          >
                            {ui.text("task-filters-824", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-825", "age old")}
                            title={"Created 02 Nov 2026"}
                            data-native-key="task-filters-825"
                          >
                            {ui.text("task-filters-826", "31 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-827", "ft")}
                          data-native-key="task-filters-827"
                        >
                          <span
                            className={ui.className("task-filters-828", "due")}
                            data-native-key="task-filters-828"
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
                              data-native-key="task-filters-829"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-830"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-831"></path>
                            </svg>
                            {ui.text("task-filters-832", "15 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-833", "sp")}
                            data-native-key="task-filters-833"
                          ></span>
                          <span
                            className={ui.className("task-filters-834", "avs")}
                            title={"Swapnil Rawal"}
                            data-native-key="task-filters-834"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-835"
                            >
                              <span
                                className={ui.className("task-filters-836", "avt")}
                                title={"Swapnil Rawal"}
                                style={{
                                  background: "#2563EB",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-836"
                              >
                                {ui.text("task-filters-837", "SR")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-838") && (
                      <div
                        className={ui.className("task-filters-838", "tc")}
                        data-t={"TSK-1930"}
                        data-native-key="task-filters-838"
                        onClick={(event) => ui.activate("task-filters-838", event)}
                      >
                        <button
                          className={ui.className("task-filters-839", "qb")}
                          data-rem={"TSK-1930"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-839"
                          onClick={(event) => ui.activate("task-filters-839", event)}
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
                            data-native-key="task-filters-840"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-841"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-842", "tt")}
                          data-native-key="task-filters-842"
                        >
                          {ui.text("task-filters-843", "Follow up · SAPL Industries")}
                        </div>
                        <div
                          className={ui.className("task-filters-844", "mod")}
                          data-native-key="task-filters-844"
                        >
                          {ui.text("task-filters-845", "Modified: 15 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-846", "mt")}
                          data-native-key="task-filters-846"
                        >
                          <span
                            className={ui.className("task-filters-847", "pr Medium")}
                            data-native-key="task-filters-847"
                          >
                            {ui.text("task-filters-848", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-849", "age")}
                            title={"Created 15 Nov 2026"}
                            data-native-key="task-filters-849"
                          >
                            {ui.text("task-filters-850", "18 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-851", "ft")}
                          data-native-key="task-filters-851"
                        >
                          <span
                            className={ui.className("task-filters-852", "due")}
                            data-native-key="task-filters-852"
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
                              data-native-key="task-filters-853"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-854"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-855"></path>
                            </svg>
                            {ui.text("task-filters-856", "15 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-857", "sp")}
                            data-native-key="task-filters-857"
                          ></span>
                          <span
                            className={ui.className("task-filters-858", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-858"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-859"
                            >
                              <span
                                className={ui.className("task-filters-860", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-860"
                              >
                                {ui.text("task-filters-861", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                  </>,
                )}
              </div>
              <div className={ui.className("task-filters-862", "colm")} data-native-key="task-filters-862">
                {ui.boardColumn(
                  "task-filters-862",
                  "This Week24",
                  <>
                    <h4
                      data-native-key="task-filters-863"
                      onClick={(event) => ui.fold("task-filters-863", event)}
                    >
                      <i style={{ background: "#C9A14A" }} data-native-key="task-filters-864"></i>
                      {ui.text("task-filters-865", "This Week")}
                      <small data-native-key="task-filters-866">{ui.text("task-filters-867", "24")}</small>
                    </h4>
                    {ui.visible("task-filters-868") && (
                      <div
                        className={ui.className("task-filters-868", "tc")}
                        data-t={"TSK-1910"}
                        data-native-key="task-filters-868"
                        onClick={(event) => ui.activate("task-filters-868", event)}
                      >
                        <button
                          className={ui.className("task-filters-869", "qb")}
                          data-rem={"TSK-1910"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-869"
                          onClick={(event) => ui.activate("task-filters-869", event)}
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
                            data-native-key="task-filters-870"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-871"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-872", "tt")}
                          data-native-key="task-filters-872"
                        >
                          {ui.text("task-filters-873", "Follow up · Kakatiya Foods")}
                        </div>
                        <div
                          className={ui.className("task-filters-874", "mod")}
                          data-native-key="task-filters-874"
                        >
                          {ui.text("task-filters-875", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-876", "mt")}
                          data-native-key="task-filters-876"
                        >
                          <span
                            className={ui.className("task-filters-877", "pr High")}
                            data-native-key="task-filters-877"
                          >
                            {ui.text("task-filters-878", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-879", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-879"
                          >
                            {ui.text("task-filters-880", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-881", "ft")}
                          data-native-key="task-filters-881"
                        >
                          <span
                            className={ui.className("task-filters-882", "due")}
                            data-native-key="task-filters-882"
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
                              data-native-key="task-filters-883"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-884"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-885"></path>
                            </svg>
                            {ui.text("task-filters-886", "03 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-887", "sp")}
                            data-native-key="task-filters-887"
                          ></span>
                          <span
                            className={ui.className("task-filters-888", "avs")}
                            title={"Ravi Kumar"}
                            data-native-key="task-filters-888"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-889"
                            >
                              <span
                                className={ui.className("task-filters-890", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-890"
                              >
                                {ui.text("task-filters-891", "RK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-892") && (
                      <div
                        className={ui.className("task-filters-892", "tc")}
                        data-t={"TSK-1911"}
                        data-native-key="task-filters-892"
                        onClick={(event) => ui.activate("task-filters-892", event)}
                      >
                        <button
                          className={ui.className("task-filters-893", "qb")}
                          data-rem={"TSK-1911"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-893"
                          onClick={(event) => ui.activate("task-filters-893", event)}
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
                            data-native-key="task-filters-894"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-895"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-896", "tt")}
                          data-native-key="task-filters-896"
                        >
                          {ui.text("task-filters-897", "Follow up · SLMI Infra Projects Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-898", "mod")}
                          data-native-key="task-filters-898"
                        >
                          {ui.text("task-filters-899", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-900", "mt")}
                          data-native-key="task-filters-900"
                        >
                          <span
                            className={ui.className("task-filters-901", "pr High")}
                            data-native-key="task-filters-901"
                          >
                            {ui.text("task-filters-902", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-903", "age")}
                            title={"Created 30 Nov 2026"}
                            data-native-key="task-filters-903"
                          >
                            {ui.text("task-filters-904", "3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-905", "ft")}
                          data-native-key="task-filters-905"
                        >
                          <span
                            className={ui.className("task-filters-906", "due")}
                            data-native-key="task-filters-906"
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
                              data-native-key="task-filters-907"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-908"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-909"></path>
                            </svg>
                            {ui.text("task-filters-910", "03 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-911", "sp")}
                            data-native-key="task-filters-911"
                          ></span>
                          <span
                            className={ui.className("task-filters-912", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-912"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-913"
                            >
                              <span
                                className={ui.className("task-filters-914", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-914"
                              >
                                {ui.text("task-filters-915", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-916") && (
                      <div
                        className={ui.className("task-filters-916", "tc")}
                        data-t={"TSK-1912"}
                        data-native-key="task-filters-916"
                        onClick={(event) => ui.activate("task-filters-916", event)}
                      >
                        <button
                          className={ui.className("task-filters-917", "qb")}
                          data-rem={"TSK-1912"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-917"
                          onClick={(event) => ui.activate("task-filters-917", event)}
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
                            data-native-key="task-filters-918"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-919"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-920", "tt")}
                          data-native-key="task-filters-920"
                        >
                          {ui.text("task-filters-921", "Follow up · Paradip Agro Chemicals Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-922", "mod")}
                          data-native-key="task-filters-922"
                        >
                          {ui.text("task-filters-923", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-924", "mt")}
                          data-native-key="task-filters-924"
                        >
                          <span
                            className={ui.className("task-filters-925", "pr Medium")}
                            data-native-key="task-filters-925"
                          >
                            {ui.text("task-filters-926", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-927", "age")}
                            title={"Created 30 Nov 2026"}
                            data-native-key="task-filters-927"
                          >
                            {ui.text("task-filters-928", "3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-929", "ft")}
                          data-native-key="task-filters-929"
                        >
                          <span
                            className={ui.className("task-filters-930", "due")}
                            data-native-key="task-filters-930"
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
                              data-native-key="task-filters-931"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-932"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-933"></path>
                            </svg>
                            {ui.text("task-filters-934", "03 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-935", "sp")}
                            data-native-key="task-filters-935"
                          ></span>
                          <span
                            className={ui.className("task-filters-936", "avs")}
                            title={"Bijay Nayak"}
                            data-native-key="task-filters-936"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-937"
                            >
                              <span
                                className={ui.className("task-filters-938", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-938"
                              >
                                {ui.text("task-filters-939", "BN")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-940") && (
                      <div
                        className={ui.className("task-filters-940", "tc")}
                        data-t={"TSK-1797"}
                        data-native-key="task-filters-940"
                        onClick={(event) => ui.activate("task-filters-940", event)}
                      >
                        <button
                          className={ui.className("task-filters-941", "qb")}
                          data-rem={"TSK-1797"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-941"
                          onClick={(event) => ui.activate("task-filters-941", event)}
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
                            data-native-key="task-filters-942"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-943"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-944", "tt")}
                          data-native-key="task-filters-944"
                        >
                          {ui.text("task-filters-945", "Maryadha Ramana – cylinder bank sizing")}
                        </div>
                        <div
                          className={ui.className("task-filters-946", "mod")}
                          data-native-key="task-filters-946"
                        >
                          {ui.text("task-filters-947", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-948", "mt")}
                          data-native-key="task-filters-948"
                        >
                          <span
                            className={ui.className("task-filters-949", "pr Medium")}
                            data-native-key="task-filters-949"
                          >
                            {ui.text("task-filters-950", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-951", "age old")}
                            title={"Created 24 Sep 2026"}
                            data-native-key="task-filters-951"
                          >
                            {ui.text("task-filters-952", "70 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-953", "ft")}
                          data-native-key="task-filters-953"
                        >
                          <span
                            className={ui.className("task-filters-954", "due")}
                            data-native-key="task-filters-954"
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
                              data-native-key="task-filters-955"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-956"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-957"></path>
                            </svg>
                            {ui.text("task-filters-958", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-959", "sp")}
                            data-native-key="task-filters-959"
                          ></span>
                          <span
                            className={ui.className("task-filters-960", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-960"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-961"
                            >
                              <span
                                className={ui.className("task-filters-962", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-962"
                              >
                                {ui.text("task-filters-963", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-964") && (
                      <div
                        className={ui.className("task-filters-964", "tc")}
                        data-t={"TSK-1913"}
                        data-native-key="task-filters-964"
                        onClick={(event) => ui.activate("task-filters-964", event)}
                      >
                        <button
                          className={ui.className("task-filters-965", "qb")}
                          data-rem={"TSK-1913"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-965"
                          onClick={(event) => ui.activate("task-filters-965", event)}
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
                            data-native-key="task-filters-966"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-967"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-968", "tt")}
                          data-native-key="task-filters-968"
                        >
                          {ui.text("task-filters-969", "Follow up · K2 Infragen Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-970", "mod")}
                          data-native-key="task-filters-970"
                        >
                          {ui.text("task-filters-971", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-972", "mt")}
                          data-native-key="task-filters-972"
                        >
                          <span
                            className={ui.className("task-filters-973", "pr High")}
                            data-native-key="task-filters-973"
                          >
                            {ui.text("task-filters-974", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-975", "age")}
                            title={"Created 02 Dec 2026"}
                            data-native-key="task-filters-975"
                          >
                            {ui.text("task-filters-976", "1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-977", "ft")}
                          data-native-key="task-filters-977"
                        >
                          <span
                            className={ui.className("task-filters-978", "due")}
                            data-native-key="task-filters-978"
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
                              data-native-key="task-filters-979"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-980"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-981"></path>
                            </svg>
                            {ui.text("task-filters-982", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-983", "sp")}
                            data-native-key="task-filters-983"
                          ></span>
                          <span
                            className={ui.className("task-filters-984", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-984"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-985"
                            >
                              <span
                                className={ui.className("task-filters-986", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-986"
                              >
                                {ui.text("task-filters-987", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-988") && (
                      <div
                        className={ui.className("task-filters-988", "tc")}
                        data-t={"TSK-1914"}
                        data-native-key="task-filters-988"
                        onClick={(event) => ui.activate("task-filters-988", event)}
                      >
                        <button
                          className={ui.className("task-filters-989", "qb")}
                          data-rem={"TSK-1914"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-989"
                          onClick={(event) => ui.activate("task-filters-989", event)}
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
                            data-native-key="task-filters-990"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-991"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-992", "tt")}
                          data-native-key="task-filters-992"
                        >
                          {ui.text("task-filters-993", "Follow up · Deccan Pharma canteen")}
                        </div>
                        <div
                          className={ui.className("task-filters-994", "mod")}
                          data-native-key="task-filters-994"
                        >
                          {ui.text("task-filters-995", "Modified: 01 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-996", "mt")}
                          data-native-key="task-filters-996"
                        >
                          <span
                            className={ui.className("task-filters-997", "pr Medium")}
                            data-native-key="task-filters-997"
                          >
                            {ui.text("task-filters-998", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-999", "age")}
                            title={"Created 01 Dec 2026"}
                            data-native-key="task-filters-999"
                          >
                            {ui.text("task-filters-1000", "2 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1001", "ft")}
                          data-native-key="task-filters-1001"
                        >
                          <span
                            className={ui.className("task-filters-1002", "due")}
                            data-native-key="task-filters-1002"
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
                              data-native-key="task-filters-1003"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1004"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1005"></path>
                            </svg>
                            {ui.text("task-filters-1006", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1007", "sp")}
                            data-native-key="task-filters-1007"
                          ></span>
                          <span
                            className={ui.className("task-filters-1008", "avs")}
                            title={"Ravi Kumar"}
                            data-native-key="task-filters-1008"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1009"
                            >
                              <span
                                className={ui.className("task-filters-1010", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1010"
                              >
                                {ui.text("task-filters-1011", "RK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1012") && (
                      <div
                        className={ui.className("task-filters-1012", "tc")}
                        data-t={"TSK-1932"}
                        data-native-key="task-filters-1012"
                        onClick={(event) => ui.activate("task-filters-1012", event)}
                      >
                        <button
                          className={ui.className("task-filters-1013", "qb")}
                          data-rem={"TSK-1932"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1013"
                          onClick={(event) => ui.activate("task-filters-1013", event)}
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
                            data-native-key="task-filters-1014"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1015"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1016", "tt")}
                          data-native-key="task-filters-1016"
                        >
                          {ui.text(
                            "task-filters-1017",
                            "Sunrise Hospitals – central kitchen – close the rate contract",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1018", "mod")}
                          data-native-key="task-filters-1018"
                        >
                          {ui.text("task-filters-1019", "Modified: 01 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1020", "mt")}
                          data-native-key="task-filters-1020"
                        >
                          <span
                            className={ui.className("task-filters-1021", "pr High")}
                            data-native-key="task-filters-1021"
                          >
                            {ui.text("task-filters-1022", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1023", "age")}
                            title={"Created 01 Dec 2026"}
                            data-native-key="task-filters-1023"
                          >
                            {ui.text("task-filters-1024", "2 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1025", "ft")}
                          data-native-key="task-filters-1025"
                        >
                          <span
                            className={ui.className("task-filters-1026", "due")}
                            data-native-key="task-filters-1026"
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
                              data-native-key="task-filters-1027"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1028"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1029"></path>
                            </svg>
                            {ui.text("task-filters-1030", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1031", "sp")}
                            data-native-key="task-filters-1031"
                          ></span>
                          <span
                            className={ui.className("task-filters-1032", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-1032"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1033"
                            >
                              <span
                                className={ui.className("task-filters-1034", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1034"
                              >
                                {ui.text("task-filters-1035", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1036") && (
                      <div
                        className={ui.className("task-filters-1036", "tc")}
                        data-t={"TSK-1936"}
                        data-native-key="task-filters-1036"
                        onClick={(event) => ui.activate("task-filters-1036", event)}
                      >
                        <button
                          className={ui.className("task-filters-1037", "qb")}
                          data-rem={"TSK-1936"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1037"
                          onClick={(event) => ui.activate("task-filters-1037", event)}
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
                            data-native-key="task-filters-1038"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1039"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1040", "tt")}
                          data-native-key="task-filters-1040"
                        >
                          {ui.text(
                            "task-filters-1041",
                            "Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1042", "mod")}
                          data-native-key="task-filters-1042"
                        >
                          {ui.text("task-filters-1043", "Modified: 27 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1044", "mt")}
                          data-native-key="task-filters-1044"
                        >
                          <span
                            className={ui.className("task-filters-1045", "pr High")}
                            data-native-key="task-filters-1045"
                          >
                            {ui.text("task-filters-1046", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1047", "age")}
                            title={"Created 27 Nov 2026"}
                            data-native-key="task-filters-1047"
                          >
                            {ui.text("task-filters-1048", "6 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1049", "ft")}
                          data-native-key="task-filters-1049"
                        >
                          <span
                            className={ui.className("task-filters-1050", "due")}
                            data-native-key="task-filters-1050"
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
                              data-native-key="task-filters-1051"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1052"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1053"></path>
                            </svg>
                            {ui.text("task-filters-1054", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1055", "sp")}
                            data-native-key="task-filters-1055"
                          ></span>
                          <span
                            className={ui.className("task-filters-1056", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-1056"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1057"
                            >
                              <span
                                className={ui.className("task-filters-1058", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1058"
                              >
                                {ui.text("task-filters-1059", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1060") && (
                      <div
                        className={ui.className("task-filters-1060", "tc")}
                        data-t={"TSK-1884"}
                        data-native-key="task-filters-1060"
                        onClick={(event) => ui.activate("task-filters-1060", event)}
                      >
                        <button
                          className={ui.className("task-filters-1061", "qb")}
                          data-rem={"TSK-1884"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1061"
                          onClick={(event) => ui.activate("task-filters-1061", event)}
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
                            data-native-key="task-filters-1062"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1063"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1064", "tt")}
                          data-native-key="task-filters-1064"
                        >
                          {ui.text("task-filters-1065", "Prepare LPG conversion proposal – Deccan Alloys")}
                        </div>
                        <div
                          className={ui.className("task-filters-1066", "mod")}
                          data-native-key="task-filters-1066"
                        >
                          {ui.text("task-filters-1067", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1068", "mt")}
                          data-native-key="task-filters-1068"
                        >
                          <span
                            className={ui.className("task-filters-1069", "pr High")}
                            data-native-key="task-filters-1069"
                          >
                            {ui.text("task-filters-1070", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1071", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1071"
                          >
                            {ui.text("task-filters-1072", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1073", "ft")}
                          data-native-key="task-filters-1073"
                        >
                          <span
                            className={ui.className("task-filters-1074", "due")}
                            data-native-key="task-filters-1074"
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
                              data-native-key="task-filters-1075"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1076"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1077"></path>
                            </svg>
                            {ui.text("task-filters-1078", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1079", "sp")}
                            data-native-key="task-filters-1079"
                          ></span>
                          <span
                            className={ui.className("task-filters-1080", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-1080"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1081"
                            >
                              <span
                                className={ui.className("task-filters-1082", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1082"
                              >
                                {ui.text("task-filters-1083", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1084") && (
                      <div
                        className={ui.className("task-filters-1084", "tc")}
                        data-t={"TSK-1915"}
                        data-native-key="task-filters-1084"
                        onClick={(event) => ui.activate("task-filters-1084", event)}
                      >
                        <button
                          className={ui.className("task-filters-1085", "qb")}
                          data-rem={"TSK-1915"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1085"
                          onClick={(event) => ui.activate("task-filters-1085", event)}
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
                            data-native-key="task-filters-1086"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1087"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1088", "tt")}
                          data-native-key="task-filters-1088"
                        >
                          {ui.text(
                            "task-filters-1089",
                            "Assign an owner · Raghava Constructions (India) Pvt Ltd",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1090", "mod")}
                          data-native-key="task-filters-1090"
                        >
                          {ui.text("task-filters-1091", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1092", "mt")}
                          data-native-key="task-filters-1092"
                        >
                          <span
                            className={ui.className("task-filters-1093", "pr Low")}
                            data-native-key="task-filters-1093"
                          >
                            {ui.text("task-filters-1094", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-1095", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1095"
                          >
                            {ui.text("task-filters-1096", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1097", "ft")}
                          data-native-key="task-filters-1097"
                        >
                          <span
                            className={ui.className("task-filters-1098", "due")}
                            data-native-key="task-filters-1098"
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
                              data-native-key="task-filters-1099"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1100"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1101"></path>
                            </svg>
                            {ui.text("task-filters-1102", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1103", "sp")}
                            data-native-key="task-filters-1103"
                          ></span>
                          <span
                            className={ui.className("task-filters-1104", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-1104"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1105"
                            >
                              <span
                                className={ui.className("task-filters-1106", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1106"
                              >
                                {ui.text("task-filters-1107", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1108") && (
                      <div
                        className={ui.className("task-filters-1108", "tc")}
                        data-t={"TSK-1916"}
                        data-native-key="task-filters-1108"
                        onClick={(event) => ui.activate("task-filters-1108", event)}
                      >
                        <button
                          className={ui.className("task-filters-1109", "qb")}
                          data-rem={"TSK-1916"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1109"
                          onClick={(event) => ui.activate("task-filters-1109", event)}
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
                            data-native-key="task-filters-1110"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1111"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1112", "tt")}
                          data-native-key="task-filters-1112"
                        >
                          {ui.text("task-filters-1113", "Follow up · Hotel Minerva Grand")}
                        </div>
                        <div
                          className={ui.className("task-filters-1114", "mod")}
                          data-native-key="task-filters-1114"
                        >
                          {ui.text("task-filters-1115", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1116", "mt")}
                          data-native-key="task-filters-1116"
                        >
                          <span
                            className={ui.className("task-filters-1117", "pr Medium")}
                            data-native-key="task-filters-1117"
                          >
                            {ui.text("task-filters-1118", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1119", "age")}
                            title={"Created 02 Dec 2026"}
                            data-native-key="task-filters-1119"
                          >
                            {ui.text("task-filters-1120", "1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1121", "ft")}
                          data-native-key="task-filters-1121"
                        >
                          <span
                            className={ui.className("task-filters-1122", "due")}
                            data-native-key="task-filters-1122"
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
                              data-native-key="task-filters-1123"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1124"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1125"></path>
                            </svg>
                            {ui.text("task-filters-1126", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1127", "sp")}
                            data-native-key="task-filters-1127"
                          ></span>
                          <span
                            className={ui.className("task-filters-1128", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-1128"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1129"
                            >
                              <span
                                className={ui.className("task-filters-1130", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1130"
                              >
                                {ui.text("task-filters-1131", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1132") && (
                      <div
                        className={ui.className("task-filters-1132", "tc")}
                        data-t={"TSK-1917"}
                        data-native-key="task-filters-1132"
                        onClick={(event) => ui.activate("task-filters-1132", event)}
                      >
                        <button
                          className={ui.className("task-filters-1133", "qb")}
                          data-rem={"TSK-1917"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1133"
                          onClick={(event) => ui.activate("task-filters-1133", event)}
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
                            data-native-key="task-filters-1134"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1135"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1136", "tt")}
                          data-native-key="task-filters-1136"
                        >
                          {ui.text("task-filters-1137", "Follow up · City Care Clinic")}
                        </div>
                        <div
                          className={ui.className("task-filters-1138", "mod")}
                          data-native-key="task-filters-1138"
                        >
                          {ui.text("task-filters-1139", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1140", "mt")}
                          data-native-key="task-filters-1140"
                        >
                          <span
                            className={ui.className("task-filters-1141", "pr Medium")}
                            data-native-key="task-filters-1141"
                          >
                            {ui.text("task-filters-1142", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1143", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1143"
                          >
                            {ui.text("task-filters-1144", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1145", "ft")}
                          data-native-key="task-filters-1145"
                        >
                          <span
                            className={ui.className("task-filters-1146", "due")}
                            data-native-key="task-filters-1146"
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
                              data-native-key="task-filters-1147"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1148"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1149"></path>
                            </svg>
                            {ui.text("task-filters-1150", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1151", "sp")}
                            data-native-key="task-filters-1151"
                          ></span>
                          <span
                            className={ui.className("task-filters-1152", "avs")}
                            title={"Ravi Kumar"}
                            data-native-key="task-filters-1152"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1153"
                            >
                              <span
                                className={ui.className("task-filters-1154", "avt")}
                                title={"Ravi Kumar"}
                                style={{
                                  background: "#0F766E",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1154"
                              >
                                {ui.text("task-filters-1155", "RK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1156") && (
                      <div
                        className={ui.className("task-filters-1156", "tc")}
                        data-t={"TSK-1918"}
                        data-native-key="task-filters-1156"
                        onClick={(event) => ui.activate("task-filters-1156", event)}
                      >
                        <button
                          className={ui.className("task-filters-1157", "qb")}
                          data-rem={"TSK-1918"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1157"
                          onClick={(event) => ui.activate("task-filters-1157", event)}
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
                            data-native-key="task-filters-1158"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1159"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1160", "tt")}
                          data-native-key="task-filters-1160"
                        >
                          {ui.text("task-filters-1161", "Follow up · Jharsuguda Alu Products Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-1162", "mod")}
                          data-native-key="task-filters-1162"
                        >
                          {ui.text("task-filters-1163", "Modified: 28 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1164", "mt")}
                          data-native-key="task-filters-1164"
                        >
                          <span
                            className={ui.className("task-filters-1165", "pr High")}
                            data-native-key="task-filters-1165"
                          >
                            {ui.text("task-filters-1166", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1167", "age")}
                            title={"Created 28 Nov 2026"}
                            data-native-key="task-filters-1167"
                          >
                            {ui.text("task-filters-1168", "5 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1169", "ft")}
                          data-native-key="task-filters-1169"
                        >
                          <span
                            className={ui.className("task-filters-1170", "due")}
                            data-native-key="task-filters-1170"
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
                              data-native-key="task-filters-1171"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1172"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1173"></path>
                            </svg>
                            {ui.text("task-filters-1174", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1175", "sp")}
                            data-native-key="task-filters-1175"
                          ></span>
                          <span
                            className={ui.className("task-filters-1176", "avs")}
                            title={"Bijay Nayak"}
                            data-native-key="task-filters-1176"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1177"
                            >
                              <span
                                className={ui.className("task-filters-1178", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1178"
                              >
                                {ui.text("task-filters-1179", "BN")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1180") && (
                      <div
                        className={ui.className("task-filters-1180", "tc")}
                        data-t={"TSK-1919"}
                        data-native-key="task-filters-1180"
                        onClick={(event) => ui.activate("task-filters-1180", event)}
                      >
                        <button
                          className={ui.className("task-filters-1181", "qb")}
                          data-rem={"TSK-1919"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1181"
                          onClick={(event) => ui.activate("task-filters-1181", event)}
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
                            data-native-key="task-filters-1182"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1183"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1184", "tt")}
                          data-native-key="task-filters-1184"
                        >
                          {ui.text("task-filters-1185", "Follow up · Peenya Forge Works")}
                        </div>
                        <div
                          className={ui.className("task-filters-1186", "mod")}
                          data-native-key="task-filters-1186"
                        >
                          {ui.text("task-filters-1187", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1188", "mt")}
                          data-native-key="task-filters-1188"
                        >
                          <span
                            className={ui.className("task-filters-1189", "pr High")}
                            data-native-key="task-filters-1189"
                          >
                            {ui.text("task-filters-1190", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1191", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1191"
                          >
                            {ui.text("task-filters-1192", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1193", "ft")}
                          data-native-key="task-filters-1193"
                        >
                          <span
                            className={ui.className("task-filters-1194", "due")}
                            data-native-key="task-filters-1194"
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
                              data-native-key="task-filters-1195"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1196"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1197"></path>
                            </svg>
                            {ui.text("task-filters-1198", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1199", "sp")}
                            data-native-key="task-filters-1199"
                          ></span>
                          <span
                            className={ui.className("task-filters-1200", "avs")}
                            title={"Ravi Teja"}
                            data-native-key="task-filters-1200"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1201"
                            >
                              <span
                                className={ui.className("task-filters-1202", "avt")}
                                title={"Ravi Teja"}
                                style={{
                                  background: "#B45309",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1202"
                              >
                                {ui.text("task-filters-1203", "RT")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1204") && (
                      <div
                        className={ui.className("task-filters-1204", "tc")}
                        data-t={"TSK-1931"}
                        data-native-key="task-filters-1204"
                        onClick={(event) => ui.activate("task-filters-1204", event)}
                      >
                        <button
                          className={ui.className("task-filters-1205", "qb")}
                          data-rem={"TSK-1931"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1205"
                          onClick={(event) => ui.activate("task-filters-1205", event)}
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
                            data-native-key="task-filters-1206"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1207"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1208", "tt")}
                          data-native-key="task-filters-1208"
                        >
                          {ui.text(
                            "task-filters-1209",
                            "Annapurna Caterers – send the revised price for 47.5 kg",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1210", "mod")}
                          data-native-key="task-filters-1210"
                        >
                          {ui.text("task-filters-1211", "Modified: 28 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1212", "mt")}
                          data-native-key="task-filters-1212"
                        >
                          <span
                            className={ui.className("task-filters-1213", "pr Medium")}
                            data-native-key="task-filters-1213"
                          >
                            {ui.text("task-filters-1214", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1215", "age")}
                            title={"Created 28 Nov 2026"}
                            data-native-key="task-filters-1215"
                          >
                            {ui.text("task-filters-1216", "5 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1217", "ft")}
                          data-native-key="task-filters-1217"
                        >
                          <span
                            className={ui.className("task-filters-1218", "due")}
                            data-native-key="task-filters-1218"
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
                              data-native-key="task-filters-1219"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1220"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1221"></path>
                            </svg>
                            {ui.text("task-filters-1222", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1223", "sp")}
                            data-native-key="task-filters-1223"
                          ></span>
                          <span
                            className={ui.className("task-filters-1224", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-1224"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1225"
                            >
                              <span
                                className={ui.className("task-filters-1226", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1226"
                              >
                                {ui.text("task-filters-1227", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1228") && (
                      <div
                        className={ui.className("task-filters-1228", "tc")}
                        data-t={"TSK-1939"}
                        data-native-key="task-filters-1228"
                        onClick={(event) => ui.activate("task-filters-1228", event)}
                      >
                        <button
                          className={ui.className("task-filters-1229", "qb")}
                          data-rem={"TSK-1939"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1229"
                          onClick={(event) => ui.activate("task-filters-1229", event)}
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
                            data-native-key="task-filters-1230"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1231"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1232", "tt")}
                          data-native-key="task-filters-1232"
                        >
                          {ui.text(
                            "task-filters-1233",
                            "Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1234", "mod")}
                          data-native-key="task-filters-1234"
                        >
                          {ui.text("task-filters-1235", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1236", "mt")}
                          data-native-key="task-filters-1236"
                        >
                          <span
                            className={ui.className("task-filters-1237", "pr High")}
                            data-native-key="task-filters-1237"
                          >
                            {ui.text("task-filters-1238", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1239", "age")}
                            title={"Created 02 Dec 2026"}
                            data-native-key="task-filters-1239"
                          >
                            {ui.text("task-filters-1240", "1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1241", "ft")}
                          data-native-key="task-filters-1241"
                        >
                          <span
                            className={ui.className("task-filters-1242", "due")}
                            data-native-key="task-filters-1242"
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
                              data-native-key="task-filters-1243"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1244"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1245"></path>
                            </svg>
                            {ui.text("task-filters-1246", "05 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1247", "sp")}
                            data-native-key="task-filters-1247"
                          ></span>
                          <span
                            className={ui.className("task-filters-1248", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-1248"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1249"
                            >
                              <span
                                className={ui.className("task-filters-1250", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1250"
                              >
                                {ui.text("task-filters-1251", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1252") && (
                      <div
                        className={ui.className("task-filters-1252", "tc")}
                        data-t={"TSK-1858"}
                        data-native-key="task-filters-1252"
                        onClick={(event) => ui.activate("task-filters-1252", event)}
                      >
                        <button
                          className={ui.className("task-filters-1253", "qb")}
                          data-rem={"TSK-1858"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1253"
                          onClick={(event) => ui.activate("task-filters-1253", event)}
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
                            data-native-key="task-filters-1254"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1255"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1256", "tt")}
                          data-native-key="task-filters-1256"
                        >
                          {ui.text("task-filters-1257", "Hotel Minerva – 47.5 kg cylinder trial follow-up")}
                        </div>
                        <div
                          className={ui.className("task-filters-1258", "mod")}
                          data-native-key="task-filters-1258"
                        >
                          {ui.text("task-filters-1259", "Modified: 01 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1260", "mt")}
                          data-native-key="task-filters-1260"
                        >
                          <span
                            className={ui.className("task-filters-1261", "pr Medium")}
                            data-native-key="task-filters-1261"
                          >
                            {ui.text("task-filters-1262", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1263", "age")}
                            title={"Created 18 Nov 2026"}
                            data-native-key="task-filters-1263"
                          >
                            {ui.text("task-filters-1264", "15 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1265", "ft")}
                          data-native-key="task-filters-1265"
                        >
                          <span
                            className={ui.className("task-filters-1266", "due")}
                            data-native-key="task-filters-1266"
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
                              data-native-key="task-filters-1267"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1268"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1269"></path>
                            </svg>
                            {ui.text("task-filters-1270", "06 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1271", "sp")}
                            data-native-key="task-filters-1271"
                          ></span>
                          <span
                            className={ui.className("task-filters-1272", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-1272"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1273"
                            >
                              <span
                                className={ui.className("task-filters-1274", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1274"
                              >
                                {ui.text("task-filters-1275", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1276") && (
                      <div
                        className={ui.className("task-filters-1276", "tc")}
                        data-t={"TSK-1920"}
                        data-native-key="task-filters-1276"
                        onClick={(event) => ui.activate("task-filters-1276", event)}
                      >
                        <button
                          className={ui.className("task-filters-1277", "qb")}
                          data-rem={"TSK-1920"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1277"
                          onClick={(event) => ui.activate("task-filters-1277", event)}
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
                            data-native-key="task-filters-1278"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1279"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1280", "tt")}
                          data-native-key="task-filters-1280"
                        >
                          {ui.text("task-filters-1281", "Follow up · Sri Venkateswara Industries")}
                        </div>
                        <div
                          className={ui.className("task-filters-1282", "mod")}
                          data-native-key="task-filters-1282"
                        >
                          {ui.text("task-filters-1283", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1284", "mt")}
                          data-native-key="task-filters-1284"
                        >
                          <span
                            className={ui.className("task-filters-1285", "pr Medium")}
                            data-native-key="task-filters-1285"
                          >
                            {ui.text("task-filters-1286", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1287", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1287"
                          >
                            {ui.text("task-filters-1288", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1289", "ft")}
                          data-native-key="task-filters-1289"
                        >
                          <span
                            className={ui.className("task-filters-1290", "due")}
                            data-native-key="task-filters-1290"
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
                              data-native-key="task-filters-1291"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1292"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1293"></path>
                            </svg>
                            {ui.text("task-filters-1294", "06 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1295", "sp")}
                            data-native-key="task-filters-1295"
                          ></span>
                          <span
                            className={ui.className("task-filters-1296", "avs")}
                            title={"Anil"}
                            data-native-key="task-filters-1296"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1297"
                            >
                              <span
                                className={ui.className("task-filters-1298", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1298"
                              >
                                {ui.text("task-filters-1299", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1300") && (
                      <div
                        className={ui.className("task-filters-1300", "tc")}
                        data-t={"TSK-1921"}
                        data-native-key="task-filters-1300"
                        onClick={(event) => ui.activate("task-filters-1300", event)}
                      >
                        <button
                          className={ui.className("task-filters-1301", "qb")}
                          data-rem={"TSK-1921"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1301"
                          onClick={(event) => ui.activate("task-filters-1301", event)}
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
                            data-native-key="task-filters-1302"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1303"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1304", "tt")}
                          data-native-key="task-filters-1304"
                        >
                          {ui.text("task-filters-1305", "Assign an owner · Vintage Coffee and Beverages Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-1306", "mod")}
                          data-native-key="task-filters-1306"
                        >
                          {ui.text("task-filters-1307", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1308", "mt")}
                          data-native-key="task-filters-1308"
                        >
                          <span
                            className={ui.className("task-filters-1309", "pr Low")}
                            data-native-key="task-filters-1309"
                          >
                            {ui.text("task-filters-1310", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-1311", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1311"
                          >
                            {ui.text("task-filters-1312", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1313", "ft")}
                          data-native-key="task-filters-1313"
                        >
                          <span
                            className={ui.className("task-filters-1314", "due")}
                            data-native-key="task-filters-1314"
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
                              data-native-key="task-filters-1315"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1316"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1317"></path>
                            </svg>
                            {ui.text("task-filters-1318", "06 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1319", "sp")}
                            data-native-key="task-filters-1319"
                          ></span>
                          <span
                            className={ui.className("task-filters-1320", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-1320"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1321"
                            >
                              <span
                                className={ui.className("task-filters-1322", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1322"
                              >
                                {ui.text("task-filters-1323", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1324") && (
                      <div
                        className={ui.className("task-filters-1324", "tc")}
                        data-t={"TSK-1922"}
                        data-native-key="task-filters-1324"
                        onClick={(event) => ui.activate("task-filters-1324", event)}
                      >
                        <button
                          className={ui.className("task-filters-1325", "qb")}
                          data-rem={"TSK-1922"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1325"
                          onClick={(event) => ui.activate("task-filters-1325", event)}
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
                            data-native-key="task-filters-1326"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1327"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1328", "tt")}
                          data-native-key="task-filters-1328"
                        >
                          {ui.text("task-filters-1329", "Follow up · Vizag Hot Mix Infra Pvt Ltd")}
                        </div>
                        <div
                          className={ui.className("task-filters-1330", "mod")}
                          data-native-key="task-filters-1330"
                        >
                          {ui.text("task-filters-1331", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1332", "mt")}
                          data-native-key="task-filters-1332"
                        >
                          <span
                            className={ui.className("task-filters-1333", "pr High")}
                            data-native-key="task-filters-1333"
                          >
                            {ui.text("task-filters-1334", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1335", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1335"
                          >
                            {ui.text("task-filters-1336", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1337", "ft")}
                          data-native-key="task-filters-1337"
                        >
                          <span
                            className={ui.className("task-filters-1338", "due")}
                            data-native-key="task-filters-1338"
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
                              data-native-key="task-filters-1339"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1340"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1341"></path>
                            </svg>
                            {ui.text("task-filters-1342", "06 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1343", "sp")}
                            data-native-key="task-filters-1343"
                          ></span>
                          <span
                            className={ui.className("task-filters-1344", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-1344"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1345"
                            >
                              <span
                                className={ui.className("task-filters-1346", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1346"
                              >
                                {ui.text("task-filters-1347", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1348") && (
                      <div
                        className={ui.className("task-filters-1348", "tc")}
                        data-t={"TSK-1934"}
                        data-native-key="task-filters-1348"
                        onClick={(event) => ui.activate("task-filters-1348", event)}
                      >
                        <button
                          className={ui.className("task-filters-1349", "qb")}
                          data-rem={"TSK-1934"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1349"
                          onClick={(event) => ui.activate("task-filters-1349", event)}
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
                            data-native-key="task-filters-1350"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1351"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1352", "tt")}
                          data-native-key="task-filters-1352"
                        >
                          {ui.text(
                            "task-filters-1353",
                            "Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1354", "mod")}
                          data-native-key="task-filters-1354"
                        >
                          {ui.text("task-filters-1355", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1356", "mt")}
                          data-native-key="task-filters-1356"
                        >
                          <span
                            className={ui.className("task-filters-1357", "pr High")}
                            data-native-key="task-filters-1357"
                          >
                            {ui.text("task-filters-1358", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1359", "age")}
                            title={"Created 30 Nov 2026"}
                            data-native-key="task-filters-1359"
                          >
                            {ui.text("task-filters-1360", "3 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1361", "ft")}
                          data-native-key="task-filters-1361"
                        >
                          <span
                            className={ui.className("task-filters-1362", "due")}
                            data-native-key="task-filters-1362"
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
                              data-native-key="task-filters-1363"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1364"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1365"></path>
                            </svg>
                            {ui.text("task-filters-1366", "06 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1367", "sp")}
                            data-native-key="task-filters-1367"
                          ></span>
                          <span
                            className={ui.className("task-filters-1368", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-1368"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1369"
                            >
                              <span
                                className={ui.className("task-filters-1370", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1370"
                              >
                                {ui.text("task-filters-1371", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1372") && (
                      <div
                        className={ui.className("task-filters-1372", "tc")}
                        data-t={"TSK-1938"}
                        data-native-key="task-filters-1372"
                        onClick={(event) => ui.activate("task-filters-1372", event)}
                      >
                        <button
                          className={ui.className("task-filters-1373", "qb")}
                          data-rem={"TSK-1938"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1373"
                          onClick={(event) => ui.activate("task-filters-1373", event)}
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
                            data-native-key="task-filters-1374"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1375"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1376", "tt")}
                          data-native-key="task-filters-1376"
                        >
                          {ui.text(
                            "task-filters-1377",
                            "Krishna Galvanisers – first call with the plant manager",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1378", "mod")}
                          data-native-key="task-filters-1378"
                        >
                          {ui.text("task-filters-1379", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1380", "mt")}
                          data-native-key="task-filters-1380"
                        >
                          <span
                            className={ui.className("task-filters-1381", "pr Medium")}
                            data-native-key="task-filters-1381"
                          >
                            {ui.text("task-filters-1382", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1383", "age")}
                            title={"Created 02 Dec 2026"}
                            data-native-key="task-filters-1383"
                          >
                            {ui.text("task-filters-1384", "1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1385", "ft")}
                          data-native-key="task-filters-1385"
                        >
                          <span
                            className={ui.className("task-filters-1386", "due")}
                            data-native-key="task-filters-1386"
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
                              data-native-key="task-filters-1387"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1388"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1389"></path>
                            </svg>
                            {ui.text("task-filters-1390", "07 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1391", "sp")}
                            data-native-key="task-filters-1391"
                          ></span>
                          <span
                            className={ui.className("task-filters-1392", "avs")}
                            title={"Bijay Nayak"}
                            data-native-key="task-filters-1392"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1393"
                            >
                              <span
                                className={ui.className("task-filters-1394", "avt")}
                                title={"Bijay Nayak"}
                                style={{
                                  background: "#0E7490",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1394"
                              >
                                {ui.text("task-filters-1395", "BN")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1396") && (
                      <div
                        className={ui.className("task-filters-1396", "tc")}
                        data-t={"TSK-1935"}
                        data-native-key="task-filters-1396"
                        onClick={(event) => ui.activate("task-filters-1396", event)}
                      >
                        <button
                          className={ui.className("task-filters-1397", "qb")}
                          data-rem={"TSK-1935"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1397"
                          onClick={(event) => ui.activate("task-filters-1397", event)}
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
                            data-native-key="task-filters-1398"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1399"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1400", "tt")}
                          data-native-key="task-filters-1400"
                        >
                          {ui.text(
                            "task-filters-1401",
                            "Mahaveer Textile Processors – send TEaaS tariff options",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1402", "mod")}
                          data-native-key="task-filters-1402"
                        >
                          {ui.text("task-filters-1403", "Modified: 01 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1404", "mt")}
                          data-native-key="task-filters-1404"
                        >
                          <span
                            className={ui.className("task-filters-1405", "pr Medium")}
                            data-native-key="task-filters-1405"
                          >
                            {ui.text("task-filters-1406", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1407", "age")}
                            title={"Created 01 Dec 2026"}
                            data-native-key="task-filters-1407"
                          >
                            {ui.text("task-filters-1408", "2 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1409", "ft")}
                          data-native-key="task-filters-1409"
                        >
                          <span
                            className={ui.className("task-filters-1410", "due")}
                            data-native-key="task-filters-1410"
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
                              data-native-key="task-filters-1411"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1412"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1413"></path>
                            </svg>
                            {ui.text("task-filters-1414", "08 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1415", "sp")}
                            data-native-key="task-filters-1415"
                          ></span>
                          <span
                            className={ui.className("task-filters-1416", "avs")}
                            title={"Amit Patil"}
                            data-native-key="task-filters-1416"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1417"
                            >
                              <span
                                className={ui.className("task-filters-1418", "avt")}
                                title={"Amit Patil"}
                                style={{
                                  background: "#9D174D",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1418"
                              >
                                {ui.text("task-filters-1419", "AP")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1420") && (
                      <div
                        className={ui.className("task-filters-1420", "tc")}
                        data-t={"TSK-1933"}
                        data-native-key="task-filters-1420"
                        onClick={(event) => ui.activate("task-filters-1420", event)}
                      >
                        <button
                          className={ui.className("task-filters-1421", "qb")}
                          data-rem={"TSK-1933"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1421"
                          onClick={(event) => ui.activate("task-filters-1421", event)}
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
                            data-native-key="task-filters-1422"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1423"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1424", "tt")}
                          data-native-key="task-filters-1424"
                        >
                          {ui.text(
                            "task-filters-1425",
                            "Hyderabad Food Court Co. – site visit at the Hitec City food court",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1426", "mod")}
                          data-native-key="task-filters-1426"
                        >
                          {ui.text("task-filters-1427", "Modified: 02 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1428", "mt")}
                          data-native-key="task-filters-1428"
                        >
                          <span
                            className={ui.className("task-filters-1429", "pr Medium")}
                            data-native-key="task-filters-1429"
                          >
                            {ui.text("task-filters-1430", "Medium")}
                          </span>
                          <span
                            className={ui.className("task-filters-1431", "age")}
                            title={"Created 02 Dec 2026"}
                            data-native-key="task-filters-1431"
                          >
                            {ui.text("task-filters-1432", "1 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1433", "ft")}
                          data-native-key="task-filters-1433"
                        >
                          <span
                            className={ui.className("task-filters-1434", "due")}
                            data-native-key="task-filters-1434"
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
                              data-native-key="task-filters-1435"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1436"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1437"></path>
                            </svg>
                            {ui.text("task-filters-1438", "09 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1439", "sp")}
                            data-native-key="task-filters-1439"
                          ></span>
                          <span
                            className={ui.className("task-filters-1440", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-1440"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1441"
                            >
                              <span
                                className={ui.className("task-filters-1442", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1442"
                              >
                                {ui.text("task-filters-1443", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                  </>,
                )}
              </div>
              <div className={ui.className("task-filters-1444", "colm")} data-native-key="task-filters-1444">
                {ui.boardColumn(
                  "task-filters-1444",
                  "In Progress3",
                  <>
                    <h4
                      data-native-key="task-filters-1445"
                      onClick={(event) => ui.fold("task-filters-1445", event)}
                    >
                      <i style={{ background: "#0F4A3A" }} data-native-key="task-filters-1446"></i>
                      {ui.text("task-filters-1447", "In Progress")}
                      <small data-native-key="task-filters-1448">{ui.text("task-filters-1449", "3")}</small>
                    </h4>
                    {ui.visible("task-filters-1450") && (
                      <div
                        className={ui.className("task-filters-1450", "tc")}
                        data-t={"TSK-1851"}
                        data-native-key="task-filters-1450"
                        onClick={(event) => ui.activate("task-filters-1450", event)}
                      >
                        <button
                          className={ui.className("task-filters-1451", "qb")}
                          data-rem={"TSK-1851"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1451"
                          onClick={(event) => ui.activate("task-filters-1451", event)}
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
                            data-native-key="task-filters-1452"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1453"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1454", "tt")}
                          data-native-key="task-filters-1454"
                        >
                          {ui.text("task-filters-1455", "Annapurna Rice Mills – burner trial report")}
                        </div>
                        <div
                          className={ui.className("task-filters-1456", "mod")}
                          data-native-key="task-filters-1456"
                        >
                          {ui.text("task-filters-1457", "Modified: 01 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1458", "mt")}
                          data-native-key="task-filters-1458"
                        >
                          <span
                            className={ui.className("task-filters-1459", "pr Urgent")}
                            data-native-key="task-filters-1459"
                          >
                            {ui.text("task-filters-1460", "Urgent")}
                          </span>
                          <span
                            className={ui.className("task-filters-1461", "age")}
                            title={"Created 10 Nov 2026"}
                            data-native-key="task-filters-1461"
                          >
                            {ui.text("task-filters-1462", "23 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1463", "ft")}
                          data-native-key="task-filters-1463"
                        >
                          <span
                            className={ui.className("task-filters-1464", "due over")}
                            data-native-key="task-filters-1464"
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
                              data-native-key="task-filters-1465"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1466"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1467"></path>
                            </svg>
                            {ui.text("task-filters-1468", "02 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1469", "sp")}
                            data-native-key="task-filters-1469"
                          ></span>
                          <span
                            className={ui.className("task-filters-1470", "icc")}
                            title={"Comments"}
                            data-native-key="task-filters-1470"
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
                              data-native-key="task-filters-1471"
                            >
                              <path
                                d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                                data-native-key="task-filters-1472"
                              ></path>
                            </svg>
                            {ui.text("task-filters-1473", "3")}
                          </span>
                          <span
                            className={ui.className("task-filters-1474", "icc bl")}
                            title={"Reminders sent"}
                            data-native-key="task-filters-1474"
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
                              data-native-key="task-filters-1475"
                            >
                              <path
                                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                data-native-key="task-filters-1476"
                              ></path>
                            </svg>
                            {ui.text("task-filters-1477", "1")}
                          </span>
                          <span
                            className={ui.className("task-filters-1478", "avs")}
                            title={"Anil"}
                            data-native-key="task-filters-1478"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1479"
                            >
                              <span
                                className={ui.className("task-filters-1480", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1480"
                              >
                                {ui.text("task-filters-1481", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1482") && (
                      <div
                        className={ui.className("task-filters-1482", "tc")}
                        data-t={"TSK-1887"}
                        data-native-key="task-filters-1482"
                        onClick={(event) => ui.activate("task-filters-1482", event)}
                      >
                        <button
                          className={ui.className("task-filters-1483", "qb")}
                          data-rem={"TSK-1887"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1483"
                          onClick={(event) => ui.activate("task-filters-1483", event)}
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
                            data-native-key="task-filters-1484"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1485"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1486", "tt")}
                          data-native-key="task-filters-1486"
                        >
                          {ui.text(
                            "task-filters-1487",
                            "Sri Venkateswara Industries – share site photos with design",
                          )}
                        </div>
                        <div
                          className={ui.className("task-filters-1488", "mod")}
                          data-native-key="task-filters-1488"
                        >
                          {ui.text("task-filters-1489", "Modified: 03 Dec 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1490", "mt")}
                          data-native-key="task-filters-1490"
                        >
                          <span
                            className={ui.className("task-filters-1491", "pr Low")}
                            data-native-key="task-filters-1491"
                          >
                            {ui.text("task-filters-1492", "Low")}
                          </span>
                          <span
                            className={ui.className("task-filters-1493", "age")}
                            title={"Created 03 Dec 2026"}
                            data-native-key="task-filters-1493"
                          >
                            {ui.text("task-filters-1494", "0 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1495", "ft")}
                          data-native-key="task-filters-1495"
                        >
                          <span
                            className={ui.className("task-filters-1496", "due")}
                            data-native-key="task-filters-1496"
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
                              data-native-key="task-filters-1497"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1498"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1499"></path>
                            </svg>
                            {ui.text("task-filters-1500", "04 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1501", "sp")}
                            data-native-key="task-filters-1501"
                          ></span>
                          <span
                            className={ui.className("task-filters-1502", "avs")}
                            title={"Anil"}
                            data-native-key="task-filters-1502"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1503"
                            >
                              <span
                                className={ui.className("task-filters-1504", "avt")}
                                title={"Anil"}
                                style={{
                                  background: "#C2410C",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1504"
                              >
                                {ui.text("task-filters-1505", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1506") && (
                      <div
                        className={ui.className("task-filters-1506", "tc")}
                        data-t={"TSK-1702"}
                        data-native-key="task-filters-1506"
                        onClick={(event) => ui.activate("task-filters-1506", event)}
                      >
                        <button
                          className={ui.className("task-filters-1507", "qb")}
                          data-rem={"TSK-1702"}
                          title={"Send reminder"}
                          type={"button"}
                          data-native-key="task-filters-1507"
                          onClick={(event) => ui.activate("task-filters-1507", event)}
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
                            data-native-key="task-filters-1508"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="task-filters-1509"
                            ></path>
                          </svg>
                        </button>
                        <div
                          className={ui.className("task-filters-1510", "tt")}
                          data-native-key="task-filters-1510"
                        >
                          {ui.text("task-filters-1511", "Krupa Tiffin Centre – manifold installation")}
                        </div>
                        <div
                          className={ui.className("task-filters-1512", "mod")}
                          data-native-key="task-filters-1512"
                        >
                          {ui.text("task-filters-1513", "Modified: 27 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1514", "mt")}
                          data-native-key="task-filters-1514"
                        >
                          <span
                            className={ui.className("task-filters-1515", "pr High")}
                            data-native-key="task-filters-1515"
                          >
                            {ui.text("task-filters-1516", "High")}
                          </span>
                          <span
                            className={ui.className("task-filters-1517", "age old")}
                            title={"Created 27 Jun 2026"}
                            data-native-key="task-filters-1517"
                          >
                            {ui.text("task-filters-1518", "159 d old")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1519", "ft")}
                          data-native-key="task-filters-1519"
                        >
                          <span
                            className={ui.className("task-filters-1520", "due")}
                            data-native-key="task-filters-1520"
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
                              data-native-key="task-filters-1521"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1522"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1523"></path>
                            </svg>
                            {ui.text("task-filters-1524", "08 Dec 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1525", "sp")}
                            data-native-key="task-filters-1525"
                          ></span>
                          <span
                            className={ui.className("task-filters-1526", "avs")}
                            title={"Naveen Kumar S"}
                            data-native-key="task-filters-1526"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1527"
                            >
                              <span
                                className={ui.className("task-filters-1528", "avt")}
                                title={"Naveen Kumar S"}
                                style={{
                                  background: "#6B5BD6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1528"
                              >
                                {ui.text("task-filters-1529", "NK")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                  </>,
                )}
              </div>
              <div className={ui.className("task-filters-1530", "colm")} data-native-key="task-filters-1530">
                {ui.boardColumn(
                  "task-filters-1530",
                  "Done5",
                  <>
                    <h4
                      data-native-key="task-filters-1531"
                      onClick={(event) => ui.fold("task-filters-1531", event)}
                    >
                      <i style={{ background: "#2E7D4F" }} data-native-key="task-filters-1532"></i>
                      {ui.text("task-filters-1533", "Done")}
                      <small data-native-key="task-filters-1534">{ui.text("task-filters-1535", "5")}</small>
                    </h4>
                    {ui.visible("task-filters-1536") && (
                      <div
                        className={ui.className("task-filters-1536", "tc")}
                        data-t={"TSK-1571"}
                        data-native-key="task-filters-1536"
                        onClick={(event) => ui.activate("task-filters-1536", event)}
                      >
                        <div
                          className={ui.className("task-filters-1537", "tt strike")}
                          data-native-key="task-filters-1537"
                        >
                          {ui.text("task-filters-1538", "Nilachal Bakery")}
                        </div>
                        <div
                          className={ui.className("task-filters-1539", "mod")}
                          data-native-key="task-filters-1539"
                        >
                          {ui.text("task-filters-1540", "Modified: 16 Oct 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1541", "mt")}
                          data-native-key="task-filters-1541"
                        >
                          <span
                            className={ui.className("task-filters-1542", "pr Low")}
                            data-native-key="task-filters-1542"
                          >
                            {ui.text("task-filters-1543", "Low")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1544", "ft")}
                          data-native-key="task-filters-1544"
                        >
                          <span
                            className={ui.className("task-filters-1545", "due")}
                            data-native-key="task-filters-1545"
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
                              data-native-key="task-filters-1546"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1547"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1548"></path>
                            </svg>
                            {ui.text("task-filters-1549", "05 May 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1550", "sp")}
                            data-native-key="task-filters-1550"
                          ></span>
                          <span
                            className={ui.className("task-filters-1551", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-1551"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1552"
                            >
                              <span
                                className={ui.className("task-filters-1553", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1553"
                              >
                                {ui.text("task-filters-1554", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1555") && (
                      <div
                        className={ui.className("task-filters-1555", "tc")}
                        data-t={"TSK-1580"}
                        data-native-key="task-filters-1555"
                        onClick={(event) => ui.activate("task-filters-1555", event)}
                      >
                        <div
                          className={ui.className("task-filters-1556", "tt strike")}
                          data-native-key="task-filters-1556"
                        >
                          {ui.text("task-filters-1557", "Sheela Foam Limited")}
                        </div>
                        <div
                          className={ui.className("task-filters-1558", "mod")}
                          data-native-key="task-filters-1558"
                        >
                          {ui.text("task-filters-1559", "Modified: 16 Oct 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1560", "mt")}
                          data-native-key="task-filters-1560"
                        >
                          <span
                            className={ui.className("task-filters-1561", "pr Medium")}
                            data-native-key="task-filters-1561"
                          >
                            {ui.text("task-filters-1562", "Medium")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1563", "ft")}
                          data-native-key="task-filters-1563"
                        >
                          <span
                            className={ui.className("task-filters-1564", "due")}
                            data-native-key="task-filters-1564"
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
                              data-native-key="task-filters-1565"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1566"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1567"></path>
                            </svg>
                            {ui.text("task-filters-1568", "14 May 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1569", "sp")}
                            data-native-key="task-filters-1569"
                          ></span>
                          <span
                            className={ui.className("task-filters-1570", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-1570"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1571"
                            >
                              <span
                                className={ui.className("task-filters-1572", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1572"
                              >
                                {ui.text("task-filters-1573", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1574") && (
                      <div
                        className={ui.className("task-filters-1574", "tc")}
                        data-t={"TSK-1640"}
                        data-native-key="task-filters-1574"
                        onClick={(event) => ui.activate("task-filters-1574", event)}
                      >
                        <div
                          className={ui.className("task-filters-1575", "tt strike")}
                          data-native-key="task-filters-1575"
                        >
                          {ui.text("task-filters-1576", "Call SAPL Industries on 25 June")}
                        </div>
                        <div
                          className={ui.className("task-filters-1577", "mod")}
                          data-native-key="task-filters-1577"
                        >
                          {ui.text("task-filters-1578", "Modified: 16 Oct 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1579", "mt")}
                          data-native-key="task-filters-1579"
                        >
                          <span
                            className={ui.className("task-filters-1580", "pr Medium")}
                            data-native-key="task-filters-1580"
                          >
                            {ui.text("task-filters-1581", "Medium")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1582", "ft")}
                          data-native-key="task-filters-1582"
                        >
                          <span
                            className={ui.className("task-filters-1583", "due")}
                            data-native-key="task-filters-1583"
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
                              data-native-key="task-filters-1584"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1585"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1586"></path>
                            </svg>
                            {ui.text("task-filters-1587", "25 Jun 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1588", "sp")}
                            data-native-key="task-filters-1588"
                          ></span>
                          <span
                            className={ui.className("task-filters-1589", "avs")}
                            title={"Dhiraj"}
                            data-native-key="task-filters-1589"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1590"
                            >
                              <span
                                className={ui.className("task-filters-1591", "avt")}
                                title={"Dhiraj"}
                                style={{
                                  background: "#E0574F",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1591"
                              >
                                {ui.text("task-filters-1592", "D")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1593") && (
                      <div
                        className={ui.className("task-filters-1593", "tc")}
                        data-t={"TSK-1755"}
                        data-native-key="task-filters-1593"
                        onClick={(event) => ui.activate("task-filters-1593", event)}
                      >
                        <div
                          className={ui.className("task-filters-1594", "tt strike")}
                          data-native-key="task-filters-1594"
                        >
                          {ui.text("task-filters-1595", "Karachi Bakery")}
                        </div>
                        <div
                          className={ui.className("task-filters-1596", "mod")}
                          data-native-key="task-filters-1596"
                        >
                          {ui.text("task-filters-1597", "Modified: 24 Sep 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1598", "mt")}
                          data-native-key="task-filters-1598"
                        >
                          <span
                            className={ui.className("task-filters-1599", "pr Low")}
                            data-native-key="task-filters-1599"
                          >
                            {ui.text("task-filters-1600", "Low")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1601", "ft")}
                          data-native-key="task-filters-1601"
                        >
                          <span
                            className={ui.className("task-filters-1602", "due")}
                            data-native-key="task-filters-1602"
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
                              data-native-key="task-filters-1603"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1604"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1605"></path>
                            </svg>
                            {ui.text("task-filters-1606", "01 Sep 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1607", "sp")}
                            data-native-key="task-filters-1607"
                          ></span>
                          <span
                            className={ui.className("task-filters-1608", "avs")}
                            title={"Sneha Verma"}
                            data-native-key="task-filters-1608"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1609"
                            >
                              <span
                                className={ui.className("task-filters-1610", "avt")}
                                title={"Sneha Verma"}
                                style={{
                                  background: "#3B82F6",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1610"
                              >
                                {ui.text("task-filters-1611", "SV")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                    {ui.visible("task-filters-1612") && (
                      <div
                        className={ui.className("task-filters-1612", "tc")}
                        data-t={"TSK-1849"}
                        data-native-key="task-filters-1612"
                        onClick={(event) => ui.activate("task-filters-1612", event)}
                      >
                        <div
                          className={ui.className("task-filters-1613", "tt strike")}
                          data-native-key="task-filters-1613"
                        >
                          {ui.text("task-filters-1614", "Venus Polymers – energy audit data")}
                        </div>
                        <div
                          className={ui.className("task-filters-1615", "mod")}
                          data-native-key="task-filters-1615"
                        >
                          {ui.text("task-filters-1616", "Modified: 30 Nov 2026")}
                        </div>
                        <div
                          className={ui.className("task-filters-1617", "mt")}
                          data-native-key="task-filters-1617"
                        >
                          <span
                            className={ui.className("task-filters-1618", "pr High")}
                            data-native-key="task-filters-1618"
                          >
                            {ui.text("task-filters-1619", "High")}
                          </span>
                        </div>
                        <div
                          className={ui.className("task-filters-1620", "ft")}
                          data-native-key="task-filters-1620"
                        >
                          <span
                            className={ui.className("task-filters-1621", "due")}
                            data-native-key="task-filters-1621"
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
                              data-native-key="task-filters-1622"
                            >
                              <rect
                                x={"4"}
                                y={"5"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="task-filters-1623"
                              ></rect>
                              <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="task-filters-1624"></path>
                            </svg>
                            {ui.text("task-filters-1625", "30 Nov 2026")}
                          </span>
                          <span
                            className={ui.className("task-filters-1626", "sp")}
                            data-native-key="task-filters-1626"
                          ></span>
                          <span
                            className={ui.className("task-filters-1627", "avs")}
                            title={"Akshay"}
                            data-native-key="task-filters-1627"
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                marginLeft: "0px",
                                borderRadius: "50%",
                                boxShadow: "0 0 0 2px #fff",
                              }}
                              data-native-key="task-filters-1628"
                            >
                              <span
                                className={ui.className("task-filters-1629", "avt")}
                                title={"Akshay"}
                                style={{
                                  background: "#A855F7",
                                  width: "22px",
                                  height: "22px",
                                  fontSize: "8px",
                                }}
                                data-native-key="task-filters-1629"
                              >
                                {ui.text("task-filters-1630", "A")}
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                    )}
                  </>,
                )}
              </div>
            </div>
            )}
          </div>
        </div>
  );
}
