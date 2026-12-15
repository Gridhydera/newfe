// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function TodayScreen({ ui, shell = false }) {
  if (shell) return <TodayContent ui={ui} />;
  return (
    <div className="native-document native-shared" data-native-screen="today">
      <aside className={ui.className("today-1", "side")} data-native-key="today-1">
        {ui.text("today-2", "\n  ")}
        <div className={ui.className("today-3", "brand")} data-native-key="today-3">
          <img
            className={ui.className("today-4", "v11lock")}
            alt={"Clear Energy · Grid"}
            src={"/assets/89cf749235ef1a9bbc.png"}
            data-native-key="today-4"
          />
        </div>
        {ui.text("today-5", "\n  ")}
        <nav
          className={ui.className("today-6", "nav")}
          id={"nav"}
          aria-label={"Grid menu"}
          data-native-key="today-6"
        >
          <a
            href={"#"}
            data-v4={"today"}
            data-r={"today"}
            className={ui.className("today-7", "on")}
            aria-current={"page"}
            title={"Opens the Today tab"}
            data-native-key="today-7"
            onClick={(event) => ui.activate("today-7", event)}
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
              data-native-key="today-8"
            >
              <circle cx={"12"} cy={"12"} r={"10"} data-native-key="today-9"></circle>
              <path d={"M12 6v6l4 2"} data-native-key="today-10"></path>
            </svg>
            {ui.text("today-11", "Today")}
            <span className={ui.className("today-12", "nw")} data-native-key="today-12">
              {ui.text("today-13", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"dashboard"}
            data-r={"dash"}
            title={"Opens the Dashboard tab"}
            data-native-key="today-14"
            onClick={(event) => ui.activate("today-14", event)}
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
              data-native-key="today-15"
            >
              <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="today-16"></rect>
              <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="today-17"></rect>
              <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="today-18"></rect>
              <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="today-19"></rect>
            </svg>
            {ui.text("today-20", "Dashboard")}
            <span className={ui.className("today-21", "nw")} data-native-key="today-21">
              {ui.text("today-22", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"task-filters"}
            data-r={"tasks"}
            title={"Opens the Tasks tab"}
            data-native-key="today-23"
            onClick={(event) => ui.activate("today-23", event)}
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
              data-native-key="today-24"
            >
              <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"2"} data-native-key="today-25"></rect>
              <path d={"M9 11l2 2 4-4"} data-native-key="today-26"></path>
            </svg>
            {ui.text("today-27", "Tasks")}
            <span
              className={ui.className("today-28", "cnt")}
              data-v6cnt={"task-filters"}
              data-native-key="today-28"
              onClick={(event) => ui.activate("today-28", event)}
            >
              {ui.text("today-29", "50")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leads"}
            data-r={""}
            title={"Opens the Leads tab"}
            data-native-key="today-30"
            onClick={(event) => ui.activate("today-30", event)}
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
              data-native-key="today-31"
            >
              <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="today-32"></path>
            </svg>
            {ui.text("today-33", "Leads")}
            <span
              className={ui.className("today-34", "cnt")}
              data-v6cnt={"leads"}
              data-native-key="today-34"
              onClick={(event) => ui.activate("today-34", event)}
            >
              {ui.text("today-35", "26")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"vendors"}
            data-r={""}
            title={"Opens the Vendors tab"}
            data-native-key="today-36"
            onClick={(event) => ui.activate("today-36", event)}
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
              data-native-key="today-37"
            >
              <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="today-38"></path>
              <circle cx={"7"} cy={"17"} r={"2"} data-native-key="today-39"></circle>
              <circle cx={"17"} cy={"17"} r={"2"} data-native-key="today-40"></circle>
            </svg>
            {ui.text("today-41", "Vendors")}
            <span
              className={ui.className("today-42", "cnt")}
              data-v6cnt={"vendors"}
              data-native-key="today-42"
              onClick={(event) => ui.activate("today-42", event)}
            >
              {ui.text("today-43", "8")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"inventory"}
            data-r={""}
            title={"Opens the Inventory tab"}
            data-native-key="today-44"
            onClick={(event) => ui.activate("today-44", event)}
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
              data-native-key="today-45"
            >
              <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="today-46"></path>
              <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="today-47"></path>
            </svg>
            {ui.text("today-48", "Inventory")}
            <span className={ui.className("today-49", "nw")} data-native-key="today-49">
              {ui.text("today-50", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"people"}
            data-r={"people"}
            title={"Opens the People tab"}
            data-native-key="today-51"
            onClick={(event) => ui.activate("today-51", event)}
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
              data-native-key="today-52"
            >
              <circle cx={"9"} cy={"7"} r={"4"} data-native-key="today-53"></circle>
              <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="today-54"></path>
            </svg>
            {ui.text("today-55", "People")}
            <span className={ui.className("today-56", "nw")} data-native-key="today-56">
              {ui.text("today-57", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"leave-appeals"}
            data-r={"leave"}
            title={"Opens the Leave tab"}
            data-native-key="today-58"
            onClick={(event) => ui.activate("today-58", event)}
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
              data-native-key="today-59"
            >
              <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"2"} data-native-key="today-60"></rect>
              <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="today-61"></path>
            </svg>
            {ui.text("today-62", "Leave")}
            <span className={ui.className("today-63", "nw")} data-native-key="today-63">
              {ui.text("today-64", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"field-activity"}
            data-r={""}
            title={"Opens the Field Activity tab"}
            data-native-key="today-65"
            onClick={(event) => ui.activate("today-65", event)}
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
              data-native-key="today-66"
            >
              <circle cx={"12"} cy={"10"} r={"3"} data-native-key="today-67"></circle>
              <path
                d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                data-native-key="today-68"
              ></path>
            </svg>
            {ui.text("today-69", "Field Activity")}
          </a>
          <a
            href={"#"}
            data-v4={"announcements"}
            data-r={"ann"}
            title={"Opens the Announcements tab"}
            data-native-key="today-70"
            onClick={(event) => ui.activate("today-70", event)}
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
              data-native-key="today-71"
            >
              <path
                d={
                  "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                }
                data-native-key="today-72"
              ></path>
            </svg>
            {ui.text("today-73", "Announcements")}
            <span className={ui.className("today-74", "nw")} data-native-key="today-74">
              {ui.text("today-75", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reports"}
            data-r={""}
            title={"Opens the Reports tab"}
            data-native-key="today-76"
            onClick={(event) => ui.activate("today-76", event)}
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
              data-native-key="today-77"
            >
              <path d={"M3 3v18h18"} data-native-key="today-78"></path>
              <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="today-79"></rect>
              <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="today-80"></rect>
              <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="today-81"></rect>
            </svg>
            {ui.text("today-82", "Reports")}
          </a>
          <h6 data-native-key="today-83">{ui.text("today-84", "Admin")}</h6>
          <a
            href={"#"}
            data-v4={"priority"}
            data-r={""}
            title={"Opens the Priority parameters tab"}
            data-native-key="today-85"
            onClick={(event) => ui.activate("today-85", event)}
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
              data-native-key="today-86"
            >
              <path
                d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                data-native-key="today-87"
              ></path>
            </svg>
            {ui.text("today-88", "Priority parameters")}
          </a>
          <a
            href={"#"}
            data-v4={"masters"}
            data-r={""}
            title={"Opens the Masters tab"}
            data-native-key="today-89"
            onClick={(event) => ui.activate("today-89", event)}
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
              data-native-key="today-90"
            >
              <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="today-91"></ellipse>
              <path
                d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                data-native-key="today-92"
              ></path>
            </svg>
            {ui.text("today-93", "Masters")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:roles"}
            data-r={"settings"}
            title={"Opens the Users & permissions tab"}
            data-native-key="today-94"
            onClick={(event) => ui.activate("today-94", event)}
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
              data-native-key="today-95"
            >
              <path d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"} data-native-key="today-96"></path>
              <path d={"M9 12l2 2 4-4"} data-native-key="today-97"></path>
            </svg>
            {ui.text("today-98", "Users & permissions")}
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:offices"}
            data-r={"settings"}
            title={"Opens the Offices tab"}
            data-native-key="today-99"
            onClick={(event) => ui.activate("today-99", event)}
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
              data-native-key="today-100"
            >
              <path
                d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                data-native-key="today-101"
              ></path>
            </svg>
            {ui.text("today-102", "Offices")}
          </a>
          <a
            href={"#"}
            data-v4={"system-activity"}
            data-r={""}
            title={"Opens the System activity tab"}
            data-native-key="today-103"
            onClick={(event) => ui.activate("today-103", event)}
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
              data-native-key="today-104"
            >
              <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="today-105"></path>
            </svg>
            {ui.text("today-106", "System activity")}
            <span className={ui.className("today-107", "nw")} data-native-key="today-107">
              {ui.text("today-108", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:timings"}
            data-r={"settings"}
            title={"Opens the Reporting timings tab"}
            data-native-key="today-109"
            onClick={(event) => ui.activate("today-109", event)}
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
              data-native-key="today-110"
            >
              <circle cx={"12"} cy={"13"} r={"8"} data-native-key="today-111"></circle>
              <path d={"M12 9v4l2 2M10 2h4"} data-native-key="today-112"></path>
            </svg>
            {ui.text("today-113", "Reporting timings")}
            <span className={ui.className("today-114", "nw")} data-native-key="today-114">
              {ui.text("today-115", "new")}
            </span>
          </a>
          <a
            href={"#"}
            data-v4={"reporting-timings:general"}
            data-r={"settings"}
            title={"Opens the Settings tab"}
            data-native-key="today-116"
            onClick={(event) => ui.activate("today-116", event)}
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
              data-native-key="today-117"
            >
              <circle cx={"12"} cy={"12"} r={"3"} data-native-key="today-118"></circle>
              <path
                d={"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"}
                data-native-key="today-119"
              ></path>
            </svg>
            {ui.text("today-120", "Settings")}
          </a>
          <a
            href={"#"}
            data-v4={"task-filters:trash"}
            data-r={"tasks"}
            title={"Opens the Trash tab"}
            data-native-key="today-121"
            onClick={(event) => ui.activate("today-121", event)}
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
              data-native-key="today-122"
            >
              <path
                d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                data-native-key="today-123"
              ></path>
            </svg>
            {ui.text("today-124", "Trash")}
            <span className={ui.className("today-125", "nw")} data-native-key="today-125">
              {ui.text("today-126", "new")}
            </span>
          </a>
        </nav>
        {ui.text("today-127", "\n  ")}
        <div
          className={ui.className("today-128", "side-foot")}
          id={"sfoot"}
          role={"button"}
          tabIndex={"0"}
          title={"Account · profile, help, sign out"}
          data-native-key="today-128"
          onClick={(event) => ui.account(event)}
        >
          <div
            className={ui.className("today-129", "av")}
            style={{
              background: "#C8183A",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontWeight: "700",
            }}
            data-native-key="today-129"
          >
            {ui.identity("initials")}
          </div>
          <div data-native-key="today-131">
            <div className={ui.className("today-132", "ws-name")} data-native-key="today-132">
              {ui.identity("name")}
            </div>
            <div className={ui.className("today-134", "ws-meta")} data-native-key="today-134">
              {ui.identity("meta")}
            </div>
          </div>
        </div>
        {ui.text("today-136", "\n")}
      </aside>
      {ui.text("today-137", "\n")}
      <div className={ui.className("today-138", "main")} data-native-key="today-138">
        {ui.text("today-139", "\n  ")}
        <header className={ui.className("today-140", "top")} data-native-key="today-140">
          {ui.text("today-141", "\n    ")}
          <div className={ui.className("today-142", "crumb")} id={"crumb"} data-native-key="today-142">
            {ui.text("today-143", "Workspace › ")}
            <b data-native-key="today-144">{ui.text("today-145", "Today")}</b>
          </div>
          {ui.text("today-146", "\n    ")}
          <div
            className={ui.className("today-147", "gsearch")}
            role={"button"}
            tabIndex={"0"}
            title={"Search · ⌘K"}
            data-native-key="today-147"
            onClick={(event) => ui.activate("today-147", event)}
          >
            <svg
              width={"14"}
              height={"14"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              data-native-key="today-148"
            >
              <circle cx={"11"} cy={"11"} r={"7"} data-native-key="today-149"></circle>
              <path d={"m20 20-3.5-3.5"} data-native-key="today-150"></path>
            </svg>
            {ui.text("today-151", "Search tasks, leads, people…")}
          </div>
          {ui.text("today-152", "\n    ")}
          {ui.text("today-153", "\n    ")}
          <div
            className={ui.className("today-154", "me")}
            id={"me"}
            role={"button"}
            tabIndex={"0"}
            title={"Account · profile, help, sign out"}
            data-native-key="today-154"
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
              data-native-key="today-155"
            >
              <path
                d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                data-native-key="today-156"
              ></path>
            </svg>
            <span
              className={ui.className("today-157", "avt")}
              title={"Rajender Reddy"}
              style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
              data-native-key="today-157"
            >
              {ui.identity("initials")}
            </span>
            <div data-native-key="today-159">
              <b data-native-key="today-160">{ui.identity("name")}</b>
              <small data-native-key="today-162">{ui.identity("role")}</small>
            </div>
          </div>
          {ui.text("today-164", "\n  ")}
        </header>
        {ui.text("today-165", "\n  ")}
        <TodayContent ui={ui} />
        {ui.text("today-786", "\n")}
      </div>
      {ui.text("today-787", "\n")}
      <div className={ui.className("today-788", "toast")} id={"toast"} data-native-key="today-788"></div>
      {ui.text("today-789", "\n\n\n\n")}
    </div>
  );
}
function TodayContent({ ui }) {
  return (
        <div className={ui.className("today-166", "wrap")} id={"view"} data-native-key="today-166">
          <div className={ui.className("today-167", "v4pg")} data-native-key="today-167">
            <div className={ui.className("today-168", "v4hero")} data-native-key="today-168">
              <div className={ui.className("today-169", "v4hl")} data-native-key="today-169">
                <div className={ui.className("today-170", "v4eyebrow")} data-native-key="today-170">
                  {ui.text("today-171", "THU · 03 DEC 2026 · 08:05 PM")}
                </div>
                <h1 data-native-key="today-172">
                  {ui.heading("today-173", "Good evening, ")}
                  <em data-native-key="today-174">{ui.text("today-175", "Rajender.")}</em>
                </h1>
                <div className={ui.className("today-176", "v4hst")} data-native-key="today-176">
                  <svg
                    width={"13"}
                    height={"13"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    data-native-key="today-177"
                  >
                    <path
                      d={"M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"}
                      data-native-key="today-178"
                    ></path>
                    <circle cx={"12"} cy={"9"} r={"2.5"} data-native-key="today-179"></circle>
                  </svg>
                  {ui.text("today-180", "Checked in 09:18 am · on time · on duty · Head office · LB Nagar")}
                </div>
                <div className={ui.className("today-181", "v4tiles")} data-native-key="today-181">
                  <a
                    href={"#td-inbox"}
                    className={ui.className("today-182", "v4tile")}
                    data-tdjump={"#td-inbox"}
                    data-native-key="today-182"
                    onClick={(event) => ui.activate("today-182", event)}
                  >
                    <b data-native-key="today-183">{ui.text("today-184", "9")}</b>
                    <span data-native-key="today-185">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-186"
                      >
                        <path
                          d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                          data-native-key="today-187"
                        ></path>
                      </svg>
                      {ui.text("today-188", "Need you →")}
                    </span>
                  </a>
                  <a
                    href={"#td-tasks"}
                    className={ui.className("today-189", "v4tile")}
                    data-tdjump={"#td-tasks"}
                    data-native-key="today-189"
                    onClick={(event) => ui.activate("today-189", event)}
                  >
                    <b data-native-key="today-190">{ui.text("today-191", "0")}</b>
                    <span data-native-key="today-192">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-193"
                      >
                        <rect
                          x={"4"}
                          y={"4"}
                          width={"16"}
                          height={"16"}
                          rx={"2"}
                          data-native-key="today-194"
                        ></rect>
                        <path d={"m8 12 3 3 5-6"} data-native-key="today-195"></path>
                      </svg>
                      {ui.text("today-196", "My tasks due →")}
                    </span>
                  </a>
                  <a
                    href={"#td-follow"}
                    className={ui.className("today-197", "v4tile")}
                    data-tdjump={"#td-follow"}
                    data-native-key="today-197"
                    onClick={(event) => ui.activate("today-197", event)}
                  >
                    <b data-native-key="today-198">{ui.text("today-199", "11")}</b>
                    <span data-native-key="today-200">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-201"
                      >
                        <circle cx={"12"} cy={"12"} r={"9"} data-native-key="today-202"></circle>
                        <circle cx={"12"} cy={"12"} r={"5"} data-native-key="today-203"></circle>
                        <circle cx={"12"} cy={"12"} r={"1.5"} data-native-key="today-204"></circle>
                      </svg>
                      {ui.text("today-205", "Team follow-ups due →")}
                    </span>
                  </a>
                  <a
                    href={"#td-team"}
                    className={ui.className("today-206", "v4tile")}
                    data-tdjump={"#td-team"}
                    data-native-key="today-206"
                    onClick={(event) => ui.activate("today-206", event)}
                  >
                    <b data-native-key="today-207">{ui.text("today-208", "10 / 12")}</b>
                    <span data-native-key="today-209">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-210"
                      >
                        <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="today-211"></circle>
                        <path
                          d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                          data-native-key="today-212"
                        ></path>
                      </svg>
                      {ui.text("today-213", "Team checked in →")}
                    </span>
                  </a>
                </div>
                <div className={ui.className("today-214", "v4qa")} data-native-key="today-214">
                  <button
                    className={ui.className("today-215", "gold")}
                    data-tdqa={"tdnewtask"}
                    type={"button"}
                    data-native-key="today-215"
                    onClick={(event) => ui.activate("today-215", event)}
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
                      data-native-key="today-216"
                    >
                      <path d={"M12 5v14M5 12h14"} data-native-key="today-217"></path>
                    </svg>
                    {ui.text("today-218", "New task")}
                  </button>
                  <button
                    className={ui.className("today-219", "")}
                    data-tdqa={"tdnewann"}
                    type={"button"}
                    data-native-key="today-219"
                    onClick={(event) => ui.activate("today-219", event)}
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
                      data-native-key="today-220"
                    >
                      <path
                        d={
                          "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                        }
                        data-native-key="today-221"
                      ></path>
                    </svg>
                    {ui.text("today-222", "Post announcement")}
                  </button>
                  <button
                    className={ui.className("today-223", "")}
                    data-tdqa={"tdnewemp"}
                    type={"button"}
                    data-native-key="today-223"
                    onClick={(event) => ui.activate("today-223", event)}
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
                      data-native-key="today-224"
                    >
                      <circle cx={"12"} cy={"8"} r={"4"} data-native-key="today-225"></circle>
                      <path d={"M4 21a8 8 0 0 1 16 0"} data-native-key="today-226"></path>
                    </svg>
                    {ui.text("today-227", "Add member")}
                  </button>
                  <button
                    className={ui.className("today-228", "")}
                    data-tdqa={"tdopen:dashboard"}
                    type={"button"}
                    data-native-key="today-228"
                    onClick={(event) => ui.activate("today-228", event)}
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
                      data-native-key="today-229"
                    >
                      <rect
                        x={"4"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="today-230"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"4"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="today-231"
                      ></rect>
                      <rect
                        x={"4"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="today-232"
                      ></rect>
                      <rect
                        x={"13"}
                        y={"13"}
                        width={"7"}
                        height={"7"}
                        rx={"1"}
                        data-native-key="today-233"
                      ></rect>
                    </svg>
                    {ui.text("today-234", "Open dashboard")}
                  </button>
                </div>
              </div>
            </div>
            <div className={ui.className("today-235", "v4grid2")} data-native-key="today-235">
              <div data-native-key="today-236">
                <section
                  className={ui.className("today-237", "v4card")}
                  id={"td-inbox"}
                  data-native-key="today-237"
                >
                  <div className={ui.className("today-238", "v4ch")} data-native-key="today-238">
                    <h3 data-native-key="today-239" onClick={(event) => ui.fold("today-239", event)}>
                      {ui.text("today-240", "Needs you · 9")}
                    </h3>
                    <span className={ui.className("today-241", "note")} data-native-key="today-241">
                      {ui.text("today-242", "Approvals, late check-ins, mentions and reminders")}
                    </span>
                  </div>
                  <div className={ui.className("today-243", "v4in")} data-native-key="today-243">
                    <span className={ui.className("today-244", "v4ii a")} data-native-key="today-244">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-245"
                      >
                        <rect
                          x={"4"}
                          y={"5"}
                          width={"16"}
                          height={"16"}
                          rx={"2"}
                          data-native-key="today-246"
                        ></rect>
                        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="today-247"></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-248", "v4it")} data-native-key="today-248">
                      <div data-native-key="today-249">
                        <b data-native-key="today-250">{ui.text("today-251", "Akshay")}</b>
                        {ui.text("today-252", " asked for 1 day of work from home · 10 Dec")}
                      </div>
                      <small data-native-key="today-253">
                        {ui.text("today-254", "Waiting at home for the gas connection inspection")}
                      </small>
                      <div className={ui.className("today-255", "v4ia")} data-native-key="today-255">
                        <button
                          className={ui.className("today-256", "btn sm green")}
                          data-tdapp={"LV-0397"}
                          type={"button"}
                          data-native-key="today-256"
                          onClick={(event) => ui.activate("today-256", event)}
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
                            data-native-key="today-257"
                          >
                            <path d={"m5 13 4 4L19 7"} data-native-key="today-258"></path>
                          </svg>
                          {ui.text("today-259", "Approve")}
                        </button>
                        <button
                          className={ui.className("today-260", "btn sm")}
                          data-tdlv={"LV-0397"}
                          type={"button"}
                          data-native-key="today-260"
                          onClick={(event) => ui.activate("today-260", event)}
                        >
                          {ui.text("today-261", "Review")}
                        </button>
                        <button
                          className={ui.className("today-262", "v4x")}
                          data-tddone={"lvLV-0397"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-262"
                          onClick={(event) => ui.activate("today-262", event)}
                        >
                          {ui.text("today-263", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-264", "v4in")} data-native-key="today-264">
                    <span className={ui.className("today-265", "v4ii p")} data-native-key="today-265">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-266"
                      >
                        <path
                          d={"M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"}
                          data-native-key="today-267"
                        ></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-268", "v4it")} data-native-key="today-268">
                      <div data-native-key="today-269">
                        <b data-native-key="today-270">{ui.text("today-271", "Ravi Kumar")}</b>
                        {ui.text("today-272", " appealed a rejected casual leave")}
                      </div>
                      <small data-native-key="today-273">
                        {ui.text("today-274", "Appeal window closes 07 Dec")}
                      </small>
                      <div className={ui.className("today-275", "v4ia")} data-native-key="today-275">
                        <button
                          className={ui.className("today-276", "btn sm")}
                          data-tdlv={"LV-0388"}
                          type={"button"}
                          data-native-key="today-276"
                          onClick={(event) => ui.activate("today-276", event)}
                        >
                          {ui.text("today-277", "Review appeal")}
                        </button>
                        <button
                          className={ui.className("today-278", "v4x")}
                          data-tddone={"apLV-0388"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-278"
                          onClick={(event) => ui.activate("today-278", event)}
                        >
                          {ui.text("today-279", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-280", "v4in")} data-native-key="today-280">
                    <span className={ui.className("today-281", "v4ii r")} data-native-key="today-281">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-282"
                      >
                        <circle cx={"12"} cy={"12"} r={"9"} data-native-key="today-283"></circle>
                        <path d={"M12 7v5l3 2"} data-native-key="today-284"></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-285", "v4it")} data-native-key="today-285">
                      <div data-native-key="today-286">
                        <b data-native-key="today-287">{ui.text("today-288", "Dhiraj")}</b>
                        {ui.text("today-289", " checked in late · 09:52 am")}
                      </div>
                      <small data-native-key="today-290">
                        {ui.text("today-291", "22 min after the 09:30 am reporting time")}
                      </small>
                      <div className={ui.className("today-292", "v4ia")} data-native-key="today-292">
                        <button
                          className={ui.className("today-293", "btn sm")}
                          data-tdp={"Dhiraj"}
                          type={"button"}
                          data-native-key="today-293"
                          onClick={(event) => ui.activate("today-293", event)}
                        >
                          {ui.text("today-294", "Open attendance")}
                        </button>
                        <button
                          className={ui.className("today-295", "v4x")}
                          data-tddone={"lateDhiraj"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-295"
                          onClick={(event) => ui.activate("today-295", event)}
                        >
                          {ui.text("today-296", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-297", "v4in")} data-native-key="today-297">
                    <span className={ui.className("today-298", "v4ii r")} data-native-key="today-298">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-299"
                      >
                        <circle cx={"12"} cy={"12"} r={"9"} data-native-key="today-300"></circle>
                        <path d={"M12 7v5l3 2"} data-native-key="today-301"></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-302", "v4it")} data-native-key="today-302">
                      <div data-native-key="today-303">
                        <b data-native-key="today-304">{ui.text("today-305", "Ravi Kumar")}</b>
                        {ui.text("today-306", " checked in late · 08:47 am")}
                      </div>
                      <small data-native-key="today-307">
                        {ui.text("today-308", "17 min after the 08:30 am reporting time")}
                      </small>
                      <div className={ui.className("today-309", "v4ia")} data-native-key="today-309">
                        <button
                          className={ui.className("today-310", "btn sm")}
                          data-tdp={"Ravi Kumar"}
                          type={"button"}
                          data-native-key="today-310"
                          onClick={(event) => ui.activate("today-310", event)}
                        >
                          {ui.text("today-311", "Open attendance")}
                        </button>
                        <button
                          className={ui.className("today-312", "v4x")}
                          data-tddone={"lateRavi Kumar"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-312"
                          onClick={(event) => ui.activate("today-312", event)}
                        >
                          {ui.text("today-313", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-314", "v4in")} data-native-key="today-314">
                    <span className={ui.className("today-315", "v4ii r")} data-native-key="today-315">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-316"
                      >
                        <path d={"M12 3 2 21h20zM12 10v5M12 18v.5"} data-native-key="today-317"></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-318", "v4it")} data-native-key="today-318">
                      <div data-native-key="today-319">
                        <b data-native-key="today-320">{ui.text("today-321", "Amit Patil")}</b>
                        {ui.text("today-322", " has not checked in today")}
                      </div>
                      <small data-native-key="today-323">
                        {ui.text("today-324", "No leave applied · reporting time 09:30 am")}
                      </small>
                      <div className={ui.className("today-325", "v4ia")} data-native-key="today-325">
                        <a
                          className={ui.className("today-326", "btn sm")}
                          href={"tel:+919000010012"}
                          data-native-key="today-326"
                          onClick={(event) => ui.activate("today-326", event)}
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
                            data-native-key="today-327"
                          >
                            <path
                              d={
                                "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
                              }
                              data-native-key="today-328"
                            ></path>
                          </svg>
                          {ui.text("today-329", "Call")}
                        </a>
                        <button
                          className={ui.className("today-330", "btn sm")}
                          data-tdnudge={"Amit Patil"}
                          type={"button"}
                          data-native-key="today-330"
                          onClick={(event) => ui.activate("today-330", event)}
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
                            data-native-key="today-331"
                          >
                            <path
                              d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                              data-native-key="today-332"
                            ></path>
                          </svg>
                          {ui.text("today-333", "Remind")}
                        </button>
                        <button
                          className={ui.className("today-334", "btn sm")}
                          data-tdabs={"Amit Patil"}
                          style={{ color: "var(--red)" }}
                          type={"button"}
                          data-native-key="today-334"
                          onClick={(event) => ui.activate("today-334", event)}
                        >
                          {ui.text("today-335", "Mark absent")}
                        </button>
                        <button
                          className={ui.className("today-336", "v4x")}
                          data-tddone={"absAmit Patil"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-336"
                          onClick={(event) => ui.activate("today-336", event)}
                        >
                          {ui.text("today-337", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-338", "v4in")} data-native-key="today-338">
                    <span className={ui.className("today-339", "v4ii a")} data-native-key="today-339">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-340"
                      >
                        <path d={"M12 5v14M5 12h14"} data-native-key="today-341"></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-342", "v4it")} data-native-key="today-342">
                      <div data-native-key="today-343">
                        <b data-native-key="today-344">{ui.text("today-345", "Ravi Kumar")}</b>
                        {ui.text(
                          "today-346",
                          " submitted a new item · LPG rubber hose 8 mm ID, 1.5 m with clamps (IS 9573)",
                        )}
                      </div>
                      <small data-native-key="today-347">
                        {ui.text(
                          "today-348",
                          "Cylinders & LPG › Hoses, adaptors & pipes · cost ₹410.00 · selling ₹520.00",
                        )}
                      </small>
                      <div className={ui.className("today-349", "v4ia")} data-native-key="today-349">
                        <button
                          className={ui.className("today-350", "btn sm")}
                          data-v10go={"NI-0007"}
                          type={"button"}
                          data-native-key="today-350"
                          onClick={(event) => ui.activate("today-350", event)}
                        >
                          {ui.text("today-351", "Review")}
                        </button>
                        <button
                          className={ui.className("today-352", "v4x")}
                          data-tddone={"niNI-0007"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-352"
                          onClick={(event) => ui.activate("today-352", event)}
                        >
                          {ui.text("today-353", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-354", "v4in")} data-native-key="today-354">
                    <span className={ui.className("today-355", "v4ii a")} data-native-key="today-355">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-356"
                      >
                        <path d={"M12 5v14M5 12h14"} data-native-key="today-357"></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-358", "v4it")} data-native-key="today-358">
                      <div data-native-key="today-359">
                        <b data-native-key="today-360">{ui.text("today-361", "Sneha Verma")}</b>
                        {ui.text(
                          "today-362",
                          " submitted a new item · Gas filter Madas FM25 (DN25, 6 bar, 50 µ)",
                        )}
                      </div>
                      <small data-native-key="today-363">
                        {ui.text(
                          "today-364",
                          "Filters & strainers › Gas filters & filter elements · cost ₹4,150.00 · selling ₹4,980.00 · from a quotation",
                        )}
                      </small>
                      <div className={ui.className("today-365", "v4ia")} data-native-key="today-365">
                        <button
                          className={ui.className("today-366", "btn sm")}
                          data-v10go={"NI-0008"}
                          type={"button"}
                          data-native-key="today-366"
                          onClick={(event) => ui.activate("today-366", event)}
                        >
                          {ui.text("today-367", "Review")}
                        </button>
                        <button
                          className={ui.className("today-368", "v4x")}
                          data-tddone={"niNI-0008"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-368"
                          onClick={(event) => ui.activate("today-368", event)}
                        >
                          {ui.text("today-369", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-370", "v4in")} data-native-key="today-370">
                    <span className={ui.className("today-371", "v4ii a")} data-native-key="today-371">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-372"
                      >
                        <path
                          d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                          data-native-key="today-373"
                        ></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-374", "v4it")} data-native-key="today-374">
                      <div data-native-key="today-375">
                        <b data-native-key="today-376">{ui.text("today-377", "Ravi Kumar")}</b>
                        {ui.text("today-378", " requests material for ")}
                        <b data-native-key="today-379">{ui.text("today-380", "Bharat Polymers")}</b>
                      </div>
                      <small data-native-key="today-381">
                        {ui.text(
                          "today-382",
                          "2 × Glycerin Filled Bourdon Tube Pre, 1 × 10 Point VOT Manifold · Dulapally",
                        )}
                      </small>
                      <div className={ui.className("today-383", "v4ia")} data-native-key="today-383">
                        <button
                          className={ui.className("today-384", "btn sm")}
                          data-v101go={"ISS-0044"}
                          type={"button"}
                          data-native-key="today-384"
                          onClick={(event) => ui.activate("today-384", event)}
                        >
                          {ui.text("today-385", "Review")}
                        </button>
                        <button
                          className={ui.className("today-386", "v4x")}
                          data-tddone={"invISS-0044"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-386"
                          onClick={(event) => ui.activate("today-386", event)}
                        >
                          {ui.text("today-387", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={ui.className("today-388", "v4in")} data-native-key="today-388">
                    <span className={ui.className("today-389", "v4ii a")} data-native-key="today-389">
                      <svg
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-390"
                      >
                        <path
                          d={"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"}
                          data-native-key="today-391"
                        ></path>
                      </svg>
                    </span>
                    <div className={ui.className("today-392", "v4it")} data-native-key="today-392">
                      <div data-native-key="today-393">
                        <b data-native-key="today-394">{ui.text("today-395", "Ravi Kumar")}</b>
                        {ui.text("today-396", " recorded goods received GRN-0033")}
                      </div>
                      <small data-native-key="today-397">
                        {ui.text("today-398", '10 × 3/8" Omega Enolgas ball valve M  · Dulapally')}
                      </small>
                      <div className={ui.className("today-399", "v4ia")} data-native-key="today-399">
                        <button
                          className={ui.className("today-400", "btn sm")}
                          data-v101go={"GRN-0033"}
                          type={"button"}
                          data-native-key="today-400"
                          onClick={(event) => ui.activate("today-400", event)}
                        >
                          {ui.text("today-401", "Review")}
                        </button>
                        <button
                          className={ui.className("today-402", "v4x")}
                          data-tddone={"invGRN-0033"}
                          title={"Mark as done"}
                          type={"button"}
                          data-native-key="today-402"
                          onClick={(event) => ui.activate("today-402", event)}
                        >
                          {ui.text("today-403", "Done")}
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
                <section
                  className={ui.className("today-404", "v4card")}
                  id={"td-tasks"}
                  data-native-key="today-404"
                >
                  <div className={ui.className("today-405", "v4ch")} data-native-key="today-405">
                    <h3 data-native-key="today-406" onClick={(event) => ui.fold("today-406", event)}>
                      {ui.text("today-407", "My tasks due · 0")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("today-408", "v4l")}
                      data-tdopen={"task-filters"}
                      data-native-key="today-408"
                      onClick={(event) => ui.activate("today-408", event)}
                    >
                      {ui.text("today-409", "All tasks →")}
                    </a>
                  </div>
                  <div className={ui.className("today-410", "v4empty")} data-native-key="today-410">
                    <svg
                      width={"18"}
                      height={"18"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="today-411"
                    >
                      <path d={"m5 13 4 4L19 7"} data-native-key="today-412"></path>
                    </svg>
                    <b data-native-key="today-413">{ui.text("today-414", "No tasks due.")}</b>
                    {ui.text("today-415", " ")}
                    <a
                      href={"#"}
                      className={ui.className("today-416", "v4l")}
                      data-tdopen={"task-filters"}
                      data-native-key="today-416"
                      onClick={(event) => ui.activate("today-416", event)}
                    >
                      {ui.text("today-417", "See all tasks")}
                    </a>
                  </div>
                  <div className={ui.className("today-418", "v4sub")} data-native-key="today-418">
                    {ui.text("today-419", "Team tasks overdue · 8")}
                  </div>
                  <div className={ui.className("today-420", "v4task")} data-native-key="today-420">
                    <span className={ui.className("today-421", "v4dot r")} data-native-key="today-421"></span>
                    <div className={ui.className("today-422", "v4tt")} data-native-key="today-422">
                      <a
                        href={"#"}
                        data-tdtask={"TSK-1902"}
                        data-native-key="today-423"
                        onClick={(event) => ui.activate("today-423", event)}
                      >
                        {ui.text("today-424", "Dwarka Tiffins, Lakdi-ka-pul – 19 kg cylinder trial")}
                      </a>
                      <small data-native-key="today-425">
                        {ui.text("today-426", "Sneha Verma · due 28 Nov · High")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-427", "btn sm")}
                      data-tdremind={"TSK-1902"}
                      type={"button"}
                      data-native-key="today-427"
                      onClick={(event) => ui.activate("today-427", event)}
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
                        data-native-key="today-428"
                      >
                        <path
                          d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                          data-native-key="today-429"
                        ></path>
                      </svg>
                      {ui.text("today-430", "Remind")}
                    </button>
                  </div>
                  <div className={ui.className("today-431", "v4task")} data-native-key="today-431">
                    <span className={ui.className("today-432", "v4dot r")} data-native-key="today-432"></span>
                    <div className={ui.className("today-433", "v4tt")} data-native-key="today-433">
                      <a
                        href={"#"}
                        data-tdtask={"TSK-1899"}
                        data-native-key="today-434"
                        onClick={(event) => ui.activate("today-434", event)}
                      >
                        {ui.text("today-435", "Sri Balaji Family Dhaba – first cylinder delivery")}
                      </a>
                      <small data-native-key="today-436">
                        {ui.text("today-437", "Akshay · due 01 Dec · Medium")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-438", "btn sm")}
                      data-tdremind={"TSK-1899"}
                      type={"button"}
                      data-native-key="today-438"
                      onClick={(event) => ui.activate("today-438", event)}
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
                        data-native-key="today-439"
                      >
                        <path
                          d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                          data-native-key="today-440"
                        ></path>
                      </svg>
                      {ui.text("today-441", "Remind")}
                    </button>
                  </div>
                  <div className={ui.className("today-442", "v4task")} data-native-key="today-442">
                    <span className={ui.className("today-443", "v4dot r")} data-native-key="today-443"></span>
                    <div className={ui.className("today-444", "v4tt")} data-native-key="today-444">
                      <a
                        href={"#"}
                        data-tdtask={"TSK-1851"}
                        data-native-key="today-445"
                        onClick={(event) => ui.activate("today-445", event)}
                      >
                        {ui.text("today-446", "Annapurna Rice Mills – burner trial report")}
                      </a>
                      <small data-native-key="today-447">
                        {ui.text("today-448", "Anil · due 02 Dec · Urgent")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-449", "btn sm")}
                      data-tdremind={"TSK-1851"}
                      type={"button"}
                      data-native-key="today-449"
                      onClick={(event) => ui.activate("today-449", event)}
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
                        data-native-key="today-450"
                      >
                        <path
                          d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                          data-native-key="today-451"
                        ></path>
                      </svg>
                      {ui.text("today-452", "Remind")}
                    </button>
                  </div>
                  <div className={ui.className("today-453", "v4task")} data-native-key="today-453">
                    <span className={ui.className("today-454", "v4dot r")} data-native-key="today-454"></span>
                    <div className={ui.className("today-455", "v4tt")} data-native-key="today-455">
                      <a
                        href={"#"}
                        data-tdtask={"TSK-1905"}
                        data-native-key="today-456"
                        onClick={(event) => ui.activate("today-456", event)}
                      >
                        {ui.text("today-457", "Follow up · Hyderabad Forgings")}
                      </a>
                      <small data-native-key="today-458">
                        {ui.text("today-459", "Akshay · due 29 Nov · Medium")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-460", "btn sm")}
                      data-tdremind={"TSK-1905"}
                      type={"button"}
                      data-native-key="today-460"
                      onClick={(event) => ui.activate("today-460", event)}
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
                        data-native-key="today-461"
                      >
                        <path
                          d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                          data-native-key="today-462"
                        ></path>
                      </svg>
                      {ui.text("today-463", "Remind")}
                    </button>
                  </div>
                  <div className={ui.className("today-464", "v4task")} data-native-key="today-464">
                    <span className={ui.className("today-465", "v4dot r")} data-native-key="today-465"></span>
                    <div className={ui.className("today-466", "v4tt")} data-native-key="today-466">
                      <a
                        href={"#"}
                        data-tdtask={"TSK-1906"}
                        data-native-key="today-467"
                        onClick={(event) => ui.activate("today-467", event)}
                      >
                        {ui.text("today-468", "Follow up · Bharat Polymers")}
                      </a>
                      <small data-native-key="today-469">
                        {ui.text("today-470", "Ravi Kumar · due 01 Dec · Medium")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-471", "btn sm")}
                      data-tdremind={"TSK-1906"}
                      type={"button"}
                      data-native-key="today-471"
                      onClick={(event) => ui.activate("today-471", event)}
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
                        data-native-key="today-472"
                      >
                        <path
                          d={"M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"}
                          data-native-key="today-473"
                        ></path>
                      </svg>
                      {ui.text("today-474", "Remind")}
                    </button>
                  </div>
                </section>
                <section
                  className={ui.className("today-475", "v4card")}
                  id={"td-follow"}
                  data-native-key="today-475"
                >
                  <div className={ui.className("today-476", "v4ch")} data-native-key="today-476">
                    <h3 data-native-key="today-477" onClick={(event) => ui.fold("today-477", event)}>
                      {ui.text("today-478", "Team follow-ups due · 11")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("today-479", "v4l")}
                      data-tdopen={"lead-followups"}
                      data-native-key="today-479"
                      onClick={(event) => ui.activate("today-479", event)}
                    >
                      {ui.text("today-480", "All follow-ups →")}
                    </a>
                  </div>
                  <div className={ui.className("today-481", "v4task")} data-native-key="today-481">
                    <span className={ui.className("today-482", "v4dot r")} data-native-key="today-482"></span>
                    <div className={ui.className("today-483", "v4tt")} data-native-key="today-483">
                      <a
                        href={"#"}
                        data-tdlead={"L-0398"}
                        data-native-key="today-484"
                        onClick={(event) => ui.activate("today-484", event)}
                      >
                        {ui.text("today-485", "KNR Constructions Ltd")}
                      </a>
                      <small data-native-key="today-486">
                        {ui.text("today-487", "Sneha Verma · Proposal Sent · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-488">
                          {ui.text("today-489", "follow-up overdue since 02 Dec")}
                        </span>
                        {ui.text("today-490", " · A. Sridhar Reddy ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-491", "btn sm")}
                      data-tdlead={"L-0398"}
                      type={"button"}
                      data-native-key="today-491"
                      onClick={(event) => ui.activate("today-491", event)}
                    >
                      {ui.text("today-492", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-493", "v4task")} data-native-key="today-493">
                    <span className={ui.className("today-494", "v4dot a")} data-native-key="today-494"></span>
                    <div className={ui.className("today-495", "v4tt")} data-native-key="today-495">
                      <a
                        href={"#"}
                        data-tdlead={"L-0421"}
                        data-native-key="today-496"
                        onClick={(event) => ui.activate("today-496", event)}
                      >
                        {ui.text("today-497", "SLMI Infra Projects Pvt Ltd")}
                      </a>
                      <small data-native-key="today-498">
                        {ui.text(
                          "today-499",
                          "Sneha Verma · Proposal Sent · follow-up due today · Venu Komuravelli ",
                        )}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-500", "btn sm")}
                      data-tdlead={"L-0421"}
                      type={"button"}
                      data-native-key="today-500"
                      onClick={(event) => ui.activate("today-500", event)}
                    >
                      {ui.text("today-501", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-502", "v4task")} data-native-key="today-502">
                    <span className={ui.className("today-503", "v4dot r")} data-native-key="today-503"></span>
                    <div className={ui.className("today-504", "v4tt")} data-native-key="today-504">
                      <a
                        href={"#"}
                        data-tdlead={"L-0512"}
                        data-native-key="today-505"
                        onClick={(event) => ui.activate("today-505", event)}
                      >
                        {ui.text("today-506", "Cuttack Agro Oils Ltd")}
                      </a>
                      <small data-native-key="today-507">
                        {ui.text("today-508", "Bijay Nayak · Proposal Sent · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-509">
                          {ui.text("today-510", "follow-up overdue since 01 Dec")}
                        </span>
                        {ui.text("today-511", " · P. Das ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-512", "btn sm")}
                      data-tdlead={"L-0512"}
                      type={"button"}
                      data-native-key="today-512"
                      onClick={(event) => ui.activate("today-512", event)}
                    >
                      {ui.text("today-513", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-514", "v4task")} data-native-key="today-514">
                    <span className={ui.className("today-515", "v4dot a")} data-native-key="today-515"></span>
                    <div className={ui.className("today-516", "v4tt")} data-native-key="today-516">
                      <a
                        href={"#"}
                        data-tdlead={"L-0519"}
                        data-native-key="today-517"
                        onClick={(event) => ui.activate("today-517", event)}
                      >
                        {ui.text("today-518", "Paradip Agro Chemicals Pvt Ltd")}
                      </a>
                      <small data-native-key="today-519">
                        {ui.text("today-520", "Bijay Nayak · Contacted · follow-up due today · A. Behera ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-521", "btn sm")}
                      data-tdlead={"L-0519"}
                      type={"button"}
                      data-native-key="today-521"
                      onClick={(event) => ui.activate("today-521", event)}
                    >
                      {ui.text("today-522", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-523", "v4task")} data-native-key="today-523">
                    <span className={ui.className("today-524", "v4dot r")} data-native-key="today-524"></span>
                    <div className={ui.className("today-525", "v4tt")} data-native-key="today-525">
                      <a
                        href={"#"}
                        data-tdlead={"L-0530"}
                        data-native-key="today-526"
                        onClick={(event) => ui.activate("today-526", event)}
                      >
                        {ui.text("today-527", "Nellore Aqua Feeds Ltd")}
                      </a>
                      <small data-native-key="today-528">
                        {ui.text("today-529", "Naveen Kumar S · New · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-530">
                          {ui.text("today-531", "follow-up overdue since 02 Dec")}
                        </span>
                        {ui.text("today-532", " · Contact to confirm")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-533", "btn sm")}
                      data-tdlead={"L-0530"}
                      type={"button"}
                      data-native-key="today-533"
                      onClick={(event) => ui.activate("today-533", event)}
                    >
                      {ui.text("today-534", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-535", "v4task")} data-native-key="today-535">
                    <span className={ui.className("today-536", "v4dot r")} data-native-key="today-536"></span>
                    <div className={ui.className("today-537", "v4tt")} data-native-key="today-537">
                      <a
                        href={"#"}
                        data-tdlead={"L-0176"}
                        data-native-key="today-538"
                        onClick={(event) => ui.activate("today-538", event)}
                      >
                        {ui.text("today-539", "Bharat Polymers")}
                      </a>
                      <small data-native-key="today-540">
                        {ui.text("today-541", "Ravi Kumar · Contacted · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-542">
                          {ui.text("today-543", "follow-up overdue since 01 Dec")}
                        </span>
                        {ui.text("today-544", " · Lakshmi ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-545", "btn sm")}
                      data-tdlead={"L-0176"}
                      type={"button"}
                      data-native-key="today-545"
                      onClick={(event) => ui.activate("today-545", event)}
                    >
                      {ui.text("today-546", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-547", "v4task")} data-native-key="today-547">
                    <span className={ui.className("today-548", "v4dot a")} data-native-key="today-548"></span>
                    <div className={ui.className("today-549", "v4tt")} data-native-key="today-549">
                      <a
                        href={"#"}
                        data-tdlead={"L-0198"}
                        data-native-key="today-550"
                        onClick={(event) => ui.activate("today-550", event)}
                      >
                        {ui.text("today-551", "Kakatiya Foods")}
                      </a>
                      <small data-native-key="today-552">
                        {ui.text("today-553", "Ravi Kumar · Proposal Sent · follow-up due today · Suresh ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-554", "btn sm")}
                      data-tdlead={"L-0198"}
                      type={"button"}
                      data-native-key="today-554"
                      onClick={(event) => ui.activate("today-554", event)}
                    >
                      {ui.text("today-555", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-556", "v4task")} data-native-key="today-556">
                    <span className={ui.className("today-557", "v4dot r")} data-native-key="today-557"></span>
                    <div className={ui.className("today-558", "v4tt")} data-native-key="today-558">
                      <a
                        href={"#"}
                        data-tdlead={"L-0203"}
                        data-native-key="today-559"
                        onClick={(event) => ui.activate("today-559", event)}
                      >
                        {ui.text("today-560", "Hyderabad Forgings")}
                      </a>
                      <small data-native-key="today-561">
                        {ui.text("today-562", "Akshay · Contacted · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-563">
                          {ui.text("today-564", "follow-up overdue since 29 Nov")}
                        </span>
                        {ui.text("today-565", " · Rakesh ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-566", "btn sm")}
                      data-tdlead={"L-0203"}
                      type={"button"}
                      data-native-key="today-566"
                      onClick={(event) => ui.activate("today-566", event)}
                    >
                      {ui.text("today-567", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-568", "v4task")} data-native-key="today-568">
                    <span className={ui.className("today-569", "v4dot r")} data-native-key="today-569"></span>
                    <div className={ui.className("today-570", "v4tt")} data-native-key="today-570">
                      <a
                        href={"#"}
                        data-tdlead={"L-0190"}
                        data-native-key="today-571"
                        onClick={(event) => ui.activate("today-571", event)}
                      >
                        {ui.text("today-572", "Annapurna Rice Mills")}
                      </a>
                      <small data-native-key="today-573">
                        {ui.text("today-574", "Anil · Proposal Sent · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-575">
                          {ui.text("today-576", "follow-up overdue since 02 Dec")}
                        </span>
                        {ui.text("today-577", " · Gopal ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-578", "btn sm")}
                      data-tdlead={"L-0190"}
                      type={"button"}
                      data-native-key="today-578"
                      onClick={(event) => ui.activate("today-578", event)}
                    >
                      {ui.text("today-579", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-580", "v4task")} data-native-key="today-580">
                    <span className={ui.className("today-581", "v4dot r")} data-native-key="today-581"></span>
                    <div className={ui.className("today-582", "v4tt")} data-native-key="today-582">
                      <a
                        href={"#"}
                        data-tdlead={"L-0458"}
                        data-native-key="today-583"
                        onClick={(event) => ui.activate("today-583", event)}
                      >
                        {ui.text("today-584", "Dwarka Tiffins")}
                      </a>
                      <small data-native-key="today-585">
                        {ui.text("today-586", "Sneha Verma · Negotiation · ")}
                        <span style={{ color: "var(--red)" }} data-native-key="today-587">
                          {ui.text("today-588", "follow-up overdue since 28 Nov")}
                        </span>
                        {ui.text("today-589", " · Ramesh ")}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-590", "btn sm")}
                      data-tdlead={"L-0458"}
                      type={"button"}
                      data-native-key="today-590"
                      onClick={(event) => ui.activate("today-590", event)}
                    >
                      {ui.text("today-591", "Log follow-up")}
                    </button>
                  </div>
                  <div className={ui.className("today-592", "v4task")} data-native-key="today-592">
                    <span className={ui.className("today-593", "v4dot a")} data-native-key="today-593"></span>
                    <div className={ui.className("today-594", "v4tt")} data-native-key="today-594">
                      <a
                        href={"#"}
                        data-tdlead={"L-0548"}
                        data-native-key="today-595"
                        onClick={(event) => ui.activate("today-595", event)}
                      >
                        {ui.text("today-596", "Godavari Rice Industries")}
                      </a>
                      <small data-native-key="today-597">
                        {ui.text(
                          "today-598",
                          "Naveen Kumar S · Contacted · follow-up due today · K. Subba Rao ",
                        )}
                      </small>
                    </div>
                    <button
                      className={ui.className("today-599", "btn sm")}
                      data-tdlead={"L-0548"}
                      type={"button"}
                      data-native-key="today-599"
                      onClick={(event) => ui.activate("today-599", event)}
                    >
                      {ui.text("today-600", "Log follow-up")}
                    </button>
                  </div>
                </section>
              </div>
              <div data-native-key="today-601">
                <section
                  className={ui.className("today-602", "v4card")}
                  id={"td-team"}
                  data-native-key="today-602"
                >
                  <div className={ui.className("today-603", "v4ch")} data-native-key="today-603">
                    <h3 data-native-key="today-604" onClick={(event) => ui.fold("today-604", event)}>
                      {ui.text("today-605", "Team today · 12")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("today-606", "v4l")}
                      data-tdpeople={"att"}
                      data-native-key="today-606"
                      onClick={(event) => ui.activate("today-606", event)}
                    >
                      {ui.text("today-607", "Attendance →")}
                    </a>
                  </div>
                  <div className={ui.className("today-608", "v4tg2")} data-native-key="today-608">
                    <div className={ui.className("today-609", "v4tgh")} data-native-key="today-609">
                      <span className={ui.className("today-610", "v4att a")} data-native-key="today-610">
                        {ui.text("today-611", "Late")}
                      </span>
                      <b data-native-key="today-612">{ui.text("today-613", "2")}</b>
                    </div>
                    <div className={ui.className("today-614", "v4avs")} data-native-key="today-614">
                      <a
                        href={"#"}
                        className={ui.className("today-615", "v4pp")}
                        data-tdp={"Dhiraj"}
                        title={"Dhiraj"}
                        data-native-key="today-615"
                        onClick={(event) => ui.activate("today-615", event)}
                      >
                        <span
                          className={ui.className("today-616", "avt")}
                          title={"Dhiraj"}
                          style={{ background: "#E0574F", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-616"
                        >
                          {ui.text("today-617", "D")}
                        </span>
                        <span data-native-key="today-618">
                          {ui.text("today-619", "Dhiraj")}
                          <small data-native-key="today-620">{ui.text("today-621", "09:52 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-622", "v4pp")}
                        data-tdp={"Ravi Kumar"}
                        title={"Ravi Kumar"}
                        data-native-key="today-622"
                        onClick={(event) => ui.activate("today-622", event)}
                      >
                        <span
                          className={ui.className("today-623", "avt")}
                          title={"Ravi Kumar"}
                          style={{ background: "#0F766E", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-623"
                        >
                          {ui.text("today-624", "RK")}
                        </span>
                        <span data-native-key="today-625">
                          {ui.text("today-626", "Ravi")}
                          <small data-native-key="today-627">{ui.text("today-628", "08:47 am")}</small>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className={ui.className("today-629", "v4tg2")} data-native-key="today-629">
                    <div className={ui.className("today-630", "v4tgh")} data-native-key="today-630">
                      <span className={ui.className("today-631", "v4att r")} data-native-key="today-631">
                        {ui.text("today-632", "Not checked in")}
                      </span>
                      <b data-native-key="today-633">{ui.text("today-634", "1")}</b>
                    </div>
                    <div className={ui.className("today-635", "v4avs")} data-native-key="today-635">
                      <a
                        href={"#"}
                        className={ui.className("today-636", "v4pp")}
                        data-tdp={"Amit Patil"}
                        title={"Amit Patil"}
                        data-native-key="today-636"
                        onClick={(event) => ui.activate("today-636", event)}
                      >
                        <span
                          className={ui.className("today-637", "avt")}
                          title={"Amit Patil"}
                          style={{ background: "#9D174D", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-637"
                        >
                          {ui.text("today-638", "AP")}
                        </span>
                        <span data-native-key="today-639">{ui.text("today-640", "Amit")}</span>
                      </a>
                    </div>
                  </div>
                  <div className={ui.className("today-641", "v4tg2")} data-native-key="today-641">
                    <div className={ui.className("today-642", "v4tgh")} data-native-key="today-642">
                      <span className={ui.className("today-643", "v4att b")} data-native-key="today-643">
                        {ui.text("today-644", "On leave")}
                      </span>
                      <b data-native-key="today-645">{ui.text("today-646", "1")}</b>
                    </div>
                    <div className={ui.className("today-647", "v4avs")} data-native-key="today-647">
                      <a
                        href={"#"}
                        className={ui.className("today-648", "v4pp")}
                        data-tdp={"Naveen Kumar S"}
                        title={"Naveen Kumar S"}
                        data-native-key="today-648"
                        onClick={(event) => ui.activate("today-648", event)}
                      >
                        <span
                          className={ui.className("today-649", "avt")}
                          title={"Naveen Kumar S"}
                          style={{ background: "#6B5BD6", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-649"
                        >
                          {ui.text("today-650", "NK")}
                        </span>
                        <span data-native-key="today-651">{ui.text("today-652", "Naveen")}</span>
                      </a>
                    </div>
                  </div>
                  <div className={ui.className("today-653", "v4tg2")} data-native-key="today-653">
                    <div className={ui.className("today-654", "v4tgh")} data-native-key="today-654">
                      <span className={ui.className("today-655", "v4att g")} data-native-key="today-655">
                        {ui.text("today-656", "In the field")}
                      </span>
                      <b data-native-key="today-657">{ui.text("today-658", "5")}</b>
                    </div>
                    <div className={ui.className("today-659", "v4avs")} data-native-key="today-659">
                      <a
                        href={"#"}
                        className={ui.className("today-660", "v4pp")}
                        data-tdp={"Sneha Verma"}
                        title={"Sneha Verma"}
                        data-native-key="today-660"
                        onClick={(event) => ui.activate("today-660", event)}
                      >
                        <span
                          className={ui.className("today-661", "avt")}
                          title={"Sneha Verma"}
                          style={{ background: "#3B82F6", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-661"
                        >
                          {ui.text("today-662", "SV")}
                        </span>
                        <span data-native-key="today-663">
                          {ui.text("today-664", "Sneha")}
                          <small data-native-key="today-665">{ui.text("today-666", "09:05 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-667", "v4pp")}
                        data-tdp={"Akshay"}
                        title={"Akshay"}
                        data-native-key="today-667"
                        onClick={(event) => ui.activate("today-667", event)}
                      >
                        <span
                          className={ui.className("today-668", "avt")}
                          title={"Akshay"}
                          style={{ background: "#A855F7", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-668"
                        >
                          {ui.text("today-669", "A")}
                        </span>
                        <span data-native-key="today-670">
                          {ui.text("today-671", "Akshay")}
                          <small data-native-key="today-672">{ui.text("today-673", "08:56 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-674", "v4pp")}
                        data-tdp={"Anil"}
                        title={"Anil"}
                        data-native-key="today-674"
                        onClick={(event) => ui.activate("today-674", event)}
                      >
                        <span
                          className={ui.className("today-675", "avt")}
                          title={"Anil"}
                          style={{ background: "#C2410C", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-675"
                        >
                          {ui.text("today-676", "A")}
                        </span>
                        <span data-native-key="today-677">
                          {ui.text("today-678", "Anil")}
                          <small data-native-key="today-679">{ui.text("today-680", "07:55 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-681", "v4pp")}
                        data-tdp={"Ravi Teja"}
                        title={"Ravi Teja"}
                        data-native-key="today-681"
                        onClick={(event) => ui.activate("today-681", event)}
                      >
                        <span
                          className={ui.className("today-682", "avt")}
                          title={"Ravi Teja"}
                          style={{ background: "#B45309", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-682"
                        >
                          {ui.text("today-683", "RT")}
                        </span>
                        <span data-native-key="today-684">
                          {ui.text("today-685", "Ravi")}
                          <small data-native-key="today-686">{ui.text("today-687", "09:22 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-688", "v4pp")}
                        data-tdp={"Bijay Nayak"}
                        title={"Bijay Nayak"}
                        data-native-key="today-688"
                        onClick={(event) => ui.activate("today-688", event)}
                      >
                        <span
                          className={ui.className("today-689", "avt")}
                          title={"Bijay Nayak"}
                          style={{ background: "#0E7490", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-689"
                        >
                          {ui.text("today-690", "BN")}
                        </span>
                        <span data-native-key="today-691">
                          {ui.text("today-692", "Bijay")}
                          <small data-native-key="today-693">{ui.text("today-694", "08:58 am")}</small>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className={ui.className("today-695", "v4tg2")} data-native-key="today-695">
                    <div className={ui.className("today-696", "v4tgh")} data-native-key="today-696">
                      <span className={ui.className("today-697", "v4att g")} data-native-key="today-697">
                        {ui.text("today-698", "In office")}
                      </span>
                      <b data-native-key="today-699">{ui.text("today-700", "3")}</b>
                    </div>
                    <div className={ui.className("today-701", "v4avs")} data-native-key="today-701">
                      <a
                        href={"#"}
                        className={ui.className("today-702", "v4pp")}
                        data-tdp={"Rajender Reddy"}
                        title={"Rajender Reddy"}
                        data-native-key="today-702"
                        onClick={(event) => ui.activate("today-702", event)}
                      >
                        <span
                          className={ui.className("today-703", "avt")}
                          title={"Rajender Reddy"}
                          style={{ background: "#F29D1B", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-703"
                        >
                          {ui.text("today-704", "RR")}
                        </span>
                        <span data-native-key="today-705">
                          {ui.text("today-706", "Rajender")}
                          <small data-native-key="today-707">{ui.text("today-708", "09:18 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-709", "v4pp")}
                        data-tdp={"Priya"}
                        title={"Priya"}
                        data-native-key="today-709"
                        onClick={(event) => ui.activate("today-709", event)}
                      >
                        <span
                          className={ui.className("today-710", "avt")}
                          title={"Priya"}
                          style={{ background: "#2F5D8A", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-710"
                        >
                          {ui.text("today-711", "P")}
                        </span>
                        <span data-native-key="today-712">
                          {ui.text("today-713", "Priya")}
                          <small data-native-key="today-714">{ui.text("today-715", "09:30 am")}</small>
                        </span>
                      </a>
                      <a
                        href={"#"}
                        className={ui.className("today-716", "v4pp")}
                        data-tdp={"Swapnil Rawal"}
                        title={"Swapnil Rawal"}
                        data-native-key="today-716"
                        onClick={(event) => ui.activate("today-716", event)}
                      >
                        <span
                          className={ui.className("today-717", "avt")}
                          title={"Swapnil Rawal"}
                          style={{ background: "#2563EB", width: "26px", height: "26px", fontSize: "10px" }}
                          data-native-key="today-717"
                        >
                          {ui.text("today-718", "SR")}
                        </span>
                        <span data-native-key="today-719">
                          {ui.text("today-720", "Swapnil")}
                          <small data-native-key="today-721">{ui.text("today-722", "08:52 am")}</small>
                        </span>
                      </a>
                    </div>
                  </div>
                </section>
                <section
                  className={ui.className("today-723", "v4card")}
                  id={"td-coming"}
                  data-native-key="today-723"
                >
                  <div className={ui.className("today-724", "v4ch")} data-native-key="today-724">
                    <h3 data-native-key="today-725" onClick={(event) => ui.fold("today-725", event)}>
                      {ui.text("today-726", "Coming up")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("today-727", "v4l")}
                      data-tdpeople={"cal"}
                      data-native-key="today-727"
                      onClick={(event) => ui.activate("today-727", event)}
                    >
                      {ui.text("today-728", "Office calendar →")}
                    </a>
                  </div>
                  <a
                    href={"#"}
                    className={ui.className("today-729", "v4wk")}
                    data-tdlv={"LV-0381"}
                    data-native-key="today-729"
                    onClick={(event) => ui.activate("today-729", event)}
                  >
                    <span className={ui.className("today-730", "v4wd")} data-native-key="today-730">
                      <b data-native-key="today-731">{ui.text("today-732", "5")}</b>
                      {ui.text("today-733", "Dec")}
                    </span>
                    <span data-native-key="today-734">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-735"
                      >
                        <rect
                          x={"4"}
                          y={"5"}
                          width={"16"}
                          height={"16"}
                          rx={"2"}
                          data-native-key="today-736"
                        ></rect>
                        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="today-737"></path>
                      </svg>
                      {ui.text("today-738", " Akshay · Casual Leave · 1 day")}
                    </span>
                  </a>
                  <a
                    href={"#"}
                    className={ui.className("today-739", "v4wk")}
                    data-tdann={"ANN-017"}
                    data-native-key="today-739"
                    onClick={(event) => ui.activate("today-739", event)}
                  >
                    <span className={ui.className("today-740", "v4wd")} data-native-key="today-740">
                      <b data-native-key="today-741">{ui.text("today-742", "5")}</b>
                      {ui.text("today-743", "Dec")}
                    </span>
                    <span data-native-key="today-744">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-745"
                      >
                        <path
                          d={
                            "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                          }
                          data-native-key="today-746"
                        ></path>
                      </svg>
                      {ui.text("today-747", " Announcement goes out · Year-end sales review on 20 Dec")}
                    </span>
                  </a>
                  <a
                    href={"#"}
                    className={ui.className("today-748", "v4wk")}
                    data-tdlv={"LV-0397"}
                    data-native-key="today-748"
                    onClick={(event) => ui.activate("today-748", event)}
                  >
                    <span className={ui.className("today-749", "v4wd")} data-native-key="today-749">
                      <b data-native-key="today-750">{ui.text("today-751", "10")}</b>
                      {ui.text("today-752", "Dec")}
                    </span>
                    <span data-native-key="today-753">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-754"
                      >
                        <rect
                          x={"4"}
                          y={"5"}
                          width={"16"}
                          height={"16"}
                          rx={"2"}
                          data-native-key="today-755"
                        ></rect>
                        <path d={"M4 10h16M9 3v4M15 3v4"} data-native-key="today-756"></path>
                      </svg>
                      {ui.text("today-757", " Akshay · Work From Home (pending) · 1 day")}
                    </span>
                  </a>
                  <a
                    href={"#"}
                    className={ui.className("today-758", "v4wk")}
                    data-tdcal={"2026-12-20"}
                    data-native-key="today-758"
                    onClick={(event) => ui.activate("today-758", event)}
                  >
                    <span className={ui.className("today-759", "v4wd")} data-native-key="today-759">
                      <b data-native-key="today-760">{ui.text("today-761", "20")}</b>
                      {ui.text("today-762", "Dec")}
                    </span>
                    <span data-native-key="today-763">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-764"
                      >
                        <circle cx={"9"} cy={"8"} r={"3.5"} data-native-key="today-765"></circle>
                        <path
                          d={"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"}
                          data-native-key="today-766"
                        ></path>
                      </svg>
                      {ui.text("today-767", " Year-end sales review · 11:00 am · LB Nagar")}
                    </span>
                  </a>
                  <a
                    href={"#"}
                    className={ui.className("today-768", "v4wk")}
                    data-tdcal={"2026-12-25"}
                    data-native-key="today-768"
                    onClick={(event) => ui.activate("today-768", event)}
                  >
                    <span className={ui.className("today-769", "v4wd")} data-native-key="today-769">
                      <b data-native-key="today-770">{ui.text("today-771", "25")}</b>
                      {ui.text("today-772", "Dec")}
                    </span>
                    <span data-native-key="today-773">
                      <svg
                        width={"12"}
                        height={"12"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        data-native-key="today-774"
                      >
                        <circle cx={"12"} cy={"12"} r={"4"} data-native-key="today-775"></circle>
                        <path
                          d={
                            "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                          }
                          data-native-key="today-776"
                        ></path>
                      </svg>
                      {ui.text("today-777", " Christmas · office closed")}
                    </span>
                  </a>
                </section>
                <section
                  className={ui.className("today-778", "v4card")}
                  id={"td-ann"}
                  data-native-key="today-778"
                >
                  <div className={ui.className("today-779", "v4ch")} data-native-key="today-779">
                    <h3 data-native-key="today-780" onClick={(event) => ui.fold("today-780", event)}>
                      {ui.text("today-781", "Announcements")}
                    </h3>
                    <a
                      href={"#"}
                      className={ui.className("today-782", "v4l")}
                      data-tdopen={"announcements"}
                      data-native-key="today-782"
                      onClick={(event) => ui.activate("today-782", event)}
                    >
                      {ui.text("today-783", "All →")}
                    </a>
                  </div>
                  <div className={ui.className("today-784", "note")} data-native-key="today-784">
                    {ui.text("today-785", "No announcements.")}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
  );
}
