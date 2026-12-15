// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TasksTrashScreen({ ui, shell = false }) {
  if (shell) return <TasksTrashContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="tasks-trash">
      <aside className={ui.className("tasks-trash-1", "side")} data-native-key="tasks-trash-1">
        {ui.text("tasks-trash-2", "\n  ")}
        <div className={ui.className("tasks-trash-3", "brand")} data-native-key="tasks-trash-3">
          <img
            className={ui.className("tasks-trash-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="tasks-trash-4"
          />
        </div>
        {ui.text("tasks-trash-5", "\n  ")}
        <nav
          className={ui.className("tasks-trash-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="tasks-trash-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="tasks-trash-7"
            onClick={(event) => ui.activate("tasks-trash-7", event)}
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
              data-native-key="tasks-trash-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="tasks-trash-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="tasks-trash-10"></path>
            </svg>
            {ui.text("tasks-trash-11", "Today")}
            <span className={ui.className("tasks-trash-12", "nw")} data-native-key="tasks-trash-12">
              {ui.text("tasks-trash-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="tasks-trash-14"
            onClick={(event) => ui.activate("tasks-trash-14", event)}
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
              data-native-key="tasks-trash-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-trash-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="tasks-trash-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-trash-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="tasks-trash-19"></rect>
            </svg>
            {ui.text("tasks-trash-20", "Dashboard")}
            <span className={ui.className("tasks-trash-21", "nw")} data-native-key="tasks-trash-21">
              {ui.text("tasks-trash-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="tasks-trash-23"
            onClick={(event) => ui.activate("tasks-trash-23", event)}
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
              data-native-key="tasks-trash-24"
            >
              <rect
                x={"3"}
                y={"3"}
                width={"18"}
                height={"18"}
                rx={"2"}
                data-native-key="tasks-trash-25"
              ></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="tasks-trash-26"></path>
            </svg>
            {ui.text("tasks-trash-27", "Tasks")}
            <span
              className={ui.className("tasks-trash-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="tasks-trash-28"
              onClick={(event) => ui.activate("tasks-trash-28", event)}
            >
              {ui.text("tasks-trash-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="tasks-trash-30"
            onClick={(event) => ui.activate("tasks-trash-30", event)}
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
              data-native-key="tasks-trash-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="tasks-trash-32"></path>
            </svg>
            {ui.text("tasks-trash-33", "Leads")}
            <span
              className={ui.className("tasks-trash-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="tasks-trash-34"
              onClick={(event) => ui.activate("tasks-trash-34", event)}
            >
              {ui.text("tasks-trash-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="tasks-trash-36"
            onClick={(event) => ui.activate("tasks-trash-36", event)}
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
              data-native-key="tasks-trash-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="tasks-trash-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="tasks-trash-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="tasks-trash-40"></circle>
            </svg>
            {ui.text("tasks-trash-41", "Vendors")}
            <span
              className={ui.className("tasks-trash-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="tasks-trash-42"
              onClick={(event) => ui.activate("tasks-trash-42", event)}
            >
              {ui.text("tasks-trash-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="tasks-trash-44"
            onClick={(event) => ui.activate("tasks-trash-44", event)}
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
              data-native-key="tasks-trash-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="tasks-trash-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="tasks-trash-47"></path>
            </svg>
            {ui.text("tasks-trash-48", "Inventory")}
            <span className={ui.className("tasks-trash-49", "nw")} data-native-key="tasks-trash-49">
              {ui.text("tasks-trash-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="tasks-trash-51"
            onClick={(event) => ui.activate("tasks-trash-51", event)}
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
              data-native-key="tasks-trash-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="tasks-trash-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="tasks-trash-54"></path>
            </svg>
            {ui.text("tasks-trash-55", "People")}
            <span className={ui.className("tasks-trash-56", "nw")} data-native-key="tasks-trash-56">
              {ui.text("tasks-trash-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="tasks-trash-58"
            onClick={(event) => ui.activate("tasks-trash-58", event)}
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
              data-native-key="tasks-trash-59"
            >
              <rect
                x={"3"}
                y={"5"}
                width={"18"}
                height={"16"}
                rx={"2"}
                data-native-key="tasks-trash-60"
              ></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="tasks-trash-61"></path>
            </svg>
            {ui.text("tasks-trash-62", "Leave")}
            <span className={ui.className("tasks-trash-63", "nw")} data-native-key="tasks-trash-63">
              {ui.text("tasks-trash-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="tasks-trash-65"
            onClick={(event) => ui.activate("tasks-trash-65", event)}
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
              data-native-key="tasks-trash-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="tasks-trash-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="tasks-trash-68"
              ></path>
            </svg>
            {ui.text("tasks-trash-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="tasks-trash-70"
            onClick={(event) => ui.activate("tasks-trash-70", event)}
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
              data-native-key="tasks-trash-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="tasks-trash-72"
              ></path>
            </svg>
            {ui.text("tasks-trash-73", "Announcements")}
            <span className={ui.className("tasks-trash-74", "nw")} data-native-key="tasks-trash-74">
              {ui.text("tasks-trash-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="tasks-trash-76"
            onClick={(event) => ui.activate("tasks-trash-76", event)}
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
              data-native-key="tasks-trash-77"
            >
              <path d={"M3 3v18h18"} data-native-key="tasks-trash-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="tasks-trash-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="tasks-trash-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="tasks-trash-81"></rect>
            </svg>
            {ui.text("tasks-trash-82", "Reports")}
          </a>
          <h6 data-native-key="tasks-trash-83">{ui.text("tasks-trash-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="tasks-trash-85"
            onClick={(event) => ui.activate("tasks-trash-85", event)}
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
              data-native-key="tasks-trash-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="tasks-trash-87"
              ></path>
            </svg>
            {ui.text("tasks-trash-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="tasks-trash-89"
            onClick={(event) => ui.activate("tasks-trash-89", event)}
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
              data-native-key="tasks-trash-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="tasks-trash-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="tasks-trash-92"
              ></path>
            </svg>
            {ui.text("tasks-trash-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="tasks-trash-94"
            onClick={(event) => ui.activate("tasks-trash-94", event)}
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
              data-native-key="tasks-trash-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="tasks-trash-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="tasks-trash-97"></path>
            </svg>
            {ui.text("tasks-trash-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="tasks-trash-99"
            onClick={(event) => ui.activate("tasks-trash-99", event)}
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
              data-native-key="tasks-trash-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="tasks-trash-101"
              ></path>
            </svg>
            {ui.text("tasks-trash-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="tasks-trash-103"
            onClick={(event) => ui.activate("tasks-trash-103", event)}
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
              data-native-key="tasks-trash-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="tasks-trash-105"></path>
            </svg>
            {ui.text("tasks-trash-106", "System activity")}
            <span className={ui.className("tasks-trash-107", "nw")} data-native-key="tasks-trash-107">
              {ui.text("tasks-trash-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="tasks-trash-109"
            onClick={(event) => ui.activate("tasks-trash-109", event)}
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
              data-native-key="tasks-trash-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="tasks-trash-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="tasks-trash-112"></path>
            </svg>
            {ui.text("tasks-trash-113", "Reporting timings")}
            <span className={ui.className("tasks-trash-114", "nw")} data-native-key="tasks-trash-114">
              {ui.text("tasks-trash-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="tasks-trash-116"
            onClick={(event) => ui.activate("tasks-trash-116", event)}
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
              data-native-key="tasks-trash-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="tasks-trash-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="tasks-trash-119"
              ></path>
            </svg>
            {ui.text("tasks-trash-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="tasks-trash-121"
            onClick={(event) => ui.activate("tasks-trash-121", event)}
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
              data-native-key="tasks-trash-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="tasks-trash-123"
              ></path>
            </svg>
            {ui.text("tasks-trash-124", "Trash")}
            <span className={ui.className("tasks-trash-125", "nw")} data-native-key="tasks-trash-125">
              {ui.text("tasks-trash-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("tasks-trash-127", "\n  ")}
        <div
          className={ui.className("tasks-trash-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="tasks-trash-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("tasks-trash-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="tasks-trash-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="tasks-trash-131">
            <div className={ui.className("tasks-trash-132", "ws-name")} data-native-key="tasks-trash-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("tasks-trash-134", "ws-meta")} data-native-key="tasks-trash-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("tasks-trash-136", "\n")}
      </aside>
      {ui.text("tasks-trash-137", "\n")}
      <div className={ui.className("tasks-trash-138", "main")} data-native-key="tasks-trash-138">
        {ui.text("tasks-trash-139", "\n  ")}
        <header className={ui.className("tasks-trash-140", "top")} data-native-key="tasks-trash-140">
          {ui.text("tasks-trash-141", "\n    ")}
          <div
            className={ui.className("tasks-trash-142", "crumb")}
            id={"crumb"}
            data-native-key="tasks-trash-142"
          >
            {ui.text("tasks-trash-143", "Workspace › ")}
            <b data-native-key="tasks-trash-144">{ui.text("tasks-trash-145", "Trash")}</b>
          </div>
          {ui.text("tasks-trash-146", "\n    ")}
          <div
            className={ui.className("tasks-trash-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="tasks-trash-147"
            onClick={(event) => ui.activate("tasks-trash-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="tasks-trash-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-trash-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="tasks-trash-150"></path>
            </svg>
            {ui.text("tasks-trash-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("tasks-trash-152", "\n    ")}
          {ui.text("tasks-trash-153", "\n    ")}
          <div
            className={ui.className("tasks-trash-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="tasks-trash-154"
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
              data-native-key="tasks-trash-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="tasks-trash-156"
              ></path>
            </svg>
            <span
              className={ui.className("tasks-trash-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="tasks-trash-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="tasks-trash-159">
              <b data-native-key="tasks-trash-160">{ui.identity("name")}</b>
              <small data-native-key="tasks-trash-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("tasks-trash-164", "\n  ")}
        </header>
        {ui.text("tasks-trash-165", "\n  ")}
        <TasksTrashContent ui={ui} />
        {ui.text("tasks-trash-463", "\n")}
      </div>
      {ui.text("tasks-trash-464", "\n")}
      <div
        className={ui.className("tasks-trash-465", "toast")}
        id={"toast"}
        data-native-key="tasks-trash-465"
      ></div>
      {ui.text("tasks-trash-466", "\n\n\n\n")}
    </div>
  );
}
function TasksTrashContent({ ui }) {
  return (
        <div
          className={ui.className("tasks-trash-166", "wrap")}
          id={"view"}
          data-native-key="tasks-trash-166"
        >
          <div className={ui.className("tasks-trash-167", "hd")} data-native-key="tasks-trash-167">
            <div data-native-key="tasks-trash-168">
              <h1 data-native-key="tasks-trash-169">
                {ui.heading("tasks-trash-170", "Trash ")}
                <em data-native-key="tasks-trash-171">{ui.text("tasks-trash-172", "· 30 days.")}</em>
              </h1>
              <div className={ui.className("tasks-trash-173", "sub")} data-native-key="tasks-trash-173">
                {ui.text(
                  "tasks-trash-174",
                  "Everything deleted in Grid lands here — leads, tasks, vendors, quotes, items and announcements. Restore puts it back where it was; after 30 days it is deleted for good. Admins see everything and can delete for good.",
                )}
              </div>
            </div>
          </div>
          <div className={ui.className("tasks-trash-175", "kpis dk")} data-native-key="tasks-trash-175">
            <div className={ui.className("tasks-trash-176", "kpi")} data-native-key="tasks-trash-176">
              <div className={ui.className("tasks-trash-177", "l")} data-native-key="tasks-trash-177">
                {ui.text("tasks-trash-178", "In Trash")}
              </div>
              <div className={ui.className("tasks-trash-179", "v")} data-native-key="tasks-trash-179">
                {ui.text("tasks-trash-180", "6")}
              </div>
              <div className={ui.className("tasks-trash-181", "s")} data-native-key="tasks-trash-181">
                {ui.text("tasks-trash-182", "items")}
              </div>
            </div>
            <div className={ui.className("tasks-trash-183", "kpi")} data-native-key="tasks-trash-183">
              <div className={ui.className("tasks-trash-184", "l")} data-native-key="tasks-trash-184">
                {ui.text("tasks-trash-185", "Deleted for good soon")}
              </div>
              <div
                className={ui.className("tasks-trash-186", "v")}
                style={{ color: "var(--red)" }}
                data-native-key="tasks-trash-186"
              >
                {ui.text("tasks-trash-187", "0")}
              </div>
              <div className={ui.className("tasks-trash-188", "s")} data-native-key="tasks-trash-188">
                {ui.text("tasks-trash-189", "7 days or less left")}
              </div>
            </div>
            <div className={ui.className("tasks-trash-190", "kpi")} data-native-key="tasks-trash-190">
              <div className={ui.className("tasks-trash-191", "l")} data-native-key="tasks-trash-191">
                {ui.text("tasks-trash-192", "Leads")}
              </div>
              <div className={ui.className("tasks-trash-193", "v")} data-native-key="tasks-trash-193">
                {ui.text("tasks-trash-194", "1")}
              </div>
              <div className={ui.className("tasks-trash-195", "s")} data-native-key="tasks-trash-195">
                {ui.text("tasks-trash-196", "with their follow-up tasks")}
              </div>
            </div>
            <div className={ui.className("tasks-trash-197", "kpi")} data-native-key="tasks-trash-197">
              <div className={ui.className("tasks-trash-198", "l")} data-native-key="tasks-trash-198">
                {ui.text("tasks-trash-199", "Tasks")}
              </div>
              <div className={ui.className("tasks-trash-200", "v")} data-native-key="tasks-trash-200">
                {ui.text("tasks-trash-201", "1")}
              </div>
              <div className={ui.className("tasks-trash-202", "s")} data-native-key="tasks-trash-202">
                {ui.text("tasks-trash-203", "deleted tasks")}
              </div>
            </div>
          </div>
          <div className={ui.className("tasks-trash-204", "fbar")} data-native-key="tasks-trash-204">
            <div className={ui.className("tasks-trash-205", "fl")} data-native-key="tasks-trash-205">
              <label data-native-key="tasks-trash-206">{ui.text("tasks-trash-207", "Search")}</label>
              <label
                className={ui.className("tasks-trash-208", "pill")}
                style={{ padding: "6px 12px" }}
                data-native-key="tasks-trash-208"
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
                  data-native-key="tasks-trash-209"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="tasks-trash-210"></circle>
                  <path d={"m20 20-3.5-3.5"} data-native-key="tasks-trash-211"></path>
                </svg>
                <input
                  id={"trq"}
                  placeholder={"Name, person…"}
                  style={{ width: "170px" }}
                  data-native-key="tasks-trash-212"
                  value={ui.value("tasks-trash-212", "")}
                  onChange={(event) => ui.change("tasks-trash-212", event.target.value, event)}
                />
              </label>
            </div>
            <div className={ui.className("tasks-trash-213", "fl")} data-native-key="tasks-trash-213">
              <label data-native-key="tasks-trash-214">{ui.text("tasks-trash-215", "Type")}</label>
              <div className={ui.className("tasks-trash-216", "grp")} data-native-key="tasks-trash-216">
                <button
                  className={ui.className("tasks-trash-217", "pc on")}
                  data-trk={"All"}
                  type={"button"}
                  data-native-key="tasks-trash-217"
                  onClick={(event) => ui.activate("tasks-trash-217", event)}
                >
                  {ui.text("tasks-trash-218", "All · 6")}
                </button>
                <button
                  className={ui.className("tasks-trash-219", "pc")}
                  data-trk={"Lead"}
                  type={"button"}
                  data-native-key="tasks-trash-219"
                  onClick={(event) => ui.activate("tasks-trash-219", event)}
                >
                  {ui.text("tasks-trash-220", "Leads · 1")}
                </button>
                <button
                  className={ui.className("tasks-trash-221", "pc")}
                  data-trk={"Task"}
                  type={"button"}
                  data-native-key="tasks-trash-221"
                  onClick={(event) => ui.activate("tasks-trash-221", event)}
                >
                  {ui.text("tasks-trash-222", "Tasks · 1")}
                </button>
                <button
                  className={ui.className("tasks-trash-223", "pc")}
                  data-trk={"Vendor"}
                  type={"button"}
                  data-native-key="tasks-trash-223"
                  onClick={(event) => ui.activate("tasks-trash-223", event)}
                >
                  {ui.text("tasks-trash-224", "Vendors · 1")}
                </button>
                <button
                  className={ui.className("tasks-trash-225", "pc")}
                  data-trk={"Quote"}
                  type={"button"}
                  data-native-key="tasks-trash-225"
                  onClick={(event) => ui.activate("tasks-trash-225", event)}
                >
                  {ui.text("tasks-trash-226", "Quotes · 1")}
                </button>
                <button
                  className={ui.className("tasks-trash-227", "pc")}
                  data-trk={"Item"}
                  type={"button"}
                  data-native-key="tasks-trash-227"
                  onClick={(event) => ui.activate("tasks-trash-227", event)}
                >
                  {ui.text("tasks-trash-228", "Items · 1")}
                </button>
                <button
                  className={ui.className("tasks-trash-229", "pc")}
                  data-trk={"Announcement"}
                  type={"button"}
                  data-native-key="tasks-trash-229"
                  onClick={(event) => ui.activate("tasks-trash-229", event)}
                >
                  {ui.text("tasks-trash-230", "Announcements · 1")}
                </button>
              </div>
            </div>
          </div>
          <div className={ui.className("tasks-trash-231", "tw")} data-native-key="tasks-trash-231">
            <table className={ui.className("tasks-trash-232", "at")} data-native-key="tasks-trash-232">
              <tbody data-native-key="tasks-trash-233">
                {ui.rows(
                  "tasks-trash-233",
                  <>
                    <tr
                      data-native-key="tasks-trash-234"
                      onClick={(event) => ui.activate("tasks-trash-234", event)}
                    >
                      <th
                        className={ui.className("tasks-trash-235", "sno")}
                        data-native-key="tasks-trash-235"
                        onClick={(event) => ui.activate("tasks-trash-235", event)}
                      >
                        {ui.text("tasks-trash-236", "S.No")}
                      </th>
                      <th
                        data-native-key="tasks-trash-237"
                        onClick={(event) => ui.activate("tasks-trash-237", event)}
                      >
                        {ui.text("tasks-trash-238", "Deleted item")}
                      </th>
                      <th
                        data-native-key="tasks-trash-239"
                        onClick={(event) => ui.activate("tasks-trash-239", event)}
                      >
                        {ui.text("tasks-trash-240", "Type")}
                      </th>
                      <th
                        data-native-key="tasks-trash-241"
                        onClick={(event) => ui.activate("tasks-trash-241", event)}
                      >
                        {ui.text("tasks-trash-242", "From")}
                      </th>
                      <th
                        data-native-key="tasks-trash-243"
                        onClick={(event) => ui.activate("tasks-trash-243", event)}
                      >
                        {ui.text("tasks-trash-244", "Deleted by")}
                      </th>
                      <th
                        data-native-key="tasks-trash-245"
                        onClick={(event) => ui.activate("tasks-trash-245", event)}
                      >
                        {ui.text("tasks-trash-246", "Days left")}
                      </th>
                      <th
                        data-native-key="tasks-trash-247"
                        onClick={(event) => ui.activate("tasks-trash-247", event)}
                      ></th>
                    </tr>
                    {ui.visible("tasks-trash-248") && (
                      <tr
                        data-native-key="tasks-trash-248"
                        onClick={(event) => ui.activate("tasks-trash-248", event)}
                      >
                        <td
                          className={ui.className("tasks-trash-249", "sno")}
                          data-native-key="tasks-trash-249"
                        >
                          {ui.text("tasks-trash-250", "1")}
                        </td>
                        <td data-native-key="tasks-trash-251">
                          <b data-native-key="tasks-trash-252">
                            {ui.text("tasks-trash-253", "Call Bharat Polymers about the diesel quote")}
                          </b>
                          <small data-native-key="tasks-trash-254">
                            {ui.text("tasks-trash-255", "TSK-1860 · Bharat Polymers · Ravi Kumar")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-256">
                          <span
                            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
                            data-native-key="tasks-trash-257"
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
                              data-native-key="tasks-trash-258"
                            >
                              <rect
                                x={"4"}
                                y={"4"}
                                width={"16"}
                                height={"16"}
                                rx={"2"}
                                data-native-key="tasks-trash-259"
                              ></rect>
                              <path d={"m8 12 3 3 5-6"} data-native-key="tasks-trash-260"></path>
                            </svg>
                            {ui.text("tasks-trash-261", "Task")}
                          </span>
                        </td>
                        <td data-native-key="tasks-trash-262">{ui.text("tasks-trash-263", "Tasks")}</td>
                        <td data-native-key="tasks-trash-264">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="tasks-trash-265"
                          >
                            <span
                              className={ui.className("tasks-trash-266", "avt")}
                              title={"Priya"}
                              style={{
                                background: "#2F5D8A",
                                width: "20px",
                                height: "20px",
                                fontSize: "8px",
                              }}
                              data-native-key="tasks-trash-266"
                            >
                              {ui.text("tasks-trash-267", "P")}
                            </span>
                            {ui.text("tasks-trash-268", "Priya")}
                          </span>
                          <small data-native-key="tasks-trash-269">
                            {ui.text("tasks-trash-270", "03 Dec 2026 · 14:29")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-271">
                          <span
                            className={ui.className("tasks-trash-272", "due")}
                            data-native-key="tasks-trash-272"
                          >
                            {ui.text("tasks-trash-273", "30 days")}
                          </span>
                        </td>
                        <td
                          style={{ textAlign: "right", whiteSpace: "nowrap" }}
                          data-native-key="tasks-trash-274"
                        >
                          <button
                            className={ui.className("tasks-trash-275", "btn sm")}
                            data-trr={"Task|TSK-1860"}
                            type={"button"}
                            data-native-key="tasks-trash-275"
                            onClick={(event) => ui.activate("tasks-trash-275", event)}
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
                              data-native-key="tasks-trash-276"
                            >
                              <path
                                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                                data-native-key="tasks-trash-277"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-278", "Restore")}
                          </button>
                          {ui.text("tasks-trash-279", " ")}
                          <button
                            className={ui.className("tasks-trash-280", "btn sm")}
                            data-trp={"Task|TSK-1860"}
                            style={{ color: "var(--red)" }}
                            type={"button"}
                            data-native-key="tasks-trash-280"
                            onClick={(event) => ui.activate("tasks-trash-280", event)}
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
                              data-native-key="tasks-trash-281"
                            >
                              <path
                                d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                                data-native-key="tasks-trash-282"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-283", "Delete forever")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("tasks-trash-284") && (
                      <tr
                        data-native-key="tasks-trash-284"
                        onClick={(event) => ui.activate("tasks-trash-284", event)}
                      >
                        <td
                          className={ui.className("tasks-trash-285", "sno")}
                          data-native-key="tasks-trash-285"
                        >
                          {ui.text("tasks-trash-286", "2")}
                        </td>
                        <td data-native-key="tasks-trash-287">
                          <b data-native-key="tasks-trash-288">
                            {ui.text(
                              "tasks-trash-289",
                              "Q-2026-109 · Gas filter Madas FM060000-D20 — Pipeline & fittings dealer (Hyderabad)",
                            )}
                          </b>
                          <small data-native-key="tasks-trash-290">
                            {ui.text("tasks-trash-291", "Q-2026-109 · superseded by Q-2026-127 · ₹3,520.00")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-292">
                          <span
                            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
                            data-native-key="tasks-trash-293"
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
                              data-native-key="tasks-trash-294"
                            >
                              <path d={"M6 2h9l5 5v15H6z"} data-native-key="tasks-trash-295"></path>
                              <path d={"M14 2v6h6"} data-native-key="tasks-trash-296"></path>
                            </svg>
                            {ui.text("tasks-trash-297", "Quote")}
                          </span>
                        </td>
                        <td data-native-key="tasks-trash-298">{ui.text("tasks-trash-299", "Vendors")}</td>
                        <td data-native-key="tasks-trash-300">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="tasks-trash-301"
                          >
                            <span
                              className={ui.className("tasks-trash-302", "avt")}
                              title={"Sneha Verma"}
                              style={{
                                background: "#3B82F6",
                                width: "20px",
                                height: "20px",
                                fontSize: "8px",
                              }}
                              data-native-key="tasks-trash-302"
                            >
                              {ui.text("tasks-trash-303", "SV")}
                            </span>
                            {ui.text("tasks-trash-304", "Sneha Verma")}
                          </span>
                          <small data-native-key="tasks-trash-305">
                            {ui.text("tasks-trash-306", "01 Dec 2026 · 12:10")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-307">
                          <span
                            className={ui.className("tasks-trash-308", "due")}
                            data-native-key="tasks-trash-308"
                          >
                            {ui.text("tasks-trash-309", "28 days")}
                          </span>
                        </td>
                        <td
                          style={{ textAlign: "right", whiteSpace: "nowrap" }}
                          data-native-key="tasks-trash-310"
                        >
                          <button
                            className={ui.className("tasks-trash-311", "btn sm")}
                            data-trr={"Quote|Q-2026-109"}
                            type={"button"}
                            data-native-key="tasks-trash-311"
                            onClick={(event) => ui.activate("tasks-trash-311", event)}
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
                              data-native-key="tasks-trash-312"
                            >
                              <path
                                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                                data-native-key="tasks-trash-313"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-314", "Restore")}
                          </button>
                          {ui.text("tasks-trash-315", " ")}
                          <button
                            className={ui.className("tasks-trash-316", "btn sm")}
                            data-trp={"Quote|Q-2026-109"}
                            style={{ color: "var(--red)" }}
                            type={"button"}
                            data-native-key="tasks-trash-316"
                            onClick={(event) => ui.activate("tasks-trash-316", event)}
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
                              data-native-key="tasks-trash-317"
                            >
                              <path
                                d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                                data-native-key="tasks-trash-318"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-319", "Delete forever")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("tasks-trash-320") && (
                      <tr
                        data-native-key="tasks-trash-320"
                        onClick={(event) => ui.activate("tasks-trash-320", event)}
                      >
                        <td
                          className={ui.className("tasks-trash-321", "sno")}
                          data-native-key="tasks-trash-321"
                        >
                          {ui.text("tasks-trash-322", "3")}
                        </td>
                        <td data-native-key="tasks-trash-323">
                          <b data-native-key="tasks-trash-324">
                            {ui.text("tasks-trash-325", "Shakti Gas Equipments (Pune)")}
                          </b>
                          <small data-native-key="tasks-trash-326">
                            {ui.text("tasks-trash-327", "VEN-0141 · 1 quote · Gas regulator 25 mm, 2-stage")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-328">
                          <span
                            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
                            data-native-key="tasks-trash-329"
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
                              data-native-key="tasks-trash-330"
                            >
                              <rect
                                x={"5"}
                                y={"3"}
                                width={"14"}
                                height={"18"}
                                rx={"1"}
                                data-native-key="tasks-trash-331"
                              ></rect>
                              <path
                                d={"M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"}
                                data-native-key="tasks-trash-332"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-333", "Vendor")}
                          </span>
                        </td>
                        <td data-native-key="tasks-trash-334">{ui.text("tasks-trash-335", "Vendors")}</td>
                        <td data-native-key="tasks-trash-336">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="tasks-trash-337"
                          >
                            <span
                              className={ui.className("tasks-trash-338", "avt")}
                              title={"Dhiraj"}
                              style={{
                                background: "#E0574F",
                                width: "20px",
                                height: "20px",
                                fontSize: "8px",
                              }}
                              data-native-key="tasks-trash-338"
                            >
                              {ui.text("tasks-trash-339", "D")}
                            </span>
                            {ui.text("tasks-trash-340", "Dhiraj")}
                          </span>
                          <small data-native-key="tasks-trash-341">
                            {ui.text("tasks-trash-342", "28 Nov 2026 · 15:40")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-343">
                          <span
                            className={ui.className("tasks-trash-344", "due")}
                            data-native-key="tasks-trash-344"
                          >
                            {ui.text("tasks-trash-345", "25 days")}
                          </span>
                        </td>
                        <td
                          style={{ textAlign: "right", whiteSpace: "nowrap" }}
                          data-native-key="tasks-trash-346"
                        >
                          <button
                            className={ui.className("tasks-trash-347", "btn sm")}
                            data-trr={"Vendor|VEN-0141"}
                            type={"button"}
                            data-native-key="tasks-trash-347"
                            onClick={(event) => ui.activate("tasks-trash-347", event)}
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
                              data-native-key="tasks-trash-348"
                            >
                              <path
                                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                                data-native-key="tasks-trash-349"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-350", "Restore")}
                          </button>
                          {ui.text("tasks-trash-351", " ")}
                          <button
                            className={ui.className("tasks-trash-352", "btn sm")}
                            data-trp={"Vendor|VEN-0141"}
                            style={{ color: "var(--red)" }}
                            type={"button"}
                            data-native-key="tasks-trash-352"
                            onClick={(event) => ui.activate("tasks-trash-352", event)}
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
                              data-native-key="tasks-trash-353"
                            >
                              <path
                                d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                                data-native-key="tasks-trash-354"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-355", "Delete forever")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("tasks-trash-356") && (
                      <tr
                        data-native-key="tasks-trash-356"
                        onClick={(event) => ui.activate("tasks-trash-356", event)}
                      >
                        <td
                          className={ui.className("tasks-trash-357", "sno")}
                          data-native-key="tasks-trash-357"
                        >
                          {ui.text("tasks-trash-358", "4")}
                        </td>
                        <td data-native-key="tasks-trash-359">
                          <b data-native-key="tasks-trash-360">
                            {ui.text("tasks-trash-361", "Shree Dyes & Chemicals")}
                          </b>
                          <small data-native-key="tasks-trash-362">
                            {ui.text("tasks-trash-363", "L-0389 · Patancheru · Contacted · Dhiraj")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-364">
                          <span
                            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
                            data-native-key="tasks-trash-365"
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
                              data-native-key="tasks-trash-366"
                            >
                              <circle cx={"12"} cy={"12"} r={"9"} data-native-key="tasks-trash-367"></circle>
                              <circle cx={"12"} cy={"12"} r={"5"} data-native-key="tasks-trash-368"></circle>
                              <circle
                                cx={"12"}
                                cy={"12"}
                                r={"1.5"}
                                data-native-key="tasks-trash-369"
                              ></circle>
                            </svg>
                            {ui.text("tasks-trash-370", "Lead")}
                          </span>
                        </td>
                        <td data-native-key="tasks-trash-371">{ui.text("tasks-trash-372", "Leads")}</td>
                        <td data-native-key="tasks-trash-373">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="tasks-trash-374"
                          >
                            <span
                              className={ui.className("tasks-trash-375", "avt")}
                              title={"Dhiraj"}
                              style={{
                                background: "#E0574F",
                                width: "20px",
                                height: "20px",
                                fontSize: "8px",
                              }}
                              data-native-key="tasks-trash-375"
                            >
                              {ui.text("tasks-trash-376", "D")}
                            </span>
                            {ui.text("tasks-trash-377", "Dhiraj")}
                          </span>
                          <small data-native-key="tasks-trash-378">
                            {ui.text("tasks-trash-379", "25 Nov 2026 · 16:20")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-380">
                          <span
                            className={ui.className("tasks-trash-381", "due")}
                            data-native-key="tasks-trash-381"
                          >
                            {ui.text("tasks-trash-382", "22 days")}
                          </span>
                        </td>
                        <td
                          style={{ textAlign: "right", whiteSpace: "nowrap" }}
                          data-native-key="tasks-trash-383"
                        >
                          <button
                            className={ui.className("tasks-trash-384", "btn sm")}
                            data-trr={"Lead|L-0389"}
                            type={"button"}
                            data-native-key="tasks-trash-384"
                            onClick={(event) => ui.activate("tasks-trash-384", event)}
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
                              data-native-key="tasks-trash-385"
                            >
                              <path
                                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                                data-native-key="tasks-trash-386"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-387", "Restore")}
                          </button>
                          {ui.text("tasks-trash-388", " ")}
                          <button
                            className={ui.className("tasks-trash-389", "btn sm")}
                            data-trp={"Lead|L-0389"}
                            style={{ color: "var(--red)" }}
                            type={"button"}
                            data-native-key="tasks-trash-389"
                            onClick={(event) => ui.activate("tasks-trash-389", event)}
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
                              data-native-key="tasks-trash-390"
                            >
                              <path
                                d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                                data-native-key="tasks-trash-391"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-392", "Delete forever")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("tasks-trash-393") && (
                      <tr
                        data-native-key="tasks-trash-393"
                        onClick={(event) => ui.activate("tasks-trash-393", event)}
                      >
                        <td
                          className={ui.className("tasks-trash-394", "sno")}
                          data-native-key="tasks-trash-394"
                        >
                          {ui.text("tasks-trash-395", "5")}
                        </td>
                        <td data-native-key="tasks-trash-396">
                          <b data-native-key="tasks-trash-397">
                            {ui.text("tasks-trash-398", "Gas hose 8 mm, 1 m (old SKU)")}
                          </b>
                          <small data-native-key="tasks-trash-399">
                            {ui.text(
                              "tasks-trash-400",
                              "IT-0928 · Cylinders & LPG › Hoses, adaptors & pipes",
                            )}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-401">
                          <span
                            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
                            data-native-key="tasks-trash-402"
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
                              data-native-key="tasks-trash-403"
                            >
                              <path
                                d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                                data-native-key="tasks-trash-404"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-405", "Item")}
                          </span>
                        </td>
                        <td data-native-key="tasks-trash-406">{ui.text("tasks-trash-407", "Items")}</td>
                        <td data-native-key="tasks-trash-408">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="tasks-trash-409"
                          >
                            <span
                              className={ui.className("tasks-trash-410", "avt")}
                              title={"Priya"}
                              style={{
                                background: "#2F5D8A",
                                width: "20px",
                                height: "20px",
                                fontSize: "8px",
                              }}
                              data-native-key="tasks-trash-410"
                            >
                              {ui.text("tasks-trash-411", "P")}
                            </span>
                            {ui.text("tasks-trash-412", "Priya")}
                          </span>
                          <small data-native-key="tasks-trash-413">
                            {ui.text("tasks-trash-414", "20 Nov 2026 · 11:05")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-415">
                          <span
                            className={ui.className("tasks-trash-416", "due")}
                            data-native-key="tasks-trash-416"
                          >
                            {ui.text("tasks-trash-417", "17 days")}
                          </span>
                        </td>
                        <td
                          style={{ textAlign: "right", whiteSpace: "nowrap" }}
                          data-native-key="tasks-trash-418"
                        >
                          <button
                            className={ui.className("tasks-trash-419", "btn sm")}
                            data-trr={"Item|IT-0928"}
                            type={"button"}
                            data-native-key="tasks-trash-419"
                            onClick={(event) => ui.activate("tasks-trash-419", event)}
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
                              data-native-key="tasks-trash-420"
                            >
                              <path
                                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                                data-native-key="tasks-trash-421"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-422", "Restore")}
                          </button>
                          {ui.text("tasks-trash-423", " ")}
                          <button
                            className={ui.className("tasks-trash-424", "btn sm")}
                            data-trp={"Item|IT-0928"}
                            style={{ color: "var(--red)" }}
                            type={"button"}
                            data-native-key="tasks-trash-424"
                            onClick={(event) => ui.activate("tasks-trash-424", event)}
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
                              data-native-key="tasks-trash-425"
                            >
                              <path
                                d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                                data-native-key="tasks-trash-426"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-427", "Delete forever")}
                          </button>
                        </td>
                      </tr>
                    )}
                    {ui.visible("tasks-trash-428") && (
                      <tr
                        data-native-key="tasks-trash-428"
                        onClick={(event) => ui.activate("tasks-trash-428", event)}
                      >
                        <td
                          className={ui.className("tasks-trash-429", "sno")}
                          data-native-key="tasks-trash-429"
                        >
                          {ui.text("tasks-trash-430", "6")}
                        </td>
                        <td data-native-key="tasks-trash-431">
                          <b data-native-key="tasks-trash-432">
                            {ui.text("tasks-trash-433", "Diwali gift hampers – collection schedule")}
                          </b>
                          <small data-native-key="tasks-trash-434">
                            {ui.text("tasks-trash-435", "ANN-012 · Draft · everyone")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-436">
                          <span
                            style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}
                            data-native-key="tasks-trash-437"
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
                              data-native-key="tasks-trash-438"
                            >
                              <path
                                d={
                                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                                }
                                data-native-key="tasks-trash-439"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-440", "Announcement")}
                          </span>
                        </td>
                        <td data-native-key="tasks-trash-441">
                          {ui.text("tasks-trash-442", "Announcements")}
                        </td>
                        <td data-native-key="tasks-trash-443">
                          <span
                            style={{ display: "inline-flex", gap: "7px", alignItems: "center" }}
                            data-native-key="tasks-trash-444"
                          >
                            <span
                              className={ui.className("tasks-trash-445", "avt")}
                              title={"Naveen Kumar S"}
                              style={{
                                background: "#6B5BD6",
                                width: "20px",
                                height: "20px",
                                fontSize: "8px",
                              }}
                              data-native-key="tasks-trash-445"
                            >
                              {ui.text("tasks-trash-446", "NK")}
                            </span>
                            {ui.text("tasks-trash-447", "Naveen Kumar S")}
                          </span>
                          <small data-native-key="tasks-trash-448">
                            {ui.text("tasks-trash-449", "18 Nov 2026 · 10:00")}
                          </small>
                        </td>
                        <td data-native-key="tasks-trash-450">
                          <span
                            className={ui.className("tasks-trash-451", "due")}
                            data-native-key="tasks-trash-451"
                          >
                            {ui.text("tasks-trash-452", "15 days")}
                          </span>
                        </td>
                        <td
                          style={{ textAlign: "right", whiteSpace: "nowrap" }}
                          data-native-key="tasks-trash-453"
                        >
                          <button
                            className={ui.className("tasks-trash-454", "btn sm")}
                            data-trr={"Announcement|ANN-012"}
                            type={"button"}
                            data-native-key="tasks-trash-454"
                            onClick={(event) => ui.activate("tasks-trash-454", event)}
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
                              data-native-key="tasks-trash-455"
                            >
                              <path
                                d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                                data-native-key="tasks-trash-456"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-457", "Restore")}
                          </button>
                          {ui.text("tasks-trash-458", " ")}
                          <button
                            className={ui.className("tasks-trash-459", "btn sm")}
                            data-trp={"Announcement|ANN-012"}
                            style={{ color: "var(--red)" }}
                            type={"button"}
                            data-native-key="tasks-trash-459"
                            onClick={(event) => ui.activate("tasks-trash-459", event)}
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
                              data-native-key="tasks-trash-460"
                            >
                              <path
                                d={"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"}
                                data-native-key="tasks-trash-461"
                              ></path>
                            </svg>
                            {ui.text("tasks-trash-462", "Delete forever")}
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
  );
}
