// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksTlScreen({ ui, shell = false }) {
  if (shell) return <TasksTlContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="tasks-tl">
      <aside className={ui.className("tasks-tl-1", "side")} data-native-key="tasks-tl-1">
        {ui.text("tasks-tl-2", "\n  ")}
        <div className={ui.className("tasks-tl-3", "brand")} data-native-key="tasks-tl-3">
          <img
            className={ui.className("tasks-tl-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="tasks-tl-4"
          />
        </div>
        {ui.text("tasks-tl-5", "\n  ")}
        <nav
          className={ui.className("tasks-tl-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="tasks-tl-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="tasks-tl-7"
            onClick={(event) => ui.activate("tasks-tl-7", event)}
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
              data-native-key="tasks-tl-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-tl-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="tasks-tl-10"></path>
            </svg>
            {ui.text("tasks-tl-11", "Today")}
            <span className={ui.className("tasks-tl-12", "nw")} data-native-key="tasks-tl-12">
              {ui.text("tasks-tl-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="tasks-tl-14"
            onClick={(event) => ui.activate("tasks-tl-14", event)}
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
              data-native-key="tasks-tl-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-tl-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-tl-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-tl-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-tl-19"></rect>
            </svg>
            {ui.text("tasks-tl-20", "Dashboard")}
            <span className={ui.className("tasks-tl-21", "nw")} data-native-key="tasks-tl-21">
              {ui.text("tasks-tl-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            className={ui.className("tasks-tl-23", "on")}
            aria-current={"page"}
            title={"Opens the Tasks tab"}
            data-native-key="tasks-tl-23"
            onClick={(event) => ui.activate("tasks-tl-23", event)}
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
              data-native-key="tasks-tl-24"
            >
              <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="tasks-tl-25"></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="tasks-tl-26"></path>
            </svg>
            {ui.text("tasks-tl-27", "Tasks")}
            <span
              className={ui.className("tasks-tl-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="tasks-tl-28"
              onClick={(event) => ui.activate("tasks-tl-28", event)}
            >
              {ui.text("tasks-tl-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="tasks-tl-30"
            onClick={(event) => ui.activate("tasks-tl-30", event)}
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
              data-native-key="tasks-tl-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-tl-32"></path>
            </svg>
            {ui.text("tasks-tl-33", "Leads")}
            <span
              className={ui.className("tasks-tl-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="tasks-tl-34"
              onClick={(event) => ui.activate("tasks-tl-34", event)}
            >
              {ui.text("tasks-tl-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="tasks-tl-36"
            onClick={(event) => ui.activate("tasks-tl-36", event)}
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
              data-native-key="tasks-tl-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-tl-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-tl-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-tl-40"></circle>
            </svg>
            {ui.text("tasks-tl-41", "Vendors")}
            <span
              className={ui.className("tasks-tl-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="tasks-tl-42"
              onClick={(event) => ui.activate("tasks-tl-42", event)}
            >
              {ui.text("tasks-tl-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="tasks-tl-44"
            onClick={(event) => ui.activate("tasks-tl-44", event)}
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
              data-native-key="tasks-tl-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-tl-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-tl-47"></path>
            </svg>
            {ui.text("tasks-tl-48", "Inventory")}
            <span className={ui.className("tasks-tl-49", "nw")} data-native-key="tasks-tl-49">
              {ui.text("tasks-tl-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="tasks-tl-51"
            onClick={(event) => ui.activate("tasks-tl-51", event)}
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
              data-native-key="tasks-tl-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-tl-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-tl-54"></path>
            </svg>
            {ui.text("tasks-tl-55", "People")}
            <span className={ui.className("tasks-tl-56", "nw")} data-native-key="tasks-tl-56">
              {ui.text("tasks-tl-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="tasks-tl-58"
            onClick={(event) => ui.activate("tasks-tl-58", event)}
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
              data-native-key="tasks-tl-59"
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="tasks-tl-60"></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-tl-61"></path>
            </svg>
            {ui.text("tasks-tl-62", "Leave")}
            <span className={ui.className("tasks-tl-63", "nw")} data-native-key="tasks-tl-63">
              {ui.text("tasks-tl-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="tasks-tl-65"
            onClick={(event) => ui.activate("tasks-tl-65", event)}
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
              data-native-key="tasks-tl-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-tl-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="tasks-tl-68"
              ></path>
            </svg>
            {ui.text("tasks-tl-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="tasks-tl-70"
            onClick={(event) => ui.activate("tasks-tl-70", event)}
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
              data-native-key="tasks-tl-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="tasks-tl-72"
              ></path>
            </svg>
            {ui.text("tasks-tl-73", "Announcements")}
            <span className={ui.className("tasks-tl-74", "nw")} data-native-key="tasks-tl-74">
              {ui.text("tasks-tl-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="tasks-tl-76"
            onClick={(event) => ui.activate("tasks-tl-76", event)}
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
              data-native-key="tasks-tl-77"
            >
              <path d={"M3 3v18h18"} data-native-key="tasks-tl-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-tl-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-tl-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-tl-81"></rect>
            </svg>
            {ui.text("tasks-tl-82", "Reports")}
          </a>
          <h6 data-native-key="tasks-tl-83">{ui.text("tasks-tl-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="tasks-tl-85"
            onClick={(event) => ui.activate("tasks-tl-85", event)}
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
              data-native-key="tasks-tl-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="tasks-tl-87"
              ></path>
            </svg>
            {ui.text("tasks-tl-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="tasks-tl-89"
            onClick={(event) => ui.activate("tasks-tl-89", event)}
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
              data-native-key="tasks-tl-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-tl-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="tasks-tl-92"
              ></path>
            </svg>
            {ui.text("tasks-tl-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="tasks-tl-94"
            onClick={(event) => ui.activate("tasks-tl-94", event)}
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
              data-native-key="tasks-tl-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-tl-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="tasks-tl-97"></path>
            </svg>
            {ui.text("tasks-tl-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="tasks-tl-99"
            onClick={(event) => ui.activate("tasks-tl-99", event)}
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
              data-native-key="tasks-tl-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="tasks-tl-101"
              ></path>
            </svg>
            {ui.text("tasks-tl-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="tasks-tl-103"
            onClick={(event) => ui.activate("tasks-tl-103", event)}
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
              data-native-key="tasks-tl-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-tl-105"></path>
            </svg>
            {ui.text("tasks-tl-106", "System activity")}
            <span className={ui.className("tasks-tl-107", "nw")} data-native-key="tasks-tl-107">
              {ui.text("tasks-tl-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="tasks-tl-109"
            onClick={(event) => ui.activate("tasks-tl-109", event)}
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
              data-native-key="tasks-tl-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-tl-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-tl-112"></path>
            </svg>
            {ui.text("tasks-tl-113", "Reporting timings")}
            <span className={ui.className("tasks-tl-114", "nw")} data-native-key="tasks-tl-114">
              {ui.text("tasks-tl-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="tasks-tl-116"
            onClick={(event) => ui.activate("tasks-tl-116", event)}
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
              data-native-key="tasks-tl-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-tl-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="tasks-tl-119"
              ></path>
            </svg>
            {ui.text("tasks-tl-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="tasks-tl-121"
            onClick={(event) => ui.activate("tasks-tl-121", event)}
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
              data-native-key="tasks-tl-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="tasks-tl-123"
              ></path>
            </svg>
            {ui.text("tasks-tl-124", "Trash")}
            <span className={ui.className("tasks-tl-125", "nw")} data-native-key="tasks-tl-125">
              {ui.text("tasks-tl-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("tasks-tl-127", "\n  ")}
        <div
          className={ui.className("tasks-tl-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="tasks-tl-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("tasks-tl-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="tasks-tl-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="tasks-tl-131">
            <div className={ui.className("tasks-tl-132", "ws-name")} data-native-key="tasks-tl-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("tasks-tl-134", "ws-meta")} data-native-key="tasks-tl-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("tasks-tl-136", "\n")}
      </aside>
      {ui.text("tasks-tl-137", "\n")}
      <div className={ui.className("tasks-tl-138", "main")} data-native-key="tasks-tl-138">
        {ui.text("tasks-tl-139", "\n  ")}
        <header className={ui.className("tasks-tl-140", "top")} data-native-key="tasks-tl-140">
          {ui.text("tasks-tl-141", "\n    ")}
          <div className={ui.className("tasks-tl-142", "crumb")} id={"crumb"} data-native-key="tasks-tl-142">
            {ui.text("tasks-tl-143", "Workspace › ")}
            <b data-native-key="tasks-tl-144">{ui.text("tasks-tl-145", "Tasks")}</b>
          </div>
          {ui.text("tasks-tl-146", "\n    ")}
          <div
            className={ui.className("tasks-tl-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-tl-147"
            onClick={(event) => ui.activate("tasks-tl-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-tl-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-tl-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-tl-150"></path>
            </svg>
            {ui.text("tasks-tl-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-tl-152", "\n    ")}
          {ui.text("tasks-tl-153", "\n    ")}
          <div
            className={ui.className("tasks-tl-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-tl-154"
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
              data-native-key="tasks-tl-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-tl-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-tl-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-tl-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-tl-159">
              <b data-native-key="tasks-tl-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-tl-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-tl-164", "\n  ")}
        </header>
        {ui.text("tasks-tl-165", "\n  ")}
        <TasksTlContent ui={ui} />
        {ui.text("tasks-tl-757", "\n")}
      </div>
      {ui.text("tasks-tl-758", "\n")}
      <div
        className={ui.className("tasks-tl-759", "toast")}
        id={"toast"}
        data-native-key="tasks-tl-759"
      ></div>
      {ui.text("tasks-tl-760", "\n\n\n\n")}
    </div>
  );
}
function TasksTlContent({ ui }) {
  return (
        <div className={ui.className("tasks-tl-166", "wrap")} id={"view"} data-native-key="tasks-tl-166">
          <button
            className={ui.className("tasks-tl-167", "back")}
            id={"tback"}
            type={"button"}
            data-native-key="tasks-tl-167"
            onClick={(event) => ui.activate("tasks-tl-167", event)}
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
              data-native-key="tasks-tl-168"
            >
              <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-tl-169"></path>
            </svg>
            {ui.text("tasks-tl-170", " Back to Today")}
          </button>
          <div className={ui.className("tasks-tl-171", "vt")} data-native-key="tasks-tl-171">
            <button
              data-v={"board"}
              type={"button"}
              data-native-key="tasks-tl-172"
              onClick={(event) => ui.activate("tasks-tl-172", event)}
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
                data-native-key="tasks-tl-173"
              >
                <rect
                  x={"3"}
                  y={"4"}
                  width={"5"}
                  height={"16"}
                  rx={"1"}
                  data-native-key="tasks-tl-174"
                ></rect>
                <rect
                  x={"10"}
                  y={"4"}
                  width={"5"}
                  height={"11"}
                  rx={"1"}
                  data-native-key="tasks-tl-175"
                ></rect>
                <rect
                  x={"17"}
                  y={"4"}
                  width={"4"}
                  height={"7"}
                  rx={"1"}
                  data-native-key="tasks-tl-176"
                ></rect>
              </svg>
              {ui.text("tasks-tl-177", "Board")}
            </button>
            <button
              data-v={"list"}
              type={"button"}
              data-native-key="tasks-tl-178"
              onClick={(event) => ui.activate("tasks-tl-178", event)}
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
                data-native-key="tasks-tl-179"
              >
                <path d={"M4 6h16M4 12h16M4 18h16"} data-native-key="tasks-tl-180"></path>
              </svg>
              {ui.text("tasks-tl-181", "List")}
            </button>
            <button
              data-v={"cal"}
              type={"button"}
              data-native-key="tasks-tl-182"
              onClick={(event) => ui.activate("tasks-tl-182", event)}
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
                data-native-key="tasks-tl-183"
              >
                <rect
                  x={"4"}
                  y={"5"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="tasks-tl-184"
                ></rect>
                <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-tl-185"></path>
              </svg>
              {ui.text("tasks-tl-186", "Calendar")}
            </button>
            <button
              data-v={"tl"}
              className={ui.className("tasks-tl-187", "on")}
              type={"button"}
              data-native-key="tasks-tl-187"
              onClick={(event) => ui.activate("tasks-tl-187", event)}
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
                data-native-key="tasks-tl-188"
              >
                <path d={"M4 20V10M10 20V4M16 20v-7M22 20H2"} data-native-key="tasks-tl-189"></path>
              </svg>
              {ui.text("tasks-tl-190", "Timeline")}
            </button>
            <div className={ui.className("tasks-tl-191", "r")} data-native-key="tasks-tl-191">
              <button
                className={ui.className("tasks-tl-192", "btn ghost")}
                id={"ttrash"}
                type={"button"}
                data-native-key="tasks-tl-192"
                onClick={(event) => ui.activate("tasks-tl-192", event)}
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
                  data-native-key="tasks-tl-193"
                >
                  <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-tl-194"></path>
                </svg>
                {ui.text("tasks-tl-195", "Trash · 1")}
              </button>
              <button
                className={ui.className("tasks-tl-196", "btn pri")}
                id={"tnew"}
                type={"button"}
                data-native-key="tasks-tl-196"
                onClick={(event) => ui.activate("tasks-tl-196", event)}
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
                  data-native-key="tasks-tl-197"
                >
                  <path d={"M12 5v14M5 12h14"} data-native-key="tasks-tl-198"></path>
                </svg>
                {ui.text("tasks-tl-199", "New task")}
              </button>
            </div>
          </div>
          <div className={ui.className("tasks-tl-200", "fbar")} data-native-key="tasks-tl-200">
            <div className={ui.className("tasks-tl-201", "fl")} data-native-key="tasks-tl-201">
              <label data-native-key="tasks-tl-202">{ui.text("tasks-tl-203", "Search")}</label>
              <label
                className={ui.className("tasks-tl-204", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="tasks-tl-204"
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
                  data-native-key="tasks-tl-205"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-tl-206"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="tasks-tl-207"></path>
                </svg>
                <input
                  id={"tq"}
                  placeholder={"Task or customer"}
                  style={{ width: "150px" }}
                  data-native-key="tasks-tl-208"
                  value={ui.value("tasks-tl-208", "")}
                  onChange={(event) => ui.change("tasks-tl-208", event.target.value, event)}
                />
              </label>
            </div>
            <div className={ui.className("tasks-tl-209", "fl")} data-native-key="tasks-tl-209">
              <label data-native-key="tasks-tl-210">{ui.text("tasks-tl-211", "Date")}</label>
              <div className={ui.className("tasks-tl-212", "grp")} data-native-key="tasks-tl-212">
                <select
                  className={ui.className("tasks-tl-213", "sel")}
                  id={"tfield"}
                  data-native-key="tasks-tl-213"
                  value={ui.value("tasks-tl-213", "due")}
                  onChange={(event) => ui.change("tasks-tl-213", event.target.value, event)}
                >
                  <option data-native-key="tasks-tl-214">{ui.text("tasks-tl-215", "Due date")}</option>
                  <option data-native-key="tasks-tl-216">{ui.text("tasks-tl-217", "Created date")}</option>
                  <option data-native-key="tasks-tl-218">{ui.text("tasks-tl-219", "Last modified")}</option>
                </select>
                <select
                  className={ui.className("tasks-tl-220", "sel")}
                  id={"tdate"}
                  data-native-key="tasks-tl-220"
                  value={ui.value("tasks-tl-220", "any")}
                  onChange={(event) => ui.change("tasks-tl-220", event.target.value, event)}
                >
                  <option data-native-key="tasks-tl-221">{ui.text("tasks-tl-222", "Any time")}</option>
                  <option data-native-key="tasks-tl-223">{ui.text("tasks-tl-224", "Overdue")}</option>
                  <option data-native-key="tasks-tl-225">{ui.text("tasks-tl-226", "Due today")}</option>
                  <option data-native-key="tasks-tl-227">{ui.text("tasks-tl-228", "Due this week")}</option>
                  <option data-native-key="tasks-tl-229">{ui.text("tasks-tl-230", "Next 7 days")}</option>
                  <option data-native-key="tasks-tl-231">{ui.text("tasks-tl-232", "This month")}</option>
                  <option data-native-key="tasks-tl-233">{ui.text("tasks-tl-234", "Custom range")}</option>
                </select>
              </div>
            </div>
            <div className={ui.className("tasks-tl-235", "fl")} data-native-key="tasks-tl-235">
              <label title={"Days since the task was created"} data-native-key="tasks-tl-236">
                {ui.text("tasks-tl-237", "Age · days open")}
              </label>
              <select
                className={ui.className("tasks-tl-238", "sel")}
                id={"tage"}
                data-native-key="tasks-tl-238"
                value={ui.value("tasks-tl-238", "any")}
                onChange={(event) => ui.change("tasks-tl-238", event.target.value, event)}
              >
                <option data-native-key="tasks-tl-239">{ui.text("tasks-tl-240", "Any age")}</option>
                <option data-native-key="tasks-tl-241">{ui.text("tasks-tl-242", "0 – 7 days")}</option>
                <option data-native-key="tasks-tl-243">{ui.text("tasks-tl-244", "8 – 15 days")}</option>
                <option data-native-key="tasks-tl-245">{ui.text("tasks-tl-246", "16 – 30 days")}</option>
                <option data-native-key="tasks-tl-247">{ui.text("tasks-tl-248", "More than 30 days")}</option>
              </select>
            </div>
            <div className={ui.className("tasks-tl-249", "fl")} data-native-key="tasks-tl-249">
              <label data-native-key="tasks-tl-250">{ui.text("tasks-tl-251", "Member name")}</label>
              <div className={ui.className("tasks-tl-252", "mdd")} data-native-key="tasks-tl-252">
                <button
                  className={ui.className("tasks-tl-253", "mbtn")}
                  id={"tmem"}
                  type={"button"}
                  data-native-key="tasks-tl-253"
                  onClick={(event) => ui.activate("tasks-tl-253", event)}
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
                    data-native-key="tasks-tl-254"
                  >
                    <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="tasks-tl-255"></circle>
                    <path
                      d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                      data-native-key="tasks-tl-256"
                    ></path>
                  </svg>
                  {ui.text("tasks-tl-257", "All members")}
                  <svg
                    width={"13"}
                    height={"13"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="tasks-tl-258"
                  >
                    <path d={"m6 9 6 6 6-6"} data-native-key="tasks-tl-259"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className={ui.className("tasks-tl-260", "fl")} data-native-key="tasks-tl-260">
              <label data-native-key="tasks-tl-261">{ui.text("tasks-tl-262", "Priority")}</label>
              <div className={ui.className("tasks-tl-263", "grp")} data-native-key="tasks-tl-263">
                <button
                  className={ui.className("tasks-tl-264", "pc")}
                  data-pri={"Urgent"}
                  type={"button"}
                  data-native-key="tasks-tl-264"
                  onClick={(event) => ui.activate("tasks-tl-264", event)}
                >
                  <i style={{ background: "#B5472B" }} data-native-key="tasks-tl-265"></i>
                  {ui.text("tasks-tl-266", "Urgent")}
                </button>
                <button
                  className={ui.className("tasks-tl-267", "pc")}
                  data-pri={"High"}
                  type={"button"}
                  data-native-key="tasks-tl-267"
                  onClick={(event) => ui.activate("tasks-tl-267", event)}
                >
                  <i style={{ background: "#C9A14A" }} data-native-key="tasks-tl-268"></i>
                  {ui.text("tasks-tl-269", "High")}
                </button>
                <button
                  className={ui.className("tasks-tl-270", "pc")}
                  data-pri={"Medium"}
                  type={"button"}
                  data-native-key="tasks-tl-270"
                  onClick={(event) => ui.activate("tasks-tl-270", event)}
                >
                  <i style={{ background: "#2F5D8A" }} data-native-key="tasks-tl-271"></i>
                  {ui.text("tasks-tl-272", "Medium")}
                </button>
                <button
                  className={ui.className("tasks-tl-273", "pc")}
                  data-pri={"Low"}
                  type={"button"}
                  data-native-key="tasks-tl-273"
                  onClick={(event) => ui.activate("tasks-tl-273", event)}
                >
                  <i style={{ background: "#9AA19C" }} data-native-key="tasks-tl-274"></i>
                  {ui.text("tasks-tl-275", "Low")}
                </button>
              </div>
            </div>
          </div>
          <div id={"tres"} data-native-key="tasks-tl-276">
            <div className={ui.className("tasks-tl-277", "afl")} data-native-key="tasks-tl-277">
              <span data-native-key="tasks-tl-278">
                {ui.text("tasks-tl-279", "Showing ")}
                <b style={{ color: "var(--ink)" }} data-native-key="tasks-tl-280">
                  {ui.text("tasks-tl-281", String(ui.taskTimeline?.filteredCount ?? 0))}
                </b>
                {ui.text("tasks-tl-282", ` of ${ui.taskTimeline?.totalCount ?? 0} tasks`)}
              </span>
            </div>
            <div
              className={ui.className("tasks-tl-283", "note")}
              style={{ margin: "4px 0 8px" }}
              data-native-key="tasks-tl-283"
            >
              {ui.text("tasks-tl-284", `Each bar runs from creation to due date · ${ui.taskTimeline?.rangeLabel || 'No task dates'}`)}
            </div>
            <div className="v4tl tasks-timeline-live">
              <div className="v4tlh">
                <span />
                <div>
                  {ui.taskTimeline?.ticks.map((tick) => <span key={tick.date} style={{ left: `${tick.left}%` }}>{tick.label}</span>)}
                  {ui.taskTimeline?.todayLeft != null && <i className="v4now" style={{ left: `${ui.taskTimeline.todayLeft}%` }} />}
                </div>
              </div>
              {ui.taskTimeline?.rows.map((task) => (
                <a href="#" className="v4tlr" key={task.id} title={`${task.displayTitle} · ${task.startDate} to ${task.endDate}`} onClick={(event) => { event.preventDefault(); ui.openTask(task.id) }}>
                  <span><b>{task.displayTitle}</b><small>{[task.assigneeNames || 'Unassigned', task.priority || 'No priority'].join(' · ')}</small></span>
                  <div>
                    <i className={`${task.done ? 'done' : task.overdue ? 'over' : ''}`} style={{ left: `${task.left}%`, width: `${task.width}%` }} />
                    {ui.taskTimeline?.todayLeft != null && <em className="v4now" style={{ left: `${ui.taskTimeline.todayLeft}%` }} />}
                  </div>
                </a>
              ))}
              {!ui.taskTimeline?.rows.length && <div className="tasks-timeline-empty">{ui.taskTimeline?.loading ? 'Loading tasks…' : 'No tasks match these filters.'}</div>}
            </div>
            <div className="tasks-timeline-static" aria-hidden="true">
            <div className={ui.className("tasks-tl-285", "v4tl")} data-native-key="tasks-tl-285">
              <div className={ui.className("tasks-tl-286", "v4tlh")} data-native-key="tasks-tl-286">
                <span data-native-key="tasks-tl-287"></span>
                <div data-native-key="tasks-tl-288">
                  <span style={{ left: "0" }} data-native-key="tasks-tl-289">
                    {ui.text("tasks-tl-290", "1 Nov")}
                  </span>
                  <span style={{ left: "22.950819672131146%" }} data-native-key="tasks-tl-291">
                    {ui.text("tasks-tl-292", "15 Nov")}
                  </span>
                  <span style={{ left: "49.18032786885246%" }} data-native-key="tasks-tl-293">
                    {ui.text("tasks-tl-294", "1 Dec")}
                  </span>
                  <span style={{ left: "72.1311475409836%" }} data-native-key="tasks-tl-295">
                    {ui.text("tasks-tl-296", "15 Dec")}
                  </span>
                  <i
                    className={ui.className("tasks-tl-297", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-297"
                  ></i>
                </div>
              </div>
              <a
                href={"#"}
                className={ui.className("tasks-tl-298", "v4tlr")}
                data-topen={"TSK-1902"}
                data-native-key="tasks-tl-298"
                onClick={(event) => ui.activate("tasks-tl-298", event)}
              >
                <span data-native-key="tasks-tl-299">
                  <b data-native-key="tasks-tl-300">
                    {ui.text("tasks-tl-301", "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
                  </b>
                  <small data-native-key="tasks-tl-302">
                    {ui.text("tasks-tl-303", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-304">
                  <i
                    className={ui.className("tasks-tl-305", "over")}
                    style={{ left: "0%", width: "44.26229508196721%" }}
                    data-native-key="tasks-tl-305"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-306", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-306"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-307", "v4tlr")}
                data-topen={"TSK-1905"}
                data-native-key="tasks-tl-307"
                onClick={(event) => ui.activate("tasks-tl-307", event)}
              >
                <span data-native-key="tasks-tl-308">
                  <b data-native-key="tasks-tl-309">
                    {ui.text("tasks-tl-310", "Follow up · Hyderabad Forgings")}
                  </b>
                  <small data-native-key="tasks-tl-311">{ui.text("tasks-tl-312", "Akshay · Medium")}</small>
                </span>
                <div data-native-key="tasks-tl-313">
                  <i
                    className={ui.className("tasks-tl-314", "over")}
                    style={{ left: "39.34426229508197%", width: "6.5573770491803245%" }}
                    data-native-key="tasks-tl-314"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-315", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-315"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-316", "v4tlr")}
                data-topen={"TSK-1849"}
                data-native-key="tasks-tl-316"
                onClick={(event) => ui.activate("tasks-tl-316", event)}
              >
                <span data-native-key="tasks-tl-317">
                  <b data-native-key="tasks-tl-318">
                    {ui.text("tasks-tl-319", "Venus Polymers – energy audit data")}
                  </b>
                  <small data-native-key="tasks-tl-320">{ui.text("tasks-tl-321", "Akshay · High")}</small>
                </span>
                <div data-native-key="tasks-tl-322">
                  <i
                    className={ui.className("tasks-tl-323", "done")}
                    style={{ left: "18.0327868852459%", width: "29.508196721311474%" }}
                    data-native-key="tasks-tl-323"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-324", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-324"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-325", "v4tlr")}
                data-topen={"TSK-1899"}
                data-native-key="tasks-tl-325"
                onClick={(event) => ui.activate("tasks-tl-325", event)}
              >
                <span data-native-key="tasks-tl-326">
                  <b data-native-key="tasks-tl-327">
                    {ui.text("tasks-tl-328", "Sri Balaji Family Dhaba – first cylinder delivery")}
                  </b>
                  <small data-native-key="tasks-tl-329">{ui.text("tasks-tl-330", "Akshay · Medium")}</small>
                </span>
                <div data-native-key="tasks-tl-331">
                  <i
                    className={ui.className("tasks-tl-332", "over")}
                    style={{ left: "0%", width: "49.18032786885246%" }}
                    data-native-key="tasks-tl-332"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-333", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-333"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-334", "v4tlr")}
                data-topen={"TSK-1906"}
                data-native-key="tasks-tl-334"
                onClick={(event) => ui.activate("tasks-tl-334", event)}
              >
                <span data-native-key="tasks-tl-335">
                  <b data-native-key="tasks-tl-336">
                    {ui.text("tasks-tl-337", "Follow up · Bharat Polymers")}
                  </b>
                  <small data-native-key="tasks-tl-338">
                    {ui.text("tasks-tl-339", "Ravi Kumar · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-340">
                  <i
                    className={ui.className("tasks-tl-341", "over")}
                    style={{ left: "44.26229508196721%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-341"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-342", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-342"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-343", "v4tlr")}
                data-topen={"TSK-1907"}
                data-native-key="tasks-tl-343"
                onClick={(event) => ui.activate("tasks-tl-343", event)}
              >
                <span data-native-key="tasks-tl-344">
                  <b data-native-key="tasks-tl-345">
                    {ui.text("tasks-tl-346", "Follow up · Cuttack Agro Oils Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-347">
                    {ui.text("tasks-tl-348", "Bijay Nayak · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-349">
                  <i
                    className={ui.className("tasks-tl-350", "over")}
                    style={{ left: "44.26229508196721%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-350"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-351", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-351"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-352", "v4tlr")}
                data-topen={"TSK-1851"}
                data-native-key="tasks-tl-352"
                onClick={(event) => ui.activate("tasks-tl-352", event)}
              >
                <span data-native-key="tasks-tl-353">
                  <b data-native-key="tasks-tl-354">
                    {ui.text("tasks-tl-355", "Annapurna Rice Mills – burner trial report")}
                  </b>
                  <small data-native-key="tasks-tl-356">{ui.text("tasks-tl-357", "Anil · Urgent")}</small>
                </span>
                <div data-native-key="tasks-tl-358">
                  <i
                    className={ui.className("tasks-tl-359", "over")}
                    style={{ left: "14.754098360655737%", width: "36.0655737704918%" }}
                    data-native-key="tasks-tl-359"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-360", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-360"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-361", "v4tlr")}
                data-topen={"TSK-1908"}
                data-native-key="tasks-tl-361"
                onClick={(event) => ui.activate("tasks-tl-361", event)}
              >
                <span data-native-key="tasks-tl-362">
                  <b data-native-key="tasks-tl-363">
                    {ui.text("tasks-tl-364", "Follow up · KNR Constructions Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-365">
                    {ui.text("tasks-tl-366", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-367">
                  <i
                    className={ui.className("tasks-tl-368", "over")}
                    style={{ left: "45.90163934426229%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-368"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-369", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-369"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-370", "v4tlr")}
                data-topen={"TSK-1909"}
                data-native-key="tasks-tl-370"
                onClick={(event) => ui.activate("tasks-tl-370", event)}
              >
                <span data-native-key="tasks-tl-371">
                  <b data-native-key="tasks-tl-372">
                    {ui.text("tasks-tl-373", "Follow up · Nellore Aqua Feeds Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-374">
                    {ui.text("tasks-tl-375", "Naveen Kumar S · Low")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-376">
                  <i
                    className={ui.className("tasks-tl-377", "over")}
                    style={{ left: "47.540983606557376%", width: "3.278688524590166%" }}
                    data-native-key="tasks-tl-377"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-378", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-378"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-379", "v4tlr")}
                data-topen={"TSK-1866"}
                data-native-key="tasks-tl-379"
                onClick={(event) => ui.activate("tasks-tl-379", event)}
              >
                <span data-native-key="tasks-tl-380">
                  <b data-native-key="tasks-tl-381">
                    {ui.text("tasks-tl-382", "Site survey – Bharat Polymers, Jeedimetla")}
                  </b>
                  <small data-native-key="tasks-tl-383">{ui.text("tasks-tl-384", "Ravi Kumar · High")}</small>
                </span>
                <div data-native-key="tasks-tl-385">
                  <i
                    className={ui.className("tasks-tl-386", "")}
                    style={{ left: "31.147540983606557%", width: "21.311475409836067%" }}
                    data-native-key="tasks-tl-386"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-387", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-387"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-388", "v4tlr")}
                data-topen={"TSK-1910"}
                data-native-key="tasks-tl-388"
                onClick={(event) => ui.activate("tasks-tl-388", event)}
              >
                <span data-native-key="tasks-tl-389">
                  <b data-native-key="tasks-tl-390">
                    {ui.text("tasks-tl-391", "Follow up · Kakatiya Foods")}
                  </b>
                  <small data-native-key="tasks-tl-392">{ui.text("tasks-tl-393", "Ravi Kumar · High")}</small>
                </span>
                <div data-native-key="tasks-tl-394">
                  <i
                    className={ui.className("tasks-tl-395", "")}
                    style={{ left: "52.459016393442624%", width: "1.5%" }}
                    data-native-key="tasks-tl-395"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-396", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-396"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-397", "v4tlr")}
                data-topen={"TSK-1911"}
                data-native-key="tasks-tl-397"
                onClick={(event) => ui.activate("tasks-tl-397", event)}
              >
                <span data-native-key="tasks-tl-398">
                  <b data-native-key="tasks-tl-399">
                    {ui.text("tasks-tl-400", "Follow up · SLMI Infra Projects Pvt Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-401">
                    {ui.text("tasks-tl-402", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-403">
                  <i
                    className={ui.className("tasks-tl-404", "")}
                    style={{ left: "47.540983606557376%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-404"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-405", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-405"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-406", "v4tlr")}
                data-topen={"TSK-1912"}
                data-native-key="tasks-tl-406"
                onClick={(event) => ui.activate("tasks-tl-406", event)}
              >
                <span data-native-key="tasks-tl-407">
                  <b data-native-key="tasks-tl-408">
                    {ui.text("tasks-tl-409", "Follow up · Paradip Agro Chemicals Pvt Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-410">
                    {ui.text("tasks-tl-411", "Bijay Nayak · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-412">
                  <i
                    className={ui.className("tasks-tl-413", "")}
                    style={{ left: "47.540983606557376%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-413"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-414", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-414"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-415", "v4tlr")}
                data-topen={"TSK-1937"}
                data-native-key="tasks-tl-415"
                onClick={(event) => ui.activate("tasks-tl-415", event)}
              >
                <span data-native-key="tasks-tl-416">
                  <b data-native-key="tasks-tl-417">
                    {ui.text("tasks-tl-418", "Godavari Rice Industries – call back after the harvest week")}
                  </b>
                  <small data-native-key="tasks-tl-419">
                    {ui.text("tasks-tl-420", "Naveen Kumar S · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-421">
                  <i
                    className={ui.className("tasks-tl-422", "")}
                    style={{ left: "45.90163934426229%", width: "6.557377049180332%" }}
                    data-native-key="tasks-tl-422"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-423", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-423"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-424", "v4tlr")}
                data-topen={"TSK-1873"}
                data-native-key="tasks-tl-424"
                onClick={(event) => ui.activate("tasks-tl-424", event)}
              >
                <span data-native-key="tasks-tl-425">
                  <b data-native-key="tasks-tl-426">
                    {ui.text("tasks-tl-427", "Send revised quote to MRK Castings")}
                  </b>
                  <small data-native-key="tasks-tl-428">
                    {ui.text("tasks-tl-429", "Sneha Verma · Urgent")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-430">
                  <i
                    className={ui.className("tasks-tl-431", "")}
                    style={{ left: "42.62295081967213%", width: "11.47540983606558%" }}
                    data-native-key="tasks-tl-431"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-432", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-432"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-433", "v4tlr")}
                data-topen={"TSK-1797"}
                data-native-key="tasks-tl-433"
                onClick={(event) => ui.activate("tasks-tl-433", event)}
              >
                <span data-native-key="tasks-tl-434">
                  <b data-native-key="tasks-tl-435">
                    {ui.text("tasks-tl-436", "Maryadha Ramana – cylinder bank sizing")}
                  </b>
                  <small data-native-key="tasks-tl-437">
                    {ui.text("tasks-tl-438", "Naveen Kumar S · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-439">
                  <i
                    className={ui.className("tasks-tl-440", "")}
                    style={{ left: "0%", width: "54.09836065573771%" }}
                    data-native-key="tasks-tl-440"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-441", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-441"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-442", "v4tlr")}
                data-topen={"TSK-1887"}
                data-native-key="tasks-tl-442"
                onClick={(event) => ui.activate("tasks-tl-442", event)}
              >
                <span data-native-key="tasks-tl-443">
                  <b data-native-key="tasks-tl-444">
                    {ui.text("tasks-tl-445", "Sri Venkateswara Industries – share site photos with design")}
                  </b>
                  <small data-native-key="tasks-tl-446">{ui.text("tasks-tl-447", "Anil · Low")}</small>
                </span>
                <div data-native-key="tasks-tl-448">
                  <i
                    className={ui.className("tasks-tl-449", "")}
                    style={{ left: "52.459016393442624%", width: "1.639344262295083%" }}
                    data-native-key="tasks-tl-449"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-450", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-450"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-451", "v4tlr")}
                data-topen={"TSK-1913"}
                data-native-key="tasks-tl-451"
                onClick={(event) => ui.activate("tasks-tl-451", event)}
              >
                <span data-native-key="tasks-tl-452">
                  <b data-native-key="tasks-tl-453">
                    {ui.text("tasks-tl-454", "Follow up · K2 Infragen Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-455">
                    {ui.text("tasks-tl-456", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-457">
                  <i
                    className={ui.className("tasks-tl-458", "")}
                    style={{ left: "50.81967213114754%", width: "3.278688524590166%" }}
                    data-native-key="tasks-tl-458"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-459", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-459"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-460", "v4tlr")}
                data-topen={"TSK-1914"}
                data-native-key="tasks-tl-460"
                onClick={(event) => ui.activate("tasks-tl-460", event)}
              >
                <span data-native-key="tasks-tl-461">
                  <b data-native-key="tasks-tl-462">
                    {ui.text("tasks-tl-463", "Follow up · Deccan Pharma canteen")}
                  </b>
                  <small data-native-key="tasks-tl-464">
                    {ui.text("tasks-tl-465", "Ravi Kumar · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-466">
                  <i
                    className={ui.className("tasks-tl-467", "")}
                    style={{ left: "49.18032786885246%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-467"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-468", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-468"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-469", "v4tlr")}
                data-topen={"TSK-1932"}
                data-native-key="tasks-tl-469"
                onClick={(event) => ui.activate("tasks-tl-469", event)}
              >
                <span data-native-key="tasks-tl-470">
                  <b data-native-key="tasks-tl-471">
                    {ui.text("tasks-tl-472", "Sunrise Hospitals – central kitchen – close the rate contract")}
                  </b>
                  <small data-native-key="tasks-tl-473">{ui.text("tasks-tl-474", "Akshay · High")}</small>
                </span>
                <div data-native-key="tasks-tl-475">
                  <i
                    className={ui.className("tasks-tl-476", "")}
                    style={{ left: "49.18032786885246%", width: "4.918032786885249%" }}
                    data-native-key="tasks-tl-476"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-477", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-477"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-478", "v4tlr")}
                data-topen={"TSK-1936"}
                data-native-key="tasks-tl-478"
                onClick={(event) => ui.activate("tasks-tl-478", event)}
              >
                <span data-native-key="tasks-tl-479">
                  <b data-native-key="tasks-tl-480">
                    {ui.text("tasks-tl-481", "Medchal Pharma Labs Pvt Ltd – follow up on the TEaaS proposal")}
                  </b>
                  <small data-native-key="tasks-tl-482">{ui.text("tasks-tl-483", "Akshay · High")}</small>
                </span>
                <div data-native-key="tasks-tl-484">
                  <i
                    className={ui.className("tasks-tl-485", "")}
                    style={{ left: "42.62295081967213%", width: "11.47540983606558%" }}
                    data-native-key="tasks-tl-485"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-486", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-486"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-487", "v4tlr")}
                data-topen={"TSK-1903"}
                data-native-key="tasks-tl-487"
                onClick={(event) => ui.activate("tasks-tl-487", event)}
              >
                <span data-native-key="tasks-tl-488">
                  <b data-native-key="tasks-tl-489">
                    {ui.text("tasks-tl-490", "Sangam Dhaba – commercial LPG pitch")}
                  </b>
                  <small data-native-key="tasks-tl-491">
                    {ui.text("tasks-tl-492", "Sneha Verma · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-493">
                  <i
                    className={ui.className("tasks-tl-494", "")}
                    style={{ left: "0%", width: "55.73770491803278%" }}
                    data-native-key="tasks-tl-494"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-495", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-495"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-496", "v4tlr")}
                data-topen={"TSK-1884"}
                data-native-key="tasks-tl-496"
                onClick={(event) => ui.activate("tasks-tl-496", event)}
              >
                <span data-native-key="tasks-tl-497">
                  <b data-native-key="tasks-tl-498">
                    {ui.text("tasks-tl-499", "Prepare LPG conversion proposal – Deccan Alloys")}
                  </b>
                  <small data-native-key="tasks-tl-500">
                    {ui.text("tasks-tl-501", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-502">
                  <i
                    className={ui.className("tasks-tl-503", "")}
                    style={{ left: "52.459016393442624%", width: "3.2786885245901587%" }}
                    data-native-key="tasks-tl-503"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-504", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-504"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-505", "v4tlr")}
                data-topen={"TSK-1915"}
                data-native-key="tasks-tl-505"
                onClick={(event) => ui.activate("tasks-tl-505", event)}
              >
                <span data-native-key="tasks-tl-506">
                  <b data-native-key="tasks-tl-507">
                    {ui.text("tasks-tl-508", "Assign an owner · Raghava Constructions (India) Pvt Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-509">{ui.text("tasks-tl-510", "Dhiraj · Low")}</small>
                </span>
                <div data-native-key="tasks-tl-511">
                  <i
                    className={ui.className("tasks-tl-512", "")}
                    style={{ left: "52.459016393442624%", width: "3.2786885245901587%" }}
                    data-native-key="tasks-tl-512"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-513", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-513"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-514", "v4tlr")}
                data-topen={"TSK-1916"}
                data-native-key="tasks-tl-514"
                onClick={(event) => ui.activate("tasks-tl-514", event)}
              >
                <span data-native-key="tasks-tl-515">
                  <b data-native-key="tasks-tl-516">
                    {ui.text("tasks-tl-517", "Follow up · Hotel Minerva Grand")}
                  </b>
                  <small data-native-key="tasks-tl-518">{ui.text("tasks-tl-519", "Akshay · Medium")}</small>
                </span>
                <div data-native-key="tasks-tl-520">
                  <i
                    className={ui.className("tasks-tl-521", "")}
                    style={{ left: "50.81967213114754%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-521"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-522", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-522"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-523", "v4tlr")}
                data-topen={"TSK-1917"}
                data-native-key="tasks-tl-523"
                onClick={(event) => ui.activate("tasks-tl-523", event)}
              >
                <span data-native-key="tasks-tl-524">
                  <b data-native-key="tasks-tl-525">
                    {ui.text("tasks-tl-526", "Follow up · City Care Clinic")}
                  </b>
                  <small data-native-key="tasks-tl-527">
                    {ui.text("tasks-tl-528", "Ravi Kumar · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-529">
                  <i
                    className={ui.className("tasks-tl-530", "")}
                    style={{ left: "52.459016393442624%", width: "3.2786885245901587%" }}
                    data-native-key="tasks-tl-530"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-531", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-531"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-532", "v4tlr")}
                data-topen={"TSK-1918"}
                data-native-key="tasks-tl-532"
                onClick={(event) => ui.activate("tasks-tl-532", event)}
              >
                <span data-native-key="tasks-tl-533">
                  <b data-native-key="tasks-tl-534">
                    {ui.text("tasks-tl-535", "Follow up · Jharsuguda Alu Products Pvt Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-536">
                    {ui.text("tasks-tl-537", "Bijay Nayak · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-538">
                  <i
                    className={ui.className("tasks-tl-539", "")}
                    style={{ left: "44.26229508196721%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-539"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-540", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-540"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-541", "v4tlr")}
                data-topen={"TSK-1919"}
                data-native-key="tasks-tl-541"
                onClick={(event) => ui.activate("tasks-tl-541", event)}
              >
                <span data-native-key="tasks-tl-542">
                  <b data-native-key="tasks-tl-543">
                    {ui.text("tasks-tl-544", "Follow up · Peenya Forge Works")}
                  </b>
                  <small data-native-key="tasks-tl-545">{ui.text("tasks-tl-546", "Ravi Teja · High")}</small>
                </span>
                <div data-native-key="tasks-tl-547">
                  <i
                    className={ui.className("tasks-tl-548", "")}
                    style={{ left: "52.459016393442624%", width: "3.2786885245901587%" }}
                    data-native-key="tasks-tl-548"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-549", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-549"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-550", "v4tlr")}
                data-topen={"TSK-1931"}
                data-native-key="tasks-tl-550"
                onClick={(event) => ui.activate("tasks-tl-550", event)}
              >
                <span data-native-key="tasks-tl-551">
                  <b data-native-key="tasks-tl-552">
                    {ui.text("tasks-tl-553", "Annapurna Caterers – send the revised price for 47.5 kg")}
                  </b>
                  <small data-native-key="tasks-tl-554">
                    {ui.text("tasks-tl-555", "Sneha Verma · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-556">
                  <i
                    className={ui.className("tasks-tl-557", "")}
                    style={{ left: "44.26229508196721%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-557"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-558", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-558"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-559", "v4tlr")}
                data-topen={"TSK-1939"}
                data-native-key="tasks-tl-559"
                onClick={(event) => ui.activate("tasks-tl-559", event)}
              >
                <span data-native-key="tasks-tl-560">
                  <b data-native-key="tasks-tl-561">
                    {ui.text("tasks-tl-562", "Nizam Biscuits Pvt Ltd – agree the ₹/1000 kcal tariff")}
                  </b>
                  <small data-native-key="tasks-tl-563">
                    {ui.text("tasks-tl-564", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-565">
                  <i
                    className={ui.className("tasks-tl-566", "")}
                    style={{ left: "50.81967213114754%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-566"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-567", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-567"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-568", "v4tlr")}
                data-topen={"TSK-1881"}
                data-native-key="tasks-tl-568"
                onClick={(event) => ui.activate("tasks-tl-568", event)}
              >
                <span data-native-key="tasks-tl-569">
                  <b data-native-key="tasks-tl-570">
                    {ui.text("tasks-tl-571", "Collect GST certificate from Kakatiya Foods")}
                  </b>
                  <small data-native-key="tasks-tl-572">
                    {ui.text("tasks-tl-573", "Ravi Kumar · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-574">
                  <i
                    className={ui.className("tasks-tl-575", "")}
                    style={{ left: "52.459016393442624%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-575"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-576", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-576"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-577", "v4tlr")}
                data-topen={"TSK-1858"}
                data-native-key="tasks-tl-577"
                onClick={(event) => ui.activate("tasks-tl-577", event)}
              >
                <span data-native-key="tasks-tl-578">
                  <b data-native-key="tasks-tl-579">
                    {ui.text("tasks-tl-580", "Hotel Minerva – 47.5 kg cylinder trial follow-up")}
                  </b>
                  <small data-native-key="tasks-tl-581">{ui.text("tasks-tl-582", "Akshay · Medium")}</small>
                </span>
                <div data-native-key="tasks-tl-583">
                  <i
                    className={ui.className("tasks-tl-584", "")}
                    style={{ left: "27.86885245901639%", width: "29.508196721311474%" }}
                    data-native-key="tasks-tl-584"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-585", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-585"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-586", "v4tlr")}
                data-topen={"TSK-1920"}
                data-native-key="tasks-tl-586"
                onClick={(event) => ui.activate("tasks-tl-586", event)}
              >
                <span data-native-key="tasks-tl-587">
                  <b data-native-key="tasks-tl-588">
                    {ui.text("tasks-tl-589", "Follow up · Sri Venkateswara Industries")}
                  </b>
                  <small data-native-key="tasks-tl-590">{ui.text("tasks-tl-591", "Anil · Medium")}</small>
                </span>
                <div data-native-key="tasks-tl-592">
                  <i
                    className={ui.className("tasks-tl-593", "")}
                    style={{ left: "52.459016393442624%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-593"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-594", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-594"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-595", "v4tlr")}
                data-topen={"TSK-1921"}
                data-native-key="tasks-tl-595"
                onClick={(event) => ui.activate("tasks-tl-595", event)}
              >
                <span data-native-key="tasks-tl-596">
                  <b data-native-key="tasks-tl-597">
                    {ui.text("tasks-tl-598", "Assign an owner · Vintage Coffee and Beverages Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-599">{ui.text("tasks-tl-600", "Dhiraj · Low")}</small>
                </span>
                <div data-native-key="tasks-tl-601">
                  <i
                    className={ui.className("tasks-tl-602", "")}
                    style={{ left: "52.459016393442624%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-602"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-603", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-603"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-604", "v4tlr")}
                data-topen={"TSK-1922"}
                data-native-key="tasks-tl-604"
                onClick={(event) => ui.activate("tasks-tl-604", event)}
              >
                <span data-native-key="tasks-tl-605">
                  <b data-native-key="tasks-tl-606">
                    {ui.text("tasks-tl-607", "Follow up · Vizag Hot Mix Infra Pvt Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-608">
                    {ui.text("tasks-tl-609", "Naveen Kumar S · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-610">
                  <i
                    className={ui.className("tasks-tl-611", "")}
                    style={{ left: "52.459016393442624%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-611"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-612", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-612"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-613", "v4tlr")}
                data-topen={"TSK-1934"}
                data-native-key="tasks-tl-613"
                onClick={(event) => ui.activate("tasks-tl-613", event)}
              >
                <span data-native-key="tasks-tl-614">
                  <b data-native-key="tasks-tl-615">
                    {ui.text(
                      "tasks-tl-616",
                      "Sri Lakshmi Dairy Products Pvt Ltd – share the site-survey report",
                    )}
                  </b>
                  <small data-native-key="tasks-tl-617">
                    {ui.text("tasks-tl-618", "Sneha Verma · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-619">
                  <i
                    className={ui.className("tasks-tl-620", "")}
                    style={{ left: "47.540983606557376%", width: "9.83606557377049%" }}
                    data-native-key="tasks-tl-620"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-621", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-621"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-622", "v4tlr")}
                data-topen={"TSK-1923"}
                data-native-key="tasks-tl-622"
                onClick={(event) => ui.activate("tasks-tl-622", event)}
              >
                <span data-native-key="tasks-tl-623">
                  <b data-native-key="tasks-tl-624">
                    {ui.text("tasks-tl-625", "Follow up · Rourkela Steel Re-Rolling Mills Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-626">
                    {ui.text("tasks-tl-627", "Bijay Nayak · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-628">
                  <i
                    className={ui.className("tasks-tl-629", "")}
                    style={{ left: "47.540983606557376%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-629"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-630", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-630"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-631", "v4tlr")}
                data-topen={"TSK-1924"}
                data-native-key="tasks-tl-631"
                onClick={(event) => ui.activate("tasks-tl-631", event)}
              >
                <span data-native-key="tasks-tl-632">
                  <b data-native-key="tasks-tl-633">
                    {ui.text("tasks-tl-634", "Follow up · Nashik Bio Pharma Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-635">
                    {ui.text("tasks-tl-636", "Amit Patil · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-637">
                  <i
                    className={ui.className("tasks-tl-638", "")}
                    style={{ left: "54.09836065573771%", width: "4.918032786885242%" }}
                    data-native-key="tasks-tl-638"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-639", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-639"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-640", "v4tlr")}
                data-topen={"TSK-1938"}
                data-native-key="tasks-tl-640"
                onClick={(event) => ui.activate("tasks-tl-640", event)}
              >
                <span data-native-key="tasks-tl-641">
                  <b data-native-key="tasks-tl-642">
                    {ui.text("tasks-tl-643", "Krishna Galvanisers – first call with the plant manager")}
                  </b>
                  <small data-native-key="tasks-tl-644">
                    {ui.text("tasks-tl-645", "Bijay Nayak · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-646">
                  <i
                    className={ui.className("tasks-tl-647", "")}
                    style={{ left: "50.81967213114754%", width: "8.196721311475407%" }}
                    data-native-key="tasks-tl-647"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-648", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-648"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-649", "v4tlr")}
                data-topen={"TSK-1702"}
                data-native-key="tasks-tl-649"
                onClick={(event) => ui.activate("tasks-tl-649", event)}
              >
                <span data-native-key="tasks-tl-650">
                  <b data-native-key="tasks-tl-651">
                    {ui.text("tasks-tl-652", "Krupa Tiffin Centre – manifold installation")}
                  </b>
                  <small data-native-key="tasks-tl-653">
                    {ui.text("tasks-tl-654", "Naveen Kumar S · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-655">
                  <i
                    className={ui.className("tasks-tl-656", "")}
                    style={{ left: "0%", width: "60.65573770491803%" }}
                    data-native-key="tasks-tl-656"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-657", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-657"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-658", "v4tlr")}
                data-topen={"TSK-1925"}
                data-native-key="tasks-tl-658"
                onClick={(event) => ui.activate("tasks-tl-658", event)}
              >
                <span data-native-key="tasks-tl-659">
                  <b data-native-key="tasks-tl-660">
                    {ui.text("tasks-tl-661", "Follow up · Venus Polymers")}
                  </b>
                  <small data-native-key="tasks-tl-662">{ui.text("tasks-tl-663", "Akshay · High")}</small>
                </span>
                <div data-native-key="tasks-tl-664">
                  <i
                    className={ui.className("tasks-tl-665", "")}
                    style={{ left: "47.540983606557376%", width: "13.114754098360656%" }}
                    data-native-key="tasks-tl-665"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-666", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-666"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-667", "v4tlr")}
                data-topen={"TSK-1926"}
                data-native-key="tasks-tl-667"
                onClick={(event) => ui.activate("tasks-tl-667", event)}
              >
                <span data-native-key="tasks-tl-668">
                  <b data-native-key="tasks-tl-669">
                    {ui.text("tasks-tl-670", "Assign an owner · Ciro Pharma Pvt Ltd")}
                  </b>
                  <small data-native-key="tasks-tl-671">{ui.text("tasks-tl-672", "Dhiraj · Low")}</small>
                </span>
                <div data-native-key="tasks-tl-673">
                  <i
                    className={ui.className("tasks-tl-674", "")}
                    style={{ left: "57.377049180327866%", width: "3.278688524590166%" }}
                    data-native-key="tasks-tl-674"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-675", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-675"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-676", "v4tlr")}
                data-topen={"TSK-1927"}
                data-native-key="tasks-tl-676"
                onClick={(event) => ui.activate("tasks-tl-676", event)}
              >
                <span data-native-key="tasks-tl-677">
                  <b data-native-key="tasks-tl-678">
                    {ui.text("tasks-tl-679", "Follow up · Guntur Spices & Foods")}
                  </b>
                  <small data-native-key="tasks-tl-680">
                    {ui.text("tasks-tl-681", "Naveen Kumar S · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-682">
                  <i
                    className={ui.className("tasks-tl-683", "")}
                    style={{ left: "49.18032786885246%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-683"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-684", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-684"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-685", "v4tlr")}
                data-topen={"TSK-1935"}
                data-native-key="tasks-tl-685"
                onClick={(event) => ui.activate("tasks-tl-685", event)}
              >
                <span data-native-key="tasks-tl-686">
                  <b data-native-key="tasks-tl-687">
                    {ui.text("tasks-tl-688", "Mahaveer Textile Processors – send TEaaS tariff options")}
                  </b>
                  <small data-native-key="tasks-tl-689">
                    {ui.text("tasks-tl-690", "Amit Patil · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-691">
                  <i
                    className={ui.className("tasks-tl-692", "")}
                    style={{ left: "49.18032786885246%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-692"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-693", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-693"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-694", "v4tlr")}
                data-topen={"TSK-1928"}
                data-native-key="tasks-tl-694"
                onClick={(event) => ui.activate("tasks-tl-694", event)}
              >
                <span data-native-key="tasks-tl-695">
                  <b data-native-key="tasks-tl-696">
                    {ui.text("tasks-tl-697", "Follow up · Hubli Textile Processors")}
                  </b>
                  <small data-native-key="tasks-tl-698">{ui.text("tasks-tl-699", "Ravi Teja · High")}</small>
                </span>
                <div data-native-key="tasks-tl-700">
                  <i
                    className={ui.className("tasks-tl-701", "")}
                    style={{ left: "50.81967213114754%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-701"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-702", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-702"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-703", "v4tlr")}
                data-topen={"TSK-1933"}
                data-native-key="tasks-tl-703"
                onClick={(event) => ui.activate("tasks-tl-703", event)}
              >
                <span data-native-key="tasks-tl-704">
                  <b data-native-key="tasks-tl-705">
                    {ui.text(
                      "tasks-tl-706",
                      "Hyderabad Food Court Co. – site visit at the Hitec City food court",
                    )}
                  </b>
                  <small data-native-key="tasks-tl-707">
                    {ui.text("tasks-tl-708", "Naveen Kumar S · Medium")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-709">
                  <i
                    className={ui.className("tasks-tl-710", "")}
                    style={{ left: "50.81967213114754%", width: "11.475409836065573%" }}
                    data-native-key="tasks-tl-710"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-711", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-711"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-712", "v4tlr")}
                data-topen={"TSK-1904"}
                data-native-key="tasks-tl-712"
                onClick={(event) => ui.activate("tasks-tl-712", event)}
              >
                <span data-native-key="tasks-tl-713">
                  <b data-native-key="tasks-tl-714">
                    {ui.text("tasks-tl-715", "Khadyam Tiffins – collect KYC documents")}
                  </b>
                  <small data-native-key="tasks-tl-716">{ui.text("tasks-tl-717", "Sneha Verma · Low")}</small>
                </span>
                <div data-native-key="tasks-tl-718">
                  <i
                    className={ui.className("tasks-tl-719", "")}
                    style={{ left: "0%", width: "63.934426229508205%" }}
                    data-native-key="tasks-tl-719"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-720", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-720"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-721", "v4tlr")}
                data-topen={"TSK-1929"}
                data-native-key="tasks-tl-721"
                onClick={(event) => ui.activate("tasks-tl-721", event)}
              >
                <span data-native-key="tasks-tl-722">
                  <b data-native-key="tasks-tl-723">
                    {ui.text("tasks-tl-724", "Follow up · Utkal Dairy Cooperative")}
                  </b>
                  <small data-native-key="tasks-tl-725">{ui.text("tasks-tl-726", "Bijay Nayak · Low")}</small>
                </span>
                <div data-native-key="tasks-tl-727">
                  <i
                    className={ui.className("tasks-tl-728", "")}
                    style={{ left: "60.65573770491803%", width: "3.278688524590173%" }}
                    data-native-key="tasks-tl-728"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-729", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-729"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-730", "v4tlr")}
                data-topen={"TSK-1879"}
                data-native-key="tasks-tl-730"
                onClick={(event) => ui.activate("tasks-tl-730", event)}
              >
                <span data-native-key="tasks-tl-731">
                  <b data-native-key="tasks-tl-732">
                    {ui.text("tasks-tl-733", "Vendor KYC – Shree Gas Equipments")}
                  </b>
                  <small data-native-key="tasks-tl-734">
                    {ui.text("tasks-tl-735", "Swapnil Rawal · Low")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-736">
                  <i
                    className={ui.className("tasks-tl-737", "")}
                    style={{ left: "39.34426229508197%", width: "27.868852459016388%" }}
                    data-native-key="tasks-tl-737"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-738", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-738"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-739", "v4tlr")}
                data-topen={"TSK-1840"}
                data-native-key="tasks-tl-739"
                onClick={(event) => ui.activate("tasks-tl-739", event)}
              >
                <span data-native-key="tasks-tl-740">
                  <b data-native-key="tasks-tl-741">
                    {ui.text("tasks-tl-742", "Renew PESO licence documents")}
                  </b>
                  <small data-native-key="tasks-tl-743">
                    {ui.text("tasks-tl-744", "Swapnil Rawal · High")}
                  </small>
                </span>
                <div data-native-key="tasks-tl-745">
                  <i
                    className={ui.className("tasks-tl-746", "")}
                    style={{ left: "1.639344262295082%", width: "70.49180327868852%" }}
                    data-native-key="tasks-tl-746"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-747", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-747"
                  ></em>
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("tasks-tl-748", "v4tlr")}
                data-topen={"TSK-1930"}
                data-native-key="tasks-tl-748"
                onClick={(event) => ui.activate("tasks-tl-748", event)}
              >
                <span data-native-key="tasks-tl-749">
                  <b data-native-key="tasks-tl-750">
                    {ui.text("tasks-tl-751", "Follow up · SAPL Industries")}
                  </b>
                  <small data-native-key="tasks-tl-752">{ui.text("tasks-tl-753", "Dhiraj · Medium")}</small>
                </span>
                <div data-native-key="tasks-tl-754">
                  <i
                    className={ui.className("tasks-tl-755", "")}
                    style={{ left: "22.950819672131146%", width: "49.18032786885246%" }}
                    data-native-key="tasks-tl-755"
                  ></i>
                  <em
                    className={ui.className("tasks-tl-756", "v4now")}
                    style={{ left: "52.459016393442624%" }}
                    data-native-key="tasks-tl-756"
                  ></em>
                </div>
              </a>
            </div>
            </div>
          </div>
        </div>
  );
}
