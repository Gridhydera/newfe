// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksDetailScreen({ ui, shell = false }) {
  if (shell) return <TasksDetailContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="tasks-detail">
      <aside className={ui.className("tasks-detail-1", "side")} data-native-key="tasks-detail-1">
        {ui.text("tasks-detail-2", "\n  ")}
        <div className={ui.className("tasks-detail-3", "brand")} data-native-key="tasks-detail-3">
          <img
            className={ui.className("tasks-detail-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="tasks-detail-4"
          />
        </div>
        {ui.text("tasks-detail-5", "\n  ")}
        <nav
          className={ui.className("tasks-detail-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="tasks-detail-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="tasks-detail-7"
            onClick={(event) => ui.activate("tasks-detail-7", event)}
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
              data-native-key="tasks-detail-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-detail-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="tasks-detail-10"></path>
            </svg>
            {ui.text("tasks-detail-11", "Today")}
            <span className={ui.className("tasks-detail-12", "nw")} data-native-key="tasks-detail-12">
              {ui.text("tasks-detail-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="tasks-detail-14"
            onClick={(event) => ui.activate("tasks-detail-14", event)}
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
              data-native-key="tasks-detail-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-detail-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-detail-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-detail-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-detail-19"></rect>
            </svg>
            {ui.text("tasks-detail-20", "Dashboard")}
            <span className={ui.className("tasks-detail-21", "nw")} data-native-key="tasks-detail-21">
              {ui.text("tasks-detail-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            className={ui.className("tasks-detail-23", "on")}
            aria-current={"page"}
            title={"Opens the Tasks tab"}
            data-native-key="tasks-detail-23"
            onClick={(event) => ui.activate("tasks-detail-23", event)}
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
              data-native-key="tasks-detail-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="tasks-detail-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="tasks-detail-26"></path>
            </svg>
            {ui.text("tasks-detail-27", "Tasks")}
            <span
              className={ui.className("tasks-detail-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="tasks-detail-28"
              onClick={(event) => ui.activate("tasks-detail-28", event)}
            >
              {ui.text("tasks-detail-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="tasks-detail-30"
            onClick={(event) => ui.activate("tasks-detail-30", event)}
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
              data-native-key="tasks-detail-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-detail-32"></path>
            </svg>
            {ui.text("tasks-detail-33", "Leads")}
            <span
              className={ui.className("tasks-detail-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="tasks-detail-34"
              onClick={(event) => ui.activate("tasks-detail-34", event)}
            >
              {ui.text("tasks-detail-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="tasks-detail-36"
            onClick={(event) => ui.activate("tasks-detail-36", event)}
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
              data-native-key="tasks-detail-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-detail-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-detail-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-detail-40"></circle>
            </svg>
            {ui.text("tasks-detail-41", "Vendors")}
            <span
              className={ui.className("tasks-detail-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="tasks-detail-42"
              onClick={(event) => ui.activate("tasks-detail-42", event)}
            >
              {ui.text("tasks-detail-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="tasks-detail-44"
            onClick={(event) => ui.activate("tasks-detail-44", event)}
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
              data-native-key="tasks-detail-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-detail-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-detail-47"></path>
            </svg>
            {ui.text("tasks-detail-48", "Inventory")}
            <span className={ui.className("tasks-detail-49", "nw")} data-native-key="tasks-detail-49">
              {ui.text("tasks-detail-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="tasks-detail-51"
            onClick={(event) => ui.activate("tasks-detail-51", event)}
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
              data-native-key="tasks-detail-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-detail-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-detail-54"></path>
            </svg>
            {ui.text("tasks-detail-55", "People")}
            <span className={ui.className("tasks-detail-56", "nw")} data-native-key="tasks-detail-56">
              {ui.text("tasks-detail-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="tasks-detail-58"
            onClick={(event) => ui.activate("tasks-detail-58", event)}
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
              data-native-key="tasks-detail-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="tasks-detail-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-detail-61"></path>
            </svg>
            {ui.text("tasks-detail-62", "Leave")}
            <span className={ui.className("tasks-detail-63", "nw")} data-native-key="tasks-detail-63">
              {ui.text("tasks-detail-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="tasks-detail-65"
            onClick={(event) => ui.activate("tasks-detail-65", event)}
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
              data-native-key="tasks-detail-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-detail-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="tasks-detail-68"
              ></path>
            </svg>
            {ui.text("tasks-detail-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="tasks-detail-70"
            onClick={(event) => ui.activate("tasks-detail-70", event)}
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
              data-native-key="tasks-detail-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="tasks-detail-72"
              ></path>
            </svg>
            {ui.text("tasks-detail-73", "Announcements")}
            <span className={ui.className("tasks-detail-74", "nw")} data-native-key="tasks-detail-74">
              {ui.text("tasks-detail-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="tasks-detail-76"
            onClick={(event) => ui.activate("tasks-detail-76", event)}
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
              data-native-key="tasks-detail-77"
            >
              <path d={"M3 3v18h18"} data-native-key="tasks-detail-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-detail-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-detail-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-detail-81"></rect>
            </svg>
            {ui.text("tasks-detail-82", "Reports")}
          </a>
          <h6 data-native-key="tasks-detail-83">{ui.text("tasks-detail-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="tasks-detail-85"
            onClick={(event) => ui.activate("tasks-detail-85", event)}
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
              data-native-key="tasks-detail-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="tasks-detail-87"
              ></path>
            </svg>
            {ui.text("tasks-detail-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="tasks-detail-89"
            onClick={(event) => ui.activate("tasks-detail-89", event)}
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
              data-native-key="tasks-detail-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-detail-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="tasks-detail-92"
              ></path>
            </svg>
            {ui.text("tasks-detail-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="tasks-detail-94"
            onClick={(event) => ui.activate("tasks-detail-94", event)}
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
              data-native-key="tasks-detail-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-detail-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="tasks-detail-97"></path>
            </svg>
            {ui.text("tasks-detail-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="tasks-detail-99"
            onClick={(event) => ui.activate("tasks-detail-99", event)}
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
              data-native-key="tasks-detail-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="tasks-detail-101"
              ></path>
            </svg>
            {ui.text("tasks-detail-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="tasks-detail-103"
            onClick={(event) => ui.activate("tasks-detail-103", event)}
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
              data-native-key="tasks-detail-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-detail-105"></path>
            </svg>
            {ui.text("tasks-detail-106", "System activity")}
            <span className={ui.className("tasks-detail-107", "nw")} data-native-key="tasks-detail-107">
              {ui.text("tasks-detail-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="tasks-detail-109"
            onClick={(event) => ui.activate("tasks-detail-109", event)}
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
              data-native-key="tasks-detail-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-detail-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-detail-112"></path>
            </svg>
            {ui.text("tasks-detail-113", "Reporting timings")}
            <span className={ui.className("tasks-detail-114", "nw")} data-native-key="tasks-detail-114">
              {ui.text("tasks-detail-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="tasks-detail-116"
            onClick={(event) => ui.activate("tasks-detail-116", event)}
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
              data-native-key="tasks-detail-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-detail-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="tasks-detail-119"
              ></path>
            </svg>
            {ui.text("tasks-detail-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="tasks-detail-121"
            onClick={(event) => ui.activate("tasks-detail-121", event)}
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
              data-native-key="tasks-detail-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="tasks-detail-123"
              ></path>
            </svg>
            {ui.text("tasks-detail-124", "Trash")}
            <span className={ui.className("tasks-detail-125", "nw")} data-native-key="tasks-detail-125">
              {ui.text("tasks-detail-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("tasks-detail-127", "\n  ")}
        <div
          className={ui.className("tasks-detail-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="tasks-detail-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("tasks-detail-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="tasks-detail-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="tasks-detail-131">
            <div className={ui.className("tasks-detail-132", "ws-name")} data-native-key="tasks-detail-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("tasks-detail-134", "ws-meta")} data-native-key="tasks-detail-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("tasks-detail-136", "\n")}
      </aside>
      {ui.text("tasks-detail-137", "\n")}
      <div className={ui.className("tasks-detail-138", "main")} data-native-key="tasks-detail-138">
        {ui.text("tasks-detail-139", "\n  ")}
        <header className={ui.className("tasks-detail-140", "top")} data-native-key="tasks-detail-140">
          {ui.text("tasks-detail-141", "\n    ")}
          <div
            className={ui.className("tasks-detail-142", "crumb")}
            id={"crumb"}
            data-native-key="tasks-detail-142"
          >
            {ui.text("tasks-detail-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="tasks-detail-144"
              onClick={(event) => ui.activate("tasks-detail-144", event)}
            >
              {ui.text("tasks-detail-145", "Tasks")}
            </a>
            {ui.text("tasks-detail-146", " › ")}
            <b data-native-key="tasks-detail-147">
              {ui.taskTitleShort()}
            </b>
          </div>
          {ui.text("tasks-detail-149", "\n    ")}
          <div
            className={ui.className("tasks-detail-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-detail-150"
            onClick={(event) => ui.activate("tasks-detail-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-detail-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-detail-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-detail-153"></path>
            </svg>
            {ui.text("tasks-detail-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-detail-155", "\n    ")}
          {ui.text("tasks-detail-156", "\n    ")}
          <div
            className={ui.className("tasks-detail-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-detail-157"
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
              data-native-key="tasks-detail-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-detail-159"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-detail-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-detail-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-detail-162">
              <b data-native-key="tasks-detail-163">{ui.identity("name")}</b>
              <small data-native-key="tasks-detail-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-detail-167", "\n  ")}
        </header>
        {ui.text("tasks-detail-168", "\n  ")}
        <TasksDetailContent ui={ui} />
        {ui.text("tasks-detail-374", "\n")}
      </div>
      {ui.text("tasks-detail-375", "\n")}
      <div
        className={ui.className("tasks-detail-376", "toast")}
        id={"toast"}
        data-native-key="tasks-detail-376"
      ></div>
      {ui.text("tasks-detail-377", "\n\n\n\n")}
    </div>
  );
}
function TasksDetailContent({ ui }) {
  return (
        <div
          className={ui.className("tasks-detail-169", "wrap")}
          id={"view"}
          data-native-key="tasks-detail-169"
        >
          <button
            className={ui.className("tasks-detail-170", "back")}
            data-back={"1"}
            type={"button"}
            data-native-key="tasks-detail-170"
            onClick={(event) => ui.activate("tasks-detail-170", event)}
          >
            {ui.text("tasks-detail-171", "← Back to Tasks")}
          </button>
          <div className={ui.className("tasks-detail-172", "hero")} data-native-key="tasks-detail-172">
            <div className={ui.className("tasks-detail-173", "hico")} data-native-key="tasks-detail-173">
              <svg
                width={"24"}
                height={"24"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                data-native-key="tasks-detail-174"
              >
                <rect
                  x={"4"}
                  y={"4"}
                  width={"16"}
                  height={"16"}
                  rx={"2"}
                  data-native-key="tasks-detail-175"
                ></rect>
                <path d={"m8 12 3 3 5-6"} data-native-key="tasks-detail-176"></path>
              </svg>
            </div>
            <div style={{ flex: "1", minWidth: "280px" }} data-native-key="tasks-detail-177">
              <h1 data-native-key="tasks-detail-178">
                {ui.heading("tasks-detail-179", "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
              </h1>
              <div className={ui.className("tasks-detail-180", "meta")} data-native-key="tasks-detail-180">
                <span className={ui.className("tasks-detail-181", "rec")} data-native-key="tasks-detail-181">
                  {ui.taskRecord()?.code || ui.taskRecord()?.id || (ui.taskLoading() ? "Loading task…" : "—")}
                </span>
                <span
                  className={ui.className("tasks-detail-183", `pr ${ui.taskPriorityLabel().toLowerCase()}`)}
                  data-native-key="tasks-detail-183"
                >
                  {ui.taskPriorityLabel()}
                </span>
                <span
                  className={ui.className("tasks-detail-185", `age${ui.taskAgeDaysValue() > 30 ? " old" : ""}`)}
                  data-native-key="tasks-detail-185"
                >
                  {ui.taskAgeLabel()}
                </span>
                <span
                  className={ui.className("tasks-detail-187", `due${ui.taskIsOverdue() ? " over" : ""}`)}
                  data-native-key="tasks-detail-187"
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
                    data-native-key="tasks-detail-188"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="tasks-detail-189"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="tasks-detail-190"></path>
                  </svg>
                  {ui.taskDueLabel()}
                </span>
              </div>
            </div>
            <div className={ui.className("tasks-detail-192", "r")} data-native-key="tasks-detail-192">
              <select
                className={ui.className("tasks-detail-193", "sel")}
                id={"tst"}
                data-native-key="tasks-detail-193"
                value={ui.taskStatusValue()}
                onChange={(event) => ui.change("tasks-detail-193", event.target.value, event)}
              >
                {ui.taskStatusOptions().map((status) => <option key={status.id} value={status.id}>{status.name}</option>)}
              </select>
              <button
                className={ui.className("tasks-detail-202", "btn")}
                id={"tedit"}
                type={"button"}
                data-native-key="tasks-detail-202"
                onClick={(event) => { event.preventDefault(); event.stopPropagation(); ui.editTask() }}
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
                  data-native-key="tasks-detail-203"
                >
                  <path d={"M4 20h4L19 9l-4-4L4 16z"} data-native-key="tasks-detail-204"></path>
                </svg>
                {ui.text("tasks-detail-205", "Edit")}
              </button>
              <button
                className={ui.className("tasks-detail-206", "btn")}
                id={"tdel"}
                style={{ color: "var(--red)" }}
                type={"button"}
                data-native-key="tasks-detail-206"
                onClick={(event) => ui.activate("tasks-detail-206", event)}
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
                  data-native-key="tasks-detail-207"
                >
                  <path d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"} data-native-key="tasks-detail-208"></path>
                </svg>
                {ui.text("tasks-detail-209", "Delete")}
              </button>
              <button
                className={ui.className("tasks-detail-210", "btn pri")}
                id={"trbtn"}
                type={"button"}
                data-native-key="tasks-detail-210"
                onClick={(event) => ui.activate("tasks-detail-210", event)}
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
                  data-native-key="tasks-detail-211"
                >
                  <path
                    d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                    data-native-key="tasks-detail-212"
                  ></path>
                </svg>
                {ui.text("tasks-detail-213", "Send reminder")}
              </button>
            </div>
          </div>
          <div className={ui.className("tasks-detail-214", "cols2")} data-native-key="tasks-detail-214">
            <div data-native-key="tasks-detail-215">
              <div id={"trem"} data-native-key="tasks-detail-216"></div>
              <div
                className={ui.className("tasks-detail-217", "panel")}
                style={{ padding: "16px 18px" }}
                data-native-key="tasks-detail-217"
              >
                <h3
                  data-native-key="tasks-detail-218"
                  onClick={(event) => ui.fold("tasks-detail-218", event)}
                >
                  {ui.text("tasks-detail-219", "Details")}
                </h3>
                <dl className={ui.className("tasks-detail-220", "kv2")} data-native-key="tasks-detail-220">
                  <dt data-native-key="tasks-detail-221">{ui.text("tasks-detail-222", "Assigned to")}</dt>
                  <dd data-native-key="tasks-detail-223">
                    <span
                      style={{ display: "inline-flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}
                      data-native-key="tasks-detail-224"
                    >
                      {ui.taskAssignees().length ? ui.taskAssignees().map((employee) => <span key={employee.id} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span className={ui.className("tasks-detail-225", "avs")} title={employee.fullName}>
                          <span className={ui.className("tasks-detail-227", "avt")} title={employee.fullName} style={{ background: "#3B82F6", width: "22px", height: "22px", fontSize: "8px" }}>
                            {employee.fullName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase()}
                          </span>
                        </span>
                        <span>{employee.fullName}</span>
                      </span>) : ui.taskLoading() ? "Loading…" : "Unassigned"}
                    </span>
                  </dd>
                  <dt data-native-key="tasks-detail-231">{ui.text("tasks-detail-232", "Created by")}</dt>
                  <dd data-native-key="tasks-detail-233">
                    {ui.taskCreatorName()} · {ui.taskDateLabel(ui.taskRecord()?.createdAt)}
                  </dd>
                  <dt data-native-key="tasks-detail-235">{ui.text("tasks-detail-236", "Status")}</dt>
                  <dd data-native-key="tasks-detail-237">{ui.taskStatusLabel()}</dd>
                  <dt data-native-key="tasks-detail-239">{ui.text("tasks-detail-240", "Customer / lead")}</dt>
                  <dd data-native-key="tasks-detail-241">
                    <a
                      className={ui.className("tasks-detail-242", "lk")}
                      id={"tlead"}
                      style={{ color: "var(--primary)", fontWeight: "600" }}
                      data-native-key="tasks-detail-242"
                      onClick={(event) => { event.preventDefault(); ui.openTaskLead() }}
                    >
                      {ui.taskLeadName()}
                    </a>
                  </dd>
                  <dt data-native-key="tasks-detail-244">{ui.text("tasks-detail-245", "Description")}</dt>
                  <dd style={{ fontWeight: "400", lineHeight: "1.55" }} data-native-key="tasks-detail-246">
                    {ui.taskDescription()}
                  </dd>
                </dl>
              </div>
              <div
                className={ui.className("tasks-detail-248", "panel")}
                style={{ padding: "16px 18px" }}
                id={"tth"}
                data-native-key="tasks-detail-248"
              >
                <div className={ui.className("tasks-detail-249", "thd")} data-native-key="tasks-detail-249">
                  <h3
                    data-native-key="tasks-detail-250"
                    onClick={(event) => ui.fold("tasks-detail-250", event)}
                  >
                    {ui.text("tasks-detail-251", "Comments ")}
                    <span
                      className={ui.className("tasks-detail-252", "cn")}
                      data-native-key="tasks-detail-252"
                    >
                      {ui.taskCommentCount()}
                    </span>
                  </h3>
                  <div
                    className={ui.className("tasks-detail-254", "seg sm")}
                    data-act={"filtwrap"}
                    data-native-key="tasks-detail-254"
                    onClick={(event) => ui.activate("tasks-detail-254", event)}
                  >
                    <button
                      data-act={"filt"}
                      data-f={"all"}
                      className={ui.className("tasks-detail-255", ui.taskActivityFilter() === "all" ? "on" : "")}
                      type={"button"}
                      data-native-key="tasks-detail-255"
                      onClick={(event) => ui.activate("tasks-detail-255", event)}
                    >
                      {ui.text("tasks-detail-256", "All")}
                    </button>
                    <button
                      data-act={"filt"}
                      data-f={"c"}
                      className={ui.className("tasks-detail-257", ui.taskActivityFilter() === "comments" ? "on" : "")}
                      type={"button"}
                      data-native-key="tasks-detail-257"
                      onClick={(event) => ui.activate("tasks-detail-257", event)}
                    >
                      {ui.text("tasks-detail-258", "Comments")}
                    </button>
                    <button
                      data-act={"filt"}
                      data-f={"s"}
                      className={ui.className("tasks-detail-259", ui.taskActivityFilter() === "updates" ? "on" : "")}
                      type={"button"}
                      data-native-key="tasks-detail-259"
                      onClick={(event) => ui.activate("tasks-detail-259", event)}
                    >
                      {ui.text("tasks-detail-260", "Updates")}
                    </button>
                  </div>
                </div>
                <div
                  className={ui.className("tasks-detail-261", "task-comments")}
                  data-native-key="tasks-detail-261"
                >
                  {ui.taskCommentRows().length ? ui.taskTopLevelCommentRows().map((comment) => <div className={ui.taskCommentPinned(comment) ? ui.className("tasks-detail-comment-pinned", "pinned") : undefined} key={comment.id}>
                    {ui.taskCommentPinned(comment) ? <div className={ui.className("tasks-detail-comment-pin-label", "pl")}>Pinned</div> : null}
                    <div className={ui.className("tasks-detail-261", "cmt")}>
                      <span className={ui.className("tasks-detail-262", "avt")} title={ui.taskCommentAuthor(comment)} style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}>
                        {ui.taskCommentInitials(comment)}
                      </span>
                      <div>
                        <div className={ui.className("tasks-detail-265", "who")}>
                          <b>{ui.taskCommentAuthor(comment)}</b>
                          <span className={ui.className("tasks-detail-268", "role Member")}>{comment.internal ? "Internal note" : "Comment"}</span>
                          <span className={ui.className("tasks-detail-270", "when")}>{ui.taskCommentDate(comment.createdAt)}</span>
                        </div>
                        <div className={ui.className("tasks-detail-272", "body")}>{comment.text || "Attachment"}</div>
                        <div className={ui.className("tasks-detail-comment-reactions", "reacts")}>
                          <button type="button" className={ui.className("tasks-detail-comment-reaction", `rc${ui.taskCommentReactedByMe(comment) ? " mine" : ""}`)} title="React" onClick={(event) => { event.preventDefault(); event.stopPropagation(); ui.toggleTaskCommentReaction(comment) }}>☺{ui.taskCommentReactionCount(comment) ? ` ${ui.taskCommentReactionCount(comment)}` : ""}</button>
                        </div>
                        <div className={ui.className("tasks-detail-comment-actions", "cact")}>
                          <a href="#" onClick={(event) => { event.preventDefault(); event.stopPropagation(); ui.replyToTaskComment(comment.id) }}>Reply</a>
                          <a href="#" onClick={(event) => { event.preventDefault(); event.stopPropagation(); ui.toggleTaskCommentPin(comment) }}>{ui.taskCommentPinned(comment) ? "Unpin" : "Pin"}</a>
                        </div>
                        {ui.taskCommentReplies(comment).length ? <div className={ui.className("tasks-detail-comment-replies", "rep")}>
                          {ui.taskCommentReplies(comment).map((reply) => <div className={ui.className("tasks-detail-261", "cmt")} key={reply.id}>
                            <span className={ui.className("tasks-detail-262", "avt")} title={ui.taskCommentAuthor(reply)} style={{ background: "#3B82F6", width: "32px", height: "32px", fontSize: "12px" }}>{ui.taskCommentInitials(reply)}</span>
                            <div>
                              <div className={ui.className("tasks-detail-265", "who")}><b>{ui.taskCommentAuthor(reply)}</b><span className={ui.className("tasks-detail-268", "role Member")}>{reply.internal ? "Internal note" : "Comment"}</span><span className={ui.className("tasks-detail-270", "when")}>{ui.taskCommentDate(reply.createdAt)}</span></div>
                              <div className={ui.className("tasks-detail-272", "body")}>{reply.text || "Attachment"}</div>
                            </div>
                          </div>)}
                        </div> : null}
                      </div>
                    </div>
                  </div>) : ui.taskActivityFilter() === "updates" ? null : <div className={ui.className("tasks-detail-261", "note")}>{ui.taskLoading() ? "Loading comments…" : "No comments yet."}</div>}
                  {ui.taskReminderRows().length ? ui.taskReminderRows().map((reminder) => <div className={ui.className("tasks-detail-289", "sysc")} key={reminder.id}>
                    <span className={ui.className("tasks-detail-290", "si")}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" /></svg></span>
                    <span><b>{reminder.createdByName || ui.taskEmployeeName(reminder.createdBy) || "Team member"}</b> sent a reminder to {ui.taskReminderRecipients(reminder)} · {ui.taskReminderChannels(reminder).join(", ")} · {ui.taskCommentDate(reminder.sentAt || reminder.createdAt || reminder.scheduledAt)}</span>
                  </div>) : null}
                  <div className={ui.className("tasks-detail-297", "seen")}>{ui.taskReadReceiptsLabel()}</div>
                </div>
                <div
                  className={ui.className("tasks-detail-302", "comp")}
                  data-k={`${ui.taskRecord()?.code || ui.taskRecord()?.id || ""}|`}
                  data-native-key="tasks-detail-302"
                >
                  <div
                    className={ui.className("tasks-detail-303", "mdrop")}
                    hidden={true}
                    data-native-key="tasks-detail-303"
                  ></div>
                  <textarea
                    data-act={"txt"}
                    placeholder={"Write a comment… type @ to mention someone"}
                    data-native-key="tasks-detail-304"
                    value={ui.value("tasks-detail-304", "")}
                    onChange={(event) => ui.change("tasks-detail-304", event.target.value, event)}
                  ></textarea>
                  <div
                    className={ui.className("tasks-detail-305", "mh")}
                    hidden={true}
                    data-native-key="tasks-detail-305"
                  >
                    <svg
                      width={"11"}
                      height={"11"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="tasks-detail-306"
                    >
                      <path
                        d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                        data-native-key="tasks-detail-307"
                      ></path>
                    </svg>
                    {ui.text("tasks-detail-308", "  will be notified on the app")}
                  </div>
                  <div className={ui.className("tasks-detail-309", "ctb")} data-native-key="tasks-detail-309">
                    <button
                      className={ui.className("tasks-detail-310", "i")}
                      data-act={"tb"}
                      data-t={"b"}
                      title={"Bold"}
                      type={"button"}
                      data-native-key="tasks-detail-310"
                      onClick={(event) => ui.activate("tasks-detail-310", event)}
                    >
                      {ui.text("tasks-detail-311", "B")}
                    </button>
                    <button
                      className={ui.className("tasks-detail-312", "i")}
                      data-act={"tb"}
                      data-t={"i"}
                      title={"Italic"}
                      style={{ fontStyle: "italic", fontFamily: "Georgia,serif" }}
                      type={"button"}
                      data-native-key="tasks-detail-312"
                      onClick={(event) => ui.activate("tasks-detail-312", event)}
                    >
                      {ui.text("tasks-detail-313", "I")}
                    </button>
                    <button
                      className={ui.className("tasks-detail-314", "i")}
                      data-act={"tb"}
                      data-t={"l"}
                      title={"Bulleted list"}
                      type={"button"}
                      data-native-key="tasks-detail-314"
                      onClick={(event) => ui.activate("tasks-detail-314", event)}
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
                        data-native-key="tasks-detail-315"
                      >
                        <path
                          d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                          data-native-key="tasks-detail-316"
                        ></path>
                      </svg>
                    </button>
                    <span
                      className={ui.className("tasks-detail-317", "dv")}
                      data-native-key="tasks-detail-317"
                    ></span>
                    <button
                      className={ui.className("tasks-detail-318", "i")}
                      data-act={"tb"}
                      data-t={"@"}
                      title={"Mention someone"}
                      type={"button"}
                      data-native-key="tasks-detail-318"
                      onClick={(event) => ui.activate("tasks-detail-318", event)}
                    >
                      {ui.text("tasks-detail-319", "@")}
                    </button>
                    <button
                      className={ui.className("tasks-detail-320", "i")}
                      data-act={"attach"}
                      title={"Attach file or photo"}
                      type={"button"}
                      data-native-key="tasks-detail-320"
                      onClick={(event) => ui.activate("tasks-detail-320", event)}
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
                        data-native-key="tasks-detail-321"
                      >
                        <path
                          d={
                            "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"
                          }
                          data-native-key="tasks-detail-322"
                        ></path>
                      </svg>
                    </button>
                    <button
                      className={ui.className("tasks-detail-323", "i")}
                      data-act={"cpal"}
                      title={"Emoji"}
                      type={"button"}
                      data-native-key="tasks-detail-323"
                      onClick={(event) => ui.activate("tasks-detail-323", event)}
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
                        data-native-key="tasks-detail-324"
                      >
                        <circle cx={"12"} cy={"12"} r={"9"} data-native-key="tasks-detail-325"></circle>
                        <path
                          d={"M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"}
                          data-native-key="tasks-detail-326"
                        ></path>
                      </svg>
                    </button>
                    <button
                      className={ui.className("tasks-detail-327", "i")}
                      data-act={"voice"}
                      title={"Voice note"}
                      type={"button"}
                      data-native-key="tasks-detail-327"
                      onClick={(event) => ui.activate("tasks-detail-327", event)}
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
                        data-native-key="tasks-detail-328"
                      >
                        <rect
                          x={"9"}
                          y={"3"}
                          width={"6"}
                          height={"11"}
                          rx={"3"}
                          data-native-key="tasks-detail-329"
                        ></rect>
                        <path d={"M5 11a7 7 0 0 0 14 0M12 18v3"} data-native-key="tasks-detail-330"></path>
                      </svg>
                    </button>
                    <span
                      className={ui.className("tasks-detail-331", "sp")}
                      data-native-key="tasks-detail-331"
                    ></span>
                    <label
                      className={ui.className("tasks-detail-332", "intt")}
                      title={"Only managers and admins can see internal notes"}
                      data-native-key="tasks-detail-332"
                    >
                      <input
                        type={"checkbox"}
                        data-act={"int"}
                        data-native-key="tasks-detail-333"
                        checked={ui.checked("tasks-detail-333", false)}
                        onChange={(event) => ui.change("tasks-detail-333", event.target.checked, event)}
                      />
                      <svg
                        width={"11"}
                        height={"11"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="tasks-detail-334"
                      >
                        <rect
                          x={"5"}
                          y={"11"}
                          width={"14"}
                          height={"10"}
                          rx={"2"}
                          data-native-key="tasks-detail-335"
                        ></rect>
                        <path d={"M8 11V8a4 4 0 0 1 8 0v3"} data-native-key="tasks-detail-336"></path>
                      </svg>
                      {ui.text("tasks-detail-337", "Internal note")}
                    </label>
                    <span
                      className={ui.className("tasks-detail-338", "hint")}
                      data-native-key="tasks-detail-338"
                    >
                      {ui.text("tasks-detail-339", "Ctrl + Enter to send")}
                    </span>
                    <button
                      className={ui.className("tasks-detail-340", "btn pri sm")}
                      data-act={"send"}
                      type={"button"}
                      data-native-key="tasks-detail-340"
                      onClick={(event) => { event.preventDefault(); event.stopPropagation(); ui.submitTaskComment() }}
                    >
                      {ui.text("tasks-detail-341", "Send ")}
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="tasks-detail-342"
                      >
                        <path d={"M22 2 11 13M22 2l-7 20-4-9-9-4z"} data-native-key="tasks-detail-343"></path>
                      </svg>
                    </button>
                  </div>
                  <input
                    type={"file"}
                    multiple={true}
                    hidden={true}
                    data-act={"file"}
                    data-native-key="tasks-detail-344"
                    onChange={(event) => ui.file("tasks-detail-344", event.target.files)}
                  />
                </div>
              </div>
            </div>
            <aside data-native-key="tasks-detail-345">
              <div className={ui.className("tasks-detail-346", "panel")} data-native-key="tasks-detail-346">
                <h3
                  data-native-key="tasks-detail-347"
                  onClick={(event) => ui.fold("tasks-detail-347", event)}
                >
                  {ui.text("tasks-detail-348", "Reminders sent")}
                </h3>
                <div id={"trh"} data-native-key="tasks-detail-349">
                  {ui.taskReminderRows().length ? <div className={ui.className("tasks-detail-350", "hist")}>
                    {ui.taskReminderRows().map((reminder) => <div className={ui.className("tasks-detail-351", "hi")} key={reminder.id}>
                      <span className={ui.className("tasks-detail-352", "bi")}>
                        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}></path>
                        </svg>
                      </span>
                      <div>
                        <b>{reminder.createdByName || ui.taskEmployeeName(reminder.createdBy) || "Team member"}</b>
                        {` → ${ui.taskReminderRecipients(reminder)}`}
                        <small>{ui.taskCommentDate(reminder.sentAt || reminder.createdAt || reminder.scheduledAt)} · {ui.taskReminderChannels(reminder).join(", ")} · {reminder.status || "Sent"}</small>
                        {reminder.message ? <small style={{ color: "#444", fontStyle: "italic" }}>{reminder.message}</small> : null}
                      </div>
                    </div>)}
                  </div> : <div className={ui.className("tasks-detail-350", "note")}>{ui.taskLoading() ? "Loading reminders…" : "No reminders sent."}</div>}
                </div>
              </div>
              <div className={ui.className("tasks-detail-369", "panel")} data-native-key="tasks-detail-369">
                <h3
                  data-native-key="tasks-detail-370"
                  onClick={(event) => ui.fold("tasks-detail-370", event)}
                >
                  {ui.text("tasks-detail-371", "Last modified")}
                </h3>
                <div className={ui.className("tasks-detail-372", "note")} data-native-key="tasks-detail-372">
                  {ui.taskLastModified()}
                </div>
              </div>
            </aside>
          </div>
        </div>
  );
}
