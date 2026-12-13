// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksNewScreen({ ui }) {
  return (
    <div className="native-document native-shared" data-native-screen="tasks-new">
      <aside className={ui.className("tasks-new-1", "side")} data-native-key="tasks-new-1">
        {ui.text("tasks-new-2", "\n  ")}
        <div className={ui.className("tasks-new-3", "brand")} data-native-key="tasks-new-3">
          <img
            className={ui.className("tasks-new-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="tasks-new-4"
          />
        </div>
        {ui.text("tasks-new-5", "\n  ")}
        <nav
          className={ui.className("tasks-new-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="tasks-new-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="tasks-new-7"
            onClick={(event) => ui.activate("tasks-new-7", event)}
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
              data-native-key="tasks-new-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-new-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="tasks-new-10"></path>
            </svg>
            {ui.text("tasks-new-11", "Today")}
            <span className={ui.className("tasks-new-12", "nw")} data-native-key="tasks-new-12">
              {ui.text("tasks-new-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="tasks-new-14"
            onClick={(event) => ui.activate("tasks-new-14", event)}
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
              data-native-key="tasks-new-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-new-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-new-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-new-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-new-19"></rect>
            </svg>
            {ui.text("tasks-new-20", "Dashboard")}
            <span className={ui.className("tasks-new-21", "nw")} data-native-key="tasks-new-21">
              {ui.text("tasks-new-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            className={ui.className("tasks-new-23", "on")}
            aria-current={"page"}
            title={"Opens the Tasks tab"}
            data-native-key="tasks-new-23"
            onClick={(event) => ui.activate("tasks-new-23", event)}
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
              data-native-key="tasks-new-24"
            >
              <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="tasks-new-25"></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="tasks-new-26"></path>
            </svg>
            {ui.text("tasks-new-27", "Tasks")}
            <span
              className={ui.className("tasks-new-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="tasks-new-28"
              onClick={(event) => ui.activate("tasks-new-28", event)}
            >
              {ui.text("tasks-new-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="tasks-new-30"
            onClick={(event) => ui.activate("tasks-new-30", event)}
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
              data-native-key="tasks-new-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-new-32"></path>
            </svg>
            {ui.text("tasks-new-33", "Leads")}
            <span
              className={ui.className("tasks-new-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="tasks-new-34"
              onClick={(event) => ui.activate("tasks-new-34", event)}
            >
              {ui.text("tasks-new-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="tasks-new-36"
            onClick={(event) => ui.activate("tasks-new-36", event)}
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
              data-native-key="tasks-new-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-new-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-new-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-new-40"></circle>
            </svg>
            {ui.text("tasks-new-41", "Vendors")}
            <span
              className={ui.className("tasks-new-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="tasks-new-42"
              onClick={(event) => ui.activate("tasks-new-42", event)}
            >
              {ui.text("tasks-new-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="tasks-new-44"
            onClick={(event) => ui.activate("tasks-new-44", event)}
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
              data-native-key="tasks-new-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-new-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-new-47"></path>
            </svg>
            {ui.text("tasks-new-48", "Inventory")}
            <span className={ui.className("tasks-new-49", "nw")} data-native-key="tasks-new-49">
              {ui.text("tasks-new-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="tasks-new-51"
            onClick={(event) => ui.activate("tasks-new-51", event)}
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
              data-native-key="tasks-new-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-new-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-new-54"></path>
            </svg>
            {ui.text("tasks-new-55", "People")}
            <span className={ui.className("tasks-new-56", "nw")} data-native-key="tasks-new-56">
              {ui.text("tasks-new-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="tasks-new-58"
            onClick={(event) => ui.activate("tasks-new-58", event)}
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
              data-native-key="tasks-new-59"
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="tasks-new-60"></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-new-61"></path>
            </svg>
            {ui.text("tasks-new-62", "Leave")}
            <span className={ui.className("tasks-new-63", "nw")} data-native-key="tasks-new-63">
              {ui.text("tasks-new-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="tasks-new-65"
            onClick={(event) => ui.activate("tasks-new-65", event)}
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
              data-native-key="tasks-new-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-new-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="tasks-new-68"
              ></path>
            </svg>
            {ui.text("tasks-new-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="tasks-new-70"
            onClick={(event) => ui.activate("tasks-new-70", event)}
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
              data-native-key="tasks-new-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="tasks-new-72"
              ></path>
            </svg>
            {ui.text("tasks-new-73", "Announcements")}
            <span className={ui.className("tasks-new-74", "nw")} data-native-key="tasks-new-74">
              {ui.text("tasks-new-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="tasks-new-76"
            onClick={(event) => ui.activate("tasks-new-76", event)}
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
              data-native-key="tasks-new-77"
            >
              <path d={"M3 3v18h18"} data-native-key="tasks-new-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-new-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-new-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-new-81"></rect>
            </svg>
            {ui.text("tasks-new-82", "Reports")}
          </a>
          <h6 data-native-key="tasks-new-83">{ui.text("tasks-new-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="tasks-new-85"
            onClick={(event) => ui.activate("tasks-new-85", event)}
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
              data-native-key="tasks-new-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="tasks-new-87"
              ></path>
            </svg>
            {ui.text("tasks-new-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="tasks-new-89"
            onClick={(event) => ui.activate("tasks-new-89", event)}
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
              data-native-key="tasks-new-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-new-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="tasks-new-92"
              ></path>
            </svg>
            {ui.text("tasks-new-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="tasks-new-94"
            onClick={(event) => ui.activate("tasks-new-94", event)}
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
              data-native-key="tasks-new-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-new-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="tasks-new-97"></path>
            </svg>
            {ui.text("tasks-new-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="tasks-new-99"
            onClick={(event) => ui.activate("tasks-new-99", event)}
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
              data-native-key="tasks-new-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="tasks-new-101"
              ></path>
            </svg>
            {ui.text("tasks-new-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="tasks-new-103"
            onClick={(event) => ui.activate("tasks-new-103", event)}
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
              data-native-key="tasks-new-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-new-105"></path>
            </svg>
            {ui.text("tasks-new-106", "System activity")}
            <span className={ui.className("tasks-new-107", "nw")} data-native-key="tasks-new-107">
              {ui.text("tasks-new-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="tasks-new-109"
            onClick={(event) => ui.activate("tasks-new-109", event)}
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
              data-native-key="tasks-new-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-new-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-new-112"></path>
            </svg>
            {ui.text("tasks-new-113", "Reporting timings")}
            <span className={ui.className("tasks-new-114", "nw")} data-native-key="tasks-new-114">
              {ui.text("tasks-new-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="tasks-new-116"
            onClick={(event) => ui.activate("tasks-new-116", event)}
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
              data-native-key="tasks-new-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-new-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="tasks-new-119"
              ></path>
            </svg>
            {ui.text("tasks-new-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="tasks-new-121"
            onClick={(event) => ui.activate("tasks-new-121", event)}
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
              data-native-key="tasks-new-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="tasks-new-123"
              ></path>
            </svg>
            {ui.text("tasks-new-124", "Trash")}
            <span className={ui.className("tasks-new-125", "nw")} data-native-key="tasks-new-125">
              {ui.text("tasks-new-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("tasks-new-127", "\n  ")}
        <div
          className={ui.className("tasks-new-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="tasks-new-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("tasks-new-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="tasks-new-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="tasks-new-131">
            <div className={ui.className("tasks-new-132", "ws-name")} data-native-key="tasks-new-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("tasks-new-134", "ws-meta")} data-native-key="tasks-new-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("tasks-new-136", "\n")}
      </aside>
      {ui.text("tasks-new-137", "\n")}
      <div className={ui.className("tasks-new-138", "main")} data-native-key="tasks-new-138">
        {ui.text("tasks-new-139", "\n  ")}
        <header className={ui.className("tasks-new-140", "top")} data-native-key="tasks-new-140">
          {ui.text("tasks-new-141", "\n    ")}
          <div
            className={ui.className("tasks-new-142", "crumb")}
            id={"crumb"}
            data-native-key="tasks-new-142"
          >
            {ui.text("tasks-new-143", "Workspace › ")}
            <a
              href={"#"}
              data-lv={"0"}
              data-native-key="tasks-new-144"
              onClick={(event) => ui.activate("tasks-new-144", event)}
            >
              {ui.text("tasks-new-145", "Tasks")}
            </a>
            {ui.text("tasks-new-146", " › ")}
            <b data-native-key="tasks-new-147">{ui.text("tasks-new-148", "New task")}</b>
          </div>
          {ui.text("tasks-new-149", "\n    ")}
          <div
            className={ui.className("tasks-new-150", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-new-150"
            onClick={(event) => ui.activate("tasks-new-150", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-new-151"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-new-152"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-new-153"></path>
            </svg>
            {ui.text("tasks-new-154", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-new-155", "\n    ")}
          {ui.text("tasks-new-156", "\n    ")}
          <div
            className={ui.className("tasks-new-157", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-new-157"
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
              data-native-key="tasks-new-158"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-new-159"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-new-160", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-new-160"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-new-162">
              <b data-native-key="tasks-new-163">{ui.identity("name")}</b>
              <small data-native-key="tasks-new-165">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-new-167", "\n  ")}
        </header>
        {ui.text("tasks-new-168", "\n  ")}
        <div className={ui.className("tasks-new-169", "wrap")} id={"view"} data-native-key="tasks-new-169">
          <div className={ui.className("tasks-new-170", "v4pg")} data-native-key="tasks-new-170">
            <button
              className={ui.className("tasks-new-171", "back")}
              data-back={"1"}
              type={"button"}
              data-native-key="tasks-new-171"
              onClick={(event) => ui.activate("tasks-new-171", event)}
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
                data-native-key="tasks-new-172"
              >
                <path d={"M19 12H5M11 18l-6-6 6-6"} data-native-key="tasks-new-173"></path>
              </svg>
              {ui.text("tasks-new-174", " ← Back to Tasks")}
            </button>
            <div className={ui.className("tasks-new-175", "hd")} data-native-key="tasks-new-175">
              <div data-native-key="tasks-new-176">
                <h1 data-native-key="tasks-new-177">
                  {ui.heading("tasks-new-178", "New ")}
                  <em data-native-key="tasks-new-179">{ui.text("tasks-new-180", "task.")}</em>
                </h1>
                <div className={ui.className("tasks-new-181", "sub")} data-native-key="tasks-new-181">
                  {ui.text("tasks-new-182", "Everyone assigned is told on the app. It appears in To-Do.")}
                </div>
              </div>
            </div>
            <section
              className={ui.className("tasks-new-183", "v4card")}
              id={"nt"}
              data-native-key="tasks-new-183"
            >
              <div className={ui.className("tasks-new-184", "v4ch")} data-native-key="tasks-new-184">
                <h3 data-native-key="tasks-new-185">{ui.text("tasks-new-186", "Task")}</h3>
              </div>
              <div className={ui.className("tasks-new-187", "v4fg")} data-native-key="tasks-new-187">
                <div
                  className={ui.className("tasks-new-188", "fl")}
                  style={{ gridColumn: "span 2" }}
                  data-native-key="tasks-new-188"
                >
                  <label data-native-key="tasks-new-189">
                    {ui.text("tasks-new-190", "What needs doing")}
                  </label>
                  <input
                    className={ui.className("tasks-new-191", "inp")}
                    data-nt={"t"}
                    placeholder={"e.g. Send revised quote to MRK Castings"}
                    data-native-key="tasks-new-191"
                    value={ui.value("tasks-new-191", "")}
                    onChange={(event) => ui.change("tasks-new-191", event.target.value, event)}
                  />
                </div>
                <div
                  className={ui.className("tasks-new-192", "fl")}
                  style={{ gridColumn: "span 2" }}
                  data-native-key="tasks-new-192"
                >
                  <label data-native-key="tasks-new-193">
                    {ui.text("tasks-new-194", "Assign to ")}
                    <small
                      style={{ fontWeight: "500", color: "var(--muted)" }}
                      data-native-key="tasks-new-195"
                    >
                      {ui.text(
                        "tasks-new-196",
                        "· one or more people — done when any one of them marks it done",
                      )}
                    </small>
                  </label>
                  <div className={ui.className("tasks-new-197", "v7as")} data-native-key="tasks-new-197">
                    <span className={ui.className("tasks-new-198", "v7chip")} data-native-key="tasks-new-198">
                      <span
                        className={ui.className("tasks-new-199", "avt")}
                        title={"Sneha Verma"}
                        style={{ background: "#3B82F6", width: "18px", height: "18px", fontSize: "8px" }}
                        data-native-key="tasks-new-199"
                      >
                        {ui.text("tasks-new-200", "SV")}
                      </span>
                      {ui.text("tasks-new-201", "Sneha Verma")}
                      <button
                        type={"button"}
                        data-asx={"Sneha Verma"}
                        aria-label={"Remove Sneha Verma"}
                        data-native-key="tasks-new-202"
                        onClick={(event) => ui.activate("tasks-new-202", event)}
                      >
                        {ui.text("tasks-new-203", "×")}
                      </button>
                    </span>
                    <select
                      className={ui.className("tasks-new-204", "sel")}
                      data-asadd={""}
                      data-native-key="tasks-new-204"
                      value={ui.value("tasks-new-204", "")}
                      onChange={(event) => ui.change("tasks-new-204", event.target.value, event)}
                    >
                      <option data-native-key="tasks-new-205">
                        {ui.text("tasks-new-206", "+ Add a person…")}
                      </option>
                      <option data-native-key="tasks-new-207">
                        {ui.text("tasks-new-208", "Rajender Reddy")}
                      </option>
                      <option data-native-key="tasks-new-209">
                        {ui.text("tasks-new-210", "Naveen Kumar S")}
                      </option>
                      <option data-native-key="tasks-new-211">{ui.text("tasks-new-212", "Dhiraj")}</option>
                      <option data-native-key="tasks-new-213">{ui.text("tasks-new-214", "Priya")}</option>
                      <option data-native-key="tasks-new-215">{ui.text("tasks-new-216", "Akshay")}</option>
                      <option data-native-key="tasks-new-217">
                        {ui.text("tasks-new-218", "Ravi Kumar")}
                      </option>
                      <option data-native-key="tasks-new-219">{ui.text("tasks-new-220", "Anil")}</option>
                      <option data-native-key="tasks-new-221">
                        {ui.text("tasks-new-222", "Swapnil Rawal")}
                      </option>
                      <option data-native-key="tasks-new-223">{ui.text("tasks-new-224", "Ravi Teja")}</option>
                      <option data-native-key="tasks-new-225">
                        {ui.text("tasks-new-226", "Bijay Nayak")}
                      </option>
                      <option data-native-key="tasks-new-227">
                        {ui.text("tasks-new-228", "Amit Patil")}
                      </option>
                    </select>
                  </div>
                </div>
                <div className={ui.className("tasks-new-229", "fl")} data-native-key="tasks-new-229">
                  <label data-native-key="tasks-new-230">{ui.text("tasks-new-231", "Priority")}</label>
                  <select
                    className={ui.className("tasks-new-232", "sel")}
                    data-nt={"p"}
                    data-native-key="tasks-new-232"
                    value={ui.value("tasks-new-232", "Medium")}
                    onChange={(event) => ui.change("tasks-new-232", event.target.value, event)}
                  >
                    <option data-native-key="tasks-new-233">{ui.text("tasks-new-234", "Urgent")}</option>
                    <option data-native-key="tasks-new-235">{ui.text("tasks-new-236", "High")}</option>
                    <option data-native-key="tasks-new-237">{ui.text("tasks-new-238", "Medium")}</option>
                    <option data-native-key="tasks-new-239">{ui.text("tasks-new-240", "Low")}</option>
                  </select>
                </div>
                <div className={ui.className("tasks-new-241", "fl")} data-native-key="tasks-new-241">
                  <label data-native-key="tasks-new-242">{ui.text("tasks-new-243", "Due")}</label>
                  <input
                    type={"date"}
                    className={ui.className("tasks-new-244", "inp")}
                    data-nt={"due"}
                    min={"2026-12-03"}
                    data-native-key="tasks-new-244"
                    value={ui.value("tasks-new-244", "2026-12-05")}
                    onChange={(event) => ui.change("tasks-new-244", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("tasks-new-245", "fl")} data-native-key="tasks-new-245">
                  <label data-native-key="tasks-new-246">{ui.text("tasks-new-247", "Customer / lead")}</label>
                  <select
                    className={ui.className("tasks-new-248", "sel")}
                    data-nt={"lead"}
                    data-native-key="tasks-new-248"
                    value={ui.value("tasks-new-248", "")}
                    onChange={(event) => ui.change("tasks-new-248", event.target.value, event)}
                  >
                    <option data-native-key="tasks-new-249">{ui.text("tasks-new-250", "None")}</option>
                    <option data-native-key="tasks-new-251">
                      {ui.text("tasks-new-252", "K2 Infragen Ltd")}
                    </option>
                    <option data-native-key="tasks-new-253">
                      {ui.text("tasks-new-254", "KNR Constructions Ltd")}
                    </option>
                    <option data-native-key="tasks-new-255">
                      {ui.text("tasks-new-256", "Vizag Hot Mix Infra Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-257">
                      {ui.text("tasks-new-258", "SLMI Infra Projects Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-259">
                      {ui.text("tasks-new-260", "Jharsuguda Alu Products Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-261">
                      {ui.text("tasks-new-262", "Cuttack Agro Oils Ltd")}
                    </option>
                    <option data-native-key="tasks-new-263">
                      {ui.text("tasks-new-264", "Rourkela Steel Re-Rolling Mills Ltd")}
                    </option>
                    <option data-native-key="tasks-new-265">
                      {ui.text("tasks-new-266", "Peenya Forge Works")}
                    </option>
                    <option data-native-key="tasks-new-267">
                      {ui.text("tasks-new-268", "Hubli Textile Processors")}
                    </option>
                    <option data-native-key="tasks-new-269">
                      {ui.text("tasks-new-270", "Paradip Agro Chemicals Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-271">
                      {ui.text("tasks-new-272", "Nashik Bio Pharma Ltd")}
                    </option>
                    <option data-native-key="tasks-new-273">
                      {ui.text("tasks-new-274", "Guntur Spices & Foods")}
                    </option>
                    <option data-native-key="tasks-new-275">
                      {ui.text("tasks-new-276", "Nellore Aqua Feeds Ltd")}
                    </option>
                    <option data-native-key="tasks-new-277">
                      {ui.text("tasks-new-278", "Vintage Coffee and Beverages Ltd")}
                    </option>
                    <option data-native-key="tasks-new-279">
                      {ui.text("tasks-new-280", "Telangana Foods")}
                    </option>
                    <option data-native-key="tasks-new-281">
                      {ui.text("tasks-new-282", "Unibic Biscuits")}
                    </option>
                    <option data-native-key="tasks-new-283">
                      {ui.text("tasks-new-284", "Utkal Dairy Cooperative")}
                    </option>
                    <option data-native-key="tasks-new-285">
                      {ui.text("tasks-new-286", "Raghava Constructions (India) Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-287">
                      {ui.text("tasks-new-288", "Ciro Pharma Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-289">
                      {ui.text("tasks-new-290", "Deccan Alloys Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-291">
                      {ui.text("tasks-new-292", "MRK Castings")}
                    </option>
                    <option data-native-key="tasks-new-293">
                      {ui.text("tasks-new-294", "Sri Venkateswara Industries")}
                    </option>
                    <option data-native-key="tasks-new-295">
                      {ui.text("tasks-new-296", "Bharat Polymers")}
                    </option>
                    <option data-native-key="tasks-new-297">
                      {ui.text("tasks-new-298", "Kakatiya Foods")}
                    </option>
                    <option data-native-key="tasks-new-299">
                      {ui.text("tasks-new-300", "Hyderabad Forgings")}
                    </option>
                    <option data-native-key="tasks-new-301">
                      {ui.text("tasks-new-302", "Venus Polymers")}
                    </option>
                    <option data-native-key="tasks-new-303">
                      {ui.text("tasks-new-304", "Annapurna Rice Mills")}
                    </option>
                    <option data-native-key="tasks-new-305">
                      {ui.text("tasks-new-306", "Sheela Foam Limited")}
                    </option>
                    <option data-native-key="tasks-new-307">
                      {ui.text("tasks-new-308", "SAPL Industries")}
                    </option>
                    <option data-native-key="tasks-new-309">
                      {ui.text("tasks-new-310", "Hotel Minerva Grand")}
                    </option>
                    <option data-native-key="tasks-new-311">
                      {ui.text("tasks-new-312", "Dwarka Tiffins")}
                    </option>
                    <option data-native-key="tasks-new-313">
                      {ui.text("tasks-new-314", "Sangam Dhaba")}
                    </option>
                    <option data-native-key="tasks-new-315">
                      {ui.text("tasks-new-316", "Khadyam Tiffins")}
                    </option>
                    <option data-native-key="tasks-new-317">
                      {ui.text("tasks-new-318", "Maryadha Ramana")}
                    </option>
                    <option data-native-key="tasks-new-319">
                      {ui.text("tasks-new-320", "City Care Clinic")}
                    </option>
                    <option data-native-key="tasks-new-321">
                      {ui.text("tasks-new-322", "Deccan Pharma canteen")}
                    </option>
                    <option data-native-key="tasks-new-323">
                      {ui.text("tasks-new-324", "Sri Balaji Family Dhaba")}
                    </option>
                    <option data-native-key="tasks-new-325">
                      {ui.text("tasks-new-326", "Krupa Tiffin Centre")}
                    </option>
                    <option data-native-key="tasks-new-327">
                      {ui.text("tasks-new-328", "Karachi Bakery")}
                    </option>
                    <option data-native-key="tasks-new-329">
                      {ui.text("tasks-new-330", "Nilachal Bakery")}
                    </option>
                    <option data-native-key="tasks-new-331">
                      {ui.text("tasks-new-332", "Sagar Biryani House")}
                    </option>
                    <option data-native-key="tasks-new-333">
                      {ui.text("tasks-new-334", "Hotel Krishna Residency")}
                    </option>
                    <option data-native-key="tasks-new-335">
                      {ui.text("tasks-new-336", "Vasavi Ladies Hostel")}
                    </option>
                    <option data-native-key="tasks-new-337">
                      {ui.text("tasks-new-338", "Sri Sai Sweets & Bakery")}
                    </option>
                    <option data-native-key="tasks-new-339">
                      {ui.text("tasks-new-340", "Annapurna Caterers")}
                    </option>
                    <option data-native-key="tasks-new-341">
                      {ui.text("tasks-new-342", "Sunrise Hospitals – central kitchen")}
                    </option>
                    <option data-native-key="tasks-new-343">
                      {ui.text("tasks-new-344", "Hyderabad Food Court Co.")}
                    </option>
                    <option data-native-key="tasks-new-345">
                      {ui.text("tasks-new-346", "Sri Lakshmi Dairy Products Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-347">
                      {ui.text("tasks-new-348", "Mahaveer Textile Processors")}
                    </option>
                    <option data-native-key="tasks-new-349">
                      {ui.text("tasks-new-350", "Medchal Pharma Labs Pvt Ltd")}
                    </option>
                    <option data-native-key="tasks-new-351">
                      {ui.text("tasks-new-352", "Godavari Rice Industries")}
                    </option>
                    <option data-native-key="tasks-new-353">
                      {ui.text("tasks-new-354", "Krishna Galvanisers")}
                    </option>
                    <option data-native-key="tasks-new-355">
                      {ui.text("tasks-new-356", "Nizam Biscuits Pvt Ltd")}
                    </option>
                  </select>
                </div>
                <div
                  className={ui.className("tasks-new-357", "fl")}
                  style={{ gridColumn: "1/-1" }}
                  data-native-key="tasks-new-357"
                >
                  <label data-native-key="tasks-new-358">{ui.text("tasks-new-359", "Details")}</label>
                  <textarea
                    className={ui.className("tasks-new-360", "inp")}
                    rows={"3"}
                    data-nt={"d"}
                    data-native-key="tasks-new-360"
                    value={ui.value("tasks-new-360", "")}
                    onChange={(event) => ui.change("tasks-new-360", event.target.value, event)}
                  ></textarea>
                </div>
              </div>
            </section>
            <div className={ui.className("tasks-new-361", "v4mf")} data-native-key="tasks-new-361">
              <span className={ui.className("tasks-new-362", "err")} data-native-key="tasks-new-362"></span>
              <button
                className={ui.className("tasks-new-363", "btn")}
                id={"ntcancel"}
                type={"button"}
                data-native-key="tasks-new-363"
                onClick={(event) => ui.activate("tasks-new-363", event)}
              >
                {ui.text("tasks-new-364", "Cancel")}
              </button>
              <button
                className={ui.className("tasks-new-365", "btn pri")}
                id={"ntsave"}
                type={"button"}
                data-native-key="tasks-new-365"
                onClick={(event) => ui.activate("tasks-new-365", event)}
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
                  data-native-key="tasks-new-366"
                >
                  <path d={"m5 13 4 4L19 7"} data-native-key="tasks-new-367"></path>
                </svg>
                {ui.text("tasks-new-368", "Create task")}
              </button>
            </div>
          </div>
        </div>
        {ui.text("tasks-new-369", "\n")}
      </div>
      {ui.text("tasks-new-370", "\n")}
      <div
        className={ui.className("tasks-new-371", "toast")}
        id={"toast"}
        data-native-key="tasks-new-371"
      ></div>
      {ui.text("tasks-new-372", "\n\n\n\n")}
    </div>
  );
}
