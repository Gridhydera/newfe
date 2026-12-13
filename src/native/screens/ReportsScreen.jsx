// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function ReportsScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="reports">
      <section
        className={ui.className("reports-1", "mockup-section active")}
        id={"reports"}
        data-native-key="reports-1"
      >
        <div className={ui.className("reports-2", "app-shell")} data-native-key="reports-2">
          <aside className={ui.className("reports-3", "app-side")} data-native-key="reports-3">
            {ui.text("reports-4", "\n  ")}
            <a
              className={ui.className("reports-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="reports-5"
              onClick={(event) => ui.activate("reports-5", event)}
            >
              <span
                className={ui.className("reports-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="reports-6"
                onClick={(event) => ui.activate("reports-6", event)}
              ></span>
            </a>
            {ui.text("reports-7", "\n  ")}
            <nav className={ui.className("reports-8", "app-nav")} data-native-key="reports-8">
              {ui.text("reports-9", "\n    ")}
              <div className={ui.className("reports-10", "nav-group")} data-native-key="reports-10">
                <a
                  className={ui.className("reports-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="reports-11"
                  onClick={(event) => ui.activate("reports-11", event)}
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
                    data-native-key="reports-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="reports-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="reports-14"></path>
                  </svg>
                  {ui.text("reports-15", "Today ")}
                  <span
                    className={ui.className("reports-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-16"
                  >
                    {ui.text("reports-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="reports-18"
                  onClick={(event) => ui.activate("reports-18", event)}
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
                    data-native-key="reports-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="reports-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="reports-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="reports-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="reports-23"></rect>
                  </svg>
                  {ui.text("reports-24", "Dashboard ")}
                  <span
                    className={ui.className("reports-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-25"
                  >
                    {ui.text("reports-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="reports-27"
                  onClick={(event) => ui.activate("reports-27", event)}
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
                    data-native-key="reports-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="reports-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="reports-30"></path>
                  </svg>
                  {ui.text("reports-31", "Tasks")}
                  <span
                    className={ui.className("reports-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="reports-32"
                    onClick={(event) => ui.activate("reports-32", event)}
                  >
                    {ui.text("reports-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="reports-34"
                  onClick={(event) => ui.activate("reports-34", event)}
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
                    data-native-key="reports-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="reports-36"></path>
                  </svg>
                  {ui.text("reports-37", "Leads")}
                  <span
                    className={ui.className("reports-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="reports-38"
                    onClick={(event) => ui.activate("reports-38", event)}
                  >
                    {ui.text("reports-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="reports-40"
                  onClick={(event) => ui.activate("reports-40", event)}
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
                    data-native-key="reports-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="reports-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="reports-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="reports-44"></circle>
                  </svg>
                  {ui.text("reports-45", "Vendors")}
                  <span
                    className={ui.className("reports-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="reports-46"
                    onClick={(event) => ui.activate("reports-46", event)}
                  >
                    {ui.text("reports-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="reports-48"
                  onClick={(event) => ui.activate("reports-48", event)}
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
                    data-native-key="reports-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="reports-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="reports-51"></path>
                  </svg>
                  {ui.text("reports-52", "Inventory ")}
                  <span
                    className={ui.className("reports-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-53"
                  >
                    {ui.text("reports-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="reports-55"
                  onClick={(event) => ui.activate("reports-55", event)}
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
                    data-native-key="reports-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="reports-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="reports-58"></path>
                  </svg>
                  {ui.text("reports-59", "People ")}
                  <span
                    className={ui.className("reports-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-60"
                  >
                    {ui.text("reports-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="reports-62"
                  onClick={(event) => ui.activate("reports-62", event)}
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
                    data-native-key="reports-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="reports-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="reports-65"></path>
                  </svg>
                  {ui.text("reports-66", "Leave ")}
                  <span
                    className={ui.className("reports-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-67"
                  >
                    {ui.text("reports-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="reports-69"
                  onClick={(event) => ui.activate("reports-69", event)}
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
                    data-native-key="reports-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="reports-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="reports-72"
                    ></path>
                  </svg>
                  {ui.text("reports-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("reports-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="reports-74"
                  onClick={(event) => ui.activate("reports-74", event)}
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
                    data-native-key="reports-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="reports-76"
                    ></path>
                  </svg>
                  {ui.text("reports-77", "Announcements ")}
                  <span
                    className={ui.className("reports-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-78"
                  >
                    {ui.text("reports-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="reports-80"
                  onClick={(event) => ui.activate("reports-80", event)}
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
                    data-native-key="reports-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="reports-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="reports-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="reports-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="reports-85"></rect>
                  </svg>
                  {ui.text("reports-86", "Reports")}
                </a>
              </div>
              {ui.text("reports-87", "\n    ")}
              <div className={ui.className("reports-88", "nav-group")} data-native-key="reports-88">
                <h6 data-native-key="reports-89">{ui.text("reports-90", "Admin")}</h6>
                <a
                  className={ui.className("reports-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="reports-91"
                  onClick={(event) => ui.activate("reports-91", event)}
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
                    data-native-key="reports-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="reports-93"
                    ></path>
                  </svg>
                  {ui.text("reports-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("reports-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="reports-95"
                  onClick={(event) => ui.activate("reports-95", event)}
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
                    data-native-key="reports-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="reports-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="reports-98"
                    ></path>
                  </svg>
                  {ui.text("reports-99", "Masters")}
                  <span
                    className={ui.className("reports-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="reports-100"
                  >
                    {ui.text("reports-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="reports-102"
                  onClick={(event) => ui.activate("reports-102", event)}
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
                    data-native-key="reports-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="reports-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="reports-105"></path>
                  </svg>
                  {ui.text("reports-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("reports-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="reports-107"
                  onClick={(event) => ui.activate("reports-107", event)}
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
                    data-native-key="reports-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="reports-109"
                    ></path>
                  </svg>
                  {ui.text("reports-110", "Offices")}
                </a>
                <a
                  className={ui.className("reports-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="reports-111"
                  onClick={(event) => ui.activate("reports-111", event)}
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
                    data-native-key="reports-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="reports-113"></path>
                  </svg>
                  {ui.text("reports-114", "System activity ")}
                  <span
                    className={ui.className("reports-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-115"
                  >
                    {ui.text("reports-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="reports-117"
                  onClick={(event) => ui.activate("reports-117", event)}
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
                    data-native-key="reports-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="reports-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="reports-120"></path>
                  </svg>
                  {ui.text("reports-121", "Reporting timings ")}
                  <span
                    className={ui.className("reports-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-122"
                  >
                    {ui.text("reports-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("reports-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="reports-124"
                  onClick={(event) => ui.activate("reports-124", event)}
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
                    data-native-key="reports-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="reports-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="reports-127"
                    ></path>
                  </svg>
                  {ui.text("reports-128", "Settings")}
                </a>
                <a
                  className={ui.className("reports-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="reports-129"
                  onClick={(event) => ui.activate("reports-129", event)}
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
                    data-native-key="reports-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="reports-131"
                    ></path>
                  </svg>
                  {ui.text("reports-132", "Trash ")}
                  <span
                    className={ui.className("reports-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="reports-133"
                  >
                    {ui.text("reports-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("reports-135", "\n  ")}
            </nav>
            {ui.text("reports-136", "\n  ")}
            <div
              className={ui.className("reports-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="reports-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("reports-138", "avatar")} data-native-key="reports-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="reports-140">
                <div className={ui.className("reports-141", "ws-name")} data-native-key="reports-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("reports-143", "ws-meta")} data-native-key="reports-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("reports-145", "\n")}
          </aside>
          <div className={ui.className("reports-146", "app-main")} data-native-key="reports-146">
            <div className={ui.className("reports-147", "topbar")} data-native-key="reports-147">
              <div data-native-key="reports-148">
                <div className={ui.className("reports-149", "crumb")} data-native-key="reports-149">
                  <a
                    href={"#today"}
                    className={ui.className("reports-150", "v7cl")}
                    data-native-key="reports-150"
                    onClick={(event) => ui.activate("reports-150", event)}
                  >
                    {ui.text("reports-151", "Workspace")}
                  </a>
                  {ui.text("reports-152", " ")}
                  <i className={ui.className("reports-153", "v7cs")} data-native-key="reports-153">
                    {ui.text("reports-154", "›")}
                  </i>
                  {ui.text("reports-155", " ")}
                  <b data-native-key="reports-156">{ui.text("reports-157", "Reports")}</b>
                </div>
                <h1 data-native-key="reports-158">{ui.heading("reports-159", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("reports-160", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="reports-160"
              >
                {ui.text("reports-161", "Sample data")}
              </span>
              <div
                className={ui.className("reports-162", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="reports-162"
                onClick={(event) => ui.activate("reports-162", event)}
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
                  data-native-key="reports-163"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="reports-164"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="reports-165"></path>
                </svg>
                {ui.text("reports-166", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="reports-167">{ui.text("reports-168", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("reports-169", "\n")}
            <div className={ui.className("reports-170", "content rpt")} data-native-key="reports-170">
              {ui.text("reports-171", "\n  ")}
              <div className={ui.className("reports-172", "card v7lib")} data-native-key="reports-172">
                <div className={ui.className("reports-173", "v7libh")} data-native-key="reports-173">
                  <div data-native-key="reports-174">
                    <h3 data-native-key="reports-175" onClick={(event) => ui.fold("reports-175", event)}>
                      {ui.text("reports-176", "Report library ")}
                      <small data-native-key="reports-177">
                        <span className={ui.className("reports-178", "v12rn")} data-native-key="reports-178">
                          {ui.text("reports-179", "16")}
                        </span>
                        {ui.text(
                          "reports-180",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("reports-181", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="reports-181"
                    >
                      {ui.text(
                        "reports-182",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("reports-183", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="reports-183"
                    value={ui.value("reports-183", "")}
                    onChange={(event) => ui.change("reports-183", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("reports-184", "v7libg")} data-native-key="reports-184">
                  <div
                    className={ui.className("reports-185", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="reports-185"
                    onClick={(event) => ui.activate("reports-185", event)}
                  >
                    <div className={ui.className("reports-186", "n")} data-native-key="reports-186">
                      {ui.text("reports-187", "01")}
                    </div>
                    <div className={ui.className("reports-188", "b")} data-native-key="reports-188">
                      <b data-native-key="reports-189">{ui.text("reports-190", "Lead pipeline")}</b>
                      <small data-native-key="reports-191">
                        {ui.text(
                          "reports-192",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span className={ui.className("reports-193", "rv-open")} data-native-key="reports-193">
                        {ui.text("reports-194", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-195", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="reports-195"
                    onClick={(event) => ui.activate("reports-195", event)}
                  >
                    <div className={ui.className("reports-196", "n")} data-native-key="reports-196">
                      {ui.text("reports-197", "02")}
                    </div>
                    <div className={ui.className("reports-198", "b")} data-native-key="reports-198">
                      <b data-native-key="reports-199">{ui.text("reports-200", "Lead follow-ups")}</b>
                      <small data-native-key="reports-201">
                        {ui.text(
                          "reports-202",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span className={ui.className("reports-203", "rv-open")} data-native-key="reports-203">
                        {ui.text("reports-204", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-205", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="reports-205"
                    onClick={(event) => ui.activate("reports-205", event)}
                  >
                    <div className={ui.className("reports-206", "n")} data-native-key="reports-206">
                      {ui.text("reports-207", "03")}
                    </div>
                    <div className={ui.className("reports-208", "b")} data-native-key="reports-208">
                      <b data-native-key="reports-209">{ui.text("reports-210", "Tasks")}</b>
                      <small data-native-key="reports-211">
                        {ui.text(
                          "reports-212",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span className={ui.className("reports-213", "rv-open")} data-native-key="reports-213">
                        {ui.text("reports-214", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-215", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="reports-215"
                    onClick={(event) => ui.activate("reports-215", event)}
                  >
                    <div className={ui.className("reports-216", "n")} data-native-key="reports-216">
                      {ui.text("reports-217", "04")}
                    </div>
                    <div className={ui.className("reports-218", "b")} data-native-key="reports-218">
                      <b data-native-key="reports-219">{ui.text("reports-220", "Team performance")}</b>
                      <small data-native-key="reports-221">
                        {ui.text(
                          "reports-222",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span className={ui.className("reports-223", "rv-open")} data-native-key="reports-223">
                        {ui.text("reports-224", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-225", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="reports-225"
                    onClick={(event) => ui.activate("reports-225", event)}
                  >
                    <div className={ui.className("reports-226", "n")} data-native-key="reports-226">
                      {ui.text("reports-227", "05")}
                    </div>
                    <div className={ui.className("reports-228", "b")} data-native-key="reports-228">
                      <b data-native-key="reports-229">{ui.text("reports-230", "Field day report")}</b>
                      <small data-native-key="reports-231">
                        {ui.text(
                          "reports-232",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span className={ui.className("reports-233", "rv-open")} data-native-key="reports-233">
                        {ui.text("reports-234", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-235", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="reports-235"
                    onClick={(event) => ui.activate("reports-235", event)}
                  >
                    <div className={ui.className("reports-236", "n")} data-native-key="reports-236">
                      {ui.text("reports-237", "06")}
                    </div>
                    <div className={ui.className("reports-238", "b")} data-native-key="reports-238">
                      <b data-native-key="reports-239">{ui.text("reports-240", "Site check-ins")}</b>
                      <small data-native-key="reports-241">
                        {ui.text(
                          "reports-242",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span className={ui.className("reports-243", "rv-open")} data-native-key="reports-243">
                        {ui.text("reports-244", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-245", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="reports-245"
                    onClick={(event) => ui.activate("reports-245", event)}
                  >
                    <div className={ui.className("reports-246", "n")} data-native-key="reports-246">
                      {ui.text("reports-247", "07")}
                    </div>
                    <div className={ui.className("reports-248", "b")} data-native-key="reports-248">
                      <b data-native-key="reports-249">{ui.text("reports-250", "Attendance")}</b>
                      <small data-native-key="reports-251">
                        {ui.text(
                          "reports-252",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span className={ui.className("reports-253", "rv-open")} data-native-key="reports-253">
                        {ui.text("reports-254", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-255", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="reports-255"
                    onClick={(event) => ui.activate("reports-255", event)}
                  >
                    <div className={ui.className("reports-256", "n")} data-native-key="reports-256">
                      {ui.text("reports-257", "08")}
                    </div>
                    <div className={ui.className("reports-258", "b")} data-native-key="reports-258">
                      <b data-native-key="reports-259">{ui.text("reports-260", "Leave & comp-off")}</b>
                      <small data-native-key="reports-261">
                        {ui.text(
                          "reports-262",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span className={ui.className("reports-263", "rv-open")} data-native-key="reports-263">
                        {ui.text("reports-264", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-265", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="reports-265"
                    onClick={(event) => ui.activate("reports-265", event)}
                  >
                    <div className={ui.className("reports-266", "n")} data-native-key="reports-266">
                      {ui.text("reports-267", "09")}
                    </div>
                    <div className={ui.className("reports-268", "b")} data-native-key="reports-268">
                      <b data-native-key="reports-269">{ui.text("reports-270", "Vendor price comparison")}</b>
                      <small data-native-key="reports-271">
                        {ui.text(
                          "reports-272",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span className={ui.className("reports-273", "rv-open")} data-native-key="reports-273">
                        {ui.text("reports-274", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-275", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="reports-275"
                    onClick={(event) => ui.activate("reports-275", event)}
                  >
                    <div className={ui.className("reports-276", "n")} data-native-key="reports-276">
                      {ui.text("reports-277", "10")}
                    </div>
                    <div className={ui.className("reports-278", "b")} data-native-key="reports-278">
                      <b data-native-key="reports-279">{ui.text("reports-280", "Purchase orders")}</b>
                      <small data-native-key="reports-281">
                        {ui.text(
                          "reports-282",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span className={ui.className("reports-283", "rv-open")} data-native-key="reports-283">
                        {ui.text("reports-284", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-285", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="reports-285"
                    onClick={(event) => ui.activate("reports-285", event)}
                  >
                    <div className={ui.className("reports-286", "n")} data-native-key="reports-286">
                      {ui.text("reports-287", "11")}
                    </div>
                    <div className={ui.className("reports-288", "b")} data-native-key="reports-288">
                      <b data-native-key="reports-289">{ui.text("reports-290", "Proposals")}</b>
                      <small data-native-key="reports-291">
                        {ui.text(
                          "reports-292",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span className={ui.className("reports-293", "rv-open")} data-native-key="reports-293">
                        {ui.text("reports-294", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-295", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="reports-295"
                    onClick={(event) => ui.activate("reports-295", event)}
                  >
                    <div className={ui.className("reports-296", "n")} data-native-key="reports-296">
                      {ui.text("reports-297", "12")}
                    </div>
                    <div className={ui.className("reports-298", "b")} data-native-key="reports-298">
                      <b data-native-key="reports-299">{ui.text("reports-300", "System activity")}</b>
                      <small data-native-key="reports-301">
                        {ui.text(
                          "reports-302",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span className={ui.className("reports-303", "rv-open")} data-native-key="reports-303">
                        {ui.text("reports-304", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-305", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="reports-305"
                    onClick={(event) => ui.activate("reports-305", event)}
                  >
                    <div className={ui.className("reports-306", "n")} data-native-key="reports-306">
                      {ui.text("reports-307", "13")}
                    </div>
                    <div className={ui.className("reports-308", "b")} data-native-key="reports-308">
                      <b data-native-key="reports-309">{ui.text("reports-310", "Price basis history")}</b>
                      <small data-native-key="reports-311">
                        {ui.text(
                          "reports-312",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span className={ui.className("reports-313", "rv-open")} data-native-key="reports-313">
                        {ui.text("reports-314", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-315", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="reports-315"
                    onClick={(event) => ui.activate("reports-315", event)}
                  >
                    <div className={ui.className("reports-316", "n")} data-native-key="reports-316">
                      {ui.text("reports-317", "14")}
                    </div>
                    <div className={ui.className("reports-318", "b")} data-native-key="reports-318">
                      <b data-native-key="reports-319">{ui.text("reports-320", "Retail Business refills")}</b>
                      <small data-native-key="reports-321">
                        {ui.text(
                          "reports-322",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span className={ui.className("reports-323", "rv-open")} data-native-key="reports-323">
                        {ui.text("reports-324", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-325", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="reports-325"
                    onClick={(event) => ui.activate("reports-325", event)}
                  >
                    <div className={ui.className("reports-326", "n")} data-native-key="reports-326">
                      {ui.text("reports-327", "15")}
                    </div>
                    <div className={ui.className("reports-328", "b")} data-native-key="reports-328">
                      <b data-native-key="reports-329">{ui.text("reports-330", "Retail Business leads")}</b>
                      <small data-native-key="reports-331">
                        {ui.text(
                          "reports-332",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span className={ui.className("reports-333", "rv-open")} data-native-key="reports-333">
                        {ui.text("reports-334", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-335", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="reports-335"
                    onClick={(event) => ui.activate("reports-335", event)}
                  >
                    <div className={ui.className("reports-336", "n")} data-native-key="reports-336">
                      {ui.text("reports-337", "16")}
                    </div>
                    <div className={ui.className("reports-338", "b")} data-native-key="reports-338">
                      <b data-native-key="reports-339">{ui.text("reports-340", "SAAS / TEaaS pipeline")}</b>
                      <small data-native-key="reports-341">
                        {ui.text(
                          "reports-342",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span className={ui.className("reports-343", "rv-open")} data-native-key="reports-343">
                        {ui.text("reports-344", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-345", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="reports-345"
                    onClick={(event) => ui.activate("reports-345", event)}
                  >
                    <div className={ui.className("reports-346", "n")} data-native-key="reports-346">
                      {ui.text("reports-347", "17")}
                    </div>
                    <div className={ui.className("reports-348", "b")} data-native-key="reports-348">
                      <b data-native-key="reports-349">
                        {ui.text("reports-350", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="reports-351">
                        {ui.text(
                          "reports-352",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span className={ui.className("reports-353", "rv-open")} data-native-key="reports-353">
                        {ui.text("reports-354", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={ui.className("reports-355", "rc-filters")} data-native-key="reports-355">
                {ui.text("reports-356", "\n    ")}
                <label data-native-key="reports-357">
                  {ui.text("reports-358", "Date range")}
                  <select
                    className={ui.className("reports-359", "select")}
                    id={"rptRange"}
                    data-native-key="reports-359"
                    value={ui.value("reports-359", "6")}
                    onChange={(event) => ui.change("reports-359", event.target.value, event)}
                  >
                    <option data-native-key="reports-360">{ui.text("reports-361", "Today")}</option>
                    <option data-native-key="reports-362">{ui.text("reports-363", "Yesterday")}</option>
                    <option data-native-key="reports-364">{ui.text("reports-365", "Last week")}</option>
                    <option data-native-key="reports-366">{ui.text("reports-367", "Last 3 months")}</option>
                    <option data-native-key="reports-368">{ui.text("reports-369", "Last 6 months")}</option>
                    <option data-native-key="reports-370">{ui.text("reports-371", "Last 12 months")}</option>
                    <option data-native-key="reports-372">{ui.text("reports-373", "Custom dates…")}</option>
                  </select>
                </label>
                <span
                  className={ui.className("reports-374", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="reports-374"
                >
                  <label data-native-key="reports-375">
                    {ui.text("reports-376", "From")}
                    <input
                      type={"date"}
                      className={ui.className("reports-377", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="reports-377"
                      value={ui.value("reports-377", "2026-11-01")}
                      onChange={(event) => ui.change("reports-377", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="reports-378">
                    {ui.text("reports-379", "To")}
                    <input
                      type={"date"}
                      className={ui.className("reports-380", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="reports-380"
                      value={ui.value("reports-380", "2026-12-03")}
                      onChange={(event) => ui.change("reports-380", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("reports-381", "btn")}
                    id={"rptApply"}
                    data-native-key="reports-381"
                    onClick={(event) => ui.activate("reports-381", event)}
                  >
                    {ui.text("reports-382", "Apply")}
                  </button>
                </span>
                {ui.text("reports-383", "\n    ")}
                <label data-native-key="reports-384">
                  {ui.text("reports-385", "State")}
                  <select
                    className={ui.className("reports-386", "select")}
                    id={"rptState"}
                    data-native-key="reports-386"
                    value={ui.value("reports-386", "all")}
                    onChange={(event) => ui.change("reports-386", event.target.value, event)}
                  >
                    <option data-native-key="reports-387">{ui.text("reports-388", "All states")}</option>
                    <option data-native-key="reports-389">{ui.text("reports-390", "Telangana")}</option>
                    <option data-native-key="reports-391">{ui.text("reports-392", "Andhra Pradesh")}</option>
                    <option data-native-key="reports-393">{ui.text("reports-394", "Karnataka")}</option>
                    <option data-native-key="reports-395">{ui.text("reports-396", "Odisha")}</option>
                    <option data-native-key="reports-397">{ui.text("reports-398", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("reports-399", "\n    ")}
                <label data-native-key="reports-400">
                  {ui.text("reports-401", "Sales engineer")}
                  <select
                    className={ui.className("reports-402", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="reports-402"
                    value={ui.value("reports-402", "all")}
                    onChange={(event) => ui.change("reports-402", event.target.value, event)}
                  >
                    <option data-native-key="reports-403">{ui.text("reports-404", "All engineers")}</option>
                    <option data-native-key="reports-405">
                      {ui.text("reports-406", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="reports-407">
                      {ui.text("reports-408", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="reports-409">
                      {ui.text("reports-410", "Anil · Telangana")}
                    </option>
                    <option data-native-key="reports-411">
                      {ui.text("reports-412", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="reports-413">
                      {ui.text("reports-414", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="reports-415">
                      {ui.text("reports-416", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="reports-417">
                      {ui.text("reports-418", "Priya · Telangana")}
                    </option>
                    <option data-native-key="reports-419">
                      {ui.text("reports-420", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="reports-421">
                      {ui.text("reports-422", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="reports-423">
                      {ui.text("reports-424", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("reports-425", "\n    ")}
                <span
                  className={ui.className("reports-426", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="reports-426"
                >
                  {ui.text("reports-427", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="reports-428"></span>
                {ui.text("reports-429", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("reports-430", "btn")}
                  data-export={"xlsx"}
                  data-native-key="reports-430"
                  onClick={(event) => ui.activate("reports-430", event)}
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
                    data-native-key="reports-431"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="reports-432"></path>
                  </svg>
                  {ui.text("reports-433", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("reports-434", "btn")}
                  data-export={"pdf"}
                  data-native-key="reports-434"
                  onClick={(event) => ui.activate("reports-434", event)}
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
                    data-native-key="reports-435"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="reports-436"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="reports-437"></path>
                  </svg>
                  {ui.text("reports-438", " Download PDF")}
                </button>
                <span className={ui.className("reports-439", "mk")} data-native-key="reports-439">
                  {ui.text("reports-440", "1")}
                </span>
                {ui.text("reports-441", "\n  ")}
              </div>
              {ui.text("reports-442", "\n  ")}
              <div
                className={ui.className("reports-443", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-native-key="reports-443"
              ></div>
              {ui.text("reports-444", "\n  ")}
              <div
                className={ui.className("reports-445", "rc-kpis")}
                id={"rkRow"}
                data-native-key="reports-445"
              >
                <div className={ui.className("reports-446", "rk")} data-native-key="reports-446">
                  <div className={ui.className("reports-447", "l")} data-native-key="reports-447">
                    {ui.text("reports-448", "Leads created")}
                  </div>
                  <div className={ui.className("reports-449", "v")} data-native-key="reports-449">
                    {ui.text("reports-450", "53")}
                  </div>
                  <div className={ui.className("reports-451", "s")} data-native-key="reports-451">
                    <span className={ui.className("reports-452", "dl")} data-native-key="reports-452">
                      {ui.text("reports-453", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-454", "kpi-sp")}
                    data-native-key="reports-454"
                  >
                    <polyline
                      points={
                        "2,17.727272727272727 18,6.81818181818182 34,6.81818181818182 50,6.81818181818182 66,5 82,10.454545454545453"
                      }
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-455"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-456"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("reports-457", "rk")} data-native-key="reports-457">
                  <div className={ui.className("reports-458", "l")} data-native-key="reports-458">
                    {ui.text("reports-459", "Proposals sent")}
                  </div>
                  <div className={ui.className("reports-460", "v")} data-native-key="reports-460">
                    {ui.text("reports-461", "26")}
                  </div>
                  <div className={ui.className("reports-462", "s")} data-native-key="reports-462">
                    <span className={ui.className("reports-463", "dl")} data-native-key="reports-463">
                      {ui.text("reports-464", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-465", "kpi-sp")}
                    data-native-key="reports-465"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-466"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-467"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("reports-468", "rk")} data-native-key="reports-468">
                  <div className={ui.className("reports-469", "l")} data-native-key="reports-469">
                    {ui.text("reports-470", "Won")}
                  </div>
                  <div className={ui.className("reports-471", "v")} data-native-key="reports-471">
                    {ui.text("reports-472", "11")}
                  </div>
                  <div className={ui.className("reports-473", "s")} data-native-key="reports-473">
                    <span className={ui.className("reports-474", "dl")} data-native-key="reports-474">
                      {ui.text("reports-475", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-476", "kpi-sp")}
                    data-native-key="reports-476"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-477"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-478"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("reports-479", "rk")} data-native-key="reports-479">
                  <div className={ui.className("reports-480", "l")} data-native-key="reports-480">
                    {ui.text("reports-481", "Win rate")}
                  </div>
                  <div className={ui.className("reports-482", "v")} data-native-key="reports-482">
                    {ui.text("reports-483", "42 %")}
                  </div>
                  <div className={ui.className("reports-484", "s")} data-native-key="reports-484">
                    <span className={ui.className("reports-485", "dl")} data-native-key="reports-485">
                      {ui.text("reports-486", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-487", "kpi-sp")}
                    data-native-key="reports-487"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-488"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-489"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("reports-490", "rk")} data-native-key="reports-490">
                  <div className={ui.className("reports-491", "l")} data-native-key="reports-491">
                    {ui.text("reports-492", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("reports-493", "v")} data-native-key="reports-493">
                    {ui.text("reports-494", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("reports-495", "s")} data-native-key="reports-495">
                    <span className={ui.className("reports-496", "dl")} data-native-key="reports-496">
                      {ui.text("reports-497", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-498", "kpi-sp")}
                    data-native-key="reports-498"
                  >
                    <polyline
                      points={
                        "2,24.38576619794221 18,20.453879376960806 34,8.708200195167024 50,23.956163299784468 66,8.890067069833304 82,5"
                      }
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-499"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-500"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("reports-501", "rk")} data-native-key="reports-501">
                  <div className={ui.className("reports-502", "l")} data-native-key="reports-502">
                    {ui.text("reports-503", "Visits")}
                  </div>
                  <div className={ui.className("reports-504", "v")} data-native-key="reports-504">
                    {ui.text("reports-505", "2,846")}
                  </div>
                  <div className={ui.className("reports-506", "s")} data-native-key="reports-506">
                    <span className={ui.className("reports-507", "dl")} data-native-key="reports-507">
                      {ui.text("reports-508", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-509", "kpi-sp")}
                    data-native-key="reports-509"
                  >
                    <polyline
                      points={
                        "2,5.969696969696969 18,5 34,5.686868686868685 50,5.969696969696969 66,5.848484848484851 82,6.535353535353536"
                      }
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-510"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-511"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("reports-512", "rk")} data-native-key="reports-512">
                  <div className={ui.className("reports-513", "l")} data-native-key="reports-513">
                    {ui.text("reports-514", "Days to proposal")}
                  </div>
                  <div className={ui.className("reports-515", "v")} data-native-key="reports-515">
                    {ui.text("reports-516", "46.8 d")}
                  </div>
                  <div className={ui.className("reports-517", "s")} data-native-key="reports-517">
                    <span className={ui.className("reports-518", "dl")} data-native-key="reports-518">
                      {ui.text("reports-519", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("reports-520", "kpi-sp")}
                    data-native-key="reports-520"
                  >
                    <polyline
                      points={
                        "2,25 18,24.719386630919498 34,17.17417077612199 50,12.225291973898504 66,5 82,12.406355594284813"
                      }
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="reports-521"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="reports-522"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("reports-523", "\n\n  ")}
              <div className={ui.className("reports-524", "rc-sec v11box")} data-native-key="reports-524">
                <h3
                  className={ui.className("reports-525", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="reports-525"
                  onClick={(event) => ui.fold("reports-525", event)}
                >
                  {ui.text("reports-526", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("reports-527", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="reports-527"
                    onClick={(event) => ui.activate("reports-527", event)}
                  ></button>
                </h3>
                <span data-native-key="reports-528">
                  {ui.text("reports-529", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("reports-530", "\n  ")}
              <div className={ui.className("reports-531", "rc-grid")} data-native-key="reports-531">
                {ui.text("reports-532", "\n    ")}
                <div
                  className={ui.className("reports-533", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="reports-533"
                  onClick={(event) => ui.activate("reports-533", event)}
                >
                  {ui.text("reports-534", "\n  ")}
                  <div
                    className={ui.className("reports-535", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-535"
                    onClick={(event) => ui.fold("reports-535", event)}
                  >
                    <div data-native-key="reports-536">
                      <h4 data-native-key="reports-537" onClick={(event) => ui.fold("reports-537", event)}>
                        {ui.text("reports-538", "Leads created and won, by month")}
                        <span className={ui.className("reports-539", "mk")} data-native-key="reports-539">
                          {ui.text("reports-540", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-541", "sub")} data-native-key="reports-541">
                        {ui.text(
                          "reports-542",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-543", "\n    ")}
                    <div className={ui.className("reports-544", "rc-tools")} data-native-key="reports-544">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-545", "on")}
                        data-native-key="reports-545"
                        onClick={(event) => ui.activate("reports-545", event)}
                      >
                        {ui.text("reports-546", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-547"
                        onClick={(event) => ui.activate("reports-547", event)}
                      >
                        {ui.text("reports-548", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-549"
                        onClick={(event) => ui.activate("reports-549", event)}
                      >
                        {ui.text("reports-550", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-551", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-551"
                      onClick={(event) => ui.activate("reports-551", event)}
                    ></button>
                  </div>
                  {ui.text("reports-552", "\n  ")}
                  <div className={ui.className("reports-553", "rc-plot")} data-native-key="reports-553">
                    <div className={ui.className("reports-554", "rc-legend")} data-native-key="reports-554">
                      <span data-native-key="reports-555">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="reports-556"
                        ></i>
                        {ui.text("reports-557", "Leads created")}
                      </span>
                      <span data-native-key="reports-558">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="reports-559"
                        ></i>
                        {ui.text("reports-560", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-561"
                      onClick={(event) => ui.activate("reports-561", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-563"
                      >
                        {ui.text("reports-564", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-566"
                      >
                        {ui.text("reports-567", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-569"
                      >
                        {ui.text("reports-570", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-572"
                      >
                        {ui.text("reports-573", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-574"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-575"
                      >
                        {ui.text("reports-576", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-577"
                      >
                        {ui.text("reports-578", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-579"
                      >
                        {ui.text("reports-580", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-581"
                      >
                        {ui.text("reports-582", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-583"
                      >
                        {ui.text("reports-584", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-585"
                      >
                        {ui.text("reports-586", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-587"
                      >
                        {ui.text("reports-588", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="reports-589"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="reports-590"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="reports-591"
                      >
                        {ui.text("reports-592", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="reports-593"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="reports-594"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="reports-595"
                      >
                        {ui.text("reports-596", "0")}
                      </text>
                      <line
                        className={ui.className("reports-597", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="reports-597"
                      ></line>
                      <g className={ui.className("reports-598", "xd")} data-native-key="reports-598"></g>
                      <rect
                        className={ui.className("reports-599", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="reports-599"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-600", "rc-table")}
                    hidden={true}
                    data-native-key="reports-600"
                  >
                    <table data-native-key="reports-601">
                      <thead data-native-key="reports-602">
                        <tr
                          data-native-key="reports-603"
                          onClick={(event) => ui.activate("reports-603", event)}
                        >
                          <th
                            className={ui.className("reports-604", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="reports-604"
                            onClick={(event) => ui.activate("reports-604", event)}
                          >
                            {ui.text("reports-605", "Month")}
                          </th>
                          <th
                            className={ui.className("reports-606", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="reports-606"
                            onClick={(event) => ui.activate("reports-606", event)}
                          >
                            {ui.text("reports-607", "Leads created")}
                          </th>
                          <th
                            className={ui.className("reports-608", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="reports-608"
                            onClick={(event) => ui.activate("reports-608", event)}
                          >
                            {ui.text("reports-609", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-610">
                        {ui.rows(
                          "reports-610",
                          <>
                            {ui.visible("reports-611") && (
                              <tr
                                data-native-key="reports-611"
                                onClick={(event) => ui.activate("reports-611", event)}
                              >
                                <td data-native-key="reports-612">{ui.text("reports-613", "Jun 26")}</td>
                                <td data-native-key="reports-614">{ui.text("reports-615", "4")}</td>
                                <td data-native-key="reports-616">{ui.text("reports-617", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-618") && (
                              <tr
                                data-native-key="reports-618"
                                onClick={(event) => ui.activate("reports-618", event)}
                              >
                                <td data-native-key="reports-619">{ui.text("reports-620", "Jul 26")}</td>
                                <td data-native-key="reports-621">{ui.text("reports-622", "10")}</td>
                                <td data-native-key="reports-623">{ui.text("reports-624", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-625") && (
                              <tr
                                data-native-key="reports-625"
                                onClick={(event) => ui.activate("reports-625", event)}
                              >
                                <td data-native-key="reports-626">{ui.text("reports-627", "Aug 26")}</td>
                                <td data-native-key="reports-628">{ui.text("reports-629", "10")}</td>
                                <td data-native-key="reports-630">{ui.text("reports-631", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-632") && (
                              <tr
                                data-native-key="reports-632"
                                onClick={(event) => ui.activate("reports-632", event)}
                              >
                                <td data-native-key="reports-633">{ui.text("reports-634", "Sep 26")}</td>
                                <td data-native-key="reports-635">{ui.text("reports-636", "10")}</td>
                                <td data-native-key="reports-637">{ui.text("reports-638", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-639") && (
                              <tr
                                data-native-key="reports-639"
                                onClick={(event) => ui.activate("reports-639", event)}
                              >
                                <td data-native-key="reports-640">{ui.text("reports-641", "Oct 26")}</td>
                                <td data-native-key="reports-642">{ui.text("reports-643", "11")}</td>
                                <td data-native-key="reports-644">{ui.text("reports-645", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-646") && (
                              <tr
                                data-native-key="reports-646"
                                onClick={(event) => ui.activate("reports-646", event)}
                              >
                                <td data-native-key="reports-647">{ui.text("reports-648", "Nov 26")}</td>
                                <td data-native-key="reports-649">{ui.text("reports-650", "8")}</td>
                                <td data-native-key="reports-651">{ui.text("reports-652", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-653", "\n    ")}
                <div
                  className={ui.className("reports-654", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="reports-654"
                  onClick={(event) => ui.activate("reports-654", event)}
                >
                  {ui.text("reports-655", "\n  ")}
                  <div
                    className={ui.className("reports-656", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-656"
                    onClick={(event) => ui.fold("reports-656", event)}
                  >
                    <div data-native-key="reports-657">
                      <h4 data-native-key="reports-658" onClick={(event) => ui.fold("reports-658", event)}>
                        {ui.text("reports-659", "Pipeline funnel")}
                        <span className={ui.className("reports-660", "mk")} data-native-key="reports-660">
                          {ui.text("reports-661", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-662", "sub")} data-native-key="reports-662">
                        {ui.text(
                          "reports-663",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-664", "\n    ")}
                    <div className={ui.className("reports-665", "rc-tools")} data-native-key="reports-665">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-666", "on")}
                        data-native-key="reports-666"
                        onClick={(event) => ui.activate("reports-666", event)}
                      >
                        {ui.text("reports-667", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-668"
                        onClick={(event) => ui.activate("reports-668", event)}
                      >
                        {ui.text("reports-669", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-670"
                        onClick={(event) => ui.activate("reports-670", event)}
                      >
                        {ui.text("reports-671", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-672", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-672"
                      onClick={(event) => ui.activate("reports-672", event)}
                    ></button>
                  </div>
                  {ui.text("reports-673", "\n  ")}
                  <div className={ui.className("reports-674", "rc-plot")} data-native-key="reports-674">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-675"
                      onClick={(event) => ui.activate("reports-675", event)}
                    >
                      <g
                        className={ui.className("reports-676", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="reports-676"
                        onClick={(event) => ui.activate("reports-676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-678"
                        >
                          {ui.text("reports-679", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="reports-680"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-681"
                        >
                          {ui.text("reports-682", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-683", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="reports-683"
                        onClick={(event) => ui.activate("reports-683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-685"
                        >
                          {ui.text("reports-686", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="reports-687"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-688"
                        >
                          {ui.text("reports-689", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-690"
                        >
                          {ui.text("reports-691", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-692", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="reports-692"
                        onClick={(event) => ui.activate("reports-692", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-693"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-694"
                        >
                          {ui.text("reports-695", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="reports-696"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-697"
                        >
                          {ui.text("reports-698", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-699"
                        >
                          {ui.text("reports-700", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-701", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="reports-701"
                        onClick={(event) => ui.activate("reports-701", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-702"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-703"
                        >
                          {ui.text("reports-704", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="reports-705"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-706"
                        >
                          {ui.text("reports-707", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-708"
                        >
                          {ui.text("reports-709", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-710", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="reports-710"
                        onClick={(event) => ui.activate("reports-710", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-711"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-712"
                        >
                          {ui.text("reports-713", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="reports-714"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-715"
                        >
                          {ui.text("reports-716", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-717"
                        >
                          {ui.text("reports-718", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-719", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-719"
                        onClick={(event) => ui.activate("reports-719", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-720"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-721"
                        >
                          {ui.text("reports-722", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="reports-723"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-724"
                        >
                          {ui.text("reports-725", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-726"
                        >
                          {ui.text("reports-727", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-728", "rc-table")}
                    hidden={true}
                    data-native-key="reports-728"
                  >
                    <table data-native-key="reports-729">
                      <thead data-native-key="reports-730">
                        <tr
                          data-native-key="reports-731"
                          onClick={(event) => ui.activate("reports-731", event)}
                        >
                          <th
                            className={ui.className("reports-732", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="reports-732"
                            onClick={(event) => ui.activate("reports-732", event)}
                          >
                            {ui.text("reports-733", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("reports-734", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="reports-734"
                            onClick={(event) => ui.activate("reports-734", event)}
                          >
                            {ui.text("reports-735", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-736">
                        {ui.rows(
                          "reports-736",
                          <>
                            {ui.visible("reports-737") && (
                              <tr
                                data-native-key="reports-737"
                                onClick={(event) => ui.activate("reports-737", event)}
                              >
                                <td data-native-key="reports-738">{ui.text("reports-739", "New")}</td>
                                <td data-native-key="reports-740">{ui.text("reports-741", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-742") && (
                              <tr
                                data-native-key="reports-742"
                                onClick={(event) => ui.activate("reports-742", event)}
                              >
                                <td data-native-key="reports-743">{ui.text("reports-744", "Contacted")}</td>
                                <td data-native-key="reports-745">{ui.text("reports-746", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-747") && (
                              <tr
                                data-native-key="reports-747"
                                onClick={(event) => ui.activate("reports-747", event)}
                              >
                                <td data-native-key="reports-748">{ui.text("reports-749", "Qualified")}</td>
                                <td data-native-key="reports-750">{ui.text("reports-751", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-752") && (
                              <tr
                                data-native-key="reports-752"
                                onClick={(event) => ui.activate("reports-752", event)}
                              >
                                <td data-native-key="reports-753">{ui.text("reports-754", "Site survey")}</td>
                                <td data-native-key="reports-755">{ui.text("reports-756", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-757") && (
                              <tr
                                data-native-key="reports-757"
                                onClick={(event) => ui.activate("reports-757", event)}
                              >
                                <td data-native-key="reports-758">
                                  {ui.text("reports-759", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="reports-760">{ui.text("reports-761", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-762") && (
                              <tr
                                data-native-key="reports-762"
                                onClick={(event) => ui.activate("reports-762", event)}
                              >
                                <td data-native-key="reports-763">{ui.text("reports-764", "Won")}</td>
                                <td data-native-key="reports-765">{ui.text("reports-766", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-767", "\n  ")}
              </div>
              {ui.text("reports-768", "\n\n  ")}
              <div className={ui.className("reports-769", "rc-sec v11box")} data-native-key="reports-769">
                <h3
                  className={ui.className("reports-770", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="reports-770"
                  onClick={(event) => ui.fold("reports-770", event)}
                >
                  {ui.text("reports-771", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("reports-772", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="reports-772"
                    onClick={(event) => ui.activate("reports-772", event)}
                  ></button>
                </h3>
                <span data-native-key="reports-773">
                  {ui.text("reports-774", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("reports-775", "\n  ")}
              <div className={ui.className("reports-776", "rc-grid")} data-native-key="reports-776">
                {ui.text("reports-777", "\n    ")}
                <div
                  className={ui.className("reports-778", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="reports-778"
                  onClick={(event) => ui.activate("reports-778", event)}
                >
                  {ui.text("reports-779", "\n  ")}
                  <div
                    className={ui.className("reports-780", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-780"
                    onClick={(event) => ui.fold("reports-780", event)}
                  >
                    <div data-native-key="reports-781">
                      <h4 data-native-key="reports-782" onClick={(event) => ui.fold("reports-782", event)}>
                        {ui.text("reports-783", "Leads by current fuel")}
                        <span className={ui.className("reports-784", "mk")} data-native-key="reports-784">
                          {ui.text("reports-785", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-786", "sub")} data-native-key="reports-786">
                        {ui.text("reports-787", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("reports-788", "\n    ")}
                    <div className={ui.className("reports-789", "rc-tools")} data-native-key="reports-789">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-790", "on")}
                        data-native-key="reports-790"
                        onClick={(event) => ui.activate("reports-790", event)}
                      >
                        {ui.text("reports-791", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-792"
                        onClick={(event) => ui.activate("reports-792", event)}
                      >
                        {ui.text("reports-793", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-794"
                        onClick={(event) => ui.activate("reports-794", event)}
                      >
                        {ui.text("reports-795", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-796", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-796"
                      onClick={(event) => ui.activate("reports-796", event)}
                    ></button>
                  </div>
                  {ui.text("reports-797", "\n  ")}
                  <div className={ui.className("reports-798", "rc-plot")} data-native-key="reports-798">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-799"
                      onClick={(event) => ui.activate("reports-799", event)}
                    >
                      <g
                        className={ui.className("reports-800", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-800"
                        onClick={(event) => ui.activate("reports-800", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-801"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-802"
                        >
                          {ui.text("reports-803", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-804"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-805"
                        >
                          {ui.text("reports-806", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-807", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-807"
                        onClick={(event) => ui.activate("reports-807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-809"
                        >
                          {ui.text("reports-810", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-811"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-812"
                        >
                          {ui.text("reports-813", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-814", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-814"
                        onClick={(event) => ui.activate("reports-814", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-815"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-816"
                        >
                          {ui.text("reports-817", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-818"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-819"
                        >
                          {ui.text("reports-820", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-821", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-821"
                        onClick={(event) => ui.activate("reports-821", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-822"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-823"
                        >
                          {ui.text("reports-824", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-825"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-826"
                        >
                          {ui.text("reports-827", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-828", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-828"
                        onClick={(event) => ui.activate("reports-828", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-829"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-830"
                        >
                          {ui.text("reports-831", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-832"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-833"
                        >
                          {ui.text("reports-834", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-835", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-835"
                        onClick={(event) => ui.activate("reports-835", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-836"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-837"
                        >
                          {ui.text("reports-838", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-839"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-840"
                        >
                          {ui.text("reports-841", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-842", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-842"
                        onClick={(event) => ui.activate("reports-842", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-843"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-844"
                        >
                          {ui.text("reports-845", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-846"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-847"
                        >
                          {ui.text("reports-848", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-849", "rc-table")}
                    hidden={true}
                    data-native-key="reports-849"
                  >
                    <table data-native-key="reports-850">
                      <thead data-native-key="reports-851">
                        <tr
                          data-native-key="reports-852"
                          onClick={(event) => ui.activate("reports-852", event)}
                        >
                          <th
                            className={ui.className("reports-853", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="reports-853"
                            onClick={(event) => ui.activate("reports-853", event)}
                          >
                            {ui.text("reports-854", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("reports-855", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="reports-855"
                            onClick={(event) => ui.activate("reports-855", event)}
                          >
                            {ui.text("reports-856", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-857">
                        {ui.rows(
                          "reports-857",
                          <>
                            {ui.visible("reports-858") && (
                              <tr
                                data-native-key="reports-858"
                                onClick={(event) => ui.activate("reports-858", event)}
                              >
                                <td data-native-key="reports-859">
                                  {ui.text("reports-860", "Already on LPG")}
                                </td>
                                <td data-native-key="reports-861">{ui.text("reports-862", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-863") && (
                              <tr
                                data-native-key="reports-863"
                                onClick={(event) => ui.activate("reports-863", event)}
                              >
                                <td data-native-key="reports-864">{ui.text("reports-865", "LDO")}</td>
                                <td data-native-key="reports-866">{ui.text("reports-867", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-868") && (
                              <tr
                                data-native-key="reports-868"
                                onClick={(event) => ui.activate("reports-868", event)}
                              >
                                <td data-native-key="reports-869">{ui.text("reports-870", "Furnace oil")}</td>
                                <td data-native-key="reports-871">{ui.text("reports-872", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-873") && (
                              <tr
                                data-native-key="reports-873"
                                onClick={(event) => ui.activate("reports-873", event)}
                              >
                                <td data-native-key="reports-874">
                                  {ui.text("reports-875", "LPG cylinders")}
                                </td>
                                <td data-native-key="reports-876">{ui.text("reports-877", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-878") && (
                              <tr
                                data-native-key="reports-878"
                                onClick={(event) => ui.activate("reports-878", event)}
                              >
                                <td data-native-key="reports-879">
                                  {ui.text("reports-880", "HSD / diesel")}
                                </td>
                                <td data-native-key="reports-881">{ui.text("reports-882", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-883") && (
                              <tr
                                data-native-key="reports-883"
                                onClick={(event) => ui.activate("reports-883", event)}
                              >
                                <td data-native-key="reports-884">{ui.text("reports-885", "Coal")}</td>
                                <td data-native-key="reports-886">{ui.text("reports-887", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-888") && (
                              <tr
                                data-native-key="reports-888"
                                onClick={(event) => ui.activate("reports-888", event)}
                              >
                                <td data-native-key="reports-889">{ui.text("reports-890", "To confirm")}</td>
                                <td data-native-key="reports-891">{ui.text("reports-892", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-893", "\n    ")}
                <div
                  className={ui.className("reports-894", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="reports-894"
                  onClick={(event) => ui.activate("reports-894", event)}
                >
                  {ui.text("reports-895", "\n  ")}
                  <div
                    className={ui.className("reports-896", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-896"
                    onClick={(event) => ui.fold("reports-896", event)}
                  >
                    <div data-native-key="reports-897">
                      <h4 data-native-key="reports-898" onClick={(event) => ui.fold("reports-898", event)}>
                        {ui.text("reports-899", "Leads by plant type")}
                        <span className={ui.className("reports-900", "mk")} data-native-key="reports-900">
                          {ui.text("reports-901", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-902", "sub")} data-native-key="reports-902">
                        {ui.text("reports-903", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("reports-904", "\n    ")}
                    <div className={ui.className("reports-905", "rc-tools")} data-native-key="reports-905">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-906", "on")}
                        data-native-key="reports-906"
                        onClick={(event) => ui.activate("reports-906", event)}
                      >
                        {ui.text("reports-907", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-908"
                        onClick={(event) => ui.activate("reports-908", event)}
                      >
                        {ui.text("reports-909", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-910"
                        onClick={(event) => ui.activate("reports-910", event)}
                      >
                        {ui.text("reports-911", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-912", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-912"
                      onClick={(event) => ui.activate("reports-912", event)}
                    ></button>
                  </div>
                  {ui.text("reports-913", "\n  ")}
                  <div className={ui.className("reports-914", "rc-plot")} data-native-key="reports-914">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-915"
                      onClick={(event) => ui.activate("reports-915", event)}
                    >
                      <g
                        className={ui.className("reports-916", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-916"
                        onClick={(event) => ui.activate("reports-916", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-917"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-918"
                        >
                          {ui.text("reports-919", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-920"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-921"
                        >
                          {ui.text("reports-922", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-923", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-923"
                        onClick={(event) => ui.activate("reports-923", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-924"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-925"
                        >
                          {ui.text("reports-926", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-927"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-928"
                        >
                          {ui.text("reports-929", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-930", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-930"
                        onClick={(event) => ui.activate("reports-930", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-931"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-932"
                        >
                          {ui.text("reports-933", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-934"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-935"
                        >
                          {ui.text("reports-936", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-937", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-937"
                        onClick={(event) => ui.activate("reports-937", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-938"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-939"
                        >
                          {ui.text("reports-940", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-941"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-942"
                        >
                          {ui.text("reports-943", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-944", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-944"
                        onClick={(event) => ui.activate("reports-944", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-945"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-946"
                        >
                          {ui.text("reports-947", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-948"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-949"
                        >
                          {ui.text("reports-950", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-951", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-951"
                        onClick={(event) => ui.activate("reports-951", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-952"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-953"
                        >
                          {ui.text("reports-954", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-955"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-956"
                        >
                          {ui.text("reports-957", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-958", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-958"
                        onClick={(event) => ui.activate("reports-958", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-959"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-960"
                        >
                          {ui.text("reports-961", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-962"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-963"
                        >
                          {ui.text("reports-964", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-965", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-965"
                        onClick={(event) => ui.activate("reports-965", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-966"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-967"
                        >
                          {ui.text("reports-968", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-969"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-970"
                        >
                          {ui.text("reports-971", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-972", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-972"
                        onClick={(event) => ui.activate("reports-972", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-973"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-974"
                        >
                          {ui.text("reports-975", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-976"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-977"
                        >
                          {ui.text("reports-978", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-979", "rc-table")}
                    hidden={true}
                    data-native-key="reports-979"
                  >
                    <table data-native-key="reports-980">
                      <thead data-native-key="reports-981">
                        <tr
                          data-native-key="reports-982"
                          onClick={(event) => ui.activate("reports-982", event)}
                        >
                          <th
                            className={ui.className("reports-983", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="reports-983"
                            onClick={(event) => ui.activate("reports-983", event)}
                          >
                            {ui.text("reports-984", "Plant type")}
                          </th>
                          <th
                            className={ui.className("reports-985", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="reports-985"
                            onClick={(event) => ui.activate("reports-985", event)}
                          >
                            {ui.text("reports-986", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-987">
                        {ui.rows(
                          "reports-987",
                          <>
                            {ui.visible("reports-988") && (
                              <tr
                                data-native-key="reports-988"
                                onClick={(event) => ui.activate("reports-988", event)}
                              >
                                <td data-native-key="reports-989">
                                  {ui.text("reports-990", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="reports-991">{ui.text("reports-992", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-993") && (
                              <tr
                                data-native-key="reports-993"
                                onClick={(event) => ui.activate("reports-993", event)}
                              >
                                <td data-native-key="reports-994">
                                  {ui.text("reports-995", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="reports-996">{ui.text("reports-997", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-998") && (
                              <tr
                                data-native-key="reports-998"
                                onClick={(event) => ui.activate("reports-998", event)}
                              >
                                <td data-native-key="reports-999">
                                  {ui.text("reports-1000", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="reports-1001">{ui.text("reports-1002", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1003") && (
                              <tr
                                data-native-key="reports-1003"
                                onClick={(event) => ui.activate("reports-1003", event)}
                              >
                                <td data-native-key="reports-1004">
                                  {ui.text("reports-1005", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="reports-1006">{ui.text("reports-1007", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1008") && (
                              <tr
                                data-native-key="reports-1008"
                                onClick={(event) => ui.activate("reports-1008", event)}
                              >
                                <td data-native-key="reports-1009">
                                  {ui.text("reports-1010", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="reports-1011">{ui.text("reports-1012", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1013") && (
                              <tr
                                data-native-key="reports-1013"
                                onClick={(event) => ui.activate("reports-1013", event)}
                              >
                                <td data-native-key="reports-1014">
                                  {ui.text("reports-1015", "Food processing")}
                                </td>
                                <td data-native-key="reports-1016">{ui.text("reports-1017", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1018") && (
                              <tr
                                data-native-key="reports-1018"
                                onClick={(event) => ui.activate("reports-1018", event)}
                              >
                                <td data-native-key="reports-1019">
                                  {ui.text("reports-1020", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="reports-1021">{ui.text("reports-1022", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1023") && (
                              <tr
                                data-native-key="reports-1023"
                                onClick={(event) => ui.activate("reports-1023", event)}
                              >
                                <td data-native-key="reports-1024">
                                  {ui.text("reports-1025", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="reports-1026">{ui.text("reports-1027", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1028") && (
                              <tr
                                data-native-key="reports-1028"
                                onClick={(event) => ui.activate("reports-1028", event)}
                              >
                                <td data-native-key="reports-1029">
                                  {ui.text("reports-1030", "Other plant types")}
                                </td>
                                <td data-native-key="reports-1031">{ui.text("reports-1032", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1033", "\n  ")}
              </div>
              {ui.text("reports-1034", "\n  ")}
              <div className={ui.className("reports-1035", "rc-grid one")} data-native-key="reports-1035">
                {ui.text("reports-1036", "\n    ")}
                <div
                  className={ui.className("reports-1037", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="reports-1037"
                  onClick={(event) => ui.activate("reports-1037", event)}
                >
                  {ui.text("reports-1038", "\n  ")}
                  <div
                    className={ui.className("reports-1039", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1039"
                    onClick={(event) => ui.fold("reports-1039", event)}
                  >
                    <div data-native-key="reports-1040">
                      <h4 data-native-key="reports-1041" onClick={(event) => ui.fold("reports-1041", event)}>
                        {ui.text("reports-1042", "Leads by source")}
                        <span className={ui.className("reports-1043", "mk")} data-native-key="reports-1043">
                          {ui.text("reports-1044", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1045", "sub")} data-native-key="reports-1045">
                        {ui.text("reports-1046", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("reports-1047", "\n    ")}
                    <div className={ui.className("reports-1048", "rc-tools")} data-native-key="reports-1048">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1049", "on")}
                        data-native-key="reports-1049"
                        onClick={(event) => ui.activate("reports-1049", event)}
                      >
                        {ui.text("reports-1050", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1051"
                        onClick={(event) => ui.activate("reports-1051", event)}
                      >
                        {ui.text("reports-1052", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1053"
                        onClick={(event) => ui.activate("reports-1053", event)}
                      >
                        {ui.text("reports-1054", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1055", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1055"
                      onClick={(event) => ui.activate("reports-1055", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1056", "\n  ")}
                  <div className={ui.className("reports-1057", "rc-plot")} data-native-key="reports-1057">
                    <div className={ui.className("reports-1058", "rc-legend")} data-native-key="reports-1058">
                      <span data-native-key="reports-1059">
                        <i style={{ background: "#2a78d6" }} data-native-key="reports-1060"></i>
                        {ui.text("reports-1061", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="reports-1062">
                        <i style={{ background: "#eb6834" }} data-native-key="reports-1063"></i>
                        {ui.text("reports-1064", "Referral · 19")}
                      </span>
                      <span data-native-key="reports-1065">
                        <i style={{ background: "#1baf7a" }} data-native-key="reports-1066"></i>
                        {ui.text("reports-1067", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="reports-1068">
                        <i style={{ background: "#eda100" }} data-native-key="reports-1069"></i>
                        {ui.text("reports-1070", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="reports-1071">
                        <i style={{ background: "#8a847c" }} data-native-key="reports-1072"></i>
                        {ui.text("reports-1073", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1074"
                      onClick={(event) => ui.activate("reports-1074", event)}
                    >
                      <g
                        className={ui.className("reports-1075", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="reports-1075"
                        onClick={(event) => ui.activate("reports-1075", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="reports-1076"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="reports-1077"
                        >
                          {ui.text("reports-1078", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1079", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="reports-1079"
                        onClick={(event) => ui.activate("reports-1079", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="reports-1080"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="reports-1081"
                        >
                          {ui.text("reports-1082", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1083", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="reports-1083"
                        onClick={(event) => ui.activate("reports-1083", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="reports-1084"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="reports-1085"
                        >
                          {ui.text("reports-1086", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1087", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="reports-1087"
                        onClick={(event) => ui.activate("reports-1087", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="reports-1088"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="reports-1089"
                        >
                          {ui.text("reports-1090", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1091", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="reports-1091"
                        onClick={(event) => ui.activate("reports-1091", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="reports-1092"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="reports-1093"
                        >
                          {ui.text("reports-1094", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="reports-1095"
                      >
                        {ui.text("reports-1096", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1097"
                      >
                        {ui.text("reports-1098", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-1099", "rc-table")}
                    hidden={true}
                    data-native-key="reports-1099"
                  >
                    <table data-native-key="reports-1100">
                      <thead data-native-key="reports-1101">
                        <tr
                          data-native-key="reports-1102"
                          onClick={(event) => ui.activate("reports-1102", event)}
                        >
                          <th
                            className={ui.className("reports-1103", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="reports-1103"
                            onClick={(event) => ui.activate("reports-1103", event)}
                          >
                            {ui.text("reports-1104", "Lead source")}
                          </th>
                          <th
                            className={ui.className("reports-1105", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="reports-1105"
                            onClick={(event) => ui.activate("reports-1105", event)}
                          >
                            {ui.text("reports-1106", "Leads")}
                          </th>
                          <th
                            className={ui.className("reports-1107", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="reports-1107"
                            onClick={(event) => ui.activate("reports-1107", event)}
                          >
                            {ui.text("reports-1108", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-1109">
                        {ui.rows(
                          "reports-1109",
                          <>
                            {ui.visible("reports-1110") && (
                              <tr
                                data-native-key="reports-1110"
                                onClick={(event) => ui.activate("reports-1110", event)}
                              >
                                <td data-native-key="reports-1111">
                                  {ui.text("reports-1112", "Tender / award list")}
                                </td>
                                <td data-native-key="reports-1113">{ui.text("reports-1114", "12")}</td>
                                <td data-native-key="reports-1115">{ui.text("reports-1116", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1117") && (
                              <tr
                                data-native-key="reports-1117"
                                onClick={(event) => ui.activate("reports-1117", event)}
                              >
                                <td data-native-key="reports-1118">{ui.text("reports-1119", "Referral")}</td>
                                <td data-native-key="reports-1120">{ui.text("reports-1121", "19")}</td>
                                <td data-native-key="reports-1122">{ui.text("reports-1123", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1124") && (
                              <tr
                                data-native-key="reports-1124"
                                onClick={(event) => ui.activate("reports-1124", event)}
                              >
                                <td data-native-key="reports-1125">
                                  {ui.text("reports-1126", "Cold outreach")}
                                </td>
                                <td data-native-key="reports-1127">{ui.text("reports-1128", "13")}</td>
                                <td data-native-key="reports-1129">{ui.text("reports-1130", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1131") && (
                              <tr
                                data-native-key="reports-1131"
                                onClick={(event) => ui.activate("reports-1131", event)}
                              >
                                <td data-native-key="reports-1132">
                                  {ui.text("reports-1133", "Website / inbound")}
                                </td>
                                <td data-native-key="reports-1134">{ui.text("reports-1135", "6")}</td>
                                <td data-native-key="reports-1136">{ui.text("reports-1137", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1138") && (
                              <tr
                                data-native-key="reports-1138"
                                onClick={(event) => ui.activate("reports-1138", event)}
                              >
                                <td data-native-key="reports-1139">{ui.text("reports-1140", "Other")}</td>
                                <td data-native-key="reports-1141">{ui.text("reports-1142", "3")}</td>
                                <td data-native-key="reports-1143">{ui.text("reports-1144", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1145", "\n  ")}
              </div>
              {ui.text("reports-1146", "\n\n  ")}
              <div className={ui.className("reports-1147", "rc-sec v11box")} data-native-key="reports-1147">
                <h3
                  className={ui.className("reports-1148", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="reports-1148"
                  onClick={(event) => ui.fold("reports-1148", event)}
                >
                  {ui.text("reports-1149", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("reports-1150", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="reports-1150"
                    onClick={(event) => ui.activate("reports-1150", event)}
                  ></button>
                </h3>
                <span data-native-key="reports-1151">
                  {ui.text("reports-1152", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("reports-1153", "\n  ")}
              <div className={ui.className("reports-1154", "rc-grid")} data-native-key="reports-1154">
                {ui.text("reports-1155", "\n    ")}
                <div
                  className={ui.className("reports-1156", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="reports-1156"
                  onClick={(event) => ui.activate("reports-1156", event)}
                >
                  {ui.text("reports-1157", "\n  ")}
                  <div
                    className={ui.className("reports-1158", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1158"
                    onClick={(event) => ui.fold("reports-1158", event)}
                  >
                    <div data-native-key="reports-1159">
                      <h4 data-native-key="reports-1160" onClick={(event) => ui.fold("reports-1160", event)}>
                        {ui.text("reports-1161", "Customer saving by stage")}
                        <span className={ui.className("reports-1162", "mk")} data-native-key="reports-1162">
                          {ui.text("reports-1163", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1164", "sub")} data-native-key="reports-1164">
                        {ui.text(
                          "reports-1165",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-1166", "\n    ")}
                    <div className={ui.className("reports-1167", "rc-tools")} data-native-key="reports-1167">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1168", "on")}
                        data-native-key="reports-1168"
                        onClick={(event) => ui.activate("reports-1168", event)}
                      >
                        {ui.text("reports-1169", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1170"
                        onClick={(event) => ui.activate("reports-1170", event)}
                      >
                        {ui.text("reports-1171", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1172"
                        onClick={(event) => ui.activate("reports-1172", event)}
                      >
                        {ui.text("reports-1173", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1174", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1174"
                      onClick={(event) => ui.activate("reports-1174", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1175", "\n  ")}
                  <div className={ui.className("reports-1176", "rc-plot")} data-native-key="reports-1176">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1177"
                      onClick={(event) => ui.activate("reports-1177", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1179"
                      >
                        {ui.text("reports-1180", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1182"
                      >
                        {ui.text("reports-1183", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1185"
                      >
                        {ui.text("reports-1186", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1188"
                      >
                        {ui.text("reports-1189", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1190"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1191"
                      >
                        {ui.text("reports-1192", "50")}
                      </text>
                      <g
                        className={ui.className("reports-1193", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="reports-1193"
                        onClick={(event) => ui.activate("reports-1193", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1194"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="reports-1195"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1196"
                      >
                        {ui.text("reports-1197", "New")}
                      </text>
                      <g
                        className={ui.className("reports-1198", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="reports-1198"
                        onClick={(event) => ui.activate("reports-1198", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1199"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="reports-1200"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1201"
                      >
                        {ui.text("reports-1202", "Contacted")}
                      </text>
                      <g
                        className={ui.className("reports-1203", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="reports-1203"
                        onClick={(event) => ui.activate("reports-1203", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1204"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="reports-1205"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1206"
                      >
                        {ui.text("reports-1207", "Qualified")}
                      </text>
                      <g
                        className={ui.className("reports-1208", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="reports-1208"
                        onClick={(event) => ui.activate("reports-1208", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1209"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="reports-1210"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1211"
                      >
                        {ui.text("reports-1212", "Site survey")}
                      </text>
                      <g
                        className={ui.className("reports-1213", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="reports-1213"
                        onClick={(event) => ui.activate("reports-1213", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1214"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="reports-1215"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="reports-1216"
                      >
                        {ui.text("reports-1217", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1218"
                      >
                        {ui.text("reports-1219", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("reports-1220", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-1220"
                        onClick={(event) => ui.activate("reports-1220", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1221"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="reports-1222"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="reports-1223"
                      >
                        {ui.text("reports-1224", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1225"
                      >
                        {ui.text("reports-1226", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-1227", "rc-table")}
                    hidden={true}
                    data-native-key="reports-1227"
                  >
                    <table data-native-key="reports-1228">
                      <thead data-native-key="reports-1229">
                        <tr
                          data-native-key="reports-1230"
                          onClick={(event) => ui.activate("reports-1230", event)}
                        >
                          <th
                            className={ui.className("reports-1231", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="reports-1231"
                            onClick={(event) => ui.activate("reports-1231", event)}
                          >
                            {ui.text("reports-1232", "Stage today")}
                          </th>
                          <th
                            className={ui.className("reports-1233", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="reports-1233"
                            onClick={(event) => ui.activate("reports-1233", event)}
                          >
                            {ui.text("reports-1234", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-1235">
                        {ui.rows(
                          "reports-1235",
                          <>
                            {ui.visible("reports-1236") && (
                              <tr
                                data-native-key="reports-1236"
                                onClick={(event) => ui.activate("reports-1236", event)}
                              >
                                <td data-native-key="reports-1237">{ui.text("reports-1238", "New")}</td>
                                <td data-native-key="reports-1239">
                                  {ui.text("reports-1240", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1241") && (
                              <tr
                                data-native-key="reports-1241"
                                onClick={(event) => ui.activate("reports-1241", event)}
                              >
                                <td data-native-key="reports-1242">{ui.text("reports-1243", "Contacted")}</td>
                                <td data-native-key="reports-1244">
                                  {ui.text("reports-1245", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1246") && (
                              <tr
                                data-native-key="reports-1246"
                                onClick={(event) => ui.activate("reports-1246", event)}
                              >
                                <td data-native-key="reports-1247">{ui.text("reports-1248", "Qualified")}</td>
                                <td data-native-key="reports-1249">
                                  {ui.text("reports-1250", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1251") && (
                              <tr
                                data-native-key="reports-1251"
                                onClick={(event) => ui.activate("reports-1251", event)}
                              >
                                <td data-native-key="reports-1252">
                                  {ui.text("reports-1253", "Site survey")}
                                </td>
                                <td data-native-key="reports-1254">
                                  {ui.text("reports-1255", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1256") && (
                              <tr
                                data-native-key="reports-1256"
                                onClick={(event) => ui.activate("reports-1256", event)}
                              >
                                <td data-native-key="reports-1257">
                                  {ui.text("reports-1258", "Proposal & neg.")}
                                </td>
                                <td data-native-key="reports-1259">
                                  {ui.text("reports-1260", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1261") && (
                              <tr
                                data-native-key="reports-1261"
                                onClick={(event) => ui.activate("reports-1261", event)}
                              >
                                <td data-native-key="reports-1262">{ui.text("reports-1263", "Won")}</td>
                                <td data-native-key="reports-1264">
                                  {ui.text("reports-1265", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1266", "\n    ")}
                <div
                  className={ui.className("reports-1267", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="reports-1267"
                  onClick={(event) => ui.activate("reports-1267", event)}
                >
                  {ui.text("reports-1268", "\n  ")}
                  <div
                    className={ui.className("reports-1269", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1269"
                    onClick={(event) => ui.fold("reports-1269", event)}
                  >
                    <div data-native-key="reports-1270">
                      <h4 data-native-key="reports-1271" onClick={(event) => ui.fold("reports-1271", event)}>
                        {ui.text("reports-1272", "LPG volume committed by won leads")}
                        <span className={ui.className("reports-1273", "mk")} data-native-key="reports-1273">
                          {ui.text("reports-1274", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1275", "sub")} data-native-key="reports-1275">
                        {ui.text(
                          "reports-1276",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-1277", "\n    ")}
                    <div className={ui.className("reports-1278", "rc-tools")} data-native-key="reports-1278">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1279", "on")}
                        data-native-key="reports-1279"
                        onClick={(event) => ui.activate("reports-1279", event)}
                      >
                        {ui.text("reports-1280", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1281"
                        onClick={(event) => ui.activate("reports-1281", event)}
                      >
                        {ui.text("reports-1282", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1283"
                        onClick={(event) => ui.activate("reports-1283", event)}
                      >
                        {ui.text("reports-1284", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1285", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1285"
                      onClick={(event) => ui.activate("reports-1285", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1286", "\n  ")}
                  <div className={ui.className("reports-1287", "rc-plot")} data-native-key="reports-1287">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1288"
                      onClick={(event) => ui.activate("reports-1288", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1290"
                      >
                        {ui.text("reports-1291", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1293"
                      >
                        {ui.text("reports-1294", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1296"
                      >
                        {ui.text("reports-1297", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1299"
                      >
                        {ui.text("reports-1300", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1301"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1302"
                      >
                        {ui.text("reports-1303", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1304"
                      >
                        {ui.text("reports-1305", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1306"
                      >
                        {ui.text("reports-1307", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1308"
                      >
                        {ui.text("reports-1309", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1310"
                      >
                        {ui.text("reports-1311", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1312"
                      >
                        {ui.text("reports-1313", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1314"
                      >
                        {ui.text("reports-1315", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="reports-1316"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="reports-1317"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="reports-1318"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="reports-1319"
                      >
                        {ui.text("reports-1320", "296")}
                      </text>
                      <line
                        className={ui.className("reports-1321", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="reports-1321"
                      ></line>
                      <g className={ui.className("reports-1322", "xd")} data-native-key="reports-1322"></g>
                      <rect
                        className={ui.className("reports-1323", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="reports-1323"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-1324", "rc-table")}
                    hidden={true}
                    data-native-key="reports-1324"
                  >
                    <table data-native-key="reports-1325">
                      <thead data-native-key="reports-1326">
                        <tr
                          data-native-key="reports-1327"
                          onClick={(event) => ui.activate("reports-1327", event)}
                        >
                          <th
                            className={ui.className("reports-1328", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="reports-1328"
                            onClick={(event) => ui.activate("reports-1328", event)}
                          >
                            {ui.text("reports-1329", "Month")}
                          </th>
                          <th
                            className={ui.className("reports-1330", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="reports-1330"
                            onClick={(event) => ui.activate("reports-1330", event)}
                          >
                            {ui.text("reports-1331", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-1332">
                        {ui.rows(
                          "reports-1332",
                          <>
                            {ui.visible("reports-1333") && (
                              <tr
                                data-native-key="reports-1333"
                                onClick={(event) => ui.activate("reports-1333", event)}
                              >
                                <td data-native-key="reports-1334">{ui.text("reports-1335", "Jun 26")}</td>
                                <td data-native-key="reports-1336">{ui.text("reports-1337", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1338") && (
                              <tr
                                data-native-key="reports-1338"
                                onClick={(event) => ui.activate("reports-1338", event)}
                              >
                                <td data-native-key="reports-1339">{ui.text("reports-1340", "Jul 26")}</td>
                                <td data-native-key="reports-1341">{ui.text("reports-1342", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1343") && (
                              <tr
                                data-native-key="reports-1343"
                                onClick={(event) => ui.activate("reports-1343", event)}
                              >
                                <td data-native-key="reports-1344">{ui.text("reports-1345", "Aug 26")}</td>
                                <td data-native-key="reports-1346">{ui.text("reports-1347", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1348") && (
                              <tr
                                data-native-key="reports-1348"
                                onClick={(event) => ui.activate("reports-1348", event)}
                              >
                                <td data-native-key="reports-1349">{ui.text("reports-1350", "Sep 26")}</td>
                                <td data-native-key="reports-1351">{ui.text("reports-1352", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1353") && (
                              <tr
                                data-native-key="reports-1353"
                                onClick={(event) => ui.activate("reports-1353", event)}
                              >
                                <td data-native-key="reports-1354">{ui.text("reports-1355", "Oct 26")}</td>
                                <td data-native-key="reports-1356">{ui.text("reports-1357", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1358") && (
                              <tr
                                data-native-key="reports-1358"
                                onClick={(event) => ui.activate("reports-1358", event)}
                              >
                                <td data-native-key="reports-1359">{ui.text("reports-1360", "Nov 26")}</td>
                                <td data-native-key="reports-1361">{ui.text("reports-1362", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1363", "\n  ")}
              </div>
              <div className={ui.className("reports-1364", "card v7pbr")} data-native-key="reports-1364">
                <div
                  className={ui.className("reports-1365", "rc-h")}
                  data-native-key="reports-1365"
                  onClick={(event) => ui.fold("reports-1365", event)}
                >
                  <div data-native-key="reports-1366">
                    <h4 data-native-key="reports-1367" onClick={(event) => ui.fold("reports-1367", event)}>
                      {ui.text("reports-1368", "Price basis used by these reports")}
                      <span className={ui.className("reports-1369", "mk")} data-native-key="reports-1369">
                        {ui.text("reports-1370", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("reports-1371", "sub")} data-native-key="reports-1371">
                      {ui.text(
                        "reports-1372",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div className={ui.className("reports-1373", "rc-tools")} data-native-key="reports-1373">
                    <button
                      type={"button"}
                      className={ui.className("reports-1374", "v7pbgo")}
                      data-native-key="reports-1374"
                      onClick={(event) => ui.activate("reports-1374", event)}
                    >
                      {ui.text("reports-1375", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("reports-1376", "tablewrap")} data-native-key="reports-1376">
                  <table className={ui.className("reports-1377", "v7pbt")} data-native-key="reports-1377">
                    <thead data-native-key="reports-1378">
                      <tr
                        data-native-key="reports-1379"
                        onClick={(event) => ui.activate("reports-1379", event)}
                      >
                        <th
                          className={ui.className("reports-1380", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="reports-1380"
                          onClick={(event) => ui.activate("reports-1380", event)}
                        >
                          {ui.text("reports-1381", "Month")}
                        </th>
                        <th
                          className={ui.className("reports-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="reports-1382"
                          onClick={(event) => ui.activate("reports-1382", event)}
                        >
                          {ui.text("reports-1383", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="reports-1384"
                          onClick={(event) => ui.activate("reports-1384", event)}
                        ></th>
                        <th
                          className={ui.className("reports-1385", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="reports-1385"
                          onClick={(event) => ui.activate("reports-1385", event)}
                        >
                          {ui.text("reports-1386", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("reports-1387", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="reports-1387"
                          onClick={(event) => ui.activate("reports-1387", event)}
                        >
                          {ui.text("reports-1388", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("reports-1389", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="reports-1389"
                          onClick={(event) => ui.activate("reports-1389", event)}
                        >
                          {ui.text("reports-1390", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("reports-1391", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="reports-1391"
                          onClick={(event) => ui.activate("reports-1391", event)}
                        >
                          {ui.text("reports-1392", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="reports-1393">
                      {ui.rows(
                        "reports-1393",
                        <>
                          {ui.visible("reports-1394") && (
                            <tr
                              data-native-key="reports-1394"
                              onClick={(event) => ui.activate("reports-1394", event)}
                            >
                              <td
                                className={ui.className("reports-1395", "nowrap")}
                                data-native-key="reports-1395"
                              >
                                <b data-native-key="reports-1396">{ui.text("reports-1397", "Jul-2026")}</b>
                              </td>
                              <td
                                className={ui.className("reports-1398", "r mono")}
                                data-native-key="reports-1398"
                              >
                                {ui.text("reports-1399", "128.40")}
                              </td>
                              <td data-native-key="reports-1400">
                                <span
                                  className={ui.className("reports-1401", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="reports-1401"
                                ></span>
                              </td>
                              <td
                                className={ui.className("reports-1402", "r mono")}
                                data-native-key="reports-1402"
                              >
                                {ui.text("reports-1403", "104.50")}
                              </td>
                              <td
                                className={ui.className("reports-1404", "r mono")}
                                data-native-key="reports-1404"
                              >
                                {ui.text("reports-1405", "71.20")}
                              </td>
                              <td
                                className={ui.className("reports-1406", "r mono")}
                                data-native-key="reports-1406"
                              >
                                {ui.text("reports-1407", "94.10")}
                              </td>
                              <td data-native-key="reports-1408">{ui.text("reports-1409", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("reports-1410") && (
                            <tr
                              data-native-key="reports-1410"
                              onClick={(event) => ui.activate("reports-1410", event)}
                            >
                              <td
                                className={ui.className("reports-1411", "nowrap")}
                                data-native-key="reports-1411"
                              >
                                <b data-native-key="reports-1412">{ui.text("reports-1413", "Aug-2026")}</b>
                              </td>
                              <td
                                className={ui.className("reports-1414", "r mono")}
                                data-native-key="reports-1414"
                              >
                                {ui.text("reports-1415", "130.15")}
                              </td>
                              <td data-native-key="reports-1416">
                                <span
                                  className={ui.className("reports-1417", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="reports-1417"
                                ></span>
                              </td>
                              <td
                                className={ui.className("reports-1418", "r mono")}
                                data-native-key="reports-1418"
                              >
                                {ui.text("reports-1419", "105.80")}
                              </td>
                              <td
                                className={ui.className("reports-1420", "r mono")}
                                data-native-key="reports-1420"
                              >
                                {ui.text("reports-1421", "72.00")}
                              </td>
                              <td
                                className={ui.className("reports-1422", "r mono")}
                                data-native-key="reports-1422"
                              >
                                {ui.text("reports-1423", "94.60")}
                              </td>
                              <td data-native-key="reports-1424">{ui.text("reports-1425", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("reports-1426") && (
                            <tr
                              data-native-key="reports-1426"
                              onClick={(event) => ui.activate("reports-1426", event)}
                            >
                              <td
                                className={ui.className("reports-1427", "nowrap")}
                                data-native-key="reports-1427"
                              >
                                <b data-native-key="reports-1428">{ui.text("reports-1429", "Sep-2026")}</b>
                              </td>
                              <td
                                className={ui.className("reports-1430", "r mono")}
                                data-native-key="reports-1430"
                              >
                                {ui.text("reports-1431", "133.63")}
                              </td>
                              <td data-native-key="reports-1432">
                                <span
                                  className={ui.className("reports-1433", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="reports-1433"
                                ></span>
                              </td>
                              <td
                                className={ui.className("reports-1434", "r mono")}
                                data-native-key="reports-1434"
                              >
                                {ui.text("reports-1435", "107.00")}
                              </td>
                              <td
                                className={ui.className("reports-1436", "r mono")}
                                data-native-key="reports-1436"
                              >
                                {ui.text("reports-1437", "73.30")}
                              </td>
                              <td
                                className={ui.className("reports-1438", "r mono")}
                                data-native-key="reports-1438"
                              >
                                {ui.text("reports-1439", "95.65")}
                              </td>
                              <td data-native-key="reports-1440">{ui.text("reports-1441", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("reports-1442") && (
                            <tr
                              data-native-key="reports-1442"
                              onClick={(event) => ui.activate("reports-1442", event)}
                            >
                              <td
                                className={ui.className("reports-1443", "nowrap")}
                                data-native-key="reports-1443"
                              >
                                <b data-native-key="reports-1444">{ui.text("reports-1445", "Oct-2026")}</b>
                              </td>
                              <td
                                className={ui.className("reports-1446", "r mono")}
                                data-native-key="reports-1446"
                              >
                                {ui.text("reports-1447", "135.10")}
                              </td>
                              <td data-native-key="reports-1448">
                                <span
                                  className={ui.className("reports-1449", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="reports-1449"
                                ></span>
                              </td>
                              <td
                                className={ui.className("reports-1450", "r mono")}
                                data-native-key="reports-1450"
                              >
                                {ui.text("reports-1451", "108.20")}
                              </td>
                              <td
                                className={ui.className("reports-1452", "r mono")}
                                data-native-key="reports-1452"
                              >
                                {ui.text("reports-1453", "73.90")}
                              </td>
                              <td
                                className={ui.className("reports-1454", "r mono")}
                                data-native-key="reports-1454"
                              >
                                {ui.text("reports-1455", "96.10")}
                              </td>
                              <td data-native-key="reports-1456">{ui.text("reports-1457", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("reports-1458") && (
                            <tr
                              data-native-key="reports-1458"
                              onClick={(event) => ui.activate("reports-1458", event)}
                            >
                              <td
                                className={ui.className("reports-1459", "nowrap")}
                                data-native-key="reports-1459"
                              >
                                <b data-native-key="reports-1460">{ui.text("reports-1461", "Nov-2026")}</b>
                              </td>
                              <td
                                className={ui.className("reports-1462", "r mono")}
                                data-native-key="reports-1462"
                              >
                                {ui.text("reports-1463", "131.85")}
                              </td>
                              <td data-native-key="reports-1464">
                                <span
                                  className={ui.className("reports-1465", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="reports-1465"
                                ></span>
                              </td>
                              <td
                                className={ui.className("reports-1466", "r mono")}
                                data-native-key="reports-1466"
                              >
                                <s
                                  className={ui.className("reports-1467", "muted")}
                                  data-native-key="reports-1467"
                                >
                                  {ui.text("reports-1468", "109.00")}
                                </s>
                                {ui.text("reports-1469", " 111.50")}
                              </td>
                              <td
                                className={ui.className("reports-1470", "r mono")}
                                data-native-key="reports-1470"
                              >
                                {ui.text("reports-1471", "74.40")}
                              </td>
                              <td
                                className={ui.className("reports-1472", "r mono")}
                                data-native-key="reports-1472"
                              >
                                {ui.text("reports-1473", "96.40")}
                              </td>
                              <td data-native-key="reports-1474">
                                {ui.text("reports-1475", "2 records ")}
                                <span
                                  className={ui.className("reports-1476", "pill warn")}
                                  data-native-key="reports-1476"
                                >
                                  {ui.text("reports-1477", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("reports-1478") && (
                            <tr
                              data-native-key="reports-1478"
                              onClick={(event) => ui.activate("reports-1478", event)}
                            >
                              <td
                                className={ui.className("reports-1479", "nowrap")}
                                data-native-key="reports-1479"
                              >
                                <b data-native-key="reports-1480">{ui.text("reports-1481", "Dec-2026")}</b>
                              </td>
                              <td
                                className={ui.className("reports-1482", "r mono")}
                                data-native-key="reports-1482"
                              >
                                {ui.text("reports-1483", "129.70")}
                              </td>
                              <td data-native-key="reports-1484">
                                <span
                                  className={ui.className("reports-1485", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="reports-1485"
                                ></span>
                              </td>
                              <td
                                className={ui.className("reports-1486", "r mono")}
                                data-native-key="reports-1486"
                              >
                                {ui.text("reports-1487", "111.50")}
                              </td>
                              <td
                                className={ui.className("reports-1488", "r mono")}
                                data-native-key="reports-1488"
                              >
                                {ui.text("reports-1489", "74.80")}
                              </td>
                              <td
                                className={ui.className("reports-1490", "r mono")}
                                data-native-key="reports-1490"
                              >
                                {ui.text("reports-1491", "96.90")}
                              </td>
                              <td data-native-key="reports-1492">{ui.text("reports-1493", "1 record")}</td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("reports-1494", "\n\n  ")}
              <div className={ui.className("reports-1495", "rc-sec v11box")} data-native-key="reports-1495">
                <h3
                  className={ui.className("reports-1496", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="reports-1496"
                  onClick={(event) => ui.fold("reports-1496", event)}
                >
                  {ui.text("reports-1497", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("reports-1498", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="reports-1498"
                    onClick={(event) => ui.activate("reports-1498", event)}
                  ></button>
                </h3>
                <span data-native-key="reports-1499">
                  {ui.text("reports-1500", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("reports-1501", "\n  ")}
              <div className={ui.className("reports-1502", "rc-grid")} data-native-key="reports-1502">
                {ui.text("reports-1503", "\n    ")}
                <div
                  className={ui.className("reports-1504", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="reports-1504"
                  onClick={(event) => ui.activate("reports-1504", event)}
                >
                  {ui.text("reports-1505", "\n  ")}
                  <div
                    className={ui.className("reports-1506", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1506"
                    onClick={(event) => ui.fold("reports-1506", event)}
                  >
                    <div data-native-key="reports-1507">
                      <h4 data-native-key="reports-1508" onClick={(event) => ui.fold("reports-1508", event)}>
                        {ui.text("reports-1509", "Visits per month")}
                        <span className={ui.className("reports-1510", "mk")} data-native-key="reports-1510">
                          {ui.text("reports-1511", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1512", "sub")} data-native-key="reports-1512">
                        {ui.text(
                          "reports-1513",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-1514", "\n    ")}
                    <div className={ui.className("reports-1515", "rc-tools")} data-native-key="reports-1515">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1516", "on")}
                        data-native-key="reports-1516"
                        onClick={(event) => ui.activate("reports-1516", event)}
                      >
                        {ui.text("reports-1517", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1518"
                        onClick={(event) => ui.activate("reports-1518", event)}
                      >
                        {ui.text("reports-1519", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1520"
                        onClick={(event) => ui.activate("reports-1520", event)}
                      >
                        {ui.text("reports-1521", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1522", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1522"
                      onClick={(event) => ui.activate("reports-1522", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1523", "\n  ")}
                  <div className={ui.className("reports-1524", "rc-plot")} data-native-key="reports-1524">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1525"
                      onClick={(event) => ui.activate("reports-1525", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1527"
                      >
                        {ui.text("reports-1528", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1530"
                      >
                        {ui.text("reports-1531", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1533"
                      >
                        {ui.text("reports-1534", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1536"
                      >
                        {ui.text("reports-1537", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-1538"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="reports-1539"
                      >
                        {ui.text("reports-1540", "1,000")}
                      </text>
                      <g
                        className={ui.className("reports-1541", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1541"
                        onClick={(event) => ui.activate("reports-1541", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1542"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1543"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1544"
                      >
                        {ui.text("reports-1545", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("reports-1546", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1546"
                        onClick={(event) => ui.activate("reports-1546", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1547"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1548"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="reports-1549"
                      >
                        {ui.text("reports-1550", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1551"
                      >
                        {ui.text("reports-1552", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("reports-1553", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1553"
                        onClick={(event) => ui.activate("reports-1553", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1554"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1555"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1556"
                      >
                        {ui.text("reports-1557", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("reports-1558", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1558"
                        onClick={(event) => ui.activate("reports-1558", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1559"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1560"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1561"
                      >
                        {ui.text("reports-1562", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("reports-1563", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1563"
                        onClick={(event) => ui.activate("reports-1563", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1564"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-1565"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1566"
                      >
                        {ui.text("reports-1567", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("reports-1568", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1568"
                        onClick={(event) => ui.activate("reports-1568", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="reports-1569"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1570"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="reports-1571"
                      >
                        {ui.text("reports-1572", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1573"
                      >
                        {ui.text("reports-1574", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-1575", "rc-table")}
                    hidden={true}
                    data-native-key="reports-1575"
                  >
                    <table data-native-key="reports-1576">
                      <thead data-native-key="reports-1577">
                        <tr
                          data-native-key="reports-1578"
                          onClick={(event) => ui.activate("reports-1578", event)}
                        >
                          <th
                            className={ui.className("reports-1579", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="reports-1579"
                            onClick={(event) => ui.activate("reports-1579", event)}
                          >
                            {ui.text("reports-1580", "Month")}
                          </th>
                          <th
                            className={ui.className("reports-1581", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="reports-1581"
                            onClick={(event) => ui.activate("reports-1581", event)}
                          >
                            {ui.text("reports-1582", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-1583">
                        {ui.rows(
                          "reports-1583",
                          <>
                            {ui.visible("reports-1584") && (
                              <tr
                                data-native-key="reports-1584"
                                onClick={(event) => ui.activate("reports-1584", event)}
                              >
                                <td data-native-key="reports-1585">{ui.text("reports-1586", "Jun 26")}</td>
                                <td data-native-key="reports-1587">{ui.text("reports-1588", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1589") && (
                              <tr
                                data-native-key="reports-1589"
                                onClick={(event) => ui.activate("reports-1589", event)}
                              >
                                <td data-native-key="reports-1590">{ui.text("reports-1591", "Jul 26")}</td>
                                <td data-native-key="reports-1592">{ui.text("reports-1593", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1594") && (
                              <tr
                                data-native-key="reports-1594"
                                onClick={(event) => ui.activate("reports-1594", event)}
                              >
                                <td data-native-key="reports-1595">{ui.text("reports-1596", "Aug 26")}</td>
                                <td data-native-key="reports-1597">{ui.text("reports-1598", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1599") && (
                              <tr
                                data-native-key="reports-1599"
                                onClick={(event) => ui.activate("reports-1599", event)}
                              >
                                <td data-native-key="reports-1600">{ui.text("reports-1601", "Sep 26")}</td>
                                <td data-native-key="reports-1602">{ui.text("reports-1603", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1604") && (
                              <tr
                                data-native-key="reports-1604"
                                onClick={(event) => ui.activate("reports-1604", event)}
                              >
                                <td data-native-key="reports-1605">{ui.text("reports-1606", "Oct 26")}</td>
                                <td data-native-key="reports-1607">{ui.text("reports-1608", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1609") && (
                              <tr
                                data-native-key="reports-1609"
                                onClick={(event) => ui.activate("reports-1609", event)}
                              >
                                <td data-native-key="reports-1610">{ui.text("reports-1611", "Nov 26")}</td>
                                <td data-native-key="reports-1612">{ui.text("reports-1613", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1614", "\n    ")}
                <div
                  className={ui.className("reports-1615", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="reports-1615"
                  onClick={(event) => ui.activate("reports-1615", event)}
                >
                  {ui.text("reports-1616", "\n  ")}
                  <div
                    className={ui.className("reports-1617", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1617"
                    onClick={(event) => ui.fold("reports-1617", event)}
                  >
                    <div data-native-key="reports-1618">
                      <h4 data-native-key="reports-1619" onClick={(event) => ui.fold("reports-1619", event)}>
                        {ui.text("reports-1620", "Visit outcomes")}
                        <span className={ui.className("reports-1621", "mk")} data-native-key="reports-1621">
                          {ui.text("reports-1622", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1623", "sub")} data-native-key="reports-1623">
                        {ui.text("reports-1624", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("reports-1625", "\n    ")}
                    <div className={ui.className("reports-1626", "rc-tools")} data-native-key="reports-1626">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1627", "on")}
                        data-native-key="reports-1627"
                        onClick={(event) => ui.activate("reports-1627", event)}
                      >
                        {ui.text("reports-1628", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1629"
                        onClick={(event) => ui.activate("reports-1629", event)}
                      >
                        {ui.text("reports-1630", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1631"
                        onClick={(event) => ui.activate("reports-1631", event)}
                      >
                        {ui.text("reports-1632", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1633", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1633"
                      onClick={(event) => ui.activate("reports-1633", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1634", "\n  ")}
                  <div className={ui.className("reports-1635", "rc-plot")} data-native-key="reports-1635">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1636"
                      onClick={(event) => ui.activate("reports-1636", event)}
                    >
                      <g
                        className={ui.className("reports-1637", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1637"
                        onClick={(event) => ui.activate("reports-1637", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1638"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1639"
                        >
                          {ui.text("reports-1640", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1641"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1642"
                        >
                          {ui.text("reports-1643", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1644", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1644"
                        onClick={(event) => ui.activate("reports-1644", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1645"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1646"
                        >
                          {ui.text("reports-1647", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-1648"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1649"
                        >
                          {ui.text("reports-1650", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1651", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1651"
                        onClick={(event) => ui.activate("reports-1651", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1652"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1653"
                        >
                          {ui.text("reports-1654", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1655"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1656"
                        >
                          {ui.text("reports-1657", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1658", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1658"
                        onClick={(event) => ui.activate("reports-1658", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1659"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1660"
                        >
                          {ui.text("reports-1661", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1662"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1663"
                        >
                          {ui.text("reports-1664", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1665", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1665"
                        onClick={(event) => ui.activate("reports-1665", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1666"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1667"
                        >
                          {ui.text("reports-1668", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1669"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1670"
                        >
                          {ui.text("reports-1671", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1672", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1672"
                        onClick={(event) => ui.activate("reports-1672", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1673"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1674"
                        >
                          {ui.text("reports-1675", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1676"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1677"
                        >
                          {ui.text("reports-1678", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1679", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1679"
                        onClick={(event) => ui.activate("reports-1679", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1680"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1681"
                        >
                          {ui.text("reports-1682", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1683"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1684"
                        >
                          {ui.text("reports-1685", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1686", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1686"
                        onClick={(event) => ui.activate("reports-1686", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1687"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1688"
                        >
                          {ui.text("reports-1689", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1690"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1691"
                        >
                          {ui.text("reports-1692", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1693", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1693"
                        onClick={(event) => ui.activate("reports-1693", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1694"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1695"
                        >
                          {ui.text("reports-1696", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1697"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1698"
                        >
                          {ui.text("reports-1699", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1700", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1700"
                        onClick={(event) => ui.activate("reports-1700", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1701"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1702"
                        >
                          {ui.text("reports-1703", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-1704"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1705"
                        >
                          {ui.text("reports-1706", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1707", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1707"
                        onClick={(event) => ui.activate("reports-1707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1709"
                        >
                          {ui.text("reports-1710", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-1711"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1712"
                        >
                          {ui.text("reports-1713", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-1714", "rc-table")}
                    hidden={true}
                    data-native-key="reports-1714"
                  >
                    <table data-native-key="reports-1715">
                      <thead data-native-key="reports-1716">
                        <tr
                          data-native-key="reports-1717"
                          onClick={(event) => ui.activate("reports-1717", event)}
                        >
                          <th
                            className={ui.className("reports-1718", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="reports-1718"
                            onClick={(event) => ui.activate("reports-1718", event)}
                          >
                            {ui.text("reports-1719", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("reports-1720", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="reports-1720"
                            onClick={(event) => ui.activate("reports-1720", event)}
                          >
                            {ui.text("reports-1721", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-1722">
                        {ui.rows(
                          "reports-1722",
                          <>
                            {ui.visible("reports-1723") && (
                              <tr
                                data-native-key="reports-1723"
                                onClick={(event) => ui.activate("reports-1723", event)}
                              >
                                <td data-native-key="reports-1724">
                                  {ui.text("reports-1725", "Refill / order booked")}
                                </td>
                                <td data-native-key="reports-1726">{ui.text("reports-1727", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1728") && (
                              <tr
                                data-native-key="reports-1728"
                                onClick={(event) => ui.activate("reports-1728", event)}
                              >
                                <td data-native-key="reports-1729">
                                  {ui.text("reports-1730", "Follow-up fixed")}
                                </td>
                                <td data-native-key="reports-1731">{ui.text("reports-1732", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1733") && (
                              <tr
                                data-native-key="reports-1733"
                                onClick={(event) => ui.activate("reports-1733", event)}
                              >
                                <td data-native-key="reports-1734">
                                  {ui.text("reports-1735", "Service check done")}
                                </td>
                                <td data-native-key="reports-1736">{ui.text("reports-1737", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1738") && (
                              <tr
                                data-native-key="reports-1738"
                                onClick={(event) => ui.activate("reports-1738", event)}
                              >
                                <td data-native-key="reports-1739">
                                  {ui.text("reports-1740", "Interested")}
                                </td>
                                <td data-native-key="reports-1741">{ui.text("reports-1742", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1743") && (
                              <tr
                                data-native-key="reports-1743"
                                onClick={(event) => ui.activate("reports-1743", event)}
                              >
                                <td data-native-key="reports-1744">
                                  {ui.text("reports-1745", "Decision maker away")}
                                </td>
                                <td data-native-key="reports-1746">{ui.text("reports-1747", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1748") && (
                              <tr
                                data-native-key="reports-1748"
                                onClick={(event) => ui.activate("reports-1748", event)}
                              >
                                <td data-native-key="reports-1749">
                                  {ui.text("reports-1750", "Complaint noted")}
                                </td>
                                <td data-native-key="reports-1751">{ui.text("reports-1752", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1753") && (
                              <tr
                                data-native-key="reports-1753"
                                onClick={(event) => ui.activate("reports-1753", event)}
                              >
                                <td data-native-key="reports-1754">
                                  {ui.text("reports-1755", "Not interested")}
                                </td>
                                <td data-native-key="reports-1756">{ui.text("reports-1757", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1758") && (
                              <tr
                                data-native-key="reports-1758"
                                onClick={(event) => ui.activate("reports-1758", event)}
                              >
                                <td data-native-key="reports-1759">
                                  {ui.text("reports-1760", "Asked for proposal")}
                                </td>
                                <td data-native-key="reports-1761">{ui.text("reports-1762", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1763") && (
                              <tr
                                data-native-key="reports-1763"
                                onClick={(event) => ui.activate("reports-1763", event)}
                              >
                                <td data-native-key="reports-1764">
                                  {ui.text("reports-1765", "Quote shared")}
                                </td>
                                <td data-native-key="reports-1766">{ui.text("reports-1767", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1768") && (
                              <tr
                                data-native-key="reports-1768"
                                onClick={(event) => ui.activate("reports-1768", event)}
                              >
                                <td data-native-key="reports-1769">
                                  {ui.text("reports-1770", "Trial agreed")}
                                </td>
                                <td data-native-key="reports-1771">{ui.text("reports-1772", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-1773") && (
                              <tr
                                data-native-key="reports-1773"
                                onClick={(event) => ui.activate("reports-1773", event)}
                              >
                                <td data-native-key="reports-1774">
                                  {ui.text("reports-1775", "Price negotiated")}
                                </td>
                                <td data-native-key="reports-1776">{ui.text("reports-1777", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1778", "\n    ")}
                <div
                  className={ui.className("reports-1779", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="reports-1779"
                  onClick={(event) => ui.activate("reports-1779", event)}
                >
                  {ui.text("reports-1780", "\n  ")}
                  <div
                    className={ui.className("reports-1781", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1781"
                    onClick={(event) => ui.fold("reports-1781", event)}
                  >
                    <div data-native-key="reports-1782">
                      <h4 data-native-key="reports-1783" onClick={(event) => ui.fold("reports-1783", event)}>
                        {ui.text("reports-1784", "Visits by engineer")}
                        <span className={ui.className("reports-1785", "mk")} data-native-key="reports-1785">
                          {ui.text("reports-1786", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1787", "sub")} data-native-key="reports-1787">
                        {ui.text(
                          "reports-1788",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-1789", "\n    ")}
                    <div className={ui.className("reports-1790", "rc-tools")} data-native-key="reports-1790">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1791", "on")}
                        data-native-key="reports-1791"
                        onClick={(event) => ui.activate("reports-1791", event)}
                      >
                        {ui.text("reports-1792", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1793"
                        onClick={(event) => ui.activate("reports-1793", event)}
                      >
                        {ui.text("reports-1794", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1795"
                        onClick={(event) => ui.activate("reports-1795", event)}
                      >
                        {ui.text("reports-1796", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1797", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1797"
                      onClick={(event) => ui.activate("reports-1797", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1798", "\n  ")}
                  <div className={ui.className("reports-1799", "rc-plot")} data-native-key="reports-1799">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1800"
                      onClick={(event) => ui.activate("reports-1800", event)}
                    >
                      <g
                        className={ui.className("reports-1801", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1801"
                        onClick={(event) => ui.activate("reports-1801", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1802"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1803"
                        >
                          {ui.text("reports-1804", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1805"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1806"
                        >
                          {ui.text("reports-1807", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-1808"
                        >
                          {ui.text("reports-1809", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1810", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1810"
                        onClick={(event) => ui.activate("reports-1810", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1811"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1812"
                        >
                          {ui.text("reports-1813", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1814"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1815"
                        >
                          {ui.text("reports-1816", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-1817"
                        >
                          {ui.text("reports-1818", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1819", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1819"
                        onClick={(event) => ui.activate("reports-1819", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1820"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1821"
                        >
                          {ui.text("reports-1822", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1823"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1824"
                        >
                          {ui.text("reports-1825", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-1826"
                        >
                          {ui.text("reports-1827", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1828", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1828"
                        onClick={(event) => ui.activate("reports-1828", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1829"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1830"
                        >
                          {ui.text("reports-1831", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1832"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1833"
                        >
                          {ui.text("reports-1834", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-1835"
                        >
                          {ui.text("reports-1836", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1837", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1837"
                        onClick={(event) => ui.activate("reports-1837", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1838"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1839"
                        >
                          {ui.text("reports-1840", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1841"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1842"
                        >
                          {ui.text("reports-1843", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-1844"
                        >
                          {ui.text("reports-1845", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1846", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-1846"
                        onClick={(event) => ui.activate("reports-1846", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-1847"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-1848"
                        >
                          {ui.text("reports-1849", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-1850"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-1851"
                        >
                          {ui.text("reports-1852", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="reports-1853"
                        >
                          {ui.text("reports-1854", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-1855", "rc-table")}
                    hidden={true}
                    data-native-key="reports-1855"
                  >
                    <table data-native-key="reports-1856">
                      <thead data-native-key="reports-1857">
                        <tr
                          data-native-key="reports-1858"
                          onClick={(event) => ui.activate("reports-1858", event)}
                        >
                          <th
                            className={ui.className("reports-1859", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="reports-1859"
                            onClick={(event) => ui.activate("reports-1859", event)}
                          >
                            {ui.text("reports-1860", "Engineer")}
                          </th>
                          <th
                            className={ui.className("reports-1861", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="reports-1861"
                            onClick={(event) => ui.activate("reports-1861", event)}
                          >
                            {ui.text("reports-1862", "Visits")}
                          </th>
                          <th
                            className={ui.className("reports-1863", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="reports-1863"
                            onClick={(event) => ui.activate("reports-1863", event)}
                          >
                            {ui.text("reports-1864", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-1865">
                        {ui.rows(
                          "reports-1865",
                          <>
                            {ui.visible("reports-1866") && (
                              <tr
                                data-native-key="reports-1866"
                                onClick={(event) => ui.activate("reports-1866", event)}
                              >
                                <td data-native-key="reports-1867">{ui.text("reports-1868", "Akshay")}</td>
                                <td data-native-key="reports-1869">{ui.text("reports-1870", "528")}</td>
                                <td data-native-key="reports-1871">
                                  {ui.text("reports-1872", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1873") && (
                              <tr
                                data-native-key="reports-1873"
                                onClick={(event) => ui.activate("reports-1873", event)}
                              >
                                <td data-native-key="reports-1874">
                                  {ui.text("reports-1875", "Sneha Verma")}
                                </td>
                                <td data-native-key="reports-1876">{ui.text("reports-1877", "519")}</td>
                                <td data-native-key="reports-1878">
                                  {ui.text("reports-1879", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1880") && (
                              <tr
                                data-native-key="reports-1880"
                                onClick={(event) => ui.activate("reports-1880", event)}
                              >
                                <td data-native-key="reports-1881">
                                  {ui.text("reports-1882", "Ravi Kumar")}
                                </td>
                                <td data-native-key="reports-1883">{ui.text("reports-1884", "511")}</td>
                                <td data-native-key="reports-1885">
                                  {ui.text("reports-1886", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1887") && (
                              <tr
                                data-native-key="reports-1887"
                                onClick={(event) => ui.activate("reports-1887", event)}
                              >
                                <td data-native-key="reports-1888">{ui.text("reports-1889", "Priya")}</td>
                                <td data-native-key="reports-1890">{ui.text("reports-1891", "507")}</td>
                                <td data-native-key="reports-1892">
                                  {ui.text("reports-1893", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1894") && (
                              <tr
                                data-native-key="reports-1894"
                                onClick={(event) => ui.activate("reports-1894", event)}
                              >
                                <td data-native-key="reports-1895">
                                  {ui.text("reports-1896", "Amit Patil")}
                                </td>
                                <td data-native-key="reports-1897">{ui.text("reports-1898", "487")}</td>
                                <td data-native-key="reports-1899">
                                  {ui.text("reports-1900", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("reports-1901") && (
                              <tr
                                data-native-key="reports-1901"
                                onClick={(event) => ui.activate("reports-1901", event)}
                              >
                                <td data-native-key="reports-1902">{ui.text("reports-1903", "Anil")}</td>
                                <td data-native-key="reports-1904">{ui.text("reports-1905", "294")}</td>
                                <td data-native-key="reports-1906">
                                  {ui.text("reports-1907", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-1908", "\n    ")}
                <div
                  className={ui.className("reports-1909", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="reports-1909"
                  onClick={(event) => ui.activate("reports-1909", event)}
                >
                  {ui.text("reports-1910", "\n  ")}
                  <div
                    className={ui.className("reports-1911", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-1911"
                    onClick={(event) => ui.fold("reports-1911", event)}
                  >
                    <div data-native-key="reports-1912">
                      <h4 data-native-key="reports-1913" onClick={(event) => ui.fold("reports-1913", event)}>
                        {ui.text("reports-1914", "When visits happen")}
                        <span className={ui.className("reports-1915", "mk")} data-native-key="reports-1915">
                          {ui.text("reports-1916", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-1917", "sub")} data-native-key="reports-1917">
                        {ui.text("reports-1918", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("reports-1919", "\n    ")}
                    <div className={ui.className("reports-1920", "rc-tools")} data-native-key="reports-1920">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-1921", "on")}
                        data-native-key="reports-1921"
                        onClick={(event) => ui.activate("reports-1921", event)}
                      >
                        {ui.text("reports-1922", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-1923"
                        onClick={(event) => ui.activate("reports-1923", event)}
                      >
                        {ui.text("reports-1924", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-1925"
                        onClick={(event) => ui.activate("reports-1925", event)}
                      >
                        {ui.text("reports-1926", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-1927", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-1927"
                      onClick={(event) => ui.activate("reports-1927", event)}
                    ></button>
                  </div>
                  {ui.text("reports-1928", "\n  ")}
                  <div className={ui.className("reports-1929", "rc-plot")} data-native-key="reports-1929">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-1930"
                      onClick={(event) => ui.activate("reports-1930", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1931"
                      >
                        {ui.text("reports-1932", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1933"
                      >
                        {ui.text("reports-1934", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1935"
                      >
                        {ui.text("reports-1936", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1937"
                      >
                        {ui.text("reports-1938", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-1939"
                      >
                        {ui.text("reports-1940", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="reports-1941"
                      >
                        {ui.text("reports-1942", "Mon")}
                      </text>
                      <g
                        className={ui.className("reports-1943", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-1943"
                        onClick={(event) => ui.activate("reports-1943", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-1944"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1945"
                        >
                          {ui.text("reports-1946", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1947", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-1947"
                        onClick={(event) => ui.activate("reports-1947", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="reports-1948"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1949"
                        >
                          {ui.text("reports-1950", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1951", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="reports-1951"
                        onClick={(event) => ui.activate("reports-1951", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="reports-1952"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1953"
                        >
                          {ui.text("reports-1954", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1955", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="reports-1955"
                        onClick={(event) => ui.activate("reports-1955", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="reports-1956"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1957"
                        >
                          {ui.text("reports-1958", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1959", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="reports-1959"
                        onClick={(event) => ui.activate("reports-1959", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="reports-1960"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1961"
                        >
                          {ui.text("reports-1962", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="reports-1963"
                      >
                        {ui.text("reports-1964", "Tue")}
                      </text>
                      <g
                        className={ui.className("reports-1965", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-1965"
                        onClick={(event) => ui.activate("reports-1965", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-1966"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1967"
                        >
                          {ui.text("reports-1968", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1969", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-1969"
                        onClick={(event) => ui.activate("reports-1969", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="reports-1970"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1971"
                        >
                          {ui.text("reports-1972", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1973", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="reports-1973"
                        onClick={(event) => ui.activate("reports-1973", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="reports-1974"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1975"
                        >
                          {ui.text("reports-1976", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1977", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="reports-1977"
                        onClick={(event) => ui.activate("reports-1977", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="reports-1978"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1979"
                        >
                          {ui.text("reports-1980", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1981", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-1981"
                        onClick={(event) => ui.activate("reports-1981", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-1982"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1983"
                        >
                          {ui.text("reports-1984", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="reports-1985"
                      >
                        {ui.text("reports-1986", "Wed")}
                      </text>
                      <g
                        className={ui.className("reports-1987", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-1987"
                        onClick={(event) => ui.activate("reports-1987", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-1988"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1989"
                        >
                          {ui.text("reports-1990", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1991", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-1991"
                        onClick={(event) => ui.activate("reports-1991", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="reports-1992"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1993"
                        >
                          {ui.text("reports-1994", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1995", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="reports-1995"
                        onClick={(event) => ui.activate("reports-1995", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="reports-1996"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-1997"
                        >
                          {ui.text("reports-1998", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-1999", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="reports-1999"
                        onClick={(event) => ui.activate("reports-1999", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="reports-2000"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2001"
                        >
                          {ui.text("reports-2002", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2003", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="reports-2003"
                        onClick={(event) => ui.activate("reports-2003", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="reports-2004"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2005"
                        >
                          {ui.text("reports-2006", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="reports-2007"
                      >
                        {ui.text("reports-2008", "Thu")}
                      </text>
                      <g
                        className={ui.className("reports-2009", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-2009"
                        onClick={(event) => ui.activate("reports-2009", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-2010"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2011"
                        >
                          {ui.text("reports-2012", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2013", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-2013"
                        onClick={(event) => ui.activate("reports-2013", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="reports-2014"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2015"
                        >
                          {ui.text("reports-2016", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2017", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="reports-2017"
                        onClick={(event) => ui.activate("reports-2017", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="reports-2018"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2019"
                        >
                          {ui.text("reports-2020", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2021", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="reports-2021"
                        onClick={(event) => ui.activate("reports-2021", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="reports-2022"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2023"
                        >
                          {ui.text("reports-2024", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2025", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="reports-2025"
                        onClick={(event) => ui.activate("reports-2025", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="reports-2026"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2027"
                        >
                          {ui.text("reports-2028", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="reports-2029"
                      >
                        {ui.text("reports-2030", "Fri")}
                      </text>
                      <g
                        className={ui.className("reports-2031", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-2031"
                        onClick={(event) => ui.activate("reports-2031", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-2032"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2033"
                        >
                          {ui.text("reports-2034", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2035", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-2035"
                        onClick={(event) => ui.activate("reports-2035", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="reports-2036"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2037"
                        >
                          {ui.text("reports-2038", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2039", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="reports-2039"
                        onClick={(event) => ui.activate("reports-2039", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="reports-2040"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2041"
                        >
                          {ui.text("reports-2042", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2043", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="reports-2043"
                        onClick={(event) => ui.activate("reports-2043", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="reports-2044"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2045"
                        >
                          {ui.text("reports-2046", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2047", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="reports-2047"
                        onClick={(event) => ui.activate("reports-2047", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="reports-2048"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2049"
                        >
                          {ui.text("reports-2050", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="reports-2051"
                      >
                        {ui.text("reports-2052", "Sat")}
                      </text>
                      <g
                        className={ui.className("reports-2053", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="reports-2053"
                        onClick={(event) => ui.activate("reports-2053", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="reports-2054"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2055"
                        >
                          {ui.text("reports-2056", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2057", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="reports-2057"
                        onClick={(event) => ui.activate("reports-2057", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="reports-2058"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2059"
                        >
                          {ui.text("reports-2060", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2061", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="reports-2061"
                        onClick={(event) => ui.activate("reports-2061", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="reports-2062"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2063"
                        >
                          {ui.text("reports-2064", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2065", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="reports-2065"
                        onClick={(event) => ui.activate("reports-2065", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="reports-2066"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2067"
                        >
                          {ui.text("reports-2068", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2069", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="reports-2069"
                        onClick={(event) => ui.activate("reports-2069", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="reports-2070"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="reports-2071"
                        >
                          {ui.text("reports-2072", "0")}
                        </text>
                      </g>
                    </svg>
                    <div className={ui.className("reports-2073", "rc-scale")} data-native-key="reports-2073">
                      <span data-native-key="reports-2074">{ui.text("reports-2075", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="reports-2076"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="reports-2077"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="reports-2078"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="reports-2079"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="reports-2080"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="reports-2081"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="reports-2082"></i>
                      <span data-native-key="reports-2083">{ui.text("reports-2084", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-2085", "rc-table")}
                    hidden={true}
                    data-native-key="reports-2085"
                  >
                    <table data-native-key="reports-2086">
                      <thead data-native-key="reports-2087">
                        <tr
                          data-native-key="reports-2088"
                          onClick={(event) => ui.activate("reports-2088", event)}
                        >
                          <th
                            className={ui.className("reports-2089", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="reports-2089"
                            onClick={(event) => ui.activate("reports-2089", event)}
                          >
                            {ui.text("reports-2090", "Day")}
                          </th>
                          <th
                            className={ui.className("reports-2091", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="reports-2091"
                            onClick={(event) => ui.activate("reports-2091", event)}
                          >
                            {ui.text("reports-2092", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("reports-2093", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="reports-2093"
                            onClick={(event) => ui.activate("reports-2093", event)}
                          >
                            {ui.text("reports-2094", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("reports-2095", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="reports-2095"
                            onClick={(event) => ui.activate("reports-2095", event)}
                          >
                            {ui.text("reports-2096", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("reports-2097", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="reports-2097"
                            onClick={(event) => ui.activate("reports-2097", event)}
                          >
                            {ui.text("reports-2098", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("reports-2099", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="reports-2099"
                            onClick={(event) => ui.activate("reports-2099", event)}
                          >
                            {ui.text("reports-2100", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-2101">
                        {ui.rows(
                          "reports-2101",
                          <>
                            {ui.visible("reports-2102") && (
                              <tr
                                data-native-key="reports-2102"
                                onClick={(event) => ui.activate("reports-2102", event)}
                              >
                                <td data-native-key="reports-2103">{ui.text("reports-2104", "Mon")}</td>
                                <td data-native-key="reports-2105">{ui.text("reports-2106", "30")}</td>
                                <td data-native-key="reports-2107">{ui.text("reports-2108", "237")}</td>
                                <td data-native-key="reports-2109">{ui.text("reports-2110", "150")}</td>
                                <td data-native-key="reports-2111">{ui.text("reports-2112", "69")}</td>
                                <td data-native-key="reports-2113">{ui.text("reports-2114", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2115") && (
                              <tr
                                data-native-key="reports-2115"
                                onClick={(event) => ui.activate("reports-2115", event)}
                              >
                                <td data-native-key="reports-2116">{ui.text("reports-2117", "Tue")}</td>
                                <td data-native-key="reports-2118">{ui.text("reports-2119", "25")}</td>
                                <td data-native-key="reports-2120">{ui.text("reports-2121", "236")}</td>
                                <td data-native-key="reports-2122">{ui.text("reports-2123", "148")}</td>
                                <td data-native-key="reports-2124">{ui.text("reports-2125", "58")}</td>
                                <td data-native-key="reports-2126">{ui.text("reports-2127", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2128") && (
                              <tr
                                data-native-key="reports-2128"
                                onClick={(event) => ui.activate("reports-2128", event)}
                              >
                                <td data-native-key="reports-2129">{ui.text("reports-2130", "Wed")}</td>
                                <td data-native-key="reports-2131">{ui.text("reports-2132", "28")}</td>
                                <td data-native-key="reports-2133">{ui.text("reports-2134", "235")}</td>
                                <td data-native-key="reports-2135">{ui.text("reports-2136", "153")}</td>
                                <td data-native-key="reports-2137">{ui.text("reports-2138", "63")}</td>
                                <td data-native-key="reports-2139">{ui.text("reports-2140", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2141") && (
                              <tr
                                data-native-key="reports-2141"
                                onClick={(event) => ui.activate("reports-2141", event)}
                              >
                                <td data-native-key="reports-2142">{ui.text("reports-2143", "Thu")}</td>
                                <td data-native-key="reports-2144">{ui.text("reports-2145", "28")}</td>
                                <td data-native-key="reports-2146">{ui.text("reports-2147", "232")}</td>
                                <td data-native-key="reports-2148">{ui.text("reports-2149", "147")}</td>
                                <td data-native-key="reports-2150">{ui.text("reports-2151", "68")}</td>
                                <td data-native-key="reports-2152">{ui.text("reports-2153", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2154") && (
                              <tr
                                data-native-key="reports-2154"
                                onClick={(event) => ui.activate("reports-2154", event)}
                              >
                                <td data-native-key="reports-2155">{ui.text("reports-2156", "Fri")}</td>
                                <td data-native-key="reports-2157">{ui.text("reports-2158", "18")}</td>
                                <td data-native-key="reports-2159">{ui.text("reports-2160", "238")}</td>
                                <td data-native-key="reports-2161">{ui.text("reports-2162", "150")}</td>
                                <td data-native-key="reports-2163">{ui.text("reports-2164", "68")}</td>
                                <td data-native-key="reports-2165">{ui.text("reports-2166", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2167") && (
                              <tr
                                data-native-key="reports-2167"
                                onClick={(event) => ui.activate("reports-2167", event)}
                              >
                                <td data-native-key="reports-2168">{ui.text("reports-2169", "Sat")}</td>
                                <td data-native-key="reports-2170">{ui.text("reports-2171", "19")}</td>
                                <td data-native-key="reports-2172">{ui.text("reports-2173", "236")}</td>
                                <td data-native-key="reports-2174">{ui.text("reports-2175", "149")}</td>
                                <td data-native-key="reports-2176">{ui.text("reports-2177", "60")}</td>
                                <td data-native-key="reports-2178">{ui.text("reports-2179", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-2180", "\n  ")}
              </div>
              {ui.text("reports-2181", "\n\n  ")}
              <div className={ui.className("reports-2182", "rc-sec v11box")} data-native-key="reports-2182">
                <h3
                  className={ui.className("reports-2183", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="reports-2183"
                  onClick={(event) => ui.fold("reports-2183", event)}
                >
                  {ui.text("reports-2184", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("reports-2185", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="reports-2185"
                    onClick={(event) => ui.activate("reports-2185", event)}
                  ></button>
                </h3>
                <span data-native-key="reports-2186">{ui.text("reports-2187", "The Vendors module")}</span>
              </div>
              {ui.text("reports-2188", "\n  ")}
              <div className={ui.className("reports-2189", "rc-grid")} data-native-key="reports-2189">
                {ui.text("reports-2190", "\n    ")}
                <div
                  className={ui.className("reports-2191", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="reports-2191"
                  onClick={(event) => ui.activate("reports-2191", event)}
                >
                  {ui.text("reports-2192", "\n  ")}
                  <div
                    className={ui.className("reports-2193", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-2193"
                    onClick={(event) => ui.fold("reports-2193", event)}
                  >
                    <div data-native-key="reports-2194">
                      <h4 data-native-key="reports-2195" onClick={(event) => ui.fold("reports-2195", event)}>
                        {ui.text("reports-2196", "Vendors by item category")}
                        <span className={ui.className("reports-2197", "mk")} data-native-key="reports-2197">
                          {ui.text("reports-2198", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-2199", "sub")} data-native-key="reports-2199">
                        {ui.text("reports-2200", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("reports-2201", "\n    ")}
                    <div className={ui.className("reports-2202", "rc-tools")} data-native-key="reports-2202">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-2203", "on")}
                        data-native-key="reports-2203"
                        onClick={(event) => ui.activate("reports-2203", event)}
                      >
                        {ui.text("reports-2204", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-2205"
                        onClick={(event) => ui.activate("reports-2205", event)}
                      >
                        {ui.text("reports-2206", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-2207"
                        onClick={(event) => ui.activate("reports-2207", event)}
                      >
                        {ui.text("reports-2208", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-2209", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-2209"
                      onClick={(event) => ui.activate("reports-2209", event)}
                    ></button>
                  </div>
                  {ui.text("reports-2210", "\n  ")}
                  <div className={ui.className("reports-2211", "rc-plot")} data-native-key="reports-2211">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-2212"
                      onClick={(event) => ui.activate("reports-2212", event)}
                    >
                      <g
                        className={ui.className("reports-2213", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2213"
                        onClick={(event) => ui.activate("reports-2213", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2214"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2215"
                        >
                          {ui.text("reports-2216", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2217"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2218"
                        >
                          {ui.text("reports-2219", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2220", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2220"
                        onClick={(event) => ui.activate("reports-2220", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2221"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2222"
                        >
                          {ui.text("reports-2223", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="reports-2224"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2225"
                        >
                          {ui.text("reports-2226", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2227", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2227"
                        onClick={(event) => ui.activate("reports-2227", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2228"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2229"
                        >
                          {ui.text("reports-2230", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2231"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2232"
                        >
                          {ui.text("reports-2233", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2234", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2234"
                        onClick={(event) => ui.activate("reports-2234", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2235"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2236"
                        >
                          {ui.text("reports-2237", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2238"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2239"
                        >
                          {ui.text("reports-2240", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2241", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2241"
                        onClick={(event) => ui.activate("reports-2241", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2242"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2243"
                        >
                          {ui.text("reports-2244", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2245"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2246"
                        >
                          {ui.text("reports-2247", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2248", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2248"
                        onClick={(event) => ui.activate("reports-2248", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2249"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2250"
                        >
                          {ui.text("reports-2251", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2252"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2253"
                        >
                          {ui.text("reports-2254", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2255", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2255"
                        onClick={(event) => ui.activate("reports-2255", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2256"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2257"
                        >
                          {ui.text("reports-2258", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2259"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2260"
                        >
                          {ui.text("reports-2261", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2262", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2262"
                        onClick={(event) => ui.activate("reports-2262", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2263"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2264"
                        >
                          {ui.text("reports-2265", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2266"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2267"
                        >
                          {ui.text("reports-2268", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2269", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2269"
                        onClick={(event) => ui.activate("reports-2269", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2270"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2271"
                        >
                          {ui.text("reports-2272", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2273"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2274"
                        >
                          {ui.text("reports-2275", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2276", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2276"
                        onClick={(event) => ui.activate("reports-2276", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="reports-2277"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2278"
                        >
                          {ui.text("reports-2279", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="reports-2280"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2281"
                        >
                          {ui.text("reports-2282", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-2283", "rc-table")}
                    hidden={true}
                    data-native-key="reports-2283"
                  >
                    <table data-native-key="reports-2284">
                      <thead data-native-key="reports-2285">
                        <tr
                          data-native-key="reports-2286"
                          onClick={(event) => ui.activate("reports-2286", event)}
                        >
                          <th
                            className={ui.className("reports-2287", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="reports-2287"
                            onClick={(event) => ui.activate("reports-2287", event)}
                          >
                            {ui.text("reports-2288", "Category")}
                          </th>
                          <th
                            className={ui.className("reports-2289", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="reports-2289"
                            onClick={(event) => ui.activate("reports-2289", event)}
                          >
                            {ui.text("reports-2290", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-2291">
                        {ui.rows(
                          "reports-2291",
                          <>
                            {ui.visible("reports-2292") && (
                              <tr
                                data-native-key="reports-2292"
                                onClick={(event) => ui.activate("reports-2292", event)}
                              >
                                <td data-native-key="reports-2293">
                                  {ui.text("reports-2294", "Pipes & fittings")}
                                </td>
                                <td data-native-key="reports-2295">{ui.text("reports-2296", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2297") && (
                              <tr
                                data-native-key="reports-2297"
                                onClick={(event) => ui.activate("reports-2297", event)}
                              >
                                <td data-native-key="reports-2298">{ui.text("reports-2299", "Valves")}</td>
                                <td data-native-key="reports-2300">{ui.text("reports-2301", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2302") && (
                              <tr
                                data-native-key="reports-2302"
                                onClick={(event) => ui.activate("reports-2302", event)}
                              >
                                <td data-native-key="reports-2303">{ui.text("reports-2304", "Burners")}</td>
                                <td data-native-key="reports-2305">{ui.text("reports-2306", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2307") && (
                              <tr
                                data-native-key="reports-2307"
                                onClick={(event) => ui.activate("reports-2307", event)}
                              >
                                <td data-native-key="reports-2308">
                                  {ui.text("reports-2309", "Regulators")}
                                </td>
                                <td data-native-key="reports-2310">{ui.text("reports-2311", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2312") && (
                              <tr
                                data-native-key="reports-2312"
                                onClick={(event) => ui.activate("reports-2312", event)}
                              >
                                <td data-native-key="reports-2313">
                                  {ui.text("reports-2314", "Filters & strainers")}
                                </td>
                                <td data-native-key="reports-2315">{ui.text("reports-2316", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2317") && (
                              <tr
                                data-native-key="reports-2317"
                                onClick={(event) => ui.activate("reports-2317", event)}
                              >
                                <td data-native-key="reports-2318">
                                  {ui.text("reports-2319", "Vaporisers")}
                                </td>
                                <td data-native-key="reports-2320">{ui.text("reports-2321", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2322") && (
                              <tr
                                data-native-key="reports-2322"
                                onClick={(event) => ui.activate("reports-2322", event)}
                              >
                                <td data-native-key="reports-2323">
                                  {ui.text("reports-2324", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="reports-2325">{ui.text("reports-2326", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2327") && (
                              <tr
                                data-native-key="reports-2327"
                                onClick={(event) => ui.activate("reports-2327", event)}
                              >
                                <td data-native-key="reports-2328">
                                  {ui.text("reports-2329", "Civil & fabrication")}
                                </td>
                                <td data-native-key="reports-2330">{ui.text("reports-2331", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2332") && (
                              <tr
                                data-native-key="reports-2332"
                                onClick={(event) => ui.activate("reports-2332", event)}
                              >
                                <td data-native-key="reports-2333">
                                  {ui.text("reports-2334", "Electrical & cables")}
                                </td>
                                <td data-native-key="reports-2335">{ui.text("reports-2336", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2337") && (
                              <tr
                                data-native-key="reports-2337"
                                onClick={(event) => ui.activate("reports-2337", event)}
                              >
                                <td data-native-key="reports-2338">
                                  {ui.text("reports-2339", "Gauges & instruments")}
                                </td>
                                <td data-native-key="reports-2340">{ui.text("reports-2341", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-2342", "\n    ")}
                <div
                  className={ui.className("reports-2343", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="reports-2343"
                  onClick={(event) => ui.activate("reports-2343", event)}
                >
                  {ui.text("reports-2344", "\n  ")}
                  <div
                    className={ui.className("reports-2345", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-2345"
                    onClick={(event) => ui.fold("reports-2345", event)}
                  >
                    <div data-native-key="reports-2346">
                      <h4 data-native-key="reports-2347" onClick={(event) => ui.fold("reports-2347", event)}>
                        {ui.text("reports-2348", "BOQ coverage")}
                        <span className={ui.className("reports-2349", "mk")} data-native-key="reports-2349">
                          {ui.text("reports-2350", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-2351", "sub")} data-native-key="reports-2351">
                        {ui.text(
                          "reports-2352",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-2353", "\n    ")}
                    <div className={ui.className("reports-2354", "rc-tools")} data-native-key="reports-2354">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-2355", "on")}
                        data-native-key="reports-2355"
                        onClick={(event) => ui.activate("reports-2355", event)}
                      >
                        {ui.text("reports-2356", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-2357"
                        onClick={(event) => ui.activate("reports-2357", event)}
                      >
                        {ui.text("reports-2358", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-2359"
                        onClick={(event) => ui.activate("reports-2359", event)}
                      >
                        {ui.text("reports-2360", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-2361", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-2361"
                      onClick={(event) => ui.activate("reports-2361", event)}
                    ></button>
                  </div>
                  {ui.text("reports-2362", "\n  ")}
                  <div className={ui.className("reports-2363", "rc-plot")} data-native-key="reports-2363">
                    <div className={ui.className("reports-2364", "rc-meter")} data-native-key="reports-2364">
                      <div className={ui.className("reports-2365", "m-top")} data-native-key="reports-2365">
                        <b data-native-key="reports-2366">{ui.text("reports-2367", "9 of 13")}</b>
                        {ui.text("reports-2368", " heads have an active vendor")}
                        <span data-native-key="reports-2369">{ui.text("reports-2370", "69 %")}</span>
                      </div>
                      <div className={ui.className("reports-2371", "m-track")} data-native-key="reports-2371">
                        <i style={{ width: "69.23076923076923%" }} data-native-key="reports-2372"></i>
                      </div>
                      <div className={ui.className("reports-2373", "m-note")} data-native-key="reports-2373">
                        {ui.text(
                          "reports-2374",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("reports-2375", "rc-table")}
                    hidden={true}
                    data-native-key="reports-2375"
                  >
                    <table data-native-key="reports-2376">
                      <thead data-native-key="reports-2377">
                        <tr
                          data-native-key="reports-2378"
                          onClick={(event) => ui.activate("reports-2378", event)}
                        >
                          <th
                            className={ui.className("reports-2379", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="reports-2379"
                            onClick={(event) => ui.activate("reports-2379", event)}
                          >
                            {ui.text("reports-2380", "Measure")}
                          </th>
                          <th
                            className={ui.className("reports-2381", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="reports-2381"
                            onClick={(event) => ui.activate("reports-2381", event)}
                          >
                            {ui.text("reports-2382", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-2383">
                        {ui.rows(
                          "reports-2383",
                          <>
                            {ui.visible("reports-2384") && (
                              <tr
                                data-native-key="reports-2384"
                                onClick={(event) => ui.activate("reports-2384", event)}
                              >
                                <td data-native-key="reports-2385">
                                  {ui.text("reports-2386", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="reports-2387">{ui.text("reports-2388", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2389") && (
                              <tr
                                data-native-key="reports-2389"
                                onClick={(event) => ui.activate("reports-2389", event)}
                              >
                                <td data-native-key="reports-2390">
                                  {ui.text("reports-2391", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="reports-2392">{ui.text("reports-2393", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2394") && (
                              <tr
                                data-native-key="reports-2394"
                                onClick={(event) => ui.activate("reports-2394", event)}
                              >
                                <td data-native-key="reports-2395">{ui.text("reports-2396", "Coverage")}</td>
                                <td data-native-key="reports-2397">{ui.text("reports-2398", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-2399", "\n  ")}
              </div>
              {ui.text("reports-2400", "\n  ")}
              <div className={ui.className("reports-2401", "rc-grid one")} data-native-key="reports-2401">
                {ui.text("reports-2402", "\n    ")}
                <div
                  className={ui.className("reports-2403", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="reports-2403"
                  onClick={(event) => ui.activate("reports-2403", event)}
                >
                  {ui.text("reports-2404", "\n  ")}
                  <div
                    className={ui.className("reports-2405", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="reports-2405"
                    onClick={(event) => ui.fold("reports-2405", event)}
                  >
                    <div data-native-key="reports-2406">
                      <h4 data-native-key="reports-2407" onClick={(event) => ui.fold("reports-2407", event)}>
                        {ui.text("reports-2408", "Price spread between quotes")}
                        <span className={ui.className("reports-2409", "mk")} data-native-key="reports-2409">
                          {ui.text("reports-2410", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("reports-2411", "sub")} data-native-key="reports-2411">
                        {ui.text(
                          "reports-2412",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("reports-2413", "\n    ")}
                    <div className={ui.className("reports-2414", "rc-tools")} data-native-key="reports-2414">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("reports-2415", "on")}
                        data-native-key="reports-2415"
                        onClick={(event) => ui.activate("reports-2415", event)}
                      >
                        {ui.text("reports-2416", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="reports-2417"
                        onClick={(event) => ui.activate("reports-2417", event)}
                      >
                        {ui.text("reports-2418", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="reports-2419"
                        onClick={(event) => ui.activate("reports-2419", event)}
                      >
                        {ui.text("reports-2420", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("reports-2421", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="reports-2421"
                      onClick={(event) => ui.activate("reports-2421", event)}
                    ></button>
                  </div>
                  {ui.text("reports-2422", "\n  ")}
                  <div className={ui.className("reports-2423", "rc-plot")} data-native-key="reports-2423">
                    <div className={ui.className("reports-2424", "rc-legend")} data-native-key="reports-2424">
                      <span data-native-key="reports-2425">
                        <i style={{ background: "#1B5E3F" }} data-native-key="reports-2426"></i>
                        {ui.text("reports-2427", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="reports-2428">
                        <i style={{ background: "#86b59c" }} data-native-key="reports-2429"></i>
                        {ui.text("reports-2430", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="reports-2431"
                      onClick={(event) => ui.activate("reports-2431", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-2432"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-2433"
                      >
                        {ui.text("reports-2434", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-2435"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-2436"
                      >
                        {ui.text("reports-2437", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-2438"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-2439"
                      >
                        {ui.text("reports-2440", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-2441"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-2442"
                      >
                        {ui.text("reports-2443", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-2444"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-2445"
                      >
                        {ui.text("reports-2446", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="reports-2447"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="reports-2448"
                      >
                        {ui.text("reports-2449", "+50 %")}
                      </text>
                      <g
                        className={ui.className("reports-2450", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2450"
                        onClick={(event) => ui.activate("reports-2450", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="reports-2451"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2452"
                        >
                          {ui.text("reports-2453", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="reports-2454"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2455"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2456"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2457"
                        >
                          {ui.text("reports-2458", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2459", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2459"
                        onClick={(event) => ui.activate("reports-2459", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="reports-2460"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2461"
                        >
                          {ui.text("reports-2462", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="reports-2463"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2464"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2465"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2466"
                        >
                          {ui.text("reports-2467", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2468", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2468"
                        onClick={(event) => ui.activate("reports-2468", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="reports-2469"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2470"
                        >
                          {ui.text("reports-2471", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="reports-2472"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2473"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2474"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2475"
                        >
                          {ui.text("reports-2476", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2477", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2477"
                        onClick={(event) => ui.activate("reports-2477", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="reports-2478"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2479"
                        >
                          {ui.text("reports-2480", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="reports-2481"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2482"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2483"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2484"
                        >
                          {ui.text("reports-2485", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2486", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2486"
                        onClick={(event) => ui.activate("reports-2486", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="reports-2487"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2488"
                        >
                          {ui.text("reports-2489", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="reports-2490"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2491"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2492"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2493"
                        >
                          {ui.text("reports-2494", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("reports-2495", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="reports-2495"
                        onClick={(event) => ui.activate("reports-2495", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="reports-2496"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="reports-2497"
                        >
                          {ui.text("reports-2498", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="reports-2499"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2500"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="reports-2501"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="reports-2502"
                        >
                          {ui.text("reports-2503", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("reports-2504", "rc-table")}
                    hidden={true}
                    data-native-key="reports-2504"
                  >
                    <table data-native-key="reports-2505">
                      <thead data-native-key="reports-2506">
                        <tr
                          data-native-key="reports-2507"
                          onClick={(event) => ui.activate("reports-2507", event)}
                        >
                          <th
                            className={ui.className("reports-2508", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="reports-2508"
                            onClick={(event) => ui.activate("reports-2508", event)}
                          >
                            {ui.text("reports-2509", "Item")}
                          </th>
                          <th
                            className={ui.className("reports-2510", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="reports-2510"
                            onClick={(event) => ui.activate("reports-2510", event)}
                          >
                            {ui.text("reports-2511", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("reports-2512", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="reports-2512"
                            onClick={(event) => ui.activate("reports-2512", event)}
                          >
                            {ui.text("reports-2513", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("reports-2514", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="reports-2514"
                            onClick={(event) => ui.activate("reports-2514", event)}
                          >
                            {ui.text("reports-2515", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="reports-2516">
                        {ui.rows(
                          "reports-2516",
                          <>
                            {ui.visible("reports-2517") && (
                              <tr
                                data-native-key="reports-2517"
                                onClick={(event) => ui.activate("reports-2517", event)}
                              >
                                <td data-native-key="reports-2518">
                                  {ui.text("reports-2519", "Gas filter DN50")}
                                </td>
                                <td data-native-key="reports-2520">{ui.text("reports-2521", "18,400")}</td>
                                <td data-native-key="reports-2522">{ui.text("reports-2523", "24,900")}</td>
                                <td data-native-key="reports-2524">{ui.text("reports-2525", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2526") && (
                              <tr
                                data-native-key="reports-2526"
                                onClick={(event) => ui.activate("reports-2526", event)}
                              >
                                <td data-native-key="reports-2527">
                                  {ui.text("reports-2528", "Ball valve DN50")}
                                </td>
                                <td data-native-key="reports-2529">{ui.text("reports-2530", "3,150")}</td>
                                <td data-native-key="reports-2531">{ui.text("reports-2532", "4,480")}</td>
                                <td data-native-key="reports-2533">{ui.text("reports-2534", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2535") && (
                              <tr
                                data-native-key="reports-2535"
                                onClick={(event) => ui.activate("reports-2535", event)}
                              >
                                <td data-native-key="reports-2536">
                                  {ui.text("reports-2537", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="reports-2538">{ui.text("reports-2539", "9,800")}</td>
                                <td data-native-key="reports-2540">{ui.text("reports-2541", "12,250")}</td>
                                <td data-native-key="reports-2542">{ui.text("reports-2543", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2544") && (
                              <tr
                                data-native-key="reports-2544"
                                onClick={(event) => ui.activate("reports-2544", event)}
                              >
                                <td data-native-key="reports-2545">
                                  {ui.text("reports-2546", "Gas train DN80")}
                                </td>
                                <td data-native-key="reports-2547">{ui.text("reports-2548", "1,68,000")}</td>
                                <td data-native-key="reports-2549">{ui.text("reports-2550", "2,05,000")}</td>
                                <td data-native-key="reports-2551">{ui.text("reports-2552", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2553") && (
                              <tr
                                data-native-key="reports-2553"
                                onClick={(event) => ui.activate("reports-2553", event)}
                              >
                                <td data-native-key="reports-2554">
                                  {ui.text("reports-2555", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="reports-2556">{ui.text("reports-2557", "268")}</td>
                                <td data-native-key="reports-2558">{ui.text("reports-2559", "331")}</td>
                                <td data-native-key="reports-2560">{ui.text("reports-2561", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("reports-2562") && (
                              <tr
                                data-native-key="reports-2562"
                                onClick={(event) => ui.activate("reports-2562", event)}
                              >
                                <td data-native-key="reports-2563">
                                  {ui.text("reports-2564", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="reports-2565">{ui.text("reports-2566", "3,42,000")}</td>
                                <td data-native-key="reports-2567">{ui.text("reports-2568", "4,05,000")}</td>
                                <td data-native-key="reports-2569">{ui.text("reports-2570", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("reports-2571", "\n  ")}
              </div>
              {ui.text("reports-2572", "\n")}
              <div
                className={ui.className("reports-2573", "rv")}
                hidden={true}
                data-native-key="reports-2573"
              ></div>
            </div>
          </div>
        </div>
        {ui.text("reports-2575", "\n")}
        <div
          className={ui.className("reports-2576", "rc-tip")}
          hidden={true}
          data-native-key="reports-2576"
        ></div>
      </section>
    </div>
  );
}
