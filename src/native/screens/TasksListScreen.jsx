// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksListScreen({ ui, shell = false }) {
  if (shell) return <TasksListContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="tasks-list">
      <aside className={ui.className("tasks-list-1", "side")} data-native-key="tasks-list-1">
        {ui.text("tasks-list-2", "\n  ")}
        <div className={ui.className("tasks-list-3", "brand")} data-native-key="tasks-list-3">
          <img
            className={ui.className("tasks-list-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="tasks-list-4"
          />
        </div>
        {ui.text("tasks-list-5", "\n  ")}
        <nav
          className={ui.className("tasks-list-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="tasks-list-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="tasks-list-7"
            onClick={(event) => ui.activate("tasks-list-7", event)}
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
              data-native-key="tasks-list-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-list-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="tasks-list-10"></path>
            </svg>
            {ui.text("tasks-list-11", "Today")}
            <span className={ui.className("tasks-list-12", "nw")} data-native-key="tasks-list-12">
              {ui.text("tasks-list-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="tasks-list-14"
            onClick={(event) => ui.activate("tasks-list-14", event)}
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
              data-native-key="tasks-list-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-list-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-list-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-list-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-list-19"></rect>
            </svg>
            {ui.text("tasks-list-20", "Dashboard")}
            <span className={ui.className("tasks-list-21", "nw")} data-native-key="tasks-list-21">
              {ui.text("tasks-list-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            className={ui.className("tasks-list-23", "on")}
            aria-current={"page"}
            title={"Opens the Tasks tab"}
            data-native-key="tasks-list-23"
            onClick={(event) => ui.activate("tasks-list-23", event)}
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
              data-native-key="tasks-list-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="tasks-list-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="tasks-list-26"></path>
            </svg>
            {ui.text("tasks-list-27", "Tasks")}
            <span
              className={ui.className("tasks-list-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="tasks-list-28"
              onClick={(event) => ui.activate("tasks-list-28", event)}
            >
              {ui.text("tasks-list-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="tasks-list-30"
            onClick={(event) => ui.activate("tasks-list-30", event)}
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
              data-native-key="tasks-list-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-list-32"></path>
            </svg>
            {ui.text("tasks-list-33", "Leads")}
            <span
              className={ui.className("tasks-list-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="tasks-list-34"
              onClick={(event) => ui.activate("tasks-list-34", event)}
            >
              {ui.text("tasks-list-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="tasks-list-36"
            onClick={(event) => ui.activate("tasks-list-36", event)}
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
              data-native-key="tasks-list-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-list-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-list-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-list-40"></circle>
            </svg>
            {ui.text("tasks-list-41", "Vendors")}
            <span
              className={ui.className("tasks-list-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="tasks-list-42"
              onClick={(event) => ui.activate("tasks-list-42", event)}
            >
              {ui.text("tasks-list-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="tasks-list-44"
            onClick={(event) => ui.activate("tasks-list-44", event)}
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
              data-native-key="tasks-list-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-list-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-list-47"></path>
            </svg>
            {ui.text("tasks-list-48", "Inventory")}
            <span className={ui.className("tasks-list-49", "nw")} data-native-key="tasks-list-49">
              {ui.text("tasks-list-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="tasks-list-51"
            onClick={(event) => ui.activate("tasks-list-51", event)}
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
              data-native-key="tasks-list-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-list-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-list-54"></path>
            </svg>
            {ui.text("tasks-list-55", "People")}
            <span className={ui.className("tasks-list-56", "nw")} data-native-key="tasks-list-56">
              {ui.text("tasks-list-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="tasks-list-58"
            onClick={(event) => ui.activate("tasks-list-58", event)}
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
              data-native-key="tasks-list-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="tasks-list-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-list-61"></path>
            </svg>
            {ui.text("tasks-list-62", "Leave")}
            <span className={ui.className("tasks-list-63", "nw")} data-native-key="tasks-list-63">
              {ui.text("tasks-list-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="tasks-list-65"
            onClick={(event) => ui.activate("tasks-list-65", event)}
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
              data-native-key="tasks-list-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-list-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="tasks-list-68"
              ></path>
            </svg>
            {ui.text("tasks-list-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="tasks-list-70"
            onClick={(event) => ui.activate("tasks-list-70", event)}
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
              data-native-key="tasks-list-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="tasks-list-72"
              ></path>
            </svg>
            {ui.text("tasks-list-73", "Announcements")}
            <span className={ui.className("tasks-list-74", "nw")} data-native-key="tasks-list-74">
              {ui.text("tasks-list-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="tasks-list-76"
            onClick={(event) => ui.activate("tasks-list-76", event)}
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
              data-native-key="tasks-list-77"
            >
              <path d={"M3 3v18h18"} data-native-key="tasks-list-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-list-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-list-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-list-81"></rect>
            </svg>
            {ui.text("tasks-list-82", "Reports")}
          </a>
          <h6 data-native-key="tasks-list-83">{ui.text("tasks-list-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="tasks-list-85"
            onClick={(event) => ui.activate("tasks-list-85", event)}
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
              data-native-key="tasks-list-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="tasks-list-87"
              ></path>
            </svg>
            {ui.text("tasks-list-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="tasks-list-89"
            onClick={(event) => ui.activate("tasks-list-89", event)}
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
              data-native-key="tasks-list-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-list-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="tasks-list-92"
              ></path>
            </svg>
            {ui.text("tasks-list-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="tasks-list-94"
            onClick={(event) => ui.activate("tasks-list-94", event)}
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
              data-native-key="tasks-list-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-list-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="tasks-list-97"></path>
            </svg>
            {ui.text("tasks-list-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="tasks-list-99"
            onClick={(event) => ui.activate("tasks-list-99", event)}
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
              data-native-key="tasks-list-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="tasks-list-101"
              ></path>
            </svg>
            {ui.text("tasks-list-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="tasks-list-103"
            onClick={(event) => ui.activate("tasks-list-103", event)}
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
              data-native-key="tasks-list-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-list-105"></path>
            </svg>
            {ui.text("tasks-list-106", "System activity")}
            <span className={ui.className("tasks-list-107", "nw")} data-native-key="tasks-list-107">
              {ui.text("tasks-list-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="tasks-list-109"
            onClick={(event) => ui.activate("tasks-list-109", event)}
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
              data-native-key="tasks-list-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-list-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-list-112"></path>
            </svg>
            {ui.text("tasks-list-113", "Reporting timings")}
            <span className={ui.className("tasks-list-114", "nw")} data-native-key="tasks-list-114">
              {ui.text("tasks-list-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="tasks-list-116"
            onClick={(event) => ui.activate("tasks-list-116", event)}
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
              data-native-key="tasks-list-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-list-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="tasks-list-119"
              ></path>
            </svg>
            {ui.text("tasks-list-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="tasks-list-121"
            onClick={(event) => ui.activate("tasks-list-121", event)}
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
              data-native-key="tasks-list-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="tasks-list-123"
              ></path>
            </svg>
            {ui.text("tasks-list-124", "Trash")}
            <span className={ui.className("tasks-list-125", "nw")} data-native-key="tasks-list-125">
              {ui.text("tasks-list-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("tasks-list-127", "\n  ")}
        <div
          className={ui.className("tasks-list-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="tasks-list-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("tasks-list-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="tasks-list-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="tasks-list-131">
            <div className={ui.className("tasks-list-132", "ws-name")} data-native-key="tasks-list-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("tasks-list-134", "ws-meta")} data-native-key="tasks-list-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("tasks-list-136", "\n")}
      </aside>
      {ui.text("tasks-list-137", "\n")}
      <div className={ui.className("tasks-list-138", "main")} data-native-key="tasks-list-138">
        {ui.text("tasks-list-139", "\n  ")}
        <header className={ui.className("tasks-list-140", "top")} data-native-key="tasks-list-140">
          {ui.text("tasks-list-141", "\n    ")}
          <div
            className={ui.className("tasks-list-142", "crumb")}
            id={"crumb"}
            data-native-key="tasks-list-142"
          >
            {ui.text("tasks-list-143", "Workspace › ")}
            <b data-native-key="tasks-list-144">{ui.text("tasks-list-145", "Tasks")}</b>
          </div>
          {ui.text("tasks-list-146", "\n    ")}
          <div
            className={ui.className("tasks-list-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-list-147"
            onClick={(event) => ui.activate("tasks-list-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-list-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-list-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-list-150"></path>
            </svg>
            {ui.text("tasks-list-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-list-152", "\n    ")}
          {ui.text("tasks-list-153", "\n    ")}
          <div
            className={ui.className("tasks-list-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-list-154"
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
              data-native-key="tasks-list-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-list-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-list-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-list-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-list-159">
              <b data-native-key="tasks-list-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-list-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-list-164", "\n  ")}
        </header>
        {ui.text("tasks-list-165", "\n  ")}
        <TasksListContent ui={ui} />
        {ui.text("tasks-list-2160", "\n")}
      </div>
      {ui.text("tasks-list-2161", "\n")}
      <div
        className={ui.className("tasks-list-2162", "toast")}
        id={"toast"}
        data-native-key="tasks-list-2162"
      ></div>
      {ui.text("tasks-list-2163", "\n\n\n\n")}
    </div>
  );
}
function TasksListContent({ ui }) {
  return (
        <div className={ui.className("tasks-list-166", "wrap")} id={"view"} data-native-key="tasks-list-166">
          <button
            className={ui.className("tasks-list-167", "back")}
            id={"tback"}
            type={"button"}
            data-native-key="tasks-list-167"
            onClick={(event) => ui.activate("tasks-list-167", event)}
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
              data-native-key="tasks-list-168"
            >
              <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-list-169"></path>
            </svg>
            {ui.text("tasks-list-170", " Back to Today")}
          </button>
          <div className={ui.className("tasks-list-171", "vt")} data-native-key="tasks-list-171">
            <button
              data-v={"board"}
              type={"button"}
              data-native-key="tasks-list-172"
              onClick={(event) => ui.activate("tasks-list-172", event)}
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
                data-native-key="tasks-list-173"
              >
                <rect
                  x={"3"}
                  y={"4"}
                  width={"5"}
                  height={"16"}
                  rx={"1"}
                  data-native-key="tasks-list-174"
                ></rect>
                <rect
                  x={"10"}
                  y={"4"}
                  width={"5"}
                  height={"11"}
                  rx={"1"}
                  data-native-key="tasks-list-175"
                ></rect>
                <rect
                  x={"17"}
                  y={"4"}
                  width={"4"}
                  height={"7"}
                  rx={"1"}
                  data-native-key="tasks-list-176"
                ></rect>
              </svg>
              {ui.text("tasks-list-177", "Board")}
            </button>
            <button
              data-v={"list"}
              className={ui.className("tasks-list-178", "on")}
              type={"button"}
              data-native-key="tasks-list-178"
              onClick={(event) => ui.activate("tasks-list-178", event)}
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
                data-native-key="tasks-list-179"
              >
                <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="tasks-list-180"></path>
              </svg>
              {ui.text("tasks-list-181", "List")}
            </button>
            <button
              data-v={"cal"}
              type={"button"}
              data-native-key="tasks-list-182"
              onClick={(event) => ui.activate("tasks-list-182", event)}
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
                data-native-key="tasks-list-183"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="tasks-list-184"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-list-185"></path>
              </svg>
              {ui.text("tasks-list-186", "Calendar")}
            </button>
            <button
              data-v={"tl"}
              type={"button"}
              data-native-key="tasks-list-187"
              onClick={(event) => ui.activate("tasks-list-187", event)}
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
                data-native-key="tasks-list-188"
              >
                <path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="tasks-list-189"></path>
              </svg>
              {ui.text("tasks-list-190", "Timeline")}
            </button>
            <div className={ui.className("tasks-list-191", "r")} data-native-key="tasks-list-191">
              <button
                className={ui.className("tasks-list-192", "btn ghost")}
                id={"ttrash"}
                type={"button"}
                data-native-key="tasks-list-192"
                onClick={(event) => ui.activate("tasks-list-192", event)}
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
                  data-native-key="tasks-list-193"
                >
                  <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-list-194"></path>
                </svg>
                {ui.text("tasks-list-195", "Trash · 1")}
              </button>
              <button
                className={ui.className("tasks-list-196", "btn pri")}
                id={"tnew"}
                type={"button"}
                data-native-key="tasks-list-196"
                onClick={(event) => ui.activate("tasks-list-196", event)}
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
                  data-native-key="tasks-list-197"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="tasks-list-198"></path>
                </svg>
                {ui.text("tasks-list-199", "New task")}
              </button>
            </div>
          </div>
          <div className={ui.className("tasks-list-200", "fbar")} data-native-key="tasks-list-200">
            <div className={ui.className("tasks-list-201", "fl")} data-native-key="tasks-list-201">
              <label data-native-key="tasks-list-202">{ui.text("tasks-list-203", "Search")}</label>
              <label
                className={ui.className("tasks-list-204", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="tasks-list-204"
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
                  data-native-key="tasks-list-205"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-list-206"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="tasks-list-207"></path>
                </svg>
                <input
                  id={"tq"}
                  placeholder={"Task or customer"}
                  style={{ width: "150px" }}
                  data-native-key="tasks-list-208"
                  value={ui.value("tasks-list-208", "")}
                  onChange={(event) => ui.change("tasks-list-208", event.target.value, event)}
                />
              </label>
            </div>
            <div className={ui.className("tasks-list-209", "fl")} data-native-key="tasks-list-209">
              <label data-native-key="tasks-list-210">{ui.text("tasks-list-211", "Date")}</label>
              <div className={ui.className("tasks-list-212", "grp")} data-native-key="tasks-list-212">
                <select
                  className={ui.className("tasks-list-213", "sel")}
                  id={"tfield"}
                  data-native-key="tasks-list-213"
                  value={ui.value("tasks-list-213", "due")}
                  onChange={(event) => ui.change("tasks-list-213", event.target.value, event)}
                >
                  <option data-native-key="tasks-list-214">{ui.text("tasks-list-215", "Due date")}</option>
                  <option data-native-key="tasks-list-216">
                    {ui.text("tasks-list-217", "Created date")}
                  </option>
                  <option data-native-key="tasks-list-218">
                    {ui.text("tasks-list-219", "Last modified")}
                  </option>
                </select>
                <select
                  className={ui.className("tasks-list-220", "sel")}
                  id={"tdate"}
                  data-native-key="tasks-list-220"
                  value={ui.value("tasks-list-220", "any")}
                  onChange={(event) => ui.change("tasks-list-220", event.target.value, event)}
                >
                  <option data-native-key="tasks-list-221">{ui.text("tasks-list-222", "Any time")}</option>
                  <option data-native-key="tasks-list-223">{ui.text("tasks-list-224", "Overdue")}</option>
                  <option data-native-key="tasks-list-225">{ui.text("tasks-list-226", "Due today")}</option>
                  <option data-native-key="tasks-list-227">
                    {ui.text("tasks-list-228", "Due this week")}
                  </option>
                  <option data-native-key="tasks-list-229">{ui.text("tasks-list-230", "Next 7 days")}</option>
                  <option data-native-key="tasks-list-231">{ui.text("tasks-list-232", "This month")}</option>
                  <option data-native-key="tasks-list-233">
                    {ui.text("tasks-list-234", "Custom range")}
                  </option>
                </select>
              </div>
            </div>
            <div className={ui.className("tasks-list-235", "fl")} data-native-key="tasks-list-235">
              <label title={"Days since the task was created"} data-native-key="tasks-list-236">
                {ui.text("tasks-list-237", "Age · days open")}
              </label>
              <select
                className={ui.className("tasks-list-238", "sel")}
                id={"tage"}
                data-native-key="tasks-list-238"
                value={ui.value("tasks-list-238", "any")}
                onChange={(event) => ui.change("tasks-list-238", event.target.value, event)}
              >
                <option data-native-key="tasks-list-239">{ui.text("tasks-list-240", "Any age")}</option>
                <option data-native-key="tasks-list-241">{ui.text("tasks-list-242", "0 – 7 days")}</option>
                <option data-native-key="tasks-list-243">{ui.text("tasks-list-244", "8 – 15 days")}</option>
                <option data-native-key="tasks-list-245">{ui.text("tasks-list-246", "16 – 30 days")}</option>
                <option data-native-key="tasks-list-247">
                  {ui.text("tasks-list-248", "More than 30 days")}
                </option>
              </select>
            </div>
            <div className={ui.className("tasks-list-249", "fl")} data-native-key="tasks-list-249">
              <label data-native-key="tasks-list-250">{ui.text("tasks-list-251", "Member name")}</label>
              <div className={ui.className("tasks-list-252", "mdd")} data-native-key="tasks-list-252">
                <button
                  className={ui.className("tasks-list-253", "mbtn")}
                  id={"tmem"}
                  type={"button"}
                  data-native-key="tasks-list-253"
                  onClick={(event) => ui.activate("tasks-list-253", event)}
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
                    data-native-key="tasks-list-254"
                  >
                    <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="tasks-list-255"></circle>
                    <path
                      d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                      data-native-key="tasks-list-256"
                    ></path>
                  </svg>
                  {ui.text("tasks-list-257", "All members")}
                  <svg
                    width={"13"}
                    height={"13"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="tasks-list-258"
                  >
                    <path d={"m6 9 6 6 6-6"} data-native-key="tasks-list-259"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className={ui.className("tasks-list-260", "fl")} data-native-key="tasks-list-260">
              <label data-native-key="tasks-list-261">{ui.text("tasks-list-262", "Priority")}</label>
              <div className={ui.className("tasks-list-263", "grp")} data-native-key="tasks-list-263">
                <button
                  className={ui.className("tasks-list-264", "pc")}
                  data-pri={"Urgent"}
                  type={"button"}
                  data-native-key="tasks-list-264"
                  onClick={(event) => ui.activate("tasks-list-264", event)}
                >
                  <i style={{ background: "#B5472B" }} data-native-key="tasks-list-265"></i>
                  {ui.text("tasks-list-266", "Urgent")}
                </button>
                <button
                  className={ui.className("tasks-list-267", "pc")}
                  data-pri={"High"}
                  type={"button"}
                  data-native-key="tasks-list-267"
                  onClick={(event) => ui.activate("tasks-list-267", event)}
                >
                  <i style={{ background: "#C9A14A" }} data-native-key="tasks-list-268"></i>
                  {ui.text("tasks-list-269", "High")}
                </button>
                <button
                  className={ui.className("tasks-list-270", "pc")}
                  data-pri={"Medium"}
                  type={"button"}
                  data-native-key="tasks-list-270"
                  onClick={(event) => ui.activate("tasks-list-270", event)}
                >
                  <i style={{ background: "#2F5D8A" }} data-native-key="tasks-list-271"></i>
                  {ui.text("tasks-list-272", "Medium")}
                </button>
                <button
                  className={ui.className("tasks-list-273", "pc")}
                  data-pri={"Low"}
                  type={"button"}
                  data-native-key="tasks-list-273"
                  onClick={(event) => ui.activate("tasks-list-273", event)}
                >
                  <i style={{ background: "#9AA19C" }} data-native-key="tasks-list-274"></i>
                  {ui.text("tasks-list-275", "Low")}
                </button>
              </div>
            </div>
          </div>
          <div id={"tres"} data-native-key="tasks-list-276">
            <div className={ui.className("tasks-list-277", "afl")} data-native-key="tasks-list-277">
              <span data-native-key="tasks-list-278">
                {ui.text("tasks-list-279", "Showing ")}
                <b style={{ color: "var(--ink)" }} data-native-key="tasks-list-280">
                  {ui.text("tasks-list-281", "55")}
                </b>
                {ui.text("tasks-list-282", " of 55 tasks")}
              </span>
            </div>
            <div className={ui.className("tasks-list-283", "tw")} data-native-key="tasks-list-283">
              <table className={ui.className("tasks-list-284", "at")} data-native-key="tasks-list-284">
                <tbody data-native-key="tasks-list-285">
                  {ui.rows(
                    "tasks-list-285",
                    <>
                      <tr
                        data-native-key="tasks-list-286"
                        onClick={(event) => ui.activate("tasks-list-286", event)}
                      >
                        <th
                          style={{ width: "34px" }}
                          data-native-key="tasks-list-287"
                          onClick={(event) => ui.activate("tasks-list-287", event)}
                        >
                          <input
                            type={"checkbox"}
                            id={"selall"}
                            data-native-key="tasks-list-288"
                            checked={ui.checked("tasks-list-288", false)}
                            onChange={(event) => ui.change("tasks-list-288", event.target.checked, event)}
                          />
                        </th>
                        <th
                          data-native-key="tasks-list-289"
                          onClick={(event) => ui.activate("tasks-list-289", event)}
                        >
                          {ui.text("tasks-list-290", "Task")}
                        </th>
                        <th
                          className={ui.className("tasks-list-291", "s")}
                          data-s={"pri"}
                          data-native-key="tasks-list-291"
                          onClick={(event) => ui.activate("tasks-list-291", event)}
                        >
                          {ui.text("tasks-list-292", "Priority")}
                        </th>
                        <th
                          className={ui.className("tasks-list-293", "s")}
                          data-s={"a"}
                          data-native-key="tasks-list-293"
                          onClick={(event) => ui.activate("tasks-list-293", event)}
                        >
                          {ui.text("tasks-list-294", "Assignee")}
                        </th>
                        <th
                          className={ui.className("tasks-list-295", "s")}
                          data-s={"age"}
                          data-native-key="tasks-list-295"
                          onClick={(event) => ui.activate("tasks-list-295", event)}
                        >
                          {ui.text("tasks-list-296", "Age")}
                        </th>
                        <th
                          className={ui.className("tasks-list-297", "s")}
                          data-s={"due"}
                          data-native-key="tasks-list-297"
                          onClick={(event) => ui.activate("tasks-list-297", event)}
                        >
                          {ui.text("tasks-list-298", "Due ↑")}
                        </th>
                        <th
                          data-native-key="tasks-list-299"
                          onClick={(event) => ui.activate("tasks-list-299", event)}
                        >
                          {ui.text("tasks-list-300", "Status")}
                        </th>
                        <th
                          title={"Comments"}
                          data-native-key="tasks-list-301"
                          onClick={(event) => ui.activate("tasks-list-301", event)}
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
                            data-native-key="tasks-list-302"
                          >
                            <path
                              d={"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"}
                              data-native-key="tasks-list-303"
                            ></path>
                          </svg>
                        </th>
                        <th
                          title={"Reminders"}
                          data-native-key="tasks-list-304"
                          onClick={(event) => ui.activate("tasks-list-304", event)}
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
                            data-native-key="tasks-list-305"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="tasks-list-306"
                            ></path>
                          </svg>
                        </th>
                        <th
                          data-native-key="tasks-list-307"
                          onClick={(event) => ui.activate("tasks-list-307", event)}
                        ></th>
                      </tr>
                      {ui.visible("tasks-list-308") && (
                        <tr
                          className={ui.className("tasks-list-308", "rw")}
                          data-t={"TSK-1902"}
                          data-native-key="tasks-list-308"
                          onClick={(event) => ui.activate("tasks-list-308", event)}
                        >
                          <td data-native-key="tasks-list-309">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-310", "rs")}
                              data-native-key="tasks-list-310"
                              checked={ui.checked("tasks-list-310", false)}
                              onChange={(event) => ui.change("tasks-list-310", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-311">
                            <b data-native-key="tasks-list-312">
                              {ui.text(
                                "tasks-list-313",
                                "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial",
                              )}
                            </b>
                            <small data-native-key="tasks-list-314">
                              {ui.text("tasks-list-315", "TSK-1902 · Dwarka Tiffins")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-316">
                            <span
                              className={ui.className("tasks-list-317", "pr High")}
                              data-native-key="tasks-list-317"
                            >
                              {ui.text("tasks-list-318", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-319">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-320"
                            >
                              <span
                                className={ui.className("tasks-list-321", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-321"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-322"
                                >
                                  <span
                                    className={ui.className("tasks-list-323", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-323"
                                  >
                                    {ui.text("tasks-list-324", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-325">
                                {ui.text("tasks-list-326", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-327">
                            <span
                              className={ui.className("tasks-list-328", "age old")}
                              data-native-key="tasks-list-328"
                            >
                              {ui.text("tasks-list-329", "48 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-330">
                            <span
                              className={ui.className("tasks-list-331", "due over")}
                              data-native-key="tasks-list-331"
                            >
                              {ui.text("tasks-list-332", "28 Nov 2026 · 5 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-333">{ui.text("tasks-list-334", "To-Do")}</td>
                          <td data-native-key="tasks-list-335">{ui.text("tasks-list-336", "1")}</td>
                          <td data-native-key="tasks-list-337">{ui.text("tasks-list-338", "1")}</td>
                          <td data-native-key="tasks-list-339">
                            <button
                              className={ui.className("tasks-list-340", "btn sm")}
                              data-rem={"TSK-1902"}
                              type={"button"}
                              data-native-key="tasks-list-340"
                              onClick={(event) => ui.activate("tasks-list-340", event)}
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
                                data-native-key="tasks-list-341"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-342"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-343", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-344") && (
                        <tr
                          className={ui.className("tasks-list-344", "rw")}
                          data-t={"TSK-1905"}
                          data-native-key="tasks-list-344"
                          onClick={(event) => ui.activate("tasks-list-344", event)}
                        >
                          <td data-native-key="tasks-list-345">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-346", "rs")}
                              data-native-key="tasks-list-346"
                              checked={ui.checked("tasks-list-346", false)}
                              onChange={(event) => ui.change("tasks-list-346", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-347">
                            <b data-native-key="tasks-list-348">
                              {ui.text("tasks-list-349", "Follow up · Hyderabad Forgings")}
                            </b>
                            <small data-native-key="tasks-list-350">
                              {ui.text("tasks-list-351", "TSK-1905 · Hyderabad Forgings")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-352">
                            <span
                              className={ui.className("tasks-list-353", "pr Medium")}
                              data-native-key="tasks-list-353"
                            >
                              {ui.text("tasks-list-354", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-355">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-356"
                            >
                              <span
                                className={ui.className("tasks-list-357", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-357"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-358"
                                >
                                  <span
                                    className={ui.className("tasks-list-359", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-359"
                                  >
                                    {ui.text("tasks-list-360", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-361">
                                {ui.text("tasks-list-362", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-363">
                            <span
                              className={ui.className("tasks-list-364", "age")}
                              data-native-key="tasks-list-364"
                            >
                              {ui.text("tasks-list-365", "8 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-366">
                            <span
                              className={ui.className("tasks-list-367", "due over")}
                              data-native-key="tasks-list-367"
                            >
                              {ui.text("tasks-list-368", "29 Nov 2026 · 4 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-369">{ui.text("tasks-list-370", "To-Do")}</td>
                          <td data-native-key="tasks-list-371"></td>
                          <td data-native-key="tasks-list-372"></td>
                          <td data-native-key="tasks-list-373">
                            <button
                              className={ui.className("tasks-list-374", "btn sm")}
                              data-rem={"TSK-1905"}
                              type={"button"}
                              data-native-key="tasks-list-374"
                              onClick={(event) => ui.activate("tasks-list-374", event)}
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
                                data-native-key="tasks-list-375"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-376"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-377", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-378") && (
                        <tr
                          className={ui.className("tasks-list-378", "rw")}
                          data-t={"TSK-1899"}
                          data-native-key="tasks-list-378"
                          onClick={(event) => ui.activate("tasks-list-378", event)}
                        >
                          <td data-native-key="tasks-list-379">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-380", "rs")}
                              data-native-key="tasks-list-380"
                              checked={ui.checked("tasks-list-380", false)}
                              onChange={(event) => ui.change("tasks-list-380", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-381">
                            <b data-native-key="tasks-list-382">
                              {ui.text("tasks-list-383", "Sri Balaji Family Dhaba – first cylinder delivery")}
                            </b>
                            <small data-native-key="tasks-list-384">
                              {ui.text("tasks-list-385", "TSK-1899 · Sri Balaji Family Dhaba")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-386">
                            <span
                              className={ui.className("tasks-list-387", "pr Medium")}
                              data-native-key="tasks-list-387"
                            >
                              {ui.text("tasks-list-388", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-389">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-390"
                            >
                              <span
                                className={ui.className("tasks-list-391", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-391"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-392"
                                >
                                  <span
                                    className={ui.className("tasks-list-393", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-393"
                                  >
                                    {ui.text("tasks-list-394", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-395">
                                {ui.text("tasks-list-396", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-397">
                            <span
                              className={ui.className("tasks-list-398", "age old")}
                              data-native-key="tasks-list-398"
                            >
                              {ui.text("tasks-list-399", "49 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-400">
                            <span
                              className={ui.className("tasks-list-401", "due over")}
                              data-native-key="tasks-list-401"
                            >
                              {ui.text("tasks-list-402", "01 Dec 2026 · 2 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-403">{ui.text("tasks-list-404", "To-Do")}</td>
                          <td data-native-key="tasks-list-405"></td>
                          <td data-native-key="tasks-list-406"></td>
                          <td data-native-key="tasks-list-407">
                            <button
                              className={ui.className("tasks-list-408", "btn sm")}
                              data-rem={"TSK-1899"}
                              type={"button"}
                              data-native-key="tasks-list-408"
                              onClick={(event) => ui.activate("tasks-list-408", event)}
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
                                data-native-key="tasks-list-409"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-410"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-411", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-412") && (
                        <tr
                          className={ui.className("tasks-list-412", "rw")}
                          data-t={"TSK-1906"}
                          data-native-key="tasks-list-412"
                          onClick={(event) => ui.activate("tasks-list-412", event)}
                        >
                          <td data-native-key="tasks-list-413">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-414", "rs")}
                              data-native-key="tasks-list-414"
                              checked={ui.checked("tasks-list-414", false)}
                              onChange={(event) => ui.change("tasks-list-414", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-415">
                            <b data-native-key="tasks-list-416">
                              {ui.text("tasks-list-417", "Follow up · Bharat Polymers")}
                            </b>
                            <small data-native-key="tasks-list-418">
                              {ui.text("tasks-list-419", "TSK-1906 · Bharat Polymers")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-420">
                            <span
                              className={ui.className("tasks-list-421", "pr Medium")}
                              data-native-key="tasks-list-421"
                            >
                              {ui.text("tasks-list-422", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-423">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-424"
                            >
                              <span
                                className={ui.className("tasks-list-425", "avs")}
                                title={"Ravi Kumar"}
                                data-native-key="tasks-list-425"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-426"
                                >
                                  <span
                                    className={ui.className("tasks-list-427", "avt")}
                                    title={"Ravi Kumar"}
                                    style={{
                                      background: "#0F766E",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-427"
                                  >
                                    {ui.text("tasks-list-428", "RK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-429">
                                {ui.text("tasks-list-430", "Ravi Kumar")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-431">
                            <span
                              className={ui.className("tasks-list-432", "age")}
                              data-native-key="tasks-list-432"
                            >
                              {ui.text("tasks-list-433", "5 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-434">
                            <span
                              className={ui.className("tasks-list-435", "due over")}
                              data-native-key="tasks-list-435"
                            >
                              {ui.text("tasks-list-436", "01 Dec 2026 · 2 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-437">{ui.text("tasks-list-438", "To-Do")}</td>
                          <td data-native-key="tasks-list-439"></td>
                          <td data-native-key="tasks-list-440"></td>
                          <td data-native-key="tasks-list-441">
                            <button
                              className={ui.className("tasks-list-442", "btn sm")}
                              data-rem={"TSK-1906"}
                              type={"button"}
                              data-native-key="tasks-list-442"
                              onClick={(event) => ui.activate("tasks-list-442", event)}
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
                                data-native-key="tasks-list-443"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-444"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-445", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-446") && (
                        <tr
                          className={ui.className("tasks-list-446", "rw")}
                          data-t={"TSK-1907"}
                          data-native-key="tasks-list-446"
                          onClick={(event) => ui.activate("tasks-list-446", event)}
                        >
                          <td data-native-key="tasks-list-447">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-448", "rs")}
                              data-native-key="tasks-list-448"
                              checked={ui.checked("tasks-list-448", false)}
                              onChange={(event) => ui.change("tasks-list-448", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-449">
                            <b data-native-key="tasks-list-450">
                              {ui.text("tasks-list-451", "Follow up · Cuttack Agro Oils Ltd")}
                            </b>
                            <small data-native-key="tasks-list-452">
                              {ui.text("tasks-list-453", "TSK-1907 · Cuttack Agro Oils Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-454">
                            <span
                              className={ui.className("tasks-list-455", "pr High")}
                              data-native-key="tasks-list-455"
                            >
                              {ui.text("tasks-list-456", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-457">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-458"
                            >
                              <span
                                className={ui.className("tasks-list-459", "avs")}
                                title={"Bijay Nayak"}
                                data-native-key="tasks-list-459"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-460"
                                >
                                  <span
                                    className={ui.className("tasks-list-461", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-461"
                                  >
                                    {ui.text("tasks-list-462", "BN")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-463">
                                {ui.text("tasks-list-464", "Bijay Nayak")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-465">
                            <span
                              className={ui.className("tasks-list-466", "age")}
                              data-native-key="tasks-list-466"
                            >
                              {ui.text("tasks-list-467", "5 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-468">
                            <span
                              className={ui.className("tasks-list-469", "due over")}
                              data-native-key="tasks-list-469"
                            >
                              {ui.text("tasks-list-470", "01 Dec 2026 · 2 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-471">{ui.text("tasks-list-472", "To-Do")}</td>
                          <td data-native-key="tasks-list-473"></td>
                          <td data-native-key="tasks-list-474"></td>
                          <td data-native-key="tasks-list-475">
                            <button
                              className={ui.className("tasks-list-476", "btn sm")}
                              data-rem={"TSK-1907"}
                              type={"button"}
                              data-native-key="tasks-list-476"
                              onClick={(event) => ui.activate("tasks-list-476", event)}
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
                                data-native-key="tasks-list-477"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-478"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-479", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-480") && (
                        <tr
                          className={ui.className("tasks-list-480", "rw")}
                          data-t={"TSK-1851"}
                          data-native-key="tasks-list-480"
                          onClick={(event) => ui.activate("tasks-list-480", event)}
                        >
                          <td data-native-key="tasks-list-481">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-482", "rs")}
                              data-native-key="tasks-list-482"
                              checked={ui.checked("tasks-list-482", false)}
                              onChange={(event) => ui.change("tasks-list-482", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-483">
                            <b data-native-key="tasks-list-484">
                              {ui.text("tasks-list-485", "Annapurna Rice Mills – burner trial report")}
                            </b>
                            <small data-native-key="tasks-list-486">
                              {ui.text("tasks-list-487", "TSK-1851 · Annapurna Rice Mills")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-488">
                            <span
                              className={ui.className("tasks-list-489", "pr Urgent")}
                              data-native-key="tasks-list-489"
                            >
                              {ui.text("tasks-list-490", "Urgent")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-491">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-492"
                            >
                              <span
                                className={ui.className("tasks-list-493", "avs")}
                                title={"Anil"}
                                data-native-key="tasks-list-493"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-494"
                                >
                                  <span
                                    className={ui.className("tasks-list-495", "avt")}
                                    title={"Anil"}
                                    style={{
                                      background: "#C2410C",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-495"
                                  >
                                    {ui.text("tasks-list-496", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-497">
                                {ui.text("tasks-list-498", "Anil")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-499">
                            <span
                              className={ui.className("tasks-list-500", "age")}
                              data-native-key="tasks-list-500"
                            >
                              {ui.text("tasks-list-501", "23 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-502">
                            <span
                              className={ui.className("tasks-list-503", "due over")}
                              data-native-key="tasks-list-503"
                            >
                              {ui.text("tasks-list-504", "02 Dec 2026 · 1 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-505">{ui.text("tasks-list-506", "In Progress")}</td>
                          <td data-native-key="tasks-list-507">{ui.text("tasks-list-508", "3")}</td>
                          <td data-native-key="tasks-list-509">{ui.text("tasks-list-510", "1")}</td>
                          <td data-native-key="tasks-list-511">
                            <button
                              className={ui.className("tasks-list-512", "btn sm")}
                              data-rem={"TSK-1851"}
                              type={"button"}
                              data-native-key="tasks-list-512"
                              onClick={(event) => ui.activate("tasks-list-512", event)}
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
                                data-native-key="tasks-list-513"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-514"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-515", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-516") && (
                        <tr
                          className={ui.className("tasks-list-516", "rw")}
                          data-t={"TSK-1908"}
                          data-native-key="tasks-list-516"
                          onClick={(event) => ui.activate("tasks-list-516", event)}
                        >
                          <td data-native-key="tasks-list-517">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-518", "rs")}
                              data-native-key="tasks-list-518"
                              checked={ui.checked("tasks-list-518", false)}
                              onChange={(event) => ui.change("tasks-list-518", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-519">
                            <b data-native-key="tasks-list-520">
                              {ui.text("tasks-list-521", "Follow up · KNR Constructions Ltd")}
                            </b>
                            <small data-native-key="tasks-list-522">
                              {ui.text("tasks-list-523", "TSK-1908 · KNR Constructions Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-524">
                            <span
                              className={ui.className("tasks-list-525", "pr High")}
                              data-native-key="tasks-list-525"
                            >
                              {ui.text("tasks-list-526", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-527">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-528"
                            >
                              <span
                                className={ui.className("tasks-list-529", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-529"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-530"
                                >
                                  <span
                                    className={ui.className("tasks-list-531", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-531"
                                  >
                                    {ui.text("tasks-list-532", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-533">
                                {ui.text("tasks-list-534", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-535">
                            <span
                              className={ui.className("tasks-list-536", "age")}
                              data-native-key="tasks-list-536"
                            >
                              {ui.text("tasks-list-537", "4 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-538">
                            <span
                              className={ui.className("tasks-list-539", "due over")}
                              data-native-key="tasks-list-539"
                            >
                              {ui.text("tasks-list-540", "02 Dec 2026 · 1 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-541">{ui.text("tasks-list-542", "To-Do")}</td>
                          <td data-native-key="tasks-list-543"></td>
                          <td data-native-key="tasks-list-544"></td>
                          <td data-native-key="tasks-list-545">
                            <button
                              className={ui.className("tasks-list-546", "btn sm")}
                              data-rem={"TSK-1908"}
                              type={"button"}
                              data-native-key="tasks-list-546"
                              onClick={(event) => ui.activate("tasks-list-546", event)}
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
                                data-native-key="tasks-list-547"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-548"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-549", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-550") && (
                        <tr
                          className={ui.className("tasks-list-550", "rw")}
                          data-t={"TSK-1909"}
                          data-native-key="tasks-list-550"
                          onClick={(event) => ui.activate("tasks-list-550", event)}
                        >
                          <td data-native-key="tasks-list-551">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-552", "rs")}
                              data-native-key="tasks-list-552"
                              checked={ui.checked("tasks-list-552", false)}
                              onChange={(event) => ui.change("tasks-list-552", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-553">
                            <b data-native-key="tasks-list-554">
                              {ui.text("tasks-list-555", "Follow up · Nellore Aqua Feeds Ltd")}
                            </b>
                            <small data-native-key="tasks-list-556">
                              {ui.text("tasks-list-557", "TSK-1909 · Nellore Aqua Feeds Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-558">
                            <span
                              className={ui.className("tasks-list-559", "pr Low")}
                              data-native-key="tasks-list-559"
                            >
                              {ui.text("tasks-list-560", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-561">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-562"
                            >
                              <span
                                className={ui.className("tasks-list-563", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-563"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-564"
                                >
                                  <span
                                    className={ui.className("tasks-list-565", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-565"
                                  >
                                    {ui.text("tasks-list-566", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-567">
                                {ui.text("tasks-list-568", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-569">
                            <span
                              className={ui.className("tasks-list-570", "age")}
                              data-native-key="tasks-list-570"
                            >
                              {ui.text("tasks-list-571", "3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-572">
                            <span
                              className={ui.className("tasks-list-573", "due over")}
                              data-native-key="tasks-list-573"
                            >
                              {ui.text("tasks-list-574", "02 Dec 2026 · 1 d late")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-575">{ui.text("tasks-list-576", "To-Do")}</td>
                          <td data-native-key="tasks-list-577"></td>
                          <td data-native-key="tasks-list-578"></td>
                          <td data-native-key="tasks-list-579">
                            <button
                              className={ui.className("tasks-list-580", "btn sm")}
                              data-rem={"TSK-1909"}
                              type={"button"}
                              data-native-key="tasks-list-580"
                              onClick={(event) => ui.activate("tasks-list-580", event)}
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
                                data-native-key="tasks-list-581"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-582"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-583", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-584") && (
                        <tr
                          className={ui.className("tasks-list-584", "rw")}
                          data-t={"TSK-1866"}
                          data-native-key="tasks-list-584"
                          onClick={(event) => ui.activate("tasks-list-584", event)}
                        >
                          <td data-native-key="tasks-list-585">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-586", "rs")}
                              data-native-key="tasks-list-586"
                              checked={ui.checked("tasks-list-586", false)}
                              onChange={(event) => ui.change("tasks-list-586", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-587">
                            <b data-native-key="tasks-list-588">
                              {ui.text("tasks-list-589", "Site survey – Bharat Polymers, Jeedimetla")}
                            </b>
                            <small data-native-key="tasks-list-590">
                              {ui.text("tasks-list-591", "TSK-1866 · Bharat Polymers")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-592">
                            <span
                              className={ui.className("tasks-list-593", "pr High")}
                              data-native-key="tasks-list-593"
                            >
                              {ui.text("tasks-list-594", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-595">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-596"
                            >
                              <span
                                className={ui.className("tasks-list-597", "avs")}
                                title={"Ravi Kumar"}
                                data-native-key="tasks-list-597"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-598"
                                >
                                  <span
                                    className={ui.className("tasks-list-599", "avt")}
                                    title={"Ravi Kumar"}
                                    style={{
                                      background: "#0F766E",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-599"
                                  >
                                    {ui.text("tasks-list-600", "RK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-601">
                                {ui.text("tasks-list-602", "Ravi Kumar")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-603">
                            <span
                              className={ui.className("tasks-list-604", "age")}
                              data-native-key="tasks-list-604"
                            >
                              {ui.text("tasks-list-605", "13 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-606">
                            <span
                              className={ui.className("tasks-list-607", "due")}
                              data-native-key="tasks-list-607"
                            >
                              {ui.text("tasks-list-608", "03 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-609">{ui.text("tasks-list-610", "To-Do")}</td>
                          <td data-native-key="tasks-list-611">{ui.text("tasks-list-612", "1")}</td>
                          <td data-native-key="tasks-list-613"></td>
                          <td data-native-key="tasks-list-614">
                            <button
                              className={ui.className("tasks-list-615", "btn sm")}
                              data-rem={"TSK-1866"}
                              type={"button"}
                              data-native-key="tasks-list-615"
                              onClick={(event) => ui.activate("tasks-list-615", event)}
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
                                data-native-key="tasks-list-616"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-617"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-618", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-619") && (
                        <tr
                          className={ui.className("tasks-list-619", "rw")}
                          data-t={"TSK-1910"}
                          data-native-key="tasks-list-619"
                          onClick={(event) => ui.activate("tasks-list-619", event)}
                        >
                          <td data-native-key="tasks-list-620">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-621", "rs")}
                              data-native-key="tasks-list-621"
                              checked={ui.checked("tasks-list-621", false)}
                              onChange={(event) => ui.change("tasks-list-621", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-622">
                            <b data-native-key="tasks-list-623">
                              {ui.text("tasks-list-624", "Follow up · Kakatiya Foods")}
                            </b>
                            <small data-native-key="tasks-list-625">
                              {ui.text("tasks-list-626", "TSK-1910 · Kakatiya Foods")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-627">
                            <span
                              className={ui.className("tasks-list-628", "pr High")}
                              data-native-key="tasks-list-628"
                            >
                              {ui.text("tasks-list-629", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-630">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-631"
                            >
                              <span
                                className={ui.className("tasks-list-632", "avs")}
                                title={"Ravi Kumar"}
                                data-native-key="tasks-list-632"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-633"
                                >
                                  <span
                                    className={ui.className("tasks-list-634", "avt")}
                                    title={"Ravi Kumar"}
                                    style={{
                                      background: "#0F766E",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-634"
                                  >
                                    {ui.text("tasks-list-635", "RK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-636">
                                {ui.text("tasks-list-637", "Ravi Kumar")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-638">
                            <span
                              className={ui.className("tasks-list-639", "age")}
                              data-native-key="tasks-list-639"
                            >
                              {ui.text("tasks-list-640", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-641">
                            <span
                              className={ui.className("tasks-list-642", "due")}
                              data-native-key="tasks-list-642"
                            >
                              {ui.text("tasks-list-643", "03 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-644">{ui.text("tasks-list-645", "This Week")}</td>
                          <td data-native-key="tasks-list-646"></td>
                          <td data-native-key="tasks-list-647"></td>
                          <td data-native-key="tasks-list-648">
                            <button
                              className={ui.className("tasks-list-649", "btn sm")}
                              data-rem={"TSK-1910"}
                              type={"button"}
                              data-native-key="tasks-list-649"
                              onClick={(event) => ui.activate("tasks-list-649", event)}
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
                                data-native-key="tasks-list-650"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-651"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-652", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-653") && (
                        <tr
                          className={ui.className("tasks-list-653", "rw")}
                          data-t={"TSK-1911"}
                          data-native-key="tasks-list-653"
                          onClick={(event) => ui.activate("tasks-list-653", event)}
                        >
                          <td data-native-key="tasks-list-654">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-655", "rs")}
                              data-native-key="tasks-list-655"
                              checked={ui.checked("tasks-list-655", false)}
                              onChange={(event) => ui.change("tasks-list-655", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-656">
                            <b data-native-key="tasks-list-657">
                              {ui.text("tasks-list-658", "Follow up · SLMI Infra Projects Pvt Ltd")}
                            </b>
                            <small data-native-key="tasks-list-659">
                              {ui.text("tasks-list-660", "TSK-1911 · SLMI Infra Projects Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-661">
                            <span
                              className={ui.className("tasks-list-662", "pr High")}
                              data-native-key="tasks-list-662"
                            >
                              {ui.text("tasks-list-663", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-664">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-665"
                            >
                              <span
                                className={ui.className("tasks-list-666", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-666"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-667"
                                >
                                  <span
                                    className={ui.className("tasks-list-668", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-668"
                                  >
                                    {ui.text("tasks-list-669", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-670">
                                {ui.text("tasks-list-671", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-672">
                            <span
                              className={ui.className("tasks-list-673", "age")}
                              data-native-key="tasks-list-673"
                            >
                              {ui.text("tasks-list-674", "3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-675">
                            <span
                              className={ui.className("tasks-list-676", "due")}
                              data-native-key="tasks-list-676"
                            >
                              {ui.text("tasks-list-677", "03 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-678">{ui.text("tasks-list-679", "This Week")}</td>
                          <td data-native-key="tasks-list-680"></td>
                          <td data-native-key="tasks-list-681"></td>
                          <td data-native-key="tasks-list-682">
                            <button
                              className={ui.className("tasks-list-683", "btn sm")}
                              data-rem={"TSK-1911"}
                              type={"button"}
                              data-native-key="tasks-list-683"
                              onClick={(event) => ui.activate("tasks-list-683", event)}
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
                                data-native-key="tasks-list-684"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-685"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-686", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-687") && (
                        <tr
                          className={ui.className("tasks-list-687", "rw")}
                          data-t={"TSK-1912"}
                          data-native-key="tasks-list-687"
                          onClick={(event) => ui.activate("tasks-list-687", event)}
                        >
                          <td data-native-key="tasks-list-688">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-689", "rs")}
                              data-native-key="tasks-list-689"
                              checked={ui.checked("tasks-list-689", false)}
                              onChange={(event) => ui.change("tasks-list-689", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-690">
                            <b data-native-key="tasks-list-691">
                              {ui.text("tasks-list-692", "Follow up · Paradip Agro Chemicals Pvt Ltd")}
                            </b>
                            <small data-native-key="tasks-list-693">
                              {ui.text("tasks-list-694", "TSK-1912 · Paradip Agro Chemicals Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-695">
                            <span
                              className={ui.className("tasks-list-696", "pr Medium")}
                              data-native-key="tasks-list-696"
                            >
                              {ui.text("tasks-list-697", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-698">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-699"
                            >
                              <span
                                className={ui.className("tasks-list-700", "avs")}
                                title={"Bijay Nayak"}
                                data-native-key="tasks-list-700"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-701"
                                >
                                  <span
                                    className={ui.className("tasks-list-702", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-702"
                                  >
                                    {ui.text("tasks-list-703", "BN")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-704">
                                {ui.text("tasks-list-705", "Bijay Nayak")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-706">
                            <span
                              className={ui.className("tasks-list-707", "age")}
                              data-native-key="tasks-list-707"
                            >
                              {ui.text("tasks-list-708", "3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-709">
                            <span
                              className={ui.className("tasks-list-710", "due")}
                              data-native-key="tasks-list-710"
                            >
                              {ui.text("tasks-list-711", "03 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-712">{ui.text("tasks-list-713", "This Week")}</td>
                          <td data-native-key="tasks-list-714"></td>
                          <td data-native-key="tasks-list-715"></td>
                          <td data-native-key="tasks-list-716">
                            <button
                              className={ui.className("tasks-list-717", "btn sm")}
                              data-rem={"TSK-1912"}
                              type={"button"}
                              data-native-key="tasks-list-717"
                              onClick={(event) => ui.activate("tasks-list-717", event)}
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
                                data-native-key="tasks-list-718"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-719"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-720", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-721") && (
                        <tr
                          className={ui.className("tasks-list-721", "rw")}
                          data-t={"TSK-1937"}
                          data-native-key="tasks-list-721"
                          onClick={(event) => ui.activate("tasks-list-721", event)}
                        >
                          <td data-native-key="tasks-list-722">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-723", "rs")}
                              data-native-key="tasks-list-723"
                              checked={ui.checked("tasks-list-723", false)}
                              onChange={(event) => ui.change("tasks-list-723", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-724">
                            <b data-native-key="tasks-list-725">
                              {ui.text(
                                "tasks-list-726",
                                "Godavari Rice Industries – call back after the harvest week",
                              )}
                            </b>
                            <small data-native-key="tasks-list-727">
                              {ui.text("tasks-list-728", "TSK-1937 · Godavari Rice Industries")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-729">
                            <span
                              className={ui.className("tasks-list-730", "pr Medium")}
                              data-native-key="tasks-list-730"
                            >
                              {ui.text("tasks-list-731", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-732">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-733"
                            >
                              <span
                                className={ui.className("tasks-list-734", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-734"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-735"
                                >
                                  <span
                                    className={ui.className("tasks-list-736", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-736"
                                  >
                                    {ui.text("tasks-list-737", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-738">
                                {ui.text("tasks-list-739", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-740">
                            <span
                              className={ui.className("tasks-list-741", "age")}
                              data-native-key="tasks-list-741"
                            >
                              {ui.text("tasks-list-742", "4 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-743">
                            <span
                              className={ui.className("tasks-list-744", "due")}
                              data-native-key="tasks-list-744"
                            >
                              {ui.text("tasks-list-745", "03 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-746">{ui.text("tasks-list-747", "To-Do")}</td>
                          <td data-native-key="tasks-list-748"></td>
                          <td data-native-key="tasks-list-749"></td>
                          <td data-native-key="tasks-list-750">
                            <button
                              className={ui.className("tasks-list-751", "btn sm")}
                              data-rem={"TSK-1937"}
                              type={"button"}
                              data-native-key="tasks-list-751"
                              onClick={(event) => ui.activate("tasks-list-751", event)}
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
                                data-native-key="tasks-list-752"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-753"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-754", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-755") && (
                        <tr
                          className={ui.className("tasks-list-755", "rw")}
                          data-t={"TSK-1873"}
                          data-native-key="tasks-list-755"
                          onClick={(event) => ui.activate("tasks-list-755", event)}
                        >
                          <td data-native-key="tasks-list-756">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-757", "rs")}
                              data-native-key="tasks-list-757"
                              checked={ui.checked("tasks-list-757", false)}
                              onChange={(event) => ui.change("tasks-list-757", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-758">
                            <b data-native-key="tasks-list-759">
                              {ui.text("tasks-list-760", "Send revised quote to MRK Castings")}
                            </b>
                            <small data-native-key="tasks-list-761">
                              {ui.text("tasks-list-762", "TSK-1873 · MRK Castings")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-763">
                            <span
                              className={ui.className("tasks-list-764", "pr Urgent")}
                              data-native-key="tasks-list-764"
                            >
                              {ui.text("tasks-list-765", "Urgent")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-766">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-767"
                            >
                              <span
                                className={ui.className("tasks-list-768", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-768"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-769"
                                >
                                  <span
                                    className={ui.className("tasks-list-770", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-770"
                                  >
                                    {ui.text("tasks-list-771", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-772">
                                {ui.text("tasks-list-773", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-774">
                            <span
                              className={ui.className("tasks-list-775", "age")}
                              data-native-key="tasks-list-775"
                            >
                              {ui.text("tasks-list-776", "6 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-777">
                            <span
                              className={ui.className("tasks-list-778", "due")}
                              data-native-key="tasks-list-778"
                            >
                              {ui.text("tasks-list-779", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-780">{ui.text("tasks-list-781", "To-Do")}</td>
                          <td data-native-key="tasks-list-782">{ui.text("tasks-list-783", "3")}</td>
                          <td data-native-key="tasks-list-784">{ui.text("tasks-list-785", "1")}</td>
                          <td data-native-key="tasks-list-786">
                            <button
                              className={ui.className("tasks-list-787", "btn sm")}
                              data-rem={"TSK-1873"}
                              type={"button"}
                              data-native-key="tasks-list-787"
                              onClick={(event) => ui.activate("tasks-list-787", event)}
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
                                data-native-key="tasks-list-788"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-789"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-790", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-791") && (
                        <tr
                          className={ui.className("tasks-list-791", "rw")}
                          data-t={"TSK-1797"}
                          data-native-key="tasks-list-791"
                          onClick={(event) => ui.activate("tasks-list-791", event)}
                        >
                          <td data-native-key="tasks-list-792">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-793", "rs")}
                              data-native-key="tasks-list-793"
                              checked={ui.checked("tasks-list-793", false)}
                              onChange={(event) => ui.change("tasks-list-793", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-794">
                            <b data-native-key="tasks-list-795">
                              {ui.text("tasks-list-796", "Maryadha Ramana – cylinder bank sizing")}
                            </b>
                            <small data-native-key="tasks-list-797">
                              {ui.text("tasks-list-798", "TSK-1797 · Maryadha Ramana")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-799">
                            <span
                              className={ui.className("tasks-list-800", "pr Medium")}
                              data-native-key="tasks-list-800"
                            >
                              {ui.text("tasks-list-801", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-802">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-803"
                            >
                              <span
                                className={ui.className("tasks-list-804", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-804"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-805"
                                >
                                  <span
                                    className={ui.className("tasks-list-806", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-806"
                                  >
                                    {ui.text("tasks-list-807", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-808">
                                {ui.text("tasks-list-809", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-810">
                            <span
                              className={ui.className("tasks-list-811", "age old")}
                              data-native-key="tasks-list-811"
                            >
                              {ui.text("tasks-list-812", "70 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-813">
                            <span
                              className={ui.className("tasks-list-814", "due")}
                              data-native-key="tasks-list-814"
                            >
                              {ui.text("tasks-list-815", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-816">{ui.text("tasks-list-817", "This Week")}</td>
                          <td data-native-key="tasks-list-818"></td>
                          <td data-native-key="tasks-list-819"></td>
                          <td data-native-key="tasks-list-820">
                            <button
                              className={ui.className("tasks-list-821", "btn sm")}
                              data-rem={"TSK-1797"}
                              type={"button"}
                              data-native-key="tasks-list-821"
                              onClick={(event) => ui.activate("tasks-list-821", event)}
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
                                data-native-key="tasks-list-822"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-823"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-824", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-825") && (
                        <tr
                          className={ui.className("tasks-list-825", "rw")}
                          data-t={"TSK-1887"}
                          data-native-key="tasks-list-825"
                          onClick={(event) => ui.activate("tasks-list-825", event)}
                        >
                          <td data-native-key="tasks-list-826">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-827", "rs")}
                              data-native-key="tasks-list-827"
                              checked={ui.checked("tasks-list-827", false)}
                              onChange={(event) => ui.change("tasks-list-827", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-828">
                            <b data-native-key="tasks-list-829">
                              {ui.text(
                                "tasks-list-830",
                                "Sri Venkateswara Industries – share site photos with design",
                              )}
                            </b>
                            <small data-native-key="tasks-list-831">
                              {ui.text("tasks-list-832", "TSK-1887 · Sri Venkateswara Industries")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-833">
                            <span
                              className={ui.className("tasks-list-834", "pr Low")}
                              data-native-key="tasks-list-834"
                            >
                              {ui.text("tasks-list-835", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-836">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-837"
                            >
                              <span
                                className={ui.className("tasks-list-838", "avs")}
                                title={"Anil"}
                                data-native-key="tasks-list-838"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-839"
                                >
                                  <span
                                    className={ui.className("tasks-list-840", "avt")}
                                    title={"Anil"}
                                    style={{
                                      background: "#C2410C",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-840"
                                  >
                                    {ui.text("tasks-list-841", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-842">
                                {ui.text("tasks-list-843", "Anil")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-844">
                            <span
                              className={ui.className("tasks-list-845", "age")}
                              data-native-key="tasks-list-845"
                            >
                              {ui.text("tasks-list-846", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-847">
                            <span
                              className={ui.className("tasks-list-848", "due")}
                              data-native-key="tasks-list-848"
                            >
                              {ui.text("tasks-list-849", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-850">{ui.text("tasks-list-851", "In Progress")}</td>
                          <td data-native-key="tasks-list-852"></td>
                          <td data-native-key="tasks-list-853"></td>
                          <td data-native-key="tasks-list-854">
                            <button
                              className={ui.className("tasks-list-855", "btn sm")}
                              data-rem={"TSK-1887"}
                              type={"button"}
                              data-native-key="tasks-list-855"
                              onClick={(event) => ui.activate("tasks-list-855", event)}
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
                                data-native-key="tasks-list-856"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-857"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-858", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-859") && (
                        <tr
                          className={ui.className("tasks-list-859", "rw")}
                          data-t={"TSK-1913"}
                          data-native-key="tasks-list-859"
                          onClick={(event) => ui.activate("tasks-list-859", event)}
                        >
                          <td data-native-key="tasks-list-860">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-861", "rs")}
                              data-native-key="tasks-list-861"
                              checked={ui.checked("tasks-list-861", false)}
                              onChange={(event) => ui.change("tasks-list-861", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-862">
                            <b data-native-key="tasks-list-863">
                              {ui.text("tasks-list-864", "Follow up · K2 Infragen Ltd")}
                            </b>
                            <small data-native-key="tasks-list-865">
                              {ui.text("tasks-list-866", "TSK-1913 · K2 Infragen Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-867">
                            <span
                              className={ui.className("tasks-list-868", "pr High")}
                              data-native-key="tasks-list-868"
                            >
                              {ui.text("tasks-list-869", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-870">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-871"
                            >
                              <span
                                className={ui.className("tasks-list-872", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-872"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-873"
                                >
                                  <span
                                    className={ui.className("tasks-list-874", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-874"
                                  >
                                    {ui.text("tasks-list-875", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-876">
                                {ui.text("tasks-list-877", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-878">
                            <span
                              className={ui.className("tasks-list-879", "age")}
                              data-native-key="tasks-list-879"
                            >
                              {ui.text("tasks-list-880", "1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-881">
                            <span
                              className={ui.className("tasks-list-882", "due")}
                              data-native-key="tasks-list-882"
                            >
                              {ui.text("tasks-list-883", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-884">{ui.text("tasks-list-885", "This Week")}</td>
                          <td data-native-key="tasks-list-886"></td>
                          <td data-native-key="tasks-list-887"></td>
                          <td data-native-key="tasks-list-888">
                            <button
                              className={ui.className("tasks-list-889", "btn sm")}
                              data-rem={"TSK-1913"}
                              type={"button"}
                              data-native-key="tasks-list-889"
                              onClick={(event) => ui.activate("tasks-list-889", event)}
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
                                data-native-key="tasks-list-890"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-891"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-892", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-893") && (
                        <tr
                          className={ui.className("tasks-list-893", "rw")}
                          data-t={"TSK-1914"}
                          data-native-key="tasks-list-893"
                          onClick={(event) => ui.activate("tasks-list-893", event)}
                        >
                          <td data-native-key="tasks-list-894">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-895", "rs")}
                              data-native-key="tasks-list-895"
                              checked={ui.checked("tasks-list-895", false)}
                              onChange={(event) => ui.change("tasks-list-895", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-896">
                            <b data-native-key="tasks-list-897">
                              {ui.text("tasks-list-898", "Follow up · Deccan Pharma canteen")}
                            </b>
                            <small data-native-key="tasks-list-899">
                              {ui.text("tasks-list-900", "TSK-1914 · Deccan Pharma canteen")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-901">
                            <span
                              className={ui.className("tasks-list-902", "pr Medium")}
                              data-native-key="tasks-list-902"
                            >
                              {ui.text("tasks-list-903", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-904">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-905"
                            >
                              <span
                                className={ui.className("tasks-list-906", "avs")}
                                title={"Ravi Kumar"}
                                data-native-key="tasks-list-906"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-907"
                                >
                                  <span
                                    className={ui.className("tasks-list-908", "avt")}
                                    title={"Ravi Kumar"}
                                    style={{
                                      background: "#0F766E",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-908"
                                  >
                                    {ui.text("tasks-list-909", "RK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-910">
                                {ui.text("tasks-list-911", "Ravi Kumar")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-912">
                            <span
                              className={ui.className("tasks-list-913", "age")}
                              data-native-key="tasks-list-913"
                            >
                              {ui.text("tasks-list-914", "2 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-915">
                            <span
                              className={ui.className("tasks-list-916", "due")}
                              data-native-key="tasks-list-916"
                            >
                              {ui.text("tasks-list-917", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-918">{ui.text("tasks-list-919", "This Week")}</td>
                          <td data-native-key="tasks-list-920"></td>
                          <td data-native-key="tasks-list-921"></td>
                          <td data-native-key="tasks-list-922">
                            <button
                              className={ui.className("tasks-list-923", "btn sm")}
                              data-rem={"TSK-1914"}
                              type={"button"}
                              data-native-key="tasks-list-923"
                              onClick={(event) => ui.activate("tasks-list-923", event)}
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
                                data-native-key="tasks-list-924"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-925"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-926", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-927") && (
                        <tr
                          className={ui.className("tasks-list-927", "rw")}
                          data-t={"TSK-1932"}
                          data-native-key="tasks-list-927"
                          onClick={(event) => ui.activate("tasks-list-927", event)}
                        >
                          <td data-native-key="tasks-list-928">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-929", "rs")}
                              data-native-key="tasks-list-929"
                              checked={ui.checked("tasks-list-929", false)}
                              onChange={(event) => ui.change("tasks-list-929", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-930">
                            <b data-native-key="tasks-list-931">
                              {ui.text(
                                "tasks-list-932",
                                "Sunrise Hospitals – central kitchen – close the rate contract",
                              )}
                            </b>
                            <small data-native-key="tasks-list-933">
                              {ui.text("tasks-list-934", "TSK-1932 · Sunrise Hospitals – central kitchen")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-935">
                            <span
                              className={ui.className("tasks-list-936", "pr High")}
                              data-native-key="tasks-list-936"
                            >
                              {ui.text("tasks-list-937", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-938">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-939"
                            >
                              <span
                                className={ui.className("tasks-list-940", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-940"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-941"
                                >
                                  <span
                                    className={ui.className("tasks-list-942", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-942"
                                  >
                                    {ui.text("tasks-list-943", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-944">
                                {ui.text("tasks-list-945", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-946">
                            <span
                              className={ui.className("tasks-list-947", "age")}
                              data-native-key="tasks-list-947"
                            >
                              {ui.text("tasks-list-948", "2 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-949">
                            <span
                              className={ui.className("tasks-list-950", "due")}
                              data-native-key="tasks-list-950"
                            >
                              {ui.text("tasks-list-951", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-952">{ui.text("tasks-list-953", "This Week")}</td>
                          <td data-native-key="tasks-list-954"></td>
                          <td data-native-key="tasks-list-955"></td>
                          <td data-native-key="tasks-list-956">
                            <button
                              className={ui.className("tasks-list-957", "btn sm")}
                              data-rem={"TSK-1932"}
                              type={"button"}
                              data-native-key="tasks-list-957"
                              onClick={(event) => ui.activate("tasks-list-957", event)}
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
                                data-native-key="tasks-list-958"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-959"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-960", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-961") && (
                        <tr
                          className={ui.className("tasks-list-961", "rw")}
                          data-t={"TSK-1936"}
                          data-native-key="tasks-list-961"
                          onClick={(event) => ui.activate("tasks-list-961", event)}
                        >
                          <td data-native-key="tasks-list-962">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-963", "rs")}
                              data-native-key="tasks-list-963"
                              checked={ui.checked("tasks-list-963", false)}
                              onChange={(event) => ui.change("tasks-list-963", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-964">
                            <b data-native-key="tasks-list-965">
                              {ui.text(
                                "tasks-list-966",
                                "Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal",
                              )}
                            </b>
                            <small data-native-key="tasks-list-967">
                              {ui.text("tasks-list-968", "TSK-1936 · Medchal Pharma Labs Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-969">
                            <span
                              className={ui.className("tasks-list-970", "pr High")}
                              data-native-key="tasks-list-970"
                            >
                              {ui.text("tasks-list-971", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-972">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-973"
                            >
                              <span
                                className={ui.className("tasks-list-974", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-974"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-975"
                                >
                                  <span
                                    className={ui.className("tasks-list-976", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-976"
                                  >
                                    {ui.text("tasks-list-977", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-978">
                                {ui.text("tasks-list-979", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-980">
                            <span
                              className={ui.className("tasks-list-981", "age")}
                              data-native-key="tasks-list-981"
                            >
                              {ui.text("tasks-list-982", "6 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-983">
                            <span
                              className={ui.className("tasks-list-984", "due")}
                              data-native-key="tasks-list-984"
                            >
                              {ui.text("tasks-list-985", "04 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-986">{ui.text("tasks-list-987", "This Week")}</td>
                          <td data-native-key="tasks-list-988"></td>
                          <td data-native-key="tasks-list-989"></td>
                          <td data-native-key="tasks-list-990">
                            <button
                              className={ui.className("tasks-list-991", "btn sm")}
                              data-rem={"TSK-1936"}
                              type={"button"}
                              data-native-key="tasks-list-991"
                              onClick={(event) => ui.activate("tasks-list-991", event)}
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
                                data-native-key="tasks-list-992"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-993"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-994", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-995") && (
                        <tr
                          className={ui.className("tasks-list-995", "rw")}
                          data-t={"TSK-1903"}
                          data-native-key="tasks-list-995"
                          onClick={(event) => ui.activate("tasks-list-995", event)}
                        >
                          <td data-native-key="tasks-list-996">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-997", "rs")}
                              data-native-key="tasks-list-997"
                              checked={ui.checked("tasks-list-997", false)}
                              onChange={(event) => ui.change("tasks-list-997", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-998">
                            <b data-native-key="tasks-list-999">
                              {ui.text("tasks-list-1000", "Sangam Dhaba – commercial LPG pitch")}
                            </b>
                            <small data-native-key="tasks-list-1001">
                              {ui.text("tasks-list-1002", "TSK-1903 · Sangam Dhaba")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1003">
                            <span
                              className={ui.className("tasks-list-1004", "pr Medium")}
                              data-native-key="tasks-list-1004"
                            >
                              {ui.text("tasks-list-1005", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1006">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1007"
                            >
                              <span
                                className={ui.className("tasks-list-1008", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-1008"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1009"
                                >
                                  <span
                                    className={ui.className("tasks-list-1010", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1010"
                                  >
                                    {ui.text("tasks-list-1011", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1012">
                                {ui.text("tasks-list-1013", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1014">
                            <span
                              className={ui.className("tasks-list-1015", "age old")}
                              data-native-key="tasks-list-1015"
                            >
                              {ui.text("tasks-list-1016", "48 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1017">
                            <span
                              className={ui.className("tasks-list-1018", "due")}
                              data-native-key="tasks-list-1018"
                            >
                              {ui.text("tasks-list-1019", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1020">{ui.text("tasks-list-1021", "To-Do")}</td>
                          <td data-native-key="tasks-list-1022"></td>
                          <td data-native-key="tasks-list-1023"></td>
                          <td data-native-key="tasks-list-1024">
                            <button
                              className={ui.className("tasks-list-1025", "btn sm")}
                              data-rem={"TSK-1903"}
                              type={"button"}
                              data-native-key="tasks-list-1025"
                              onClick={(event) => ui.activate("tasks-list-1025", event)}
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
                                data-native-key="tasks-list-1026"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1027"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1028", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1029") && (
                        <tr
                          className={ui.className("tasks-list-1029", "rw")}
                          data-t={"TSK-1884"}
                          data-native-key="tasks-list-1029"
                          onClick={(event) => ui.activate("tasks-list-1029", event)}
                        >
                          <td data-native-key="tasks-list-1030">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1031", "rs")}
                              data-native-key="tasks-list-1031"
                              checked={ui.checked("tasks-list-1031", false)}
                              onChange={(event) => ui.change("tasks-list-1031", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1032">
                            <b data-native-key="tasks-list-1033">
                              {ui.text("tasks-list-1034", "Prepare LPG conversion proposal – Deccan Alloys")}
                            </b>
                            <small data-native-key="tasks-list-1035">
                              {ui.text("tasks-list-1036", "TSK-1884 · Deccan Alloys Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1037">
                            <span
                              className={ui.className("tasks-list-1038", "pr High")}
                              data-native-key="tasks-list-1038"
                            >
                              {ui.text("tasks-list-1039", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1040">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1041"
                            >
                              <span
                                className={ui.className("tasks-list-1042", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-1042"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1043"
                                >
                                  <span
                                    className={ui.className("tasks-list-1044", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1044"
                                  >
                                    {ui.text("tasks-list-1045", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1046">
                                {ui.text("tasks-list-1047", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1048">
                            <span
                              className={ui.className("tasks-list-1049", "age")}
                              data-native-key="tasks-list-1049"
                            >
                              {ui.text("tasks-list-1050", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1051">
                            <span
                              className={ui.className("tasks-list-1052", "due")}
                              data-native-key="tasks-list-1052"
                            >
                              {ui.text("tasks-list-1053", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1054">{ui.text("tasks-list-1055", "This Week")}</td>
                          <td data-native-key="tasks-list-1056"></td>
                          <td data-native-key="tasks-list-1057"></td>
                          <td data-native-key="tasks-list-1058">
                            <button
                              className={ui.className("tasks-list-1059", "btn sm")}
                              data-rem={"TSK-1884"}
                              type={"button"}
                              data-native-key="tasks-list-1059"
                              onClick={(event) => ui.activate("tasks-list-1059", event)}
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
                                data-native-key="tasks-list-1060"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1061"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1062", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1063") && (
                        <tr
                          className={ui.className("tasks-list-1063", "rw")}
                          data-t={"TSK-1915"}
                          data-native-key="tasks-list-1063"
                          onClick={(event) => ui.activate("tasks-list-1063", event)}
                        >
                          <td data-native-key="tasks-list-1064">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1065", "rs")}
                              data-native-key="tasks-list-1065"
                              checked={ui.checked("tasks-list-1065", false)}
                              onChange={(event) => ui.change("tasks-list-1065", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1066">
                            <b data-native-key="tasks-list-1067">
                              {ui.text(
                                "tasks-list-1068",
                                "Assign an owner · Raghava Constructions (India) Pvt Ltd",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1069">
                              {ui.text("tasks-list-1070", "TSK-1915 · Raghava Constructions (India) Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1071">
                            <span
                              className={ui.className("tasks-list-1072", "pr Low")}
                              data-native-key="tasks-list-1072"
                            >
                              {ui.text("tasks-list-1073", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1074">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1075"
                            >
                              <span
                                className={ui.className("tasks-list-1076", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-1076"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1077"
                                >
                                  <span
                                    className={ui.className("tasks-list-1078", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1078"
                                  >
                                    {ui.text("tasks-list-1079", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1080">
                                {ui.text("tasks-list-1081", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1082">
                            <span
                              className={ui.className("tasks-list-1083", "age")}
                              data-native-key="tasks-list-1083"
                            >
                              {ui.text("tasks-list-1084", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1085">
                            <span
                              className={ui.className("tasks-list-1086", "due")}
                              data-native-key="tasks-list-1086"
                            >
                              {ui.text("tasks-list-1087", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1088">{ui.text("tasks-list-1089", "This Week")}</td>
                          <td data-native-key="tasks-list-1090"></td>
                          <td data-native-key="tasks-list-1091"></td>
                          <td data-native-key="tasks-list-1092">
                            <button
                              className={ui.className("tasks-list-1093", "btn sm")}
                              data-rem={"TSK-1915"}
                              type={"button"}
                              data-native-key="tasks-list-1093"
                              onClick={(event) => ui.activate("tasks-list-1093", event)}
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
                                data-native-key="tasks-list-1094"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1095"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1096", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1097") && (
                        <tr
                          className={ui.className("tasks-list-1097", "rw")}
                          data-t={"TSK-1916"}
                          data-native-key="tasks-list-1097"
                          onClick={(event) => ui.activate("tasks-list-1097", event)}
                        >
                          <td data-native-key="tasks-list-1098">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1099", "rs")}
                              data-native-key="tasks-list-1099"
                              checked={ui.checked("tasks-list-1099", false)}
                              onChange={(event) => ui.change("tasks-list-1099", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1100">
                            <b data-native-key="tasks-list-1101">
                              {ui.text("tasks-list-1102", "Follow up · Hotel Minerva Grand")}
                            </b>
                            <small data-native-key="tasks-list-1103">
                              {ui.text("tasks-list-1104", "TSK-1916 · Hotel Minerva Grand")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1105">
                            <span
                              className={ui.className("tasks-list-1106", "pr Medium")}
                              data-native-key="tasks-list-1106"
                            >
                              {ui.text("tasks-list-1107", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1108">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1109"
                            >
                              <span
                                className={ui.className("tasks-list-1110", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-1110"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1111"
                                >
                                  <span
                                    className={ui.className("tasks-list-1112", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1112"
                                  >
                                    {ui.text("tasks-list-1113", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1114">
                                {ui.text("tasks-list-1115", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1116">
                            <span
                              className={ui.className("tasks-list-1117", "age")}
                              data-native-key="tasks-list-1117"
                            >
                              {ui.text("tasks-list-1118", "1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1119">
                            <span
                              className={ui.className("tasks-list-1120", "due")}
                              data-native-key="tasks-list-1120"
                            >
                              {ui.text("tasks-list-1121", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1122">{ui.text("tasks-list-1123", "This Week")}</td>
                          <td data-native-key="tasks-list-1124"></td>
                          <td data-native-key="tasks-list-1125"></td>
                          <td data-native-key="tasks-list-1126">
                            <button
                              className={ui.className("tasks-list-1127", "btn sm")}
                              data-rem={"TSK-1916"}
                              type={"button"}
                              data-native-key="tasks-list-1127"
                              onClick={(event) => ui.activate("tasks-list-1127", event)}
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
                                data-native-key="tasks-list-1128"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1129"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1130", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1131") && (
                        <tr
                          className={ui.className("tasks-list-1131", "rw")}
                          data-t={"TSK-1917"}
                          data-native-key="tasks-list-1131"
                          onClick={(event) => ui.activate("tasks-list-1131", event)}
                        >
                          <td data-native-key="tasks-list-1132">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1133", "rs")}
                              data-native-key="tasks-list-1133"
                              checked={ui.checked("tasks-list-1133", false)}
                              onChange={(event) => ui.change("tasks-list-1133", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1134">
                            <b data-native-key="tasks-list-1135">
                              {ui.text("tasks-list-1136", "Follow up · City Care Clinic")}
                            </b>
                            <small data-native-key="tasks-list-1137">
                              {ui.text("tasks-list-1138", "TSK-1917 · City Care Clinic")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1139">
                            <span
                              className={ui.className("tasks-list-1140", "pr Medium")}
                              data-native-key="tasks-list-1140"
                            >
                              {ui.text("tasks-list-1141", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1142">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1143"
                            >
                              <span
                                className={ui.className("tasks-list-1144", "avs")}
                                title={"Ravi Kumar"}
                                data-native-key="tasks-list-1144"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1145"
                                >
                                  <span
                                    className={ui.className("tasks-list-1146", "avt")}
                                    title={"Ravi Kumar"}
                                    style={{
                                      background: "#0F766E",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1146"
                                  >
                                    {ui.text("tasks-list-1147", "RK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1148">
                                {ui.text("tasks-list-1149", "Ravi Kumar")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1150">
                            <span
                              className={ui.className("tasks-list-1151", "age")}
                              data-native-key="tasks-list-1151"
                            >
                              {ui.text("tasks-list-1152", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1153">
                            <span
                              className={ui.className("tasks-list-1154", "due")}
                              data-native-key="tasks-list-1154"
                            >
                              {ui.text("tasks-list-1155", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1156">{ui.text("tasks-list-1157", "This Week")}</td>
                          <td data-native-key="tasks-list-1158"></td>
                          <td data-native-key="tasks-list-1159"></td>
                          <td data-native-key="tasks-list-1160">
                            <button
                              className={ui.className("tasks-list-1161", "btn sm")}
                              data-rem={"TSK-1917"}
                              type={"button"}
                              data-native-key="tasks-list-1161"
                              onClick={(event) => ui.activate("tasks-list-1161", event)}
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
                                data-native-key="tasks-list-1162"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1163"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1164", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1165") && (
                        <tr
                          className={ui.className("tasks-list-1165", "rw")}
                          data-t={"TSK-1918"}
                          data-native-key="tasks-list-1165"
                          onClick={(event) => ui.activate("tasks-list-1165", event)}
                        >
                          <td data-native-key="tasks-list-1166">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1167", "rs")}
                              data-native-key="tasks-list-1167"
                              checked={ui.checked("tasks-list-1167", false)}
                              onChange={(event) => ui.change("tasks-list-1167", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1168">
                            <b data-native-key="tasks-list-1169">
                              {ui.text("tasks-list-1170", "Follow up · Jharsuguda Alu Products Pvt Ltd")}
                            </b>
                            <small data-native-key="tasks-list-1171">
                              {ui.text("tasks-list-1172", "TSK-1918 · Jharsuguda Alu Products Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1173">
                            <span
                              className={ui.className("tasks-list-1174", "pr High")}
                              data-native-key="tasks-list-1174"
                            >
                              {ui.text("tasks-list-1175", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1176">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1177"
                            >
                              <span
                                className={ui.className("tasks-list-1178", "avs")}
                                title={"Bijay Nayak"}
                                data-native-key="tasks-list-1178"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1179"
                                >
                                  <span
                                    className={ui.className("tasks-list-1180", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1180"
                                  >
                                    {ui.text("tasks-list-1181", "BN")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1182">
                                {ui.text("tasks-list-1183", "Bijay Nayak")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1184">
                            <span
                              className={ui.className("tasks-list-1185", "age")}
                              data-native-key="tasks-list-1185"
                            >
                              {ui.text("tasks-list-1186", "5 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1187">
                            <span
                              className={ui.className("tasks-list-1188", "due")}
                              data-native-key="tasks-list-1188"
                            >
                              {ui.text("tasks-list-1189", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1190">{ui.text("tasks-list-1191", "This Week")}</td>
                          <td data-native-key="tasks-list-1192"></td>
                          <td data-native-key="tasks-list-1193"></td>
                          <td data-native-key="tasks-list-1194">
                            <button
                              className={ui.className("tasks-list-1195", "btn sm")}
                              data-rem={"TSK-1918"}
                              type={"button"}
                              data-native-key="tasks-list-1195"
                              onClick={(event) => ui.activate("tasks-list-1195", event)}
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
                                data-native-key="tasks-list-1196"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1197"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1198", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1199") && (
                        <tr
                          className={ui.className("tasks-list-1199", "rw")}
                          data-t={"TSK-1919"}
                          data-native-key="tasks-list-1199"
                          onClick={(event) => ui.activate("tasks-list-1199", event)}
                        >
                          <td data-native-key="tasks-list-1200">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1201", "rs")}
                              data-native-key="tasks-list-1201"
                              checked={ui.checked("tasks-list-1201", false)}
                              onChange={(event) => ui.change("tasks-list-1201", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1202">
                            <b data-native-key="tasks-list-1203">
                              {ui.text("tasks-list-1204", "Follow up · Peenya Forge Works")}
                            </b>
                            <small data-native-key="tasks-list-1205">
                              {ui.text("tasks-list-1206", "TSK-1919 · Peenya Forge Works")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1207">
                            <span
                              className={ui.className("tasks-list-1208", "pr High")}
                              data-native-key="tasks-list-1208"
                            >
                              {ui.text("tasks-list-1209", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1210">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1211"
                            >
                              <span
                                className={ui.className("tasks-list-1212", "avs")}
                                title={"Ravi Teja"}
                                data-native-key="tasks-list-1212"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1213"
                                >
                                  <span
                                    className={ui.className("tasks-list-1214", "avt")}
                                    title={"Ravi Teja"}
                                    style={{
                                      background: "#B45309",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1214"
                                  >
                                    {ui.text("tasks-list-1215", "RT")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1216">
                                {ui.text("tasks-list-1217", "Ravi Teja")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1218">
                            <span
                              className={ui.className("tasks-list-1219", "age")}
                              data-native-key="tasks-list-1219"
                            >
                              {ui.text("tasks-list-1220", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1221">
                            <span
                              className={ui.className("tasks-list-1222", "due")}
                              data-native-key="tasks-list-1222"
                            >
                              {ui.text("tasks-list-1223", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1224">{ui.text("tasks-list-1225", "This Week")}</td>
                          <td data-native-key="tasks-list-1226"></td>
                          <td data-native-key="tasks-list-1227"></td>
                          <td data-native-key="tasks-list-1228">
                            <button
                              className={ui.className("tasks-list-1229", "btn sm")}
                              data-rem={"TSK-1919"}
                              type={"button"}
                              data-native-key="tasks-list-1229"
                              onClick={(event) => ui.activate("tasks-list-1229", event)}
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
                                data-native-key="tasks-list-1230"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1231"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1232", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1233") && (
                        <tr
                          className={ui.className("tasks-list-1233", "rw")}
                          data-t={"TSK-1931"}
                          data-native-key="tasks-list-1233"
                          onClick={(event) => ui.activate("tasks-list-1233", event)}
                        >
                          <td data-native-key="tasks-list-1234">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1235", "rs")}
                              data-native-key="tasks-list-1235"
                              checked={ui.checked("tasks-list-1235", false)}
                              onChange={(event) => ui.change("tasks-list-1235", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1236">
                            <b data-native-key="tasks-list-1237">
                              {ui.text(
                                "tasks-list-1238",
                                "Annapurna Caterers – send the revised price for 47.5 kg",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1239">
                              {ui.text("tasks-list-1240", "TSK-1931 · Annapurna Caterers")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1241">
                            <span
                              className={ui.className("tasks-list-1242", "pr Medium")}
                              data-native-key="tasks-list-1242"
                            >
                              {ui.text("tasks-list-1243", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1244">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1245"
                            >
                              <span
                                className={ui.className("tasks-list-1246", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-1246"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1247"
                                >
                                  <span
                                    className={ui.className("tasks-list-1248", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1248"
                                  >
                                    {ui.text("tasks-list-1249", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1250">
                                {ui.text("tasks-list-1251", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1252">
                            <span
                              className={ui.className("tasks-list-1253", "age")}
                              data-native-key="tasks-list-1253"
                            >
                              {ui.text("tasks-list-1254", "5 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1255">
                            <span
                              className={ui.className("tasks-list-1256", "due")}
                              data-native-key="tasks-list-1256"
                            >
                              {ui.text("tasks-list-1257", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1258">{ui.text("tasks-list-1259", "This Week")}</td>
                          <td data-native-key="tasks-list-1260"></td>
                          <td data-native-key="tasks-list-1261"></td>
                          <td data-native-key="tasks-list-1262">
                            <button
                              className={ui.className("tasks-list-1263", "btn sm")}
                              data-rem={"TSK-1931"}
                              type={"button"}
                              data-native-key="tasks-list-1263"
                              onClick={(event) => ui.activate("tasks-list-1263", event)}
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
                                data-native-key="tasks-list-1264"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1265"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1266", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1267") && (
                        <tr
                          className={ui.className("tasks-list-1267", "rw")}
                          data-t={"TSK-1939"}
                          data-native-key="tasks-list-1267"
                          onClick={(event) => ui.activate("tasks-list-1267", event)}
                        >
                          <td data-native-key="tasks-list-1268">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1269", "rs")}
                              data-native-key="tasks-list-1269"
                              checked={ui.checked("tasks-list-1269", false)}
                              onChange={(event) => ui.change("tasks-list-1269", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1270">
                            <b data-native-key="tasks-list-1271">
                              {ui.text(
                                "tasks-list-1272",
                                "Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1273">
                              {ui.text("tasks-list-1274", "TSK-1939 · Nizam Biscuits Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1275">
                            <span
                              className={ui.className("tasks-list-1276", "pr High")}
                              data-native-key="tasks-list-1276"
                            >
                              {ui.text("tasks-list-1277", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1278">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1279"
                            >
                              <span
                                className={ui.className("tasks-list-1280", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-1280"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1281"
                                >
                                  <span
                                    className={ui.className("tasks-list-1282", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1282"
                                  >
                                    {ui.text("tasks-list-1283", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1284">
                                {ui.text("tasks-list-1285", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1286">
                            <span
                              className={ui.className("tasks-list-1287", "age")}
                              data-native-key="tasks-list-1287"
                            >
                              {ui.text("tasks-list-1288", "1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1289">
                            <span
                              className={ui.className("tasks-list-1290", "due")}
                              data-native-key="tasks-list-1290"
                            >
                              {ui.text("tasks-list-1291", "05 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1292">{ui.text("tasks-list-1293", "This Week")}</td>
                          <td data-native-key="tasks-list-1294"></td>
                          <td data-native-key="tasks-list-1295"></td>
                          <td data-native-key="tasks-list-1296">
                            <button
                              className={ui.className("tasks-list-1297", "btn sm")}
                              data-rem={"TSK-1939"}
                              type={"button"}
                              data-native-key="tasks-list-1297"
                              onClick={(event) => ui.activate("tasks-list-1297", event)}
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
                                data-native-key="tasks-list-1298"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1299"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1300", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1301") && (
                        <tr
                          className={ui.className("tasks-list-1301", "rw")}
                          data-t={"TSK-1881"}
                          data-native-key="tasks-list-1301"
                          onClick={(event) => ui.activate("tasks-list-1301", event)}
                        >
                          <td data-native-key="tasks-list-1302">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1303", "rs")}
                              data-native-key="tasks-list-1303"
                              checked={ui.checked("tasks-list-1303", false)}
                              onChange={(event) => ui.change("tasks-list-1303", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1304">
                            <b data-native-key="tasks-list-1305">
                              {ui.text("tasks-list-1306", "Collect GST certificate from Kakatiya Foods")}
                            </b>
                            <small data-native-key="tasks-list-1307">
                              {ui.text("tasks-list-1308", "TSK-1881 · Kakatiya Foods")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1309">
                            <span
                              className={ui.className("tasks-list-1310", "pr Medium")}
                              data-native-key="tasks-list-1310"
                            >
                              {ui.text("tasks-list-1311", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1312">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1313"
                            >
                              <span
                                className={ui.className("tasks-list-1314", "avs")}
                                title={"Ravi Kumar"}
                                data-native-key="tasks-list-1314"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1315"
                                >
                                  <span
                                    className={ui.className("tasks-list-1316", "avt")}
                                    title={"Ravi Kumar"}
                                    style={{
                                      background: "#0F766E",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1316"
                                  >
                                    {ui.text("tasks-list-1317", "RK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1318">
                                {ui.text("tasks-list-1319", "Ravi Kumar")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1320">
                            <span
                              className={ui.className("tasks-list-1321", "age")}
                              data-native-key="tasks-list-1321"
                            >
                              {ui.text("tasks-list-1322", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1323">
                            <span
                              className={ui.className("tasks-list-1324", "due")}
                              data-native-key="tasks-list-1324"
                            >
                              {ui.text("tasks-list-1325", "06 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1326">{ui.text("tasks-list-1327", "To-Do")}</td>
                          <td data-native-key="tasks-list-1328"></td>
                          <td data-native-key="tasks-list-1329"></td>
                          <td data-native-key="tasks-list-1330">
                            <button
                              className={ui.className("tasks-list-1331", "btn sm")}
                              data-rem={"TSK-1881"}
                              type={"button"}
                              data-native-key="tasks-list-1331"
                              onClick={(event) => ui.activate("tasks-list-1331", event)}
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
                                data-native-key="tasks-list-1332"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1333"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1334", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1335") && (
                        <tr
                          className={ui.className("tasks-list-1335", "rw")}
                          data-t={"TSK-1858"}
                          data-native-key="tasks-list-1335"
                          onClick={(event) => ui.activate("tasks-list-1335", event)}
                        >
                          <td data-native-key="tasks-list-1336">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1337", "rs")}
                              data-native-key="tasks-list-1337"
                              checked={ui.checked("tasks-list-1337", false)}
                              onChange={(event) => ui.change("tasks-list-1337", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1338">
                            <b data-native-key="tasks-list-1339">
                              {ui.text("tasks-list-1340", "Hotel Minerva – 47.5 kg cylinder trial follow-up")}
                            </b>
                            <small data-native-key="tasks-list-1341">
                              {ui.text("tasks-list-1342", "TSK-1858 · Hotel Minerva Grand")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1343">
                            <span
                              className={ui.className("tasks-list-1344", "pr Medium")}
                              data-native-key="tasks-list-1344"
                            >
                              {ui.text("tasks-list-1345", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1346">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1347"
                            >
                              <span
                                className={ui.className("tasks-list-1348", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-1348"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1349"
                                >
                                  <span
                                    className={ui.className("tasks-list-1350", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1350"
                                  >
                                    {ui.text("tasks-list-1351", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1352">
                                {ui.text("tasks-list-1353", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1354">
                            <span
                              className={ui.className("tasks-list-1355", "age")}
                              data-native-key="tasks-list-1355"
                            >
                              {ui.text("tasks-list-1356", "15 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1357">
                            <span
                              className={ui.className("tasks-list-1358", "due")}
                              data-native-key="tasks-list-1358"
                            >
                              {ui.text("tasks-list-1359", "06 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1360">{ui.text("tasks-list-1361", "This Week")}</td>
                          <td data-native-key="tasks-list-1362"></td>
                          <td data-native-key="tasks-list-1363"></td>
                          <td data-native-key="tasks-list-1364">
                            <button
                              className={ui.className("tasks-list-1365", "btn sm")}
                              data-rem={"TSK-1858"}
                              type={"button"}
                              data-native-key="tasks-list-1365"
                              onClick={(event) => ui.activate("tasks-list-1365", event)}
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
                                data-native-key="tasks-list-1366"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1367"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1368", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1369") && (
                        <tr
                          className={ui.className("tasks-list-1369", "rw")}
                          data-t={"TSK-1920"}
                          data-native-key="tasks-list-1369"
                          onClick={(event) => ui.activate("tasks-list-1369", event)}
                        >
                          <td data-native-key="tasks-list-1370">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1371", "rs")}
                              data-native-key="tasks-list-1371"
                              checked={ui.checked("tasks-list-1371", false)}
                              onChange={(event) => ui.change("tasks-list-1371", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1372">
                            <b data-native-key="tasks-list-1373">
                              {ui.text("tasks-list-1374", "Follow up · Sri Venkateswara Industries")}
                            </b>
                            <small data-native-key="tasks-list-1375">
                              {ui.text("tasks-list-1376", "TSK-1920 · Sri Venkateswara Industries")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1377">
                            <span
                              className={ui.className("tasks-list-1378", "pr Medium")}
                              data-native-key="tasks-list-1378"
                            >
                              {ui.text("tasks-list-1379", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1380">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1381"
                            >
                              <span
                                className={ui.className("tasks-list-1382", "avs")}
                                title={"Anil"}
                                data-native-key="tasks-list-1382"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1383"
                                >
                                  <span
                                    className={ui.className("tasks-list-1384", "avt")}
                                    title={"Anil"}
                                    style={{
                                      background: "#C2410C",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1384"
                                  >
                                    {ui.text("tasks-list-1385", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1386">
                                {ui.text("tasks-list-1387", "Anil")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1388">
                            <span
                              className={ui.className("tasks-list-1389", "age")}
                              data-native-key="tasks-list-1389"
                            >
                              {ui.text("tasks-list-1390", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1391">
                            <span
                              className={ui.className("tasks-list-1392", "due")}
                              data-native-key="tasks-list-1392"
                            >
                              {ui.text("tasks-list-1393", "06 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1394">{ui.text("tasks-list-1395", "This Week")}</td>
                          <td data-native-key="tasks-list-1396"></td>
                          <td data-native-key="tasks-list-1397"></td>
                          <td data-native-key="tasks-list-1398">
                            <button
                              className={ui.className("tasks-list-1399", "btn sm")}
                              data-rem={"TSK-1920"}
                              type={"button"}
                              data-native-key="tasks-list-1399"
                              onClick={(event) => ui.activate("tasks-list-1399", event)}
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
                                data-native-key="tasks-list-1400"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1401"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1402", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1403") && (
                        <tr
                          className={ui.className("tasks-list-1403", "rw")}
                          data-t={"TSK-1921"}
                          data-native-key="tasks-list-1403"
                          onClick={(event) => ui.activate("tasks-list-1403", event)}
                        >
                          <td data-native-key="tasks-list-1404">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1405", "rs")}
                              data-native-key="tasks-list-1405"
                              checked={ui.checked("tasks-list-1405", false)}
                              onChange={(event) => ui.change("tasks-list-1405", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1406">
                            <b data-native-key="tasks-list-1407">
                              {ui.text(
                                "tasks-list-1408",
                                "Assign an owner · Vintage Coffee and Beverages Ltd",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1409">
                              {ui.text("tasks-list-1410", "TSK-1921 · Vintage Coffee and Beverages Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1411">
                            <span
                              className={ui.className("tasks-list-1412", "pr Low")}
                              data-native-key="tasks-list-1412"
                            >
                              {ui.text("tasks-list-1413", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1414">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1415"
                            >
                              <span
                                className={ui.className("tasks-list-1416", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-1416"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1417"
                                >
                                  <span
                                    className={ui.className("tasks-list-1418", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1418"
                                  >
                                    {ui.text("tasks-list-1419", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1420">
                                {ui.text("tasks-list-1421", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1422">
                            <span
                              className={ui.className("tasks-list-1423", "age")}
                              data-native-key="tasks-list-1423"
                            >
                              {ui.text("tasks-list-1424", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1425">
                            <span
                              className={ui.className("tasks-list-1426", "due")}
                              data-native-key="tasks-list-1426"
                            >
                              {ui.text("tasks-list-1427", "06 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1428">{ui.text("tasks-list-1429", "This Week")}</td>
                          <td data-native-key="tasks-list-1430"></td>
                          <td data-native-key="tasks-list-1431"></td>
                          <td data-native-key="tasks-list-1432">
                            <button
                              className={ui.className("tasks-list-1433", "btn sm")}
                              data-rem={"TSK-1921"}
                              type={"button"}
                              data-native-key="tasks-list-1433"
                              onClick={(event) => ui.activate("tasks-list-1433", event)}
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
                                data-native-key="tasks-list-1434"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1435"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1436", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1437") && (
                        <tr
                          className={ui.className("tasks-list-1437", "rw")}
                          data-t={"TSK-1922"}
                          data-native-key="tasks-list-1437"
                          onClick={(event) => ui.activate("tasks-list-1437", event)}
                        >
                          <td data-native-key="tasks-list-1438">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1439", "rs")}
                              data-native-key="tasks-list-1439"
                              checked={ui.checked("tasks-list-1439", false)}
                              onChange={(event) => ui.change("tasks-list-1439", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1440">
                            <b data-native-key="tasks-list-1441">
                              {ui.text("tasks-list-1442", "Follow up · Vizag Hot Mix Infra Pvt Ltd")}
                            </b>
                            <small data-native-key="tasks-list-1443">
                              {ui.text("tasks-list-1444", "TSK-1922 · Vizag Hot Mix Infra Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1445">
                            <span
                              className={ui.className("tasks-list-1446", "pr High")}
                              data-native-key="tasks-list-1446"
                            >
                              {ui.text("tasks-list-1447", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1448">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1449"
                            >
                              <span
                                className={ui.className("tasks-list-1450", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-1450"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1451"
                                >
                                  <span
                                    className={ui.className("tasks-list-1452", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1452"
                                  >
                                    {ui.text("tasks-list-1453", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1454">
                                {ui.text("tasks-list-1455", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1456">
                            <span
                              className={ui.className("tasks-list-1457", "age")}
                              data-native-key="tasks-list-1457"
                            >
                              {ui.text("tasks-list-1458", "0 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1459">
                            <span
                              className={ui.className("tasks-list-1460", "due")}
                              data-native-key="tasks-list-1460"
                            >
                              {ui.text("tasks-list-1461", "06 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1462">{ui.text("tasks-list-1463", "This Week")}</td>
                          <td data-native-key="tasks-list-1464"></td>
                          <td data-native-key="tasks-list-1465"></td>
                          <td data-native-key="tasks-list-1466">
                            <button
                              className={ui.className("tasks-list-1467", "btn sm")}
                              data-rem={"TSK-1922"}
                              type={"button"}
                              data-native-key="tasks-list-1467"
                              onClick={(event) => ui.activate("tasks-list-1467", event)}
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
                                data-native-key="tasks-list-1468"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1469"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1470", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1471") && (
                        <tr
                          className={ui.className("tasks-list-1471", "rw")}
                          data-t={"TSK-1934"}
                          data-native-key="tasks-list-1471"
                          onClick={(event) => ui.activate("tasks-list-1471", event)}
                        >
                          <td data-native-key="tasks-list-1472">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1473", "rs")}
                              data-native-key="tasks-list-1473"
                              checked={ui.checked("tasks-list-1473", false)}
                              onChange={(event) => ui.change("tasks-list-1473", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1474">
                            <b data-native-key="tasks-list-1475">
                              {ui.text(
                                "tasks-list-1476",
                                "Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1477">
                              {ui.text("tasks-list-1478", "TSK-1934 · Sri Lakshmi Dairy Products Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1479">
                            <span
                              className={ui.className("tasks-list-1480", "pr High")}
                              data-native-key="tasks-list-1480"
                            >
                              {ui.text("tasks-list-1481", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1482">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1483"
                            >
                              <span
                                className={ui.className("tasks-list-1484", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-1484"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1485"
                                >
                                  <span
                                    className={ui.className("tasks-list-1486", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1486"
                                  >
                                    {ui.text("tasks-list-1487", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1488">
                                {ui.text("tasks-list-1489", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1490">
                            <span
                              className={ui.className("tasks-list-1491", "age")}
                              data-native-key="tasks-list-1491"
                            >
                              {ui.text("tasks-list-1492", "3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1493">
                            <span
                              className={ui.className("tasks-list-1494", "due")}
                              data-native-key="tasks-list-1494"
                            >
                              {ui.text("tasks-list-1495", "06 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1496">{ui.text("tasks-list-1497", "This Week")}</td>
                          <td data-native-key="tasks-list-1498"></td>
                          <td data-native-key="tasks-list-1499"></td>
                          <td data-native-key="tasks-list-1500">
                            <button
                              className={ui.className("tasks-list-1501", "btn sm")}
                              data-rem={"TSK-1934"}
                              type={"button"}
                              data-native-key="tasks-list-1501"
                              onClick={(event) => ui.activate("tasks-list-1501", event)}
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
                                data-native-key="tasks-list-1502"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1503"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1504", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1505") && (
                        <tr
                          className={ui.className("tasks-list-1505", "rw")}
                          data-t={"TSK-1923"}
                          data-native-key="tasks-list-1505"
                          onClick={(event) => ui.activate("tasks-list-1505", event)}
                        >
                          <td data-native-key="tasks-list-1506">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1507", "rs")}
                              data-native-key="tasks-list-1507"
                              checked={ui.checked("tasks-list-1507", false)}
                              onChange={(event) => ui.change("tasks-list-1507", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1508">
                            <b data-native-key="tasks-list-1509">
                              {ui.text("tasks-list-1510", "Follow up · Rourkela Steel Re-Rolling Mills Ltd")}
                            </b>
                            <small data-native-key="tasks-list-1511">
                              {ui.text("tasks-list-1512", "TSK-1923 · Rourkela Steel Re-Rolling Mills Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1513">
                            <span
                              className={ui.className("tasks-list-1514", "pr High")}
                              data-native-key="tasks-list-1514"
                            >
                              {ui.text("tasks-list-1515", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1516">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1517"
                            >
                              <span
                                className={ui.className("tasks-list-1518", "avs")}
                                title={"Bijay Nayak"}
                                data-native-key="tasks-list-1518"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1519"
                                >
                                  <span
                                    className={ui.className("tasks-list-1520", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1520"
                                  >
                                    {ui.text("tasks-list-1521", "BN")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1522">
                                {ui.text("tasks-list-1523", "Bijay Nayak")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1524">
                            <span
                              className={ui.className("tasks-list-1525", "age")}
                              data-native-key="tasks-list-1525"
                            >
                              {ui.text("tasks-list-1526", "3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1527">
                            <span
                              className={ui.className("tasks-list-1528", "due")}
                              data-native-key="tasks-list-1528"
                            >
                              {ui.text("tasks-list-1529", "07 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1530">{ui.text("tasks-list-1531", "To-Do")}</td>
                          <td data-native-key="tasks-list-1532"></td>
                          <td data-native-key="tasks-list-1533"></td>
                          <td data-native-key="tasks-list-1534">
                            <button
                              className={ui.className("tasks-list-1535", "btn sm")}
                              data-rem={"TSK-1923"}
                              type={"button"}
                              data-native-key="tasks-list-1535"
                              onClick={(event) => ui.activate("tasks-list-1535", event)}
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
                                data-native-key="tasks-list-1536"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1537"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1538", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1539") && (
                        <tr
                          className={ui.className("tasks-list-1539", "rw")}
                          data-t={"TSK-1924"}
                          data-native-key="tasks-list-1539"
                          onClick={(event) => ui.activate("tasks-list-1539", event)}
                        >
                          <td data-native-key="tasks-list-1540">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1541", "rs")}
                              data-native-key="tasks-list-1541"
                              checked={ui.checked("tasks-list-1541", false)}
                              onChange={(event) => ui.change("tasks-list-1541", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1542">
                            <b data-native-key="tasks-list-1543">
                              {ui.text("tasks-list-1544", "Follow up · Nashik Bio Pharma Ltd")}
                            </b>
                            <small data-native-key="tasks-list-1545">
                              {ui.text("tasks-list-1546", "TSK-1924 · Nashik Bio Pharma Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1547">
                            <span
                              className={ui.className("tasks-list-1548", "pr Medium")}
                              data-native-key="tasks-list-1548"
                            >
                              {ui.text("tasks-list-1549", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1550">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1551"
                            >
                              <span
                                className={ui.className("tasks-list-1552", "avs")}
                                title={"Amit Patil"}
                                data-native-key="tasks-list-1552"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1553"
                                >
                                  <span
                                    className={ui.className("tasks-list-1554", "avt")}
                                    title={"Amit Patil"}
                                    style={{
                                      background: "#9D174D",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1554"
                                  >
                                    {ui.text("tasks-list-1555", "AP")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1556">
                                {ui.text("tasks-list-1557", "Amit Patil")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1558">
                            <span
                              className={ui.className("tasks-list-1559", "age")}
                              data-native-key="tasks-list-1559"
                            >
                              {ui.text("tasks-list-1560", "-1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1561">
                            <span
                              className={ui.className("tasks-list-1562", "due")}
                              data-native-key="tasks-list-1562"
                            >
                              {ui.text("tasks-list-1563", "07 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1564">{ui.text("tasks-list-1565", "To-Do")}</td>
                          <td data-native-key="tasks-list-1566"></td>
                          <td data-native-key="tasks-list-1567"></td>
                          <td data-native-key="tasks-list-1568">
                            <button
                              className={ui.className("tasks-list-1569", "btn sm")}
                              data-rem={"TSK-1924"}
                              type={"button"}
                              data-native-key="tasks-list-1569"
                              onClick={(event) => ui.activate("tasks-list-1569", event)}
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
                                data-native-key="tasks-list-1570"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1571"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1572", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1573") && (
                        <tr
                          className={ui.className("tasks-list-1573", "rw")}
                          data-t={"TSK-1938"}
                          data-native-key="tasks-list-1573"
                          onClick={(event) => ui.activate("tasks-list-1573", event)}
                        >
                          <td data-native-key="tasks-list-1574">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1575", "rs")}
                              data-native-key="tasks-list-1575"
                              checked={ui.checked("tasks-list-1575", false)}
                              onChange={(event) => ui.change("tasks-list-1575", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1576">
                            <b data-native-key="tasks-list-1577">
                              {ui.text(
                                "tasks-list-1578",
                                "Krishna Galvanisers – first call with the plant manager",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1579">
                              {ui.text("tasks-list-1580", "TSK-1938 · Krishna Galvanisers")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1581">
                            <span
                              className={ui.className("tasks-list-1582", "pr Medium")}
                              data-native-key="tasks-list-1582"
                            >
                              {ui.text("tasks-list-1583", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1584">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1585"
                            >
                              <span
                                className={ui.className("tasks-list-1586", "avs")}
                                title={"Bijay Nayak"}
                                data-native-key="tasks-list-1586"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1587"
                                >
                                  <span
                                    className={ui.className("tasks-list-1588", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1588"
                                  >
                                    {ui.text("tasks-list-1589", "BN")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1590">
                                {ui.text("tasks-list-1591", "Bijay Nayak")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1592">
                            <span
                              className={ui.className("tasks-list-1593", "age")}
                              data-native-key="tasks-list-1593"
                            >
                              {ui.text("tasks-list-1594", "1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1595">
                            <span
                              className={ui.className("tasks-list-1596", "due")}
                              data-native-key="tasks-list-1596"
                            >
                              {ui.text("tasks-list-1597", "07 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1598">{ui.text("tasks-list-1599", "This Week")}</td>
                          <td data-native-key="tasks-list-1600"></td>
                          <td data-native-key="tasks-list-1601"></td>
                          <td data-native-key="tasks-list-1602">
                            <button
                              className={ui.className("tasks-list-1603", "btn sm")}
                              data-rem={"TSK-1938"}
                              type={"button"}
                              data-native-key="tasks-list-1603"
                              onClick={(event) => ui.activate("tasks-list-1603", event)}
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
                                data-native-key="tasks-list-1604"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1605"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1606", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1607") && (
                        <tr
                          className={ui.className("tasks-list-1607", "rw")}
                          data-t={"TSK-1702"}
                          data-native-key="tasks-list-1607"
                          onClick={(event) => ui.activate("tasks-list-1607", event)}
                        >
                          <td data-native-key="tasks-list-1608">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1609", "rs")}
                              data-native-key="tasks-list-1609"
                              checked={ui.checked("tasks-list-1609", false)}
                              onChange={(event) => ui.change("tasks-list-1609", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1610">
                            <b data-native-key="tasks-list-1611">
                              {ui.text("tasks-list-1612", "Krupa Tiffin Centre – manifold installation")}
                            </b>
                            <small data-native-key="tasks-list-1613">
                              {ui.text("tasks-list-1614", "TSK-1702 · Krupa Tiffin Centre")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1615">
                            <span
                              className={ui.className("tasks-list-1616", "pr High")}
                              data-native-key="tasks-list-1616"
                            >
                              {ui.text("tasks-list-1617", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1618">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1619"
                            >
                              <span
                                className={ui.className("tasks-list-1620", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-1620"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1621"
                                >
                                  <span
                                    className={ui.className("tasks-list-1622", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1622"
                                  >
                                    {ui.text("tasks-list-1623", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1624">
                                {ui.text("tasks-list-1625", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1626">
                            <span
                              className={ui.className("tasks-list-1627", "age old")}
                              data-native-key="tasks-list-1627"
                            >
                              {ui.text("tasks-list-1628", "159 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1629">
                            <span
                              className={ui.className("tasks-list-1630", "due")}
                              data-native-key="tasks-list-1630"
                            >
                              {ui.text("tasks-list-1631", "08 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1632">
                            {ui.text("tasks-list-1633", "In Progress")}
                          </td>
                          <td data-native-key="tasks-list-1634"></td>
                          <td data-native-key="tasks-list-1635"></td>
                          <td data-native-key="tasks-list-1636">
                            <button
                              className={ui.className("tasks-list-1637", "btn sm")}
                              data-rem={"TSK-1702"}
                              type={"button"}
                              data-native-key="tasks-list-1637"
                              onClick={(event) => ui.activate("tasks-list-1637", event)}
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
                                data-native-key="tasks-list-1638"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1639"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1640", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1641") && (
                        <tr
                          className={ui.className("tasks-list-1641", "rw")}
                          data-t={"TSK-1925"}
                          data-native-key="tasks-list-1641"
                          onClick={(event) => ui.activate("tasks-list-1641", event)}
                        >
                          <td data-native-key="tasks-list-1642">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1643", "rs")}
                              data-native-key="tasks-list-1643"
                              checked={ui.checked("tasks-list-1643", false)}
                              onChange={(event) => ui.change("tasks-list-1643", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1644">
                            <b data-native-key="tasks-list-1645">
                              {ui.text("tasks-list-1646", "Follow up · Venus Polymers")}
                            </b>
                            <small data-native-key="tasks-list-1647">
                              {ui.text("tasks-list-1648", "TSK-1925 · Venus Polymers")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1649">
                            <span
                              className={ui.className("tasks-list-1650", "pr High")}
                              data-native-key="tasks-list-1650"
                            >
                              {ui.text("tasks-list-1651", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1652">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1653"
                            >
                              <span
                                className={ui.className("tasks-list-1654", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-1654"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1655"
                                >
                                  <span
                                    className={ui.className("tasks-list-1656", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1656"
                                  >
                                    {ui.text("tasks-list-1657", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1658">
                                {ui.text("tasks-list-1659", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1660">
                            <span
                              className={ui.className("tasks-list-1661", "age")}
                              data-native-key="tasks-list-1661"
                            >
                              {ui.text("tasks-list-1662", "3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1663">
                            <span
                              className={ui.className("tasks-list-1664", "due")}
                              data-native-key="tasks-list-1664"
                            >
                              {ui.text("tasks-list-1665", "08 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1666">{ui.text("tasks-list-1667", "To-Do")}</td>
                          <td data-native-key="tasks-list-1668"></td>
                          <td data-native-key="tasks-list-1669"></td>
                          <td data-native-key="tasks-list-1670">
                            <button
                              className={ui.className("tasks-list-1671", "btn sm")}
                              data-rem={"TSK-1925"}
                              type={"button"}
                              data-native-key="tasks-list-1671"
                              onClick={(event) => ui.activate("tasks-list-1671", event)}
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
                                data-native-key="tasks-list-1672"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1673"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1674", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1675") && (
                        <tr
                          className={ui.className("tasks-list-1675", "rw")}
                          data-t={"TSK-1926"}
                          data-native-key="tasks-list-1675"
                          onClick={(event) => ui.activate("tasks-list-1675", event)}
                        >
                          <td data-native-key="tasks-list-1676">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1677", "rs")}
                              data-native-key="tasks-list-1677"
                              checked={ui.checked("tasks-list-1677", false)}
                              onChange={(event) => ui.change("tasks-list-1677", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1678">
                            <b data-native-key="tasks-list-1679">
                              {ui.text("tasks-list-1680", "Assign an owner · Ciro Pharma Pvt Ltd")}
                            </b>
                            <small data-native-key="tasks-list-1681">
                              {ui.text("tasks-list-1682", "TSK-1926 · Ciro Pharma Pvt Ltd")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1683">
                            <span
                              className={ui.className("tasks-list-1684", "pr Low")}
                              data-native-key="tasks-list-1684"
                            >
                              {ui.text("tasks-list-1685", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1686">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1687"
                            >
                              <span
                                className={ui.className("tasks-list-1688", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-1688"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1689"
                                >
                                  <span
                                    className={ui.className("tasks-list-1690", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1690"
                                  >
                                    {ui.text("tasks-list-1691", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1692">
                                {ui.text("tasks-list-1693", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1694">
                            <span
                              className={ui.className("tasks-list-1695", "age")}
                              data-native-key="tasks-list-1695"
                            >
                              {ui.text("tasks-list-1696", "-3 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1697">
                            <span
                              className={ui.className("tasks-list-1698", "due")}
                              data-native-key="tasks-list-1698"
                            >
                              {ui.text("tasks-list-1699", "08 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1700">{ui.text("tasks-list-1701", "To-Do")}</td>
                          <td data-native-key="tasks-list-1702"></td>
                          <td data-native-key="tasks-list-1703"></td>
                          <td data-native-key="tasks-list-1704">
                            <button
                              className={ui.className("tasks-list-1705", "btn sm")}
                              data-rem={"TSK-1926"}
                              type={"button"}
                              data-native-key="tasks-list-1705"
                              onClick={(event) => ui.activate("tasks-list-1705", event)}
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
                                data-native-key="tasks-list-1706"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1707"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1708", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1709") && (
                        <tr
                          className={ui.className("tasks-list-1709", "rw")}
                          data-t={"TSK-1927"}
                          data-native-key="tasks-list-1709"
                          onClick={(event) => ui.activate("tasks-list-1709", event)}
                        >
                          <td data-native-key="tasks-list-1710">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1711", "rs")}
                              data-native-key="tasks-list-1711"
                              checked={ui.checked("tasks-list-1711", false)}
                              onChange={(event) => ui.change("tasks-list-1711", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1712">
                            <b data-native-key="tasks-list-1713">
                              {ui.text("tasks-list-1714", "Follow up · Guntur Spices & Foods")}
                            </b>
                            <small data-native-key="tasks-list-1715">
                              {ui.text("tasks-list-1716", "TSK-1927 · Guntur Spices & Foods")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1717">
                            <span
                              className={ui.className("tasks-list-1718", "pr Medium")}
                              data-native-key="tasks-list-1718"
                            >
                              {ui.text("tasks-list-1719", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1720">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1721"
                            >
                              <span
                                className={ui.className("tasks-list-1722", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-1722"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1723"
                                >
                                  <span
                                    className={ui.className("tasks-list-1724", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1724"
                                  >
                                    {ui.text("tasks-list-1725", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1726">
                                {ui.text("tasks-list-1727", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1728">
                            <span
                              className={ui.className("tasks-list-1729", "age")}
                              data-native-key="tasks-list-1729"
                            >
                              {ui.text("tasks-list-1730", "2 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1731">
                            <span
                              className={ui.className("tasks-list-1732", "due")}
                              data-native-key="tasks-list-1732"
                            >
                              {ui.text("tasks-list-1733", "08 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1734">{ui.text("tasks-list-1735", "To-Do")}</td>
                          <td data-native-key="tasks-list-1736"></td>
                          <td data-native-key="tasks-list-1737"></td>
                          <td data-native-key="tasks-list-1738">
                            <button
                              className={ui.className("tasks-list-1739", "btn sm")}
                              data-rem={"TSK-1927"}
                              type={"button"}
                              data-native-key="tasks-list-1739"
                              onClick={(event) => ui.activate("tasks-list-1739", event)}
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
                                data-native-key="tasks-list-1740"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1741"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1742", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1743") && (
                        <tr
                          className={ui.className("tasks-list-1743", "rw")}
                          data-t={"TSK-1935"}
                          data-native-key="tasks-list-1743"
                          onClick={(event) => ui.activate("tasks-list-1743", event)}
                        >
                          <td data-native-key="tasks-list-1744">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1745", "rs")}
                              data-native-key="tasks-list-1745"
                              checked={ui.checked("tasks-list-1745", false)}
                              onChange={(event) => ui.change("tasks-list-1745", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1746">
                            <b data-native-key="tasks-list-1747">
                              {ui.text(
                                "tasks-list-1748",
                                "Mahaveer Textile Processors – send TEaaS tariff options",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1749">
                              {ui.text("tasks-list-1750", "TSK-1935 · Mahaveer Textile Processors")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1751">
                            <span
                              className={ui.className("tasks-list-1752", "pr Medium")}
                              data-native-key="tasks-list-1752"
                            >
                              {ui.text("tasks-list-1753", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1754">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1755"
                            >
                              <span
                                className={ui.className("tasks-list-1756", "avs")}
                                title={"Amit Patil"}
                                data-native-key="tasks-list-1756"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1757"
                                >
                                  <span
                                    className={ui.className("tasks-list-1758", "avt")}
                                    title={"Amit Patil"}
                                    style={{
                                      background: "#9D174D",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1758"
                                  >
                                    {ui.text("tasks-list-1759", "AP")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1760">
                                {ui.text("tasks-list-1761", "Amit Patil")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1762">
                            <span
                              className={ui.className("tasks-list-1763", "age")}
                              data-native-key="tasks-list-1763"
                            >
                              {ui.text("tasks-list-1764", "2 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1765">
                            <span
                              className={ui.className("tasks-list-1766", "due")}
                              data-native-key="tasks-list-1766"
                            >
                              {ui.text("tasks-list-1767", "08 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1768">{ui.text("tasks-list-1769", "This Week")}</td>
                          <td data-native-key="tasks-list-1770"></td>
                          <td data-native-key="tasks-list-1771"></td>
                          <td data-native-key="tasks-list-1772">
                            <button
                              className={ui.className("tasks-list-1773", "btn sm")}
                              data-rem={"TSK-1935"}
                              type={"button"}
                              data-native-key="tasks-list-1773"
                              onClick={(event) => ui.activate("tasks-list-1773", event)}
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
                                data-native-key="tasks-list-1774"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1775"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1776", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1777") && (
                        <tr
                          className={ui.className("tasks-list-1777", "rw")}
                          data-t={"TSK-1928"}
                          data-native-key="tasks-list-1777"
                          onClick={(event) => ui.activate("tasks-list-1777", event)}
                        >
                          <td data-native-key="tasks-list-1778">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1779", "rs")}
                              data-native-key="tasks-list-1779"
                              checked={ui.checked("tasks-list-1779", false)}
                              onChange={(event) => ui.change("tasks-list-1779", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1780">
                            <b data-native-key="tasks-list-1781">
                              {ui.text("tasks-list-1782", "Follow up · Hubli Textile Processors")}
                            </b>
                            <small data-native-key="tasks-list-1783">
                              {ui.text("tasks-list-1784", "TSK-1928 · Hubli Textile Processors")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1785">
                            <span
                              className={ui.className("tasks-list-1786", "pr High")}
                              data-native-key="tasks-list-1786"
                            >
                              {ui.text("tasks-list-1787", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1788">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1789"
                            >
                              <span
                                className={ui.className("tasks-list-1790", "avs")}
                                title={"Ravi Teja"}
                                data-native-key="tasks-list-1790"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1791"
                                >
                                  <span
                                    className={ui.className("tasks-list-1792", "avt")}
                                    title={"Ravi Teja"}
                                    style={{
                                      background: "#B45309",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1792"
                                  >
                                    {ui.text("tasks-list-1793", "RT")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1794">
                                {ui.text("tasks-list-1795", "Ravi Teja")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1796">
                            <span
                              className={ui.className("tasks-list-1797", "age")}
                              data-native-key="tasks-list-1797"
                            >
                              {ui.text("tasks-list-1798", "1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1799">
                            <span
                              className={ui.className("tasks-list-1800", "due")}
                              data-native-key="tasks-list-1800"
                            >
                              {ui.text("tasks-list-1801", "09 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1802">{ui.text("tasks-list-1803", "To-Do")}</td>
                          <td data-native-key="tasks-list-1804"></td>
                          <td data-native-key="tasks-list-1805"></td>
                          <td data-native-key="tasks-list-1806">
                            <button
                              className={ui.className("tasks-list-1807", "btn sm")}
                              data-rem={"TSK-1928"}
                              type={"button"}
                              data-native-key="tasks-list-1807"
                              onClick={(event) => ui.activate("tasks-list-1807", event)}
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
                                data-native-key="tasks-list-1808"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1809"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1810", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1811") && (
                        <tr
                          className={ui.className("tasks-list-1811", "rw")}
                          data-t={"TSK-1933"}
                          data-native-key="tasks-list-1811"
                          onClick={(event) => ui.activate("tasks-list-1811", event)}
                        >
                          <td data-native-key="tasks-list-1812">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1813", "rs")}
                              data-native-key="tasks-list-1813"
                              checked={ui.checked("tasks-list-1813", false)}
                              onChange={(event) => ui.change("tasks-list-1813", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1814">
                            <b data-native-key="tasks-list-1815">
                              {ui.text(
                                "tasks-list-1816",
                                "Hyderabad Food Court Co. – site visit at the Hitec City food court",
                              )}
                            </b>
                            <small data-native-key="tasks-list-1817">
                              {ui.text("tasks-list-1818", "TSK-1933 · Hyderabad Food Court Co.")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1819">
                            <span
                              className={ui.className("tasks-list-1820", "pr Medium")}
                              data-native-key="tasks-list-1820"
                            >
                              {ui.text("tasks-list-1821", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1822">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1823"
                            >
                              <span
                                className={ui.className("tasks-list-1824", "avs")}
                                title={"Naveen Kumar S"}
                                data-native-key="tasks-list-1824"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1825"
                                >
                                  <span
                                    className={ui.className("tasks-list-1826", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1826"
                                  >
                                    {ui.text("tasks-list-1827", "NK")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1828">
                                {ui.text("tasks-list-1829", "Naveen Kumar S")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1830">
                            <span
                              className={ui.className("tasks-list-1831", "age")}
                              data-native-key="tasks-list-1831"
                            >
                              {ui.text("tasks-list-1832", "1 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1833">
                            <span
                              className={ui.className("tasks-list-1834", "due")}
                              data-native-key="tasks-list-1834"
                            >
                              {ui.text("tasks-list-1835", "09 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1836">{ui.text("tasks-list-1837", "This Week")}</td>
                          <td data-native-key="tasks-list-1838"></td>
                          <td data-native-key="tasks-list-1839"></td>
                          <td data-native-key="tasks-list-1840">
                            <button
                              className={ui.className("tasks-list-1841", "btn sm")}
                              data-rem={"TSK-1933"}
                              type={"button"}
                              data-native-key="tasks-list-1841"
                              onClick={(event) => ui.activate("tasks-list-1841", event)}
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
                                data-native-key="tasks-list-1842"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1843"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1844", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1845") && (
                        <tr
                          className={ui.className("tasks-list-1845", "rw")}
                          data-t={"TSK-1904"}
                          data-native-key="tasks-list-1845"
                          onClick={(event) => ui.activate("tasks-list-1845", event)}
                        >
                          <td data-native-key="tasks-list-1846">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1847", "rs")}
                              data-native-key="tasks-list-1847"
                              checked={ui.checked("tasks-list-1847", false)}
                              onChange={(event) => ui.change("tasks-list-1847", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1848">
                            <b data-native-key="tasks-list-1849">
                              {ui.text("tasks-list-1850", "Khadyam Tiffins – collect KYC documents")}
                            </b>
                            <small data-native-key="tasks-list-1851">
                              {ui.text("tasks-list-1852", "TSK-1904 · Khadyam Tiffins")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1853">
                            <span
                              className={ui.className("tasks-list-1854", "pr Low")}
                              data-native-key="tasks-list-1854"
                            >
                              {ui.text("tasks-list-1855", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1856">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1857"
                            >
                              <span
                                className={ui.className("tasks-list-1858", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-1858"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1859"
                                >
                                  <span
                                    className={ui.className("tasks-list-1860", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1860"
                                  >
                                    {ui.text("tasks-list-1861", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1862">
                                {ui.text("tasks-list-1863", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1864">
                            <span
                              className={ui.className("tasks-list-1865", "age old")}
                              data-native-key="tasks-list-1865"
                            >
                              {ui.text("tasks-list-1866", "48 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1867">
                            <span
                              className={ui.className("tasks-list-1868", "due")}
                              data-native-key="tasks-list-1868"
                            >
                              {ui.text("tasks-list-1869", "10 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1870">{ui.text("tasks-list-1871", "To-Do")}</td>
                          <td data-native-key="tasks-list-1872"></td>
                          <td data-native-key="tasks-list-1873"></td>
                          <td data-native-key="tasks-list-1874">
                            <button
                              className={ui.className("tasks-list-1875", "btn sm")}
                              data-rem={"TSK-1904"}
                              type={"button"}
                              data-native-key="tasks-list-1875"
                              onClick={(event) => ui.activate("tasks-list-1875", event)}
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
                                data-native-key="tasks-list-1876"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1877"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1878", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1879") && (
                        <tr
                          className={ui.className("tasks-list-1879", "rw")}
                          data-t={"TSK-1929"}
                          data-native-key="tasks-list-1879"
                          onClick={(event) => ui.activate("tasks-list-1879", event)}
                        >
                          <td data-native-key="tasks-list-1880">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1881", "rs")}
                              data-native-key="tasks-list-1881"
                              checked={ui.checked("tasks-list-1881", false)}
                              onChange={(event) => ui.change("tasks-list-1881", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1882">
                            <b data-native-key="tasks-list-1883">
                              {ui.text("tasks-list-1884", "Follow up · Utkal Dairy Cooperative")}
                            </b>
                            <small data-native-key="tasks-list-1885">
                              {ui.text("tasks-list-1886", "TSK-1929 · Utkal Dairy Cooperative")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1887">
                            <span
                              className={ui.className("tasks-list-1888", "pr Low")}
                              data-native-key="tasks-list-1888"
                            >
                              {ui.text("tasks-list-1889", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1890">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1891"
                            >
                              <span
                                className={ui.className("tasks-list-1892", "avs")}
                                title={"Bijay Nayak"}
                                data-native-key="tasks-list-1892"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1893"
                                >
                                  <span
                                    className={ui.className("tasks-list-1894", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1894"
                                  >
                                    {ui.text("tasks-list-1895", "BN")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1896">
                                {ui.text("tasks-list-1897", "Bijay Nayak")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1898">
                            <span
                              className={ui.className("tasks-list-1899", "age")}
                              data-native-key="tasks-list-1899"
                            >
                              {ui.text("tasks-list-1900", "-5 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1901">
                            <span
                              className={ui.className("tasks-list-1902", "due")}
                              data-native-key="tasks-list-1902"
                            >
                              {ui.text("tasks-list-1903", "10 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1904">{ui.text("tasks-list-1905", "To-Do")}</td>
                          <td data-native-key="tasks-list-1906"></td>
                          <td data-native-key="tasks-list-1907"></td>
                          <td data-native-key="tasks-list-1908">
                            <button
                              className={ui.className("tasks-list-1909", "btn sm")}
                              data-rem={"TSK-1929"}
                              type={"button"}
                              data-native-key="tasks-list-1909"
                              onClick={(event) => ui.activate("tasks-list-1909", event)}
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
                                data-native-key="tasks-list-1910"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1911"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1912", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1913") && (
                        <tr
                          className={ui.className("tasks-list-1913", "rw")}
                          data-t={"TSK-1879"}
                          data-native-key="tasks-list-1913"
                          onClick={(event) => ui.activate("tasks-list-1913", event)}
                        >
                          <td data-native-key="tasks-list-1914">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1915", "rs")}
                              data-native-key="tasks-list-1915"
                              checked={ui.checked("tasks-list-1915", false)}
                              onChange={(event) => ui.change("tasks-list-1915", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1916">
                            <b data-native-key="tasks-list-1917">
                              {ui.text("tasks-list-1918", "Vendor KYC – Shree Gas Equipments")}
                            </b>
                            <small data-native-key="tasks-list-1919">
                              {ui.text("tasks-list-1920", "TSK-1879")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1921">
                            <span
                              className={ui.className("tasks-list-1922", "pr Low")}
                              data-native-key="tasks-list-1922"
                            >
                              {ui.text("tasks-list-1923", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1924">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1925"
                            >
                              <span
                                className={ui.className("tasks-list-1926", "avs")}
                                title={"Swapnil Rawal"}
                                data-native-key="tasks-list-1926"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1927"
                                >
                                  <span
                                    className={ui.className("tasks-list-1928", "avt")}
                                    title={"Swapnil Rawal"}
                                    style={{
                                      background: "#2563EB",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1928"
                                  >
                                    {ui.text("tasks-list-1929", "SR")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1930">
                                {ui.text("tasks-list-1931", "Swapnil Rawal")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1932">
                            <span
                              className={ui.className("tasks-list-1933", "age")}
                              data-native-key="tasks-list-1933"
                            >
                              {ui.text("tasks-list-1934", "8 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1935">
                            <span
                              className={ui.className("tasks-list-1936", "due")}
                              data-native-key="tasks-list-1936"
                            >
                              {ui.text("tasks-list-1937", "12 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1938">{ui.text("tasks-list-1939", "To-Do")}</td>
                          <td data-native-key="tasks-list-1940"></td>
                          <td data-native-key="tasks-list-1941"></td>
                          <td data-native-key="tasks-list-1942">
                            <button
                              className={ui.className("tasks-list-1943", "btn sm")}
                              data-rem={"TSK-1879"}
                              type={"button"}
                              data-native-key="tasks-list-1943"
                              onClick={(event) => ui.activate("tasks-list-1943", event)}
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
                                data-native-key="tasks-list-1944"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1945"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1946", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1947") && (
                        <tr
                          className={ui.className("tasks-list-1947", "rw")}
                          data-t={"TSK-1840"}
                          data-native-key="tasks-list-1947"
                          onClick={(event) => ui.activate("tasks-list-1947", event)}
                        >
                          <td data-native-key="tasks-list-1948">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1949", "rs")}
                              data-native-key="tasks-list-1949"
                              checked={ui.checked("tasks-list-1949", false)}
                              onChange={(event) => ui.change("tasks-list-1949", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1950">
                            <b data-native-key="tasks-list-1951">
                              {ui.text("tasks-list-1952", "Renew PESO licence documents")}
                            </b>
                            <small data-native-key="tasks-list-1953">
                              {ui.text("tasks-list-1954", "TSK-1840")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1955">
                            <span
                              className={ui.className("tasks-list-1956", "pr High")}
                              data-native-key="tasks-list-1956"
                            >
                              {ui.text("tasks-list-1957", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1958">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1959"
                            >
                              <span
                                className={ui.className("tasks-list-1960", "avs")}
                                title={"Swapnil Rawal"}
                                data-native-key="tasks-list-1960"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1961"
                                >
                                  <span
                                    className={ui.className("tasks-list-1962", "avt")}
                                    title={"Swapnil Rawal"}
                                    style={{
                                      background: "#2563EB",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1962"
                                  >
                                    {ui.text("tasks-list-1963", "SR")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1964">
                                {ui.text("tasks-list-1965", "Swapnil Rawal")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1966">
                            <span
                              className={ui.className("tasks-list-1967", "age old")}
                              data-native-key="tasks-list-1967"
                            >
                              {ui.text("tasks-list-1968", "31 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1969">
                            <span
                              className={ui.className("tasks-list-1970", "due")}
                              data-native-key="tasks-list-1970"
                            >
                              {ui.text("tasks-list-1971", "15 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1972">{ui.text("tasks-list-1973", "To-Do")}</td>
                          <td data-native-key="tasks-list-1974"></td>
                          <td data-native-key="tasks-list-1975"></td>
                          <td data-native-key="tasks-list-1976">
                            <button
                              className={ui.className("tasks-list-1977", "btn sm")}
                              data-rem={"TSK-1840"}
                              type={"button"}
                              data-native-key="tasks-list-1977"
                              onClick={(event) => ui.activate("tasks-list-1977", event)}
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
                                data-native-key="tasks-list-1978"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-1979"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-1980", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-1981") && (
                        <tr
                          className={ui.className("tasks-list-1981", "rw")}
                          data-t={"TSK-1930"}
                          data-native-key="tasks-list-1981"
                          onClick={(event) => ui.activate("tasks-list-1981", event)}
                        >
                          <td data-native-key="tasks-list-1982">
                            <input
                              type={"checkbox"}
                              className={ui.className("tasks-list-1983", "rs")}
                              data-native-key="tasks-list-1983"
                              checked={ui.checked("tasks-list-1983", false)}
                              onChange={(event) => ui.change("tasks-list-1983", event.target.checked, event)}
                            />
                          </td>
                          <td data-native-key="tasks-list-1984">
                            <b data-native-key="tasks-list-1985">
                              {ui.text("tasks-list-1986", "Follow up · SAPL Industries")}
                            </b>
                            <small data-native-key="tasks-list-1987">
                              {ui.text("tasks-list-1988", "TSK-1930 · SAPL Industries")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-1989">
                            <span
                              className={ui.className("tasks-list-1990", "pr Medium")}
                              data-native-key="tasks-list-1990"
                            >
                              {ui.text("tasks-list-1991", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-1992">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-1993"
                            >
                              <span
                                className={ui.className("tasks-list-1994", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-1994"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-1995"
                                >
                                  <span
                                    className={ui.className("tasks-list-1996", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-1996"
                                  >
                                    {ui.text("tasks-list-1997", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-1998">
                                {ui.text("tasks-list-1999", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2000">
                            <span
                              className={ui.className("tasks-list-2001", "age")}
                              data-native-key="tasks-list-2001"
                            >
                              {ui.text("tasks-list-2002", "18 d")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2003">
                            <span
                              className={ui.className("tasks-list-2004", "due")}
                              data-native-key="tasks-list-2004"
                            >
                              {ui.text("tasks-list-2005", "15 Dec 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2006">{ui.text("tasks-list-2007", "To-Do")}</td>
                          <td data-native-key="tasks-list-2008"></td>
                          <td data-native-key="tasks-list-2009"></td>
                          <td data-native-key="tasks-list-2010">
                            <button
                              className={ui.className("tasks-list-2011", "btn sm")}
                              data-rem={"TSK-1930"}
                              type={"button"}
                              data-native-key="tasks-list-2011"
                              onClick={(event) => ui.activate("tasks-list-2011", event)}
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
                                data-native-key="tasks-list-2012"
                              >
                                <path
                                  d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                                  data-native-key="tasks-list-2013"
                                ></path>
                              </svg>
                              {ui.text("tasks-list-2014", "Remind")}
                            </button>
                          </td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-2015") && (
                        <tr
                          className={ui.className("tasks-list-2015", "rw")}
                          data-t={"TSK-1571"}
                          data-native-key="tasks-list-2015"
                          onClick={(event) => ui.activate("tasks-list-2015", event)}
                        >
                          <td data-native-key="tasks-list-2016"></td>
                          <td data-native-key="tasks-list-2017">
                            <b data-native-key="tasks-list-2018">
                              {ui.text("tasks-list-2019", "Nilachal Bakery")}
                            </b>
                            <small data-native-key="tasks-list-2020">
                              {ui.text("tasks-list-2021", "TSK-1571 · Nilachal Bakery")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-2022">
                            <span
                              className={ui.className("tasks-list-2023", "pr Low")}
                              data-native-key="tasks-list-2023"
                            >
                              {ui.text("tasks-list-2024", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2025">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-2026"
                            >
                              <span
                                className={ui.className("tasks-list-2027", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-2027"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-2028"
                                >
                                  <span
                                    className={ui.className("tasks-list-2029", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-2029"
                                  >
                                    {ui.text("tasks-list-2030", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-2031">
                                {ui.text("tasks-list-2032", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2033">
                            <span
                              className={ui.className("tasks-list-2034", "note")}
                              data-native-key="tasks-list-2034"
                            >
                              {ui.text("tasks-list-2035", "—")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2036">
                            <span
                              className={ui.className("tasks-list-2037", "due")}
                              data-native-key="tasks-list-2037"
                            >
                              {ui.text("tasks-list-2038", "05 May 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2039">{ui.text("tasks-list-2040", "Done")}</td>
                          <td data-native-key="tasks-list-2041"></td>
                          <td data-native-key="tasks-list-2042"></td>
                          <td data-native-key="tasks-list-2043"></td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-2044") && (
                        <tr
                          className={ui.className("tasks-list-2044", "rw")}
                          data-t={"TSK-1580"}
                          data-native-key="tasks-list-2044"
                          onClick={(event) => ui.activate("tasks-list-2044", event)}
                        >
                          <td data-native-key="tasks-list-2045"></td>
                          <td data-native-key="tasks-list-2046">
                            <b data-native-key="tasks-list-2047">
                              {ui.text("tasks-list-2048", "Sheela Foam Limited")}
                            </b>
                            <small data-native-key="tasks-list-2049">
                              {ui.text("tasks-list-2050", "TSK-1580 · Sheela Foam Limited")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-2051">
                            <span
                              className={ui.className("tasks-list-2052", "pr Medium")}
                              data-native-key="tasks-list-2052"
                            >
                              {ui.text("tasks-list-2053", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2054">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-2055"
                            >
                              <span
                                className={ui.className("tasks-list-2056", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-2056"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-2057"
                                >
                                  <span
                                    className={ui.className("tasks-list-2058", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-2058"
                                  >
                                    {ui.text("tasks-list-2059", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-2060">
                                {ui.text("tasks-list-2061", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2062">
                            <span
                              className={ui.className("tasks-list-2063", "note")}
                              data-native-key="tasks-list-2063"
                            >
                              {ui.text("tasks-list-2064", "—")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2065">
                            <span
                              className={ui.className("tasks-list-2066", "due")}
                              data-native-key="tasks-list-2066"
                            >
                              {ui.text("tasks-list-2067", "14 May 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2068">{ui.text("tasks-list-2069", "Done")}</td>
                          <td data-native-key="tasks-list-2070"></td>
                          <td data-native-key="tasks-list-2071"></td>
                          <td data-native-key="tasks-list-2072"></td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-2073") && (
                        <tr
                          className={ui.className("tasks-list-2073", "rw")}
                          data-t={"TSK-1640"}
                          data-native-key="tasks-list-2073"
                          onClick={(event) => ui.activate("tasks-list-2073", event)}
                        >
                          <td data-native-key="tasks-list-2074"></td>
                          <td data-native-key="tasks-list-2075">
                            <b data-native-key="tasks-list-2076">
                              {ui.text("tasks-list-2077", "Call SAPL Industries on 25 June")}
                            </b>
                            <small data-native-key="tasks-list-2078">
                              {ui.text("tasks-list-2079", "TSK-1640 · SAPL Industries")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-2080">
                            <span
                              className={ui.className("tasks-list-2081", "pr Medium")}
                              data-native-key="tasks-list-2081"
                            >
                              {ui.text("tasks-list-2082", "Medium")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2083">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-2084"
                            >
                              <span
                                className={ui.className("tasks-list-2085", "avs")}
                                title={"Dhiraj"}
                                data-native-key="tasks-list-2085"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-2086"
                                >
                                  <span
                                    className={ui.className("tasks-list-2087", "avt")}
                                    title={"Dhiraj"}
                                    style={{
                                      background: "#E0574F",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-2087"
                                  >
                                    {ui.text("tasks-list-2088", "D")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-2089">
                                {ui.text("tasks-list-2090", "Dhiraj")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2091">
                            <span
                              className={ui.className("tasks-list-2092", "note")}
                              data-native-key="tasks-list-2092"
                            >
                              {ui.text("tasks-list-2093", "—")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2094">
                            <span
                              className={ui.className("tasks-list-2095", "due")}
                              data-native-key="tasks-list-2095"
                            >
                              {ui.text("tasks-list-2096", "25 Jun 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2097">{ui.text("tasks-list-2098", "Done")}</td>
                          <td data-native-key="tasks-list-2099"></td>
                          <td data-native-key="tasks-list-2100"></td>
                          <td data-native-key="tasks-list-2101"></td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-2102") && (
                        <tr
                          className={ui.className("tasks-list-2102", "rw")}
                          data-t={"TSK-1755"}
                          data-native-key="tasks-list-2102"
                          onClick={(event) => ui.activate("tasks-list-2102", event)}
                        >
                          <td data-native-key="tasks-list-2103"></td>
                          <td data-native-key="tasks-list-2104">
                            <b data-native-key="tasks-list-2105">
                              {ui.text("tasks-list-2106", "Karachi Bakery")}
                            </b>
                            <small data-native-key="tasks-list-2107">
                              {ui.text("tasks-list-2108", "TSK-1755 · Karachi Bakery")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-2109">
                            <span
                              className={ui.className("tasks-list-2110", "pr Low")}
                              data-native-key="tasks-list-2110"
                            >
                              {ui.text("tasks-list-2111", "Low")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2112">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-2113"
                            >
                              <span
                                className={ui.className("tasks-list-2114", "avs")}
                                title={"Sneha Verma"}
                                data-native-key="tasks-list-2114"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-2115"
                                >
                                  <span
                                    className={ui.className("tasks-list-2116", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-2116"
                                  >
                                    {ui.text("tasks-list-2117", "SV")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-2118">
                                {ui.text("tasks-list-2119", "Sneha Verma")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2120">
                            <span
                              className={ui.className("tasks-list-2121", "note")}
                              data-native-key="tasks-list-2121"
                            >
                              {ui.text("tasks-list-2122", "—")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2123">
                            <span
                              className={ui.className("tasks-list-2124", "due")}
                              data-native-key="tasks-list-2124"
                            >
                              {ui.text("tasks-list-2125", "01 Sep 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2126">{ui.text("tasks-list-2127", "Done")}</td>
                          <td data-native-key="tasks-list-2128"></td>
                          <td data-native-key="tasks-list-2129"></td>
                          <td data-native-key="tasks-list-2130"></td>
                        </tr>
                      )}
                      {ui.visible("tasks-list-2131") && (
                        <tr
                          className={ui.className("tasks-list-2131", "rw")}
                          data-t={"TSK-1849"}
                          data-native-key="tasks-list-2131"
                          onClick={(event) => ui.activate("tasks-list-2131", event)}
                        >
                          <td data-native-key="tasks-list-2132"></td>
                          <td data-native-key="tasks-list-2133">
                            <b data-native-key="tasks-list-2134">
                              {ui.text("tasks-list-2135", "Venus Polymers – energy audit data")}
                            </b>
                            <small data-native-key="tasks-list-2136">
                              {ui.text("tasks-list-2137", "TSK-1849 · Venus Polymers")}
                            </small>
                          </td>
                          <td data-native-key="tasks-list-2138">
                            <span
                              className={ui.className("tasks-list-2139", "pr High")}
                              data-native-key="tasks-list-2139"
                            >
                              {ui.text("tasks-list-2140", "High")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2141">
                            <span
                              style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                              data-native-key="tasks-list-2142"
                            >
                              <span
                                className={ui.className("tasks-list-2143", "avs")}
                                title={"Akshay"}
                                data-native-key="tasks-list-2143"
                              >
                                <span
                                  style={{
                                    display: "inline-flex",
                                    marginLeft: "0px",
                                    borderRadius: "50%",
                                    boxShadow: "0 0 0 2px #fff",
                                  }}
                                  data-native-key="tasks-list-2144"
                                >
                                  <span
                                    className={ui.className("tasks-list-2145", "avt")}
                                    title={"Akshay"}
                                    style={{
                                      background: "#A855F7",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="tasks-list-2145"
                                  >
                                    {ui.text("tasks-list-2146", "A")}
                                  </span>
                                </span>
                              </span>
                              <span style={{ marginLeft: "7px" }} data-native-key="tasks-list-2147">
                                {ui.text("tasks-list-2148", "Akshay")}
                              </span>
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2149">
                            <span
                              className={ui.className("tasks-list-2150", "note")}
                              data-native-key="tasks-list-2150"
                            >
                              {ui.text("tasks-list-2151", "—")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2152">
                            <span
                              className={ui.className("tasks-list-2153", "due")}
                              data-native-key="tasks-list-2153"
                            >
                              {ui.text("tasks-list-2154", "30 Nov 2026")}
                            </span>
                          </td>
                          <td data-native-key="tasks-list-2155">{ui.text("tasks-list-2156", "Done")}</td>
                          <td data-native-key="tasks-list-2157"></td>
                          <td data-native-key="tasks-list-2158"></td>
                          <td data-native-key="tasks-list-2159"></td>
                        </tr>
                      )}
                    </>,
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
  );
}
