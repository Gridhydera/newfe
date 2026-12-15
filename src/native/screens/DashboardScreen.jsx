// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function DashboardScreen({ ui, shell = false }) {
  if (shell) return <DashboardContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="dashboard">
      <aside className={ui.className("dashboard-1", "side")} data-native-key="dashboard-1">
        {ui.text("dashboard-2", "\n  ")}
        <div className={ui.className("dashboard-3", "brand")} data-native-key="dashboard-3">
          <img
            className={ui.className("dashboard-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="dashboard-4"
          />
        </div>
        {ui.text("dashboard-5", "\n  ")}
        <nav
          className={ui.className("dashboard-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="dashboard-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            title={"Opens the Today tab"}
            data-native-key="dashboard-7"
            onClick={(event) => ui.activate("dashboard-7", event)}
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
              data-native-key="dashboard-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="dashboard-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="dashboard-10"></path>
            </svg>
            {ui.text("dashboard-11", "Today")}
            <span className={ui.className("dashboard-12", "nw")} data-native-key="dashboard-12">
              {ui.text("dashboard-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            className={ui.className("dashboard-14", "on")}
            aria-current={"page"}
            title={"Opens the Dashboard tab"}
            data-native-key="dashboard-14"
            onClick={(event) => ui.activate("dashboard-14", event)}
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
              data-native-key="dashboard-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="dashboard-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="dashboard-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="dashboard-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="dashboard-19"></rect>
            </svg>
            {ui.text("dashboard-20", "Dashboard")}
            <span className={ui.className("dashboard-21", "nw")} data-native-key="dashboard-21">
              {ui.text("dashboard-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="dashboard-23"
            onClick={(event) => ui.activate("dashboard-23", event)}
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
              data-native-key="dashboard-24"
            >
              <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="dashboard-25"></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="dashboard-26"></path>
            </svg>
            {ui.text("dashboard-27", "Tasks")}
            <span
              className={ui.className("dashboard-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="dashboard-28"
              onClick={(event) => ui.activate("dashboard-28", event)}
            >
              {ui.text("dashboard-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="dashboard-30"
            onClick={(event) => ui.activate("dashboard-30", event)}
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
              data-native-key="dashboard-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="dashboard-32"></path>
            </svg>
            {ui.text("dashboard-33", "Leads")}
            <span
              className={ui.className("dashboard-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="dashboard-34"
              onClick={(event) => ui.activate("dashboard-34", event)}
            >
              {ui.text("dashboard-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="dashboard-36"
            onClick={(event) => ui.activate("dashboard-36", event)}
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
              data-native-key="dashboard-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="dashboard-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="dashboard-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="dashboard-40"></circle>
            </svg>
            {ui.text("dashboard-41", "Vendors")}
            <span
              className={ui.className("dashboard-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="dashboard-42"
              onClick={(event) => ui.activate("dashboard-42", event)}
            >
              {ui.text("dashboard-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="dashboard-44"
            onClick={(event) => ui.activate("dashboard-44", event)}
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
              data-native-key="dashboard-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="dashboard-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="dashboard-47"></path>
            </svg>
            {ui.text("dashboard-48", "Inventory")}
            <span className={ui.className("dashboard-49", "nw")} data-native-key="dashboard-49">
              {ui.text("dashboard-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="dashboard-51"
            onClick={(event) => ui.activate("dashboard-51", event)}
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
              data-native-key="dashboard-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="dashboard-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="dashboard-54"></path>
            </svg>
            {ui.text("dashboard-55", "People")}
            <span className={ui.className("dashboard-56", "nw")} data-native-key="dashboard-56">
              {ui.text("dashboard-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="dashboard-58"
            onClick={(event) => ui.activate("dashboard-58", event)}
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
              data-native-key="dashboard-59"
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="dashboard-60"></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="dashboard-61"></path>
            </svg>
            {ui.text("dashboard-62", "Leave")}
            <span className={ui.className("dashboard-63", "nw")} data-native-key="dashboard-63">
              {ui.text("dashboard-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="dashboard-65"
            onClick={(event) => ui.activate("dashboard-65", event)}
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
              data-native-key="dashboard-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="dashboard-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="dashboard-68"
              ></path>
            </svg>
            {ui.text("dashboard-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="dashboard-70"
            onClick={(event) => ui.activate("dashboard-70", event)}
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
              data-native-key="dashboard-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="dashboard-72"
              ></path>
            </svg>
            {ui.text("dashboard-73", "Announcements")}
            <span className={ui.className("dashboard-74", "nw")} data-native-key="dashboard-74">
              {ui.text("dashboard-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="dashboard-76"
            onClick={(event) => ui.activate("dashboard-76", event)}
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
              data-native-key="dashboard-77"
            >
              <path d={"M3 3v18h18"} data-native-key="dashboard-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="dashboard-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="dashboard-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="dashboard-81"></rect>
            </svg>
            {ui.text("dashboard-82", "Reports")}
          </a>
          <h6 data-native-key="dashboard-83">{ui.text("dashboard-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="dashboard-85"
            onClick={(event) => ui.activate("dashboard-85", event)}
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
              data-native-key="dashboard-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="dashboard-87"
              ></path>
            </svg>
            {ui.text("dashboard-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="dashboard-89"
            onClick={(event) => ui.activate("dashboard-89", event)}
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
              data-native-key="dashboard-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="dashboard-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="dashboard-92"
              ></path>
            </svg>
            {ui.text("dashboard-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="dashboard-94"
            onClick={(event) => ui.activate("dashboard-94", event)}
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
              data-native-key="dashboard-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="dashboard-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="dashboard-97"></path>
            </svg>
            {ui.text("dashboard-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="dashboard-99"
            onClick={(event) => ui.activate("dashboard-99", event)}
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
              data-native-key="dashboard-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="dashboard-101"
              ></path>
            </svg>
            {ui.text("dashboard-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="dashboard-103"
            onClick={(event) => ui.activate("dashboard-103", event)}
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
              data-native-key="dashboard-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="dashboard-105"></path>
            </svg>
            {ui.text("dashboard-106", "System activity")}
            <span className={ui.className("dashboard-107", "nw")} data-native-key="dashboard-107">
              {ui.text("dashboard-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="dashboard-109"
            onClick={(event) => ui.activate("dashboard-109", event)}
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
              data-native-key="dashboard-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="dashboard-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="dashboard-112"></path>
            </svg>
            {ui.text("dashboard-113", "Reporting timings")}
            <span className={ui.className("dashboard-114", "nw")} data-native-key="dashboard-114">
              {ui.text("dashboard-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="dashboard-116"
            onClick={(event) => ui.activate("dashboard-116", event)}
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
              data-native-key="dashboard-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="dashboard-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="dashboard-119"
              ></path>
            </svg>
            {ui.text("dashboard-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="dashboard-121"
            onClick={(event) => ui.activate("dashboard-121", event)}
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
              data-native-key="dashboard-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="dashboard-123"
              ></path>
            </svg>
            {ui.text("dashboard-124", "Trash")}
            <span className={ui.className("dashboard-125", "nw")} data-native-key="dashboard-125">
              {ui.text("dashboard-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("dashboard-127", "\n  ")}
        <div
          className={ui.className("dashboard-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="dashboard-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("dashboard-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="dashboard-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="dashboard-131">
            <div className={ui.className("dashboard-132", "ws-name")} data-native-key="dashboard-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("dashboard-134", "ws-meta")} data-native-key="dashboard-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("dashboard-136", "\n")}
      </aside>
      {ui.text("dashboard-137", "\n")}
      <div className={ui.className("dashboard-138", "main")} data-native-key="dashboard-138">
        {ui.text("dashboard-139", "\n  ")}
        <header className={ui.className("dashboard-140", "top")} data-native-key="dashboard-140">
          {ui.text("dashboard-141", "\n    ")}
          <div
            className={ui.className("dashboard-142", "crumb")}
            id={"crumb"}
            data-native-key="dashboard-142"
          >
            {ui.text("dashboard-143", "Workspace › ")}
            <b data-native-key="dashboard-144">{ui.text("dashboard-145", "Dashboard")}</b>
          </div>
          {ui.text("dashboard-146", "\n    ")}
          <div
            className={ui.className("dashboard-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="dashboard-147"
            onClick={(event) => ui.activate("dashboard-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="dashboard-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="dashboard-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="dashboard-150"></path>
            </svg>
            {ui.text("dashboard-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("dashboard-152", "\n    ")}
          {ui.text("dashboard-153", "\n    ")}
          <div
            className={ui.className("dashboard-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="dashboard-154"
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
              data-native-key="dashboard-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="dashboard-156"
              ></path>
            </svg>
            <span
              className={ui.className("dashboard-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="dashboard-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="dashboard-159">
              <b data-native-key="dashboard-160">{ui.identity("name")}</b>
              <small data-native-key="dashboard-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("dashboard-164", "\n  ")}
        </header>
        {ui.text("dashboard-165", "\n  ")}
        <DashboardContent ui={ui} />
        {ui.text("dashboard-604", "\n")}
      </div>
      {ui.text("dashboard-605", "\n")}
      <div
        className={ui.className("dashboard-606", "toast")}
        id={"toast"}
        data-native-key="dashboard-606"
      ></div>
      {ui.text("dashboard-607", "\n\n\n\n")}
    </div>
  );
}
function DashboardContent({ ui }) {
  return (
        <div className={ui.className("dashboard-166", "wrap")} id={"view"} data-native-key="dashboard-166">
          <div className={ui.className("dashboard-167", "v4pg")} data-native-key="dashboard-167">
            <div className={ui.className("dashboard-168", "hd")} data-native-key="dashboard-168">
              <div data-native-key="dashboard-169">
                <h1 data-native-key="dashboard-170">
                  {ui.heading("dashboard-171", "Workspace ")}
                  <em data-native-key="dashboard-172">{ui.text("dashboard-173", "pulse.")}</em>
                </h1>
                <div className={ui.className("dashboard-174", "sub")} data-native-key="dashboard-174">
                  {ui.text(
                    "dashboard-175",
                    "Sales and operations at a glance · as of Thu 03 Dec 2026, 08:05 pm · sales tiles compare with the previous period",
                  )}
                </div>
              </div>
              <div className={ui.className("dashboard-176", "r v4rng")} data-native-key="dashboard-176">
                <select
                  className={ui.className("dashboard-177", "sel")}
                  id={"dbr"}
                  data-native-key="dashboard-177"
                  value={ui.value("dashboard-177", "6")}
                  onChange={(event) => ui.change("dashboard-177", event.target.value, event)}
                >
                  <option value="today" data-native-key="dashboard-178">{ui.text("dashboard-179", "Today")}</option>
                  <option value="yesterday" data-native-key="dashboard-180">{ui.text("dashboard-181", "Yesterday")}</option>
                  <option value="lastweek" data-native-key="dashboard-182">{ui.text("dashboard-183", "Last week")}</option>
                  <option value="3" data-native-key="dashboard-184">{ui.text("dashboard-185", "Last 3 months")}</option>
                  <option value="6" data-native-key="dashboard-186">{ui.text("dashboard-187", "Last 6 months")}</option>
                  <option value="12" data-native-key="dashboard-188">
                    {ui.text("dashboard-189", "Last 12 months")}
                  </option>
                  <option value="custom" data-native-key="dashboard-190">{ui.text("dashboard-191", "Custom dates…")}</option>
                </select>
                <span
                  className={ui.className("dashboard-192", "v4cust")}
                  hidden={ui.hidden("dashboard-192", true)}
                  data-native-key="dashboard-192"
                >
                  <input
                    type={"date"}
                    className={ui.className("dashboard-193", "inp")}
                    id={"dbf"}
                    min={ui.dashboardDateLimits().min}
                    max={ui.dashboardDateLimits().max}
                    data-native-key="dashboard-193"
                    value={ui.value("dashboard-193", "2026-11-01")}
                    onChange={(event) => ui.change("dashboard-193", event.target.value, event)}
                  />
                  <input
                    type={"date"}
                    className={ui.className("dashboard-194", "inp")}
                    id={"dbt"}
                    min={ui.dashboardDateLimits().min}
                    max={ui.dashboardDateLimits().max}
                    data-native-key="dashboard-194"
                    value={ui.value("dashboard-194", "2026-12-03")}
                    onChange={(event) => ui.change("dashboard-194", event.target.value, event)}
                  />
                  <button
                    className={ui.className("dashboard-195", "btn sm")}
                    id={"dbapply"}
                    type={"button"}
                    data-native-key="dashboard-195"
                    onClick={(event) => ui.activate("dashboard-195", event)}
                  >
                    {ui.text("dashboard-196", "Apply")}
                  </button>
                </span>
                <button
                  className={ui.className("dashboard-197", "btn")}
                  id={"dbcsv"}
                  type={"button"}
                  data-native-key="dashboard-197"
                  onClick={(event) => ui.activate("dashboard-197", event)}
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
                    data-native-key="dashboard-198"
                  >
                    <path d={"M12 3v12M7 10l5 5 5-5M4 21h16"} data-native-key="dashboard-199"></path>
                  </svg>
                  {ui.text("dashboard-200", "Download")}
                </button>
                <button
                  className={ui.className("dashboard-201", "btn pri")}
                  data-dbopen={"reports"}
                  type={"button"}
                  data-native-key="dashboard-201"
                  onClick={(event) => ui.activate("dashboard-201", event)}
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
                    data-native-key="dashboard-202"
                  >
                    <path d={"M5 20V10M12 20V4M19 20v-7"} data-native-key="dashboard-203"></path>
                  </svg>
                  {ui.text("dashboard-204", "Open Reports")}
                </button>
              </div>
            </div>
            <div className={ui.className("dashboard-205", "v4lab")} data-native-key="dashboard-205">
              {ui.text("dashboard-206", "Sales · Jun 26 – Nov 26 (last 6 full months)")}
            </div>
            <div className={ui.className("dashboard-207", "v4kp4")} data-native-key="dashboard-207">
              <a
                href={"#"}
                className={ui.className("dashboard-208", "v4kp")}
                data-dbopen={"reports"}
                title={"Opens Reports"}
                data-native-key="dashboard-208"
                onClick={(event) => ui.activate("dashboard-208", event)}
              >
                <i className={ui.className("dashboard-209", "v4bar0")} data-native-key="dashboard-209"></i>
                <small data-native-key="dashboard-210">{ui.text("dashboard-211", "Leads created")}</small>
                <b data-native-key="dashboard-212">{ui.text("dashboard-213", "292")}</b>
                <div data-native-key="dashboard-214">
                  <span className={ui.className("dashboard-215", "dl up")} data-native-key="dashboard-215">
                    {ui.text("dashboard-216", "▲ 63 %")}
                  </span>
                  {ui.text("dashboard-217", " ")}
                  <span className={ui.className("dashboard-218", "dl")} data-native-key="dashboard-218">
                    {ui.text("dashboard-219", "vs previous 6 months")}
                  </span>
                </div>
                <svg
                  className={ui.className("dashboard-220", "v4spk")}
                  width={"88"}
                  height={"26"}
                  viewBox={"0 0 88 26"}
                  aria-hidden={"true"}
                  data-native-key="dashboard-220"
                >
                  <polyline
                    fill={"none"}
                    stroke={"#1B5E3F"}
                    strokeWidth={"1.6"}
                    points={ui.dashboardSparkline('created')}
                    data-native-key="dashboard-221"
                  ></polyline>
                </svg>
              </a>
              <a
                href={"#"}
                className={ui.className("dashboard-222", "v4kp")}
                data-dbopen={"reports"}
                title={"Opens Reports"}
                data-native-key="dashboard-222"
                onClick={(event) => ui.activate("dashboard-222", event)}
              >
                <i className={ui.className("dashboard-223", "v4bar1")} data-native-key="dashboard-223"></i>
                <small data-native-key="dashboard-224">{ui.text("dashboard-225", "Proposals sent")}</small>
                <b data-native-key="dashboard-226">{ui.text("dashboard-227", "90")}</b>
                <div data-native-key="dashboard-228">
                  <span className={ui.className("dashboard-229", "dl up")} data-native-key="dashboard-229">
                    {ui.text("dashboard-230", "▲ 55 %")}
                  </span>
                  {ui.text("dashboard-231", " ")}
                  <span className={ui.className("dashboard-232", "dl")} data-native-key="dashboard-232">
                    {ui.text("dashboard-233", "vs previous 6 months")}
                  </span>
                </div>
                <svg
                  className={ui.className("dashboard-234", "v4spk")}
                  width={"88"}
                  height={"26"}
                  viewBox={"0 0 88 26"}
                  aria-hidden={"true"}
                  data-native-key="dashboard-234"
                >
                  <polyline
                    fill={"none"}
                    stroke={"#1B5E3F"}
                    strokeWidth={"1.6"}
                    points={ui.dashboardSparkline('proposals')}
                    data-native-key="dashboard-235"
                  ></polyline>
                </svg>
              </a>
              <a
                href={"#"}
                className={ui.className("dashboard-236", "v4kp")}
                data-dbopen={"reports"}
                title={"Opens Reports"}
                data-native-key="dashboard-236"
                onClick={(event) => ui.activate("dashboard-236", event)}
              >
                <i className={ui.className("dashboard-237", "v4bar2")} data-native-key="dashboard-237"></i>
                <small data-native-key="dashboard-238">{ui.text("dashboard-239", "Won")}</small>
                <b data-native-key="dashboard-240">{ui.text("dashboard-241", "33")}</b>
                <div data-native-key="dashboard-242">
                  <span className={ui.className("dashboard-243", "dl up")} data-native-key="dashboard-243">
                    {ui.text("dashboard-244", "▲ 65 %")}
                  </span>
                  {ui.text("dashboard-245", " ")}
                  <span className={ui.className("dashboard-246", "dl")} data-native-key="dashboard-246">
                    {ui.text("dashboard-247", "vs previous 6 months")}
                  </span>
                </div>
                <svg
                  className={ui.className("dashboard-248", "v4spk")}
                  width={"88"}
                  height={"26"}
                  viewBox={"0 0 88 26"}
                  aria-hidden={"true"}
                  data-native-key="dashboard-248"
                >
                  <polyline
                    fill={"none"}
                    stroke={"#1B5E3F"}
                    strokeWidth={"1.6"}
                    points={ui.dashboardSparkline('won')}
                    data-native-key="dashboard-249"
                  ></polyline>
                </svg>
              </a>
              <a
                href={"#"}
                className={ui.className("dashboard-250", "v4kp")}
                data-dbopen={"reports"}
                title={"Opens Reports"}
                data-native-key="dashboard-250"
                onClick={(event) => ui.activate("dashboard-250", event)}
              >
                <i className={ui.className("dashboard-251", "v4bar3")} data-native-key="dashboard-251"></i>
                <small data-native-key="dashboard-252">
                  {ui.text("dashboard-253", "Saving pipeline / yr")}
                </small>
                <b data-native-key="dashboard-254">{ui.text("dashboard-255", "₹69.1 Cr")}</b>
                <div data-native-key="dashboard-256">
                  <span className={ui.className("dashboard-257", "dl up")} data-native-key="dashboard-257">
                    {ui.text("dashboard-258", "▲ 62 %")}
                  </span>
                  {ui.text("dashboard-259", " ")}
                  <span className={ui.className("dashboard-260", "dl")} data-native-key="dashboard-260">
                    {ui.text("dashboard-261", "vs previous 6 months")}
                  </span>
                </div>
                <svg
                  className={ui.className("dashboard-262", "v4spk")}
                  width={"88"}
                  height={"26"}
                  viewBox={"0 0 88 26"}
                  aria-hidden={"true"}
                  data-native-key="dashboard-262"
                >
                  <polyline
                    fill={"none"}
                    stroke={"#1B5E3F"}
                    strokeWidth={"1.6"}
                    points={ui.dashboardSparkline('saving')}
                    data-native-key="dashboard-263"
                  ></polyline>
                </svg>
              </a>
            </div>
            <div className={ui.className("dashboard-264", "v4lab")} data-native-key="dashboard-264">
              {ui.text("dashboard-265", "Today · operations")}
            </div>
            <div className={ui.className("dashboard-266", "v4kp4 v4ops")} data-native-key="dashboard-266">
              <a
                href={"#"}
                className={ui.className("dashboard-267", "v4kp sm")}
                data-dbopen={"task-filters"}
                data-native-key="dashboard-267"
                onClick={(event) => ui.activate("dashboard-267", event)}
              >
                <small data-native-key="dashboard-268">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="dashboard-269"
                  >
                    <rect
                      x={"4"}
                      y={"4"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="dashboard-270"
                    ></rect>
                    <path d={"m8 12 3 3 5-6"} data-native-key="dashboard-271"></path>
                  </svg>
                  {ui.text("dashboard-272", " Tasks overdue")}
                </small>
                <b className={ui.className("dashboard-273", "r")} data-native-key="dashboard-273">
                  {ui.text("dashboard-274", "8")}
                </b>
                <div className={ui.className("dashboard-275", "note")} data-native-key="dashboard-275">
                  {ui.text("dashboard-276", "Sneha, Akshay, Anil")}
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("dashboard-277", "v4kp sm")}
                data-dbopen={"lead-followups"}
                data-native-key="dashboard-277"
                onClick={(event) => ui.activate("dashboard-277", event)}
              >
                <small data-native-key="dashboard-278">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="dashboard-279"
                  >
                    <circle cx={"12"} cy={"12"} r={"9"} data-native-key="dashboard-280"></circle>
                    <circle cx={"12"} cy={"12"} r={"5"} data-native-key="dashboard-281"></circle>
                    <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="dashboard-282"></circle>
                  </svg>
                  {ui.text("dashboard-283", " Follow-ups overdue")}
                </small>
                <b className={ui.className("dashboard-284", "r")} data-native-key="dashboard-284">
                  {ui.text("dashboard-285", "7")}
                </b>
                <div className={ui.className("dashboard-286", "note")} data-native-key="dashboard-286">
                  {ui.text("dashboard-287", "Sneha, Bijay, Naveen")}
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("dashboard-288", "v4kp sm")}
                data-dbopen={"people:att"}
                data-native-key="dashboard-288"
                onClick={(event) => ui.activate("dashboard-288", event)}
              >
                <small data-native-key="dashboard-289">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="dashboard-290"
                  >
                    <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="dashboard-291"></circle>
                    <path
                      d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                      data-native-key="dashboard-292"
                    ></path>
                  </svg>
                  {ui.text("dashboard-293", " Checked in today")}
                </small>
                <b className={ui.className("dashboard-294", "a")} data-native-key="dashboard-294">
                  {ui.text("dashboard-295", "10 / 12")}
                </b>
                <div className={ui.className("dashboard-296", "note")} data-native-key="dashboard-296">
                  {ui.text("dashboard-297", "2 late · 1 on leave · 1 absent")}
                </div>
              </a>
              <a
                href={"#"}
                className={ui.className("dashboard-298", "v4kp sm")}
                data-dbopen={"leave-appeals"}
                data-native-key="dashboard-298"
                onClick={(event) => ui.activate("dashboard-298", event)}
              >
                <small data-native-key="dashboard-299">
                  <svg
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="dashboard-300"
                  >
                    <rect
                      x={"4"}
                      y={"5"}
                      width={"16"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="dashboard-301"
                    ></rect>
                    <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="dashboard-302"></path>
                  </svg>
                  {ui.text("dashboard-303", " Approvals waiting")}
                </small>
                <b className={ui.className("dashboard-304", "a")} data-native-key="dashboard-304">
                  {ui.text("dashboard-305", "2")}
                </b>
                <div className={ui.className("dashboard-306", "note")} data-native-key="dashboard-306">
                  {ui.text("dashboard-307", "1 leave · 1 appeal")}
                </div>
              </a>
            </div>
            <div className={ui.className("dashboard-308", "v4grid2 wide")} data-native-key="dashboard-308">
              <div data-native-key="dashboard-309">
                <section
                  className={ui.className("dashboard-310", "v4card")}
                  id={"db-trend"}
                  data-native-key="dashboard-310"
                >
                  <div className={ui.className("dashboard-311", "v4ch")} data-native-key="dashboard-311">
                    <h3 data-native-key="dashboard-312" onClick={(event) => ui.fold("dashboard-312", event)}>
                      {ui.text("dashboard-313", "Leads created and won")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-314", "v4l")}
                      data-dbopen={"reports"}
                      data-native-key="dashboard-314"
                      onClick={(event) => ui.activate("dashboard-314", event)}
                    >
                      {ui.text("dashboard-315", "Reports →")}
                    </a>
                  </div>
                  <svg
                    className={ui.className("dashboard-316", "v4ln")}
                    viewBox={"0 0 560 174"}
                    role={"img"}
                    aria-label={"Leads created and won"}
                    data-native-key="dashboard-316"
                    onClick={(event) => ui.activate("dashboard-316", event)}
                  >
                    <line
                      x1={"0"}
                      x2={"560"}
                      y1={"154"}
                      y2={"154"}
                      stroke={"#EBE2CD"}
                      data-native-key="dashboard-317"
                    ></line>
                    <text x={"2"} y={"150"} fontSize={"9"} fill={"#8A847C"} data-native-key="dashboard-318">
                      {ui.text("dashboard-319", "0")}
                    </text>
                    <line
                      x1={"0"}
                      x2={"560"}
                      y1={"79"}
                      y2={"79"}
                      stroke={"#EBE2CD"}
                      data-native-key="dashboard-320"
                    ></line>
                    <text x={"2"} y={"75"} fontSize={"9"} fill={"#8A847C"} data-native-key="dashboard-321">
                      {ui.text("dashboard-322", "29")}
                    </text>
                    <line
                      x1={"0"}
                      x2={"560"}
                      y1={"4"}
                      y2={"4"}
                      stroke={"#EBE2CD"}
                      data-native-key="dashboard-323"
                    ></line>
                    <text x={"2"} y={"0"} fontSize={"9"} fill={"#8A847C"} data-native-key="dashboard-324">
                      {ui.text("dashboard-325", "58")}
                    </text>
                    <polyline
                      fill={"none"}
                      stroke={"#1B5E3F"}
                      strokeWidth={"2"}
                      points={ui.dashboardLinePoints('created')}
                      data-native-key="dashboard-326"
                    ></polyline>
                    <polyline
                      fill={"none"}
                      stroke={"#C9A14A"}
                      strokeWidth={"2"}
                      points={ui.dashboardLinePoints('won')}
                      data-native-key="dashboard-327"
                    ></polyline>
                    <text
                      x={"24.0"}
                      y={"170"}
                      fontSize={"9"}
                      fill={"#8A847C"}
                      textAnchor={"middle"}
                      data-native-key="dashboard-328"
                    >
                      {ui.text("dashboard-329", "Jun 26")}
                    </text>
                    <text
                      x={"128.8"}
                      y={"170"}
                      fontSize={"9"}
                      fill={"#8A847C"}
                      textAnchor={"middle"}
                      data-native-key="dashboard-330"
                    >
                      {ui.text("dashboard-331", "Jul 26")}
                    </text>
                    <text
                      x={"233.6"}
                      y={"170"}
                      fontSize={"9"}
                      fill={"#8A847C"}
                      textAnchor={"middle"}
                      data-native-key="dashboard-332"
                    >
                      {ui.text("dashboard-333", "Aug 26")}
                    </text>
                    <text
                      x={"338.4"}
                      y={"170"}
                      fontSize={"9"}
                      fill={"#8A847C"}
                      textAnchor={"middle"}
                      data-native-key="dashboard-334"
                    >
                      {ui.text("dashboard-335", "Sep 26")}
                    </text>
                    <text
                      x={"443.2"}
                      y={"170"}
                      fontSize={"9"}
                      fill={"#8A847C"}
                      textAnchor={"middle"}
                      data-native-key="dashboard-336"
                    >
                      {ui.text("dashboard-337", "Oct 26")}
                    </text>
                    <text
                      x={"548.0"}
                      y={"170"}
                      fontSize={"9"}
                      fill={"#8A847C"}
                      textAnchor={"middle"}
                      data-native-key="dashboard-338"
                    >
                      {ui.text("dashboard-339", "Nov 26")}
                    </text>
                  </svg>
                  <div className={ui.className("dashboard-340", "v4leg")} data-native-key="dashboard-340">
                    <span data-native-key="dashboard-341">
                      <i style={{ background: "#1B5E3F" }} data-native-key="dashboard-342"></i>
                      {ui.text("dashboard-343", "Created")}
                    </span>
                    <span data-native-key="dashboard-344">
                      <i style={{ background: "#C9A14A" }} data-native-key="dashboard-345"></i>
                      {ui.text("dashboard-346", "Won")}
                    </span>
                    <span className={ui.className("dashboard-347", "note")} data-native-key="dashboard-347">
                      {ui.text("dashboard-348", "by month")}
                    </span>
                  </div>
                </section>
                <section
                  className={ui.className("dashboard-349", "v4card")}
                  id={"db-team"}
                  data-native-key="dashboard-349"
                >
                  <div className={ui.className("dashboard-350", "v4ch")} data-native-key="dashboard-350">
                    <h3 data-native-key="dashboard-351" onClick={(event) => ui.fold("dashboard-351", event)}>
                      {ui.text("dashboard-352", "Sales engineers")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-353", "v4l")}
                      data-dbopen={"people"}
                      data-native-key="dashboard-353"
                      onClick={(event) => ui.activate("dashboard-353", event)}
                    >
                      {ui.text("dashboard-354", "People →")}
                    </a>
                  </div>
                  <table
                    className={ui.className("dashboard-355", "at v4tbl")}
                    data-native-key="dashboard-355"
                  >
                    <tbody data-native-key="dashboard-356">
                      {ui.rows(
                        "dashboard-356",
                        <>
                          <tr
                            data-native-key="dashboard-357"
                            onClick={(event) => ui.activate("dashboard-357", event)}
                          >
                            <th
                              data-native-key="dashboard-358"
                              onClick={(event) => ui.activate("dashboard-358", event)}
                            >
                              {ui.text("dashboard-359", "Sales engineer")}
                            </th>
                            <th
                              data-native-key="dashboard-360"
                              onClick={(event) => ui.activate("dashboard-360", event)}
                            >
                              {ui.text("dashboard-361", "State")}
                            </th>
                            <th
                              className={ui.className("dashboard-362", "r")}
                              data-native-key="dashboard-362"
                              onClick={(event) => ui.activate("dashboard-362", event)}
                            >
                              {ui.text("dashboard-363", "Leads")}
                            </th>
                            <th
                              className={ui.className("dashboard-364", "r")}
                              data-native-key="dashboard-364"
                              onClick={(event) => ui.activate("dashboard-364", event)}
                            >
                              {ui.text("dashboard-365", "Proposals")}
                            </th>
                            <th
                              className={ui.className("dashboard-366", "r")}
                              data-native-key="dashboard-366"
                              onClick={(event) => ui.activate("dashboard-366", event)}
                            >
                              {ui.text("dashboard-367", "Won")}
                            </th>
                            <th
                              className={ui.className("dashboard-368", "r")}
                              data-native-key="dashboard-368"
                              onClick={(event) => ui.activate("dashboard-368", event)}
                            >
                              {ui.text("dashboard-369", "Win rate")}
                            </th>
                            <th
                              className={ui.className("dashboard-370", "r")}
                              data-native-key="dashboard-370"
                              onClick={(event) => ui.activate("dashboard-370", event)}
                            >
                              {ui.text("dashboard-371", "Visits")}
                            </th>
                          </tr>
                          {ui.visible("dashboard-372") && (
                            <tr
                              className={ui.className("dashboard-372", "v4row")}
                              data-dbp={"Sneha Verma"}
                              data-native-key="dashboard-372"
                              onClick={(event) => ui.activate("dashboard-372", event)}
                            >
                              <td data-native-key="dashboard-373">
                                <span
                                  style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
                                  data-native-key="dashboard-374"
                                >
                                  <span
                                    className={ui.className("dashboard-375", "avt")}
                                    title={"Sneha Verma"}
                                    style={{
                                      background: "#3B82F6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="dashboard-375"
                                  >
                                    {ui.text("dashboard-376", "SV")}
                                  </span>
                                  <b data-native-key="dashboard-377">
                                    {ui.text("dashboard-378", "Sneha Verma")}
                                  </b>
                                </span>
                              </td>
                              <td data-native-key="dashboard-379">{ui.text("dashboard-380", "Telangana")}</td>
                              <td
                                className={ui.className("dashboard-381", "r")}
                                data-native-key="dashboard-381"
                              >
                                {ui.text("dashboard-382", "84")}
                              </td>
                              <td
                                className={ui.className("dashboard-383", "r")}
                                data-native-key="dashboard-383"
                              >
                                {ui.text("dashboard-384", "26")}
                              </td>
                              <td
                                className={ui.className("dashboard-385", "r")}
                                data-native-key="dashboard-385"
                              >
                                {ui.text("dashboard-386", "9")}
                              </td>
                              <td
                                className={ui.className("dashboard-387", "r")}
                                data-native-key="dashboard-387"
                              >
                                {ui.text("dashboard-388", "11 %")}
                              </td>
                              <td
                                className={ui.className("dashboard-389", "r")}
                                data-native-key="dashboard-389"
                              >
                                {ui.text("dashboard-390", "146")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("dashboard-391") && (
                            <tr
                              className={ui.className("dashboard-391", "v4row")}
                              data-dbp={"Naveen Kumar S"}
                              data-native-key="dashboard-391"
                              onClick={(event) => ui.activate("dashboard-391", event)}
                            >
                              <td data-native-key="dashboard-392">
                                <span
                                  style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
                                  data-native-key="dashboard-393"
                                >
                                  <span
                                    className={ui.className("dashboard-394", "avt")}
                                    title={"Naveen Kumar S"}
                                    style={{
                                      background: "#6B5BD6",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="dashboard-394"
                                  >
                                    {ui.text("dashboard-395", "NK")}
                                  </span>
                                  <b data-native-key="dashboard-396">
                                    {ui.text("dashboard-397", "Naveen Kumar S")}
                                  </b>
                                </span>
                              </td>
                              <td data-native-key="dashboard-398">
                                {ui.text("dashboard-399", "Andhra Pradesh")}
                              </td>
                              <td
                                className={ui.className("dashboard-400", "r")}
                                data-native-key="dashboard-400"
                              >
                                {ui.text("dashboard-401", "69")}
                              </td>
                              <td
                                className={ui.className("dashboard-402", "r")}
                                data-native-key="dashboard-402"
                              >
                                {ui.text("dashboard-403", "21")}
                              </td>
                              <td
                                className={ui.className("dashboard-404", "r")}
                                data-native-key="dashboard-404"
                              >
                                {ui.text("dashboard-405", "6")}
                              </td>
                              <td
                                className={ui.className("dashboard-406", "r")}
                                data-native-key="dashboard-406"
                              >
                                {ui.text("dashboard-407", "9 %")}
                              </td>
                              <td
                                className={ui.className("dashboard-408", "r")}
                                data-native-key="dashboard-408"
                              >
                                {ui.text("dashboard-409", "121")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("dashboard-410") && (
                            <tr
                              className={ui.className("dashboard-410", "v4row")}
                              data-dbp={"Ravi Teja"}
                              data-native-key="dashboard-410"
                              onClick={(event) => ui.activate("dashboard-410", event)}
                            >
                              <td data-native-key="dashboard-411">
                                <span
                                  style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
                                  data-native-key="dashboard-412"
                                >
                                  <span
                                    className={ui.className("dashboard-413", "avt")}
                                    title={"Ravi Teja"}
                                    style={{
                                      background: "#B45309",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="dashboard-413"
                                  >
                                    {ui.text("dashboard-414", "RT")}
                                  </span>
                                  <b data-native-key="dashboard-415">
                                    {ui.text("dashboard-416", "Ravi Teja")}
                                  </b>
                                </span>
                              </td>
                              <td data-native-key="dashboard-417">{ui.text("dashboard-418", "Karnataka")}</td>
                              <td
                                className={ui.className("dashboard-419", "r")}
                                data-native-key="dashboard-419"
                              >
                                {ui.text("dashboard-420", "43")}
                              </td>
                              <td
                                className={ui.className("dashboard-421", "r")}
                                data-native-key="dashboard-421"
                              >
                                {ui.text("dashboard-422", "13")}
                              </td>
                              <td
                                className={ui.className("dashboard-423", "r")}
                                data-native-key="dashboard-423"
                              >
                                {ui.text("dashboard-424", "6")}
                              </td>
                              <td
                                className={ui.className("dashboard-425", "r")}
                                data-native-key="dashboard-425"
                              >
                                {ui.text("dashboard-426", "14 %")}
                              </td>
                              <td
                                className={ui.className("dashboard-427", "r")}
                                data-native-key="dashboard-427"
                              >
                                {ui.text("dashboard-428", "80")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("dashboard-429") && (
                            <tr
                              className={ui.className("dashboard-429", "v4row")}
                              data-dbp={"Bijay Nayak"}
                              data-native-key="dashboard-429"
                              onClick={(event) => ui.activate("dashboard-429", event)}
                            >
                              <td data-native-key="dashboard-430">
                                <span
                                  style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
                                  data-native-key="dashboard-431"
                                >
                                  <span
                                    className={ui.className("dashboard-432", "avt")}
                                    title={"Bijay Nayak"}
                                    style={{
                                      background: "#0E7490",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="dashboard-432"
                                  >
                                    {ui.text("dashboard-433", "BN")}
                                  </span>
                                  <b data-native-key="dashboard-434">
                                    {ui.text("dashboard-435", "Bijay Nayak")}
                                  </b>
                                </span>
                              </td>
                              <td data-native-key="dashboard-436">{ui.text("dashboard-437", "Odisha")}</td>
                              <td
                                className={ui.className("dashboard-438", "r")}
                                data-native-key="dashboard-438"
                              >
                                {ui.text("dashboard-439", "57")}
                              </td>
                              <td
                                className={ui.className("dashboard-440", "r")}
                                data-native-key="dashboard-440"
                              >
                                {ui.text("dashboard-441", "17")}
                              </td>
                              <td
                                className={ui.className("dashboard-442", "r")}
                                data-native-key="dashboard-442"
                              >
                                {ui.text("dashboard-443", "6")}
                              </td>
                              <td
                                className={ui.className("dashboard-444", "r")}
                                data-native-key="dashboard-444"
                              >
                                {ui.text("dashboard-445", "11 %")}
                              </td>
                              <td
                                className={ui.className("dashboard-446", "r")}
                                data-native-key="dashboard-446"
                              >
                                {ui.text("dashboard-447", "101")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("dashboard-448") && (
                            <tr
                              className={ui.className("dashboard-448", "v4row")}
                              data-dbp={"Amit Patil"}
                              data-native-key="dashboard-448"
                              onClick={(event) => ui.activate("dashboard-448", event)}
                            >
                              <td data-native-key="dashboard-449">
                                <span
                                  style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}
                                  data-native-key="dashboard-450"
                                >
                                  <span
                                    className={ui.className("dashboard-451", "avt")}
                                    title={"Amit Patil"}
                                    style={{
                                      background: "#9D174D",
                                      width: "22px",
                                      height: "22px",
                                      fontSize: "8px",
                                    }}
                                    data-native-key="dashboard-451"
                                  >
                                    {ui.text("dashboard-452", "AP")}
                                  </span>
                                  <b data-native-key="dashboard-453">
                                    {ui.text("dashboard-454", "Amit Patil")}
                                  </b>
                                </span>
                              </td>
                              <td data-native-key="dashboard-455">
                                {ui.text("dashboard-456", "Maharashtra")}
                              </td>
                              <td
                                className={ui.className("dashboard-457", "r")}
                                data-native-key="dashboard-457"
                              >
                                {ui.text("dashboard-458", "39")}
                              </td>
                              <td
                                className={ui.className("dashboard-459", "r")}
                                data-native-key="dashboard-459"
                              >
                                {ui.text("dashboard-460", "13")}
                              </td>
                              <td
                                className={ui.className("dashboard-461", "r")}
                                data-native-key="dashboard-461"
                              >
                                {ui.text("dashboard-462", "6")}
                              </td>
                              <td
                                className={ui.className("dashboard-463", "r")}
                                data-native-key="dashboard-463"
                              >
                                {ui.text("dashboard-464", "15 %")}
                              </td>
                              <td
                                className={ui.className("dashboard-465", "r")}
                                data-native-key="dashboard-465"
                              >
                                {ui.text("dashboard-466", "76")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </section>
              </div>
              <div data-native-key="dashboard-467">
                <section
                  className={ui.className("dashboard-468", "v4card")}
                  id={"db-fun"}
                  data-native-key="dashboard-468"
                >
                  <div className={ui.className("dashboard-469", "v4ch")} data-native-key="dashboard-469">
                    <h3 data-native-key="dashboard-470" onClick={(event) => ui.fold("dashboard-470", event)}>
                      {ui.text("dashboard-471", "Pipeline by stage")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-472", "v4l")}
                      data-dbopen={"reports"}
                      data-native-key="dashboard-472"
                      onClick={(event) => ui.activate("dashboard-472", event)}
                    >
                      {ui.text("dashboard-473", "Reports →")}
                    </a>
                  </div>
                  <div className={ui.className("dashboard-474", "v4fun")} data-native-key="dashboard-474">
                    {ui.dashboardPipelineRows()}
                    <div hidden>
                    <div className={ui.className("dashboard-475", "v4fr")} data-native-key="dashboard-475">
                      <span data-native-key="dashboard-476">{ui.text("dashboard-477", "New")}</span>
                      <div data-native-key="dashboard-478">
                        <i
                          style={{ width: "100%", background: "#86b59c" }}
                          data-native-key="dashboard-479"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-480">{ui.text("dashboard-481", "292")}</b>
                      <small data-native-key="dashboard-482"></small>
                    </div>
                    <div className={ui.className("dashboard-483", "v4fr")} data-native-key="dashboard-483">
                      <span data-native-key="dashboard-484">{ui.text("dashboard-485", "Contacted")}</span>
                      <div data-native-key="dashboard-486">
                        <i
                          style={{ width: "89.72602739726028%", background: "#68a083" }}
                          data-native-key="dashboard-487"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-488">{ui.text("dashboard-489", "262")}</b>
                      <small data-native-key="dashboard-490">{ui.text("dashboard-491", "90 %")}</small>
                    </div>
                    <div className={ui.className("dashboard-492", "v4fr")} data-native-key="dashboard-492">
                      <span data-native-key="dashboard-493">{ui.text("dashboard-494", "Qualified")}</span>
                      <div data-native-key="dashboard-495">
                        <i
                          style={{ width: "65.06849315068493%", background: "#4a8a69" }}
                          data-native-key="dashboard-496"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-497">{ui.text("dashboard-498", "190")}</b>
                      <small data-native-key="dashboard-499">{ui.text("dashboard-500", "73 %")}</small>
                    </div>
                    <div className={ui.className("dashboard-501", "v4fr")} data-native-key="dashboard-501">
                      <span data-native-key="dashboard-502">{ui.text("dashboard-503", "Site survey")}</span>
                      <div data-native-key="dashboard-504">
                        <i
                          style={{ width: "43.83561643835616%", background: "#2f7051" }}
                          data-native-key="dashboard-505"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-506">{ui.text("dashboard-507", "128")}</b>
                      <small data-native-key="dashboard-508">{ui.text("dashboard-509", "67 %")}</small>
                    </div>
                    <div className={ui.className("dashboard-510", "v4fr")} data-native-key="dashboard-510">
                      <span data-native-key="dashboard-511">
                        {ui.text("dashboard-512", "Proposal & negotiation")}
                      </span>
                      <div data-native-key="dashboard-513">
                        <i
                          style={{ width: "30.82191780821918%", background: "#1b5e3f" }}
                          data-native-key="dashboard-514"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-515">{ui.text("dashboard-516", "90")}</b>
                      <small data-native-key="dashboard-517">{ui.text("dashboard-518", "70 %")}</small>
                    </div>
                    <div className={ui.className("dashboard-519", "v4fr")} data-native-key="dashboard-519">
                      <span data-native-key="dashboard-520">{ui.text("dashboard-521", "Won")}</span>
                      <div data-native-key="dashboard-522">
                        <i
                          style={{ width: "11.301369863013697%", background: "#0f3d27" }}
                          data-native-key="dashboard-523"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-524">{ui.text("dashboard-525", "33")}</b>
                      <small data-native-key="dashboard-526">{ui.text("dashboard-527", "37 %")}</small>
                    </div>
                    </div>
                  </div>
                </section>
                <section
                  className={ui.className("dashboard-528", "v4card")}
                  id={"db-tasks"}
                  data-native-key="dashboard-528"
                >
                  <div className={ui.className("dashboard-529", "v4ch")} data-native-key="dashboard-529">
                    <h3 data-native-key="dashboard-530" onClick={(event) => ui.fold("dashboard-530", event)}>
                      {ui.text("dashboard-531", "Team tasks by status")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-532", "v4l")}
                      data-dbopen={"task-filters"}
                      data-native-key="dashboard-532"
                      onClick={(event) => ui.activate("dashboard-532", event)}
                    >
                      {ui.text("dashboard-533", "Tasks →")}
                    </a>
                  </div>
                  <div className={ui.className("dashboard-534", "v4bars")} data-native-key="dashboard-534">
                    {ui.dashboardTaskBars()}
                    <div hidden>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-535", "v4bc")}
                      data-dbopen={"task-filters"}
                      title={"To-Do · 23 · 7 overdue"}
                      data-native-key="dashboard-535"
                      onClick={(event) => ui.activate("dashboard-535", event)}
                    >
                      <div className={ui.className("dashboard-536", "v4bp")} data-native-key="dashboard-536">
                        <i
                          style={{ height: "95.83333333333334%", background: "#6E7470" }}
                          data-native-key="dashboard-537"
                        ></i>
                        <i
                          className={ui.className("dashboard-538", "ov")}
                          style={{ height: "29.166666666666668%" }}
                          data-native-key="dashboard-538"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-539">{ui.text("dashboard-540", "23")}</b>
                      <small data-native-key="dashboard-541">{ui.text("dashboard-542", "To-Do")}</small>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-543", "v4bc")}
                      data-dbopen={"task-filters"}
                      title={"This Week · 24"}
                      data-native-key="dashboard-543"
                      onClick={(event) => ui.activate("dashboard-543", event)}
                    >
                      <div className={ui.className("dashboard-544", "v4bp")} data-native-key="dashboard-544">
                        <i
                          style={{ height: "100%", background: "#C9A14A" }}
                          data-native-key="dashboard-545"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-546">{ui.text("dashboard-547", "24")}</b>
                      <small data-native-key="dashboard-548">{ui.text("dashboard-549", "This Week")}</small>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-550", "v4bc")}
                      data-dbopen={"task-filters"}
                      title={"In Progress · 3 · 1 overdue"}
                      data-native-key="dashboard-550"
                      onClick={(event) => ui.activate("dashboard-550", event)}
                    >
                      <div className={ui.className("dashboard-551", "v4bp")} data-native-key="dashboard-551">
                        <i
                          style={{ height: "12.5%", background: "#0F4A3A" }}
                          data-native-key="dashboard-552"
                        ></i>
                        <i
                          className={ui.className("dashboard-553", "ov")}
                          style={{ height: "4.166666666666666%" }}
                          data-native-key="dashboard-553"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-554">{ui.text("dashboard-555", "3")}</b>
                      <small data-native-key="dashboard-556">{ui.text("dashboard-557", "In Progress")}</small>
                    </a>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-558", "v4bc")}
                      data-dbopen={"task-filters"}
                      title={"Done this week · 1"}
                      data-native-key="dashboard-558"
                      onClick={(event) => ui.activate("dashboard-558", event)}
                    >
                      <div className={ui.className("dashboard-559", "v4bp")} data-native-key="dashboard-559">
                        <i
                          style={{ height: "4.166666666666666%", background: "#2E7D4F" }}
                          data-native-key="dashboard-560"
                        ></i>
                      </div>
                      <b data-native-key="dashboard-561">{ui.text("dashboard-562", "1")}</b>
                      <small data-native-key="dashboard-563">
                        {ui.text("dashboard-564", "Done this week")}
                      </small>
                    </a>
                    </div>
                  </div>
                  <div className={ui.className("dashboard-565", "v4leg")} data-native-key="dashboard-565">
                    <span data-native-key="dashboard-566">
                      <i style={{ background: "#1B5E3F" }} data-native-key="dashboard-567"></i>
                      {ui.text("dashboard-568", "Tasks")}
                    </span>
                    <span data-native-key="dashboard-569">
                      <i style={{ background: "#C8183A" }} data-native-key="dashboard-570"></i>
                      {ui.text("dashboard-571", "of which overdue")}
                    </span>
                  </div>
                </section>
                <section
                  className={ui.className("dashboard-572", "v4card")}
                  id={"db-out"}
                  data-native-key="dashboard-572"
                >
                  <div className={ui.className("dashboard-573", "v4ch")} data-native-key="dashboard-573">
                    <h3 data-native-key="dashboard-574" onClick={(event) => ui.fold("dashboard-574", event)}>
                      {ui.text("dashboard-575", "Who’s out · next 2 weeks")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("dashboard-576", "v4l")}
                      data-dbopen={"people:leave"}
                      data-native-key="dashboard-576"
                      onClick={(event) => ui.activate("dashboard-576", event)}
                    >
                      {ui.text("dashboard-577", "Leaves →")}
                    </a>
                  </div>
                  {ui.dashboardUpcomingLeaves()}
                  <div hidden>
                  <a
                    href={"#"}
                    className={ui.className("dashboard-578", "v4wk")}
                    data-dblv={"LV-0396"}
                    data-native-key="dashboard-578"
                    onClick={(event) => ui.activate("dashboard-578", event)}
                  >
                    <span className={ui.className("dashboard-579", "v4wd")} data-native-key="dashboard-579">
                      <b data-native-key="dashboard-580">{ui.text("dashboard-581", "3")}</b>
                      {ui.text("dashboard-582", "Dec")}
                    </span>
                    <span data-native-key="dashboard-583">
                      <span
                        className={ui.className("dashboard-584", "avt")}
                        title={"Naveen Kumar S"}
                        style={{ background: "#6B5BD6", width: "20px", height: "20px", fontSize: "8px" }}
                        data-native-key="dashboard-584"
                      >
                        {ui.text("dashboard-585", "NK")}
                      </span>
                      {ui.text("dashboard-586", " ")}
                      <b data-native-key="dashboard-587">{ui.text("dashboard-588", "Naveen Kumar S")}</b>
                      {ui.text("dashboard-589", " · Casual Leave · 2 days · ")}
                      <span
                        className={ui.className("dashboard-590", "v4att b")}
                        data-native-key="dashboard-590"
                      >
                        {ui.text("dashboard-591", "out today")}
                      </span>
                    </span>
                  </a>
                  <a
                    href={"#"}
                    className={ui.className("dashboard-592", "v4wk")}
                    data-dblv={"LV-0381"}
                    data-native-key="dashboard-592"
                    onClick={(event) => ui.activate("dashboard-592", event)}
                  >
                    <span className={ui.className("dashboard-593", "v4wd")} data-native-key="dashboard-593">
                      <b data-native-key="dashboard-594">{ui.text("dashboard-595", "5")}</b>
                      {ui.text("dashboard-596", "Dec")}
                    </span>
                    <span data-native-key="dashboard-597">
                      <span
                        className={ui.className("dashboard-598", "avt")}
                        title={"Akshay"}
                        style={{ background: "#A855F7", width: "20px", height: "20px", fontSize: "8px" }}
                        data-native-key="dashboard-598"
                      >
                        {ui.text("dashboard-599", "A")}
                      </span>
                      {ui.text("dashboard-600", " ")}
                      <b data-native-key="dashboard-601">{ui.text("dashboard-602", "Akshay")}</b>
                      {ui.text("dashboard-603", " · Casual Leave · 1 day")}
                    </span>
                  </a>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
  );
}
