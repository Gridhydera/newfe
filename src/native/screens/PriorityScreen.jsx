// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function PriorityScreen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="priority">
      <section
        className={ui.className("priority-1", "mockup-section active")}
        id={"priority"}
        data-native-key="priority-1"
      >
        <div className={ui.className("priority-2", "app-shell")} data-native-key="priority-2">
          <aside className={ui.className("priority-3", "app-side")} data-native-key="priority-3">
            {ui.text("priority-4", "\n  ")}
            <a
              className={ui.className("priority-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="priority-5"
              onClick={(event) => ui.activate("priority-5", event)}
            >
              <span
                className={ui.className("priority-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="priority-6"
                onClick={(event) => ui.activate("priority-6", event)}
              ></span>
            </a>
            {ui.text("priority-7", "\n  ")}
            <nav className={ui.className("priority-8", "app-nav")} data-native-key="priority-8">
              {ui.text("priority-9", "\n    ")}
              <div className={ui.className("priority-10", "nav-group")} data-native-key="priority-10">
                <a
                  className={ui.className("priority-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="priority-11"
                  onClick={(event) => ui.activate("priority-11", event)}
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
                    data-native-key="priority-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="priority-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="priority-14"></path>
                  </svg>
                  {ui.text("priority-15", "Today ")}
                  <span
                    className={ui.className("priority-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-16"
                  >
                    {ui.text("priority-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="priority-18"
                  onClick={(event) => ui.activate("priority-18", event)}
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
                    data-native-key="priority-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="priority-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="priority-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="priority-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="priority-23"></rect>
                  </svg>
                  {ui.text("priority-24", "Dashboard ")}
                  <span
                    className={ui.className("priority-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-25"
                  >
                    {ui.text("priority-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="priority-27"
                  onClick={(event) => ui.activate("priority-27", event)}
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
                    data-native-key="priority-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="priority-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="priority-30"></path>
                  </svg>
                  {ui.text("priority-31", "Tasks")}
                  <span
                    className={ui.className("priority-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="priority-32"
                    onClick={(event) => ui.activate("priority-32", event)}
                  >
                    {ui.text("priority-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="priority-34"
                  onClick={(event) => ui.activate("priority-34", event)}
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
                    data-native-key="priority-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="priority-36"></path>
                  </svg>
                  {ui.text("priority-37", "Leads")}
                  <span
                    className={ui.className("priority-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="priority-38"
                    onClick={(event) => ui.activate("priority-38", event)}
                  >
                    {ui.text("priority-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="priority-40"
                  onClick={(event) => ui.activate("priority-40", event)}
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
                    data-native-key="priority-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="priority-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="priority-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="priority-44"></circle>
                  </svg>
                  {ui.text("priority-45", "Vendors")}
                  <span
                    className={ui.className("priority-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="priority-46"
                    onClick={(event) => ui.activate("priority-46", event)}
                  >
                    {ui.text("priority-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="priority-48"
                  onClick={(event) => ui.activate("priority-48", event)}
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
                    data-native-key="priority-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="priority-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="priority-51"></path>
                  </svg>
                  {ui.text("priority-52", "Inventory ")}
                  <span
                    className={ui.className("priority-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-53"
                  >
                    {ui.text("priority-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="priority-55"
                  onClick={(event) => ui.activate("priority-55", event)}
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
                    data-native-key="priority-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="priority-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="priority-58"></path>
                  </svg>
                  {ui.text("priority-59", "People ")}
                  <span
                    className={ui.className("priority-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-60"
                  >
                    {ui.text("priority-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="priority-62"
                  onClick={(event) => ui.activate("priority-62", event)}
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
                    data-native-key="priority-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="priority-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="priority-65"></path>
                  </svg>
                  {ui.text("priority-66", "Leave ")}
                  <span
                    className={ui.className("priority-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-67"
                  >
                    {ui.text("priority-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="priority-69"
                  onClick={(event) => ui.activate("priority-69", event)}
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
                    data-native-key="priority-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="priority-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="priority-72"
                    ></path>
                  </svg>
                  {ui.text("priority-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("priority-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="priority-74"
                  onClick={(event) => ui.activate("priority-74", event)}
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
                    data-native-key="priority-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="priority-76"
                    ></path>
                  </svg>
                  {ui.text("priority-77", "Announcements ")}
                  <span
                    className={ui.className("priority-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-78"
                  >
                    {ui.text("priority-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-80", "nav-item")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="priority-80"
                  onClick={(event) => ui.activate("priority-80", event)}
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
                    data-native-key="priority-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="priority-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="priority-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="priority-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="priority-85"></rect>
                  </svg>
                  {ui.text("priority-86", "Reports")}
                </a>
              </div>
              {ui.text("priority-87", "\n    ")}
              <div className={ui.className("priority-88", "nav-group")} data-native-key="priority-88">
                <h6 data-native-key="priority-89">{ui.text("priority-90", "Admin")}</h6>
                <a
                  className={ui.className("priority-91", "nav-item active")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="priority-91"
                  onClick={(event) => ui.activate("priority-91", event)}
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
                    data-native-key="priority-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="priority-93"
                    ></path>
                  </svg>
                  {ui.text("priority-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("priority-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="priority-95"
                  onClick={(event) => ui.activate("priority-95", event)}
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
                    data-native-key="priority-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="priority-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="priority-98"
                    ></path>
                  </svg>
                  {ui.text("priority-99", "Masters")}
                  <span
                    className={ui.className("priority-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="priority-100"
                  >
                    {ui.text("priority-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="priority-102"
                  onClick={(event) => ui.activate("priority-102", event)}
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
                    data-native-key="priority-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="priority-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="priority-105"></path>
                  </svg>
                  {ui.text("priority-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("priority-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="priority-107"
                  onClick={(event) => ui.activate("priority-107", event)}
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
                    data-native-key="priority-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="priority-109"
                    ></path>
                  </svg>
                  {ui.text("priority-110", "Offices")}
                </a>
                <a
                  className={ui.className("priority-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="priority-111"
                  onClick={(event) => ui.activate("priority-111", event)}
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
                    data-native-key="priority-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="priority-113"></path>
                  </svg>
                  {ui.text("priority-114", "System activity ")}
                  <span
                    className={ui.className("priority-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-115"
                  >
                    {ui.text("priority-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="priority-117"
                  onClick={(event) => ui.activate("priority-117", event)}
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
                    data-native-key="priority-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="priority-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="priority-120"></path>
                  </svg>
                  {ui.text("priority-121", "Reporting timings ")}
                  <span
                    className={ui.className("priority-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-122"
                  >
                    {ui.text("priority-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("priority-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="priority-124"
                  onClick={(event) => ui.activate("priority-124", event)}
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
                    data-native-key="priority-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="priority-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="priority-127"
                    ></path>
                  </svg>
                  {ui.text("priority-128", "Settings")}
                </a>
                <a
                  className={ui.className("priority-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="priority-129"
                  onClick={(event) => ui.activate("priority-129", event)}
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
                    data-native-key="priority-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="priority-131"
                    ></path>
                  </svg>
                  {ui.text("priority-132", "Trash ")}
                  <span
                    className={ui.className("priority-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="priority-133"
                  >
                    {ui.text("priority-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("priority-135", "\n  ")}
            </nav>
            {ui.text("priority-136", "\n  ")}
            <div
              className={ui.className("priority-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="priority-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("priority-138", "avatar")} data-native-key="priority-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="priority-140">
                <div className={ui.className("priority-141", "ws-name")} data-native-key="priority-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("priority-143", "ws-meta")} data-native-key="priority-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("priority-145", "\n")}
          </aside>
          <div className={ui.className("priority-146", "app-main")} data-native-key="priority-146">
            <div className={ui.className("priority-147", "topbar")} data-native-key="priority-147">
              <div data-native-key="priority-148">
                <div className={ui.className("priority-149", "crumb")} data-native-key="priority-149">
                  <a
                    href={"#priority"}
                    className={ui.className("priority-150", "v7cl")}
                    data-native-key="priority-150"
                    onClick={(event) => ui.activate("priority-150", event)}
                  >
                    {ui.text("priority-151", "Admin")}
                  </a>
                  {ui.text("priority-152", " ")}
                  <i className={ui.className("priority-153", "v7cs")} data-native-key="priority-153">
                    {ui.text("priority-154", "›")}
                  </i>
                  {ui.text("priority-155", " ")}
                  <b data-native-key="priority-156">{ui.text("priority-157", "Priority parameters")}</b>
                </div>
                <h1 data-native-key="priority-158">{ui.heading("priority-159", "Priority parameters")}</h1>
              </div>
              <span
                className={ui.className("priority-160", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="priority-160"
              >
                {ui.text("priority-161", "CR-24")}
              </span>
              <div
                className={ui.className("priority-162", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="priority-162"
                onClick={(event) => ui.activate("priority-162", event)}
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
                  data-native-key="priority-163"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="priority-164"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="priority-165"></path>
                </svg>
                {ui.text("priority-166", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="priority-167">{ui.text("priority-168", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("priority-169", "\n")}
            <div className={ui.className("priority-170", "content")} data-native-key="priority-170">
              {ui.text("priority-171", "\n  ")}
              <div className={ui.className("priority-172", "tiers")} data-native-key="priority-172">
                {ui.text("priority-173", "\n    ")}
                <div className={ui.className("priority-174", "tier hot")} data-native-key="priority-174">
                  <b data-native-key="priority-175">{ui.text("priority-176", "High · score ≥ 70")}</b>
                  {ui.text("priority-177", "Work daily. Site survey or proposal within the week.")}
                  <span className={ui.className("priority-178", "mk")} data-native-key="priority-178">
                    {ui.text("priority-179", "1")}
                  </span>
                </div>
                {ui.text("priority-180", "\n    ")}
                <div className={ui.className("priority-181", "tier warm")} data-native-key="priority-181">
                  <b data-native-key="priority-182">{ui.text("priority-183", "Medium · 45–69")}</b>
                  {ui.text("priority-184", "Weekly cadence; qualify consumption and decision-maker.")}
                </div>
                {ui.text("priority-185", "\n    ")}
                <div className={ui.className("priority-186", "tier cold")} data-native-key="priority-186">
                  <b data-native-key="priority-187">{ui.text("priority-188", "Low · < 45")}</b>
                  {ui.text("priority-189", "Nurture monthly or park On Hold.")}
                </div>
                {ui.text("priority-190", "\n  ")}
              </div>
              {ui.text("priority-191", "\n  ")}
              <div
                className={ui.className("priority-192", "grid2")}
                style={{ alignItems: "start" }}
                data-native-key="priority-192"
              >
                {ui.text("priority-193", "\n    ")}
                <div className={ui.className("priority-194", "card v11box")} data-native-key="priority-194">
                  <h3
                    className={ui.className("priority-195", "v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="priority-195"
                    onClick={(event) => ui.fold("priority-195", event)}
                  >
                    {ui.text("priority-196", "Score rubric ")}
                    <small data-native-key="priority-197">{ui.text("priority-198", "100 points")}</small>
                    <span className={ui.className("priority-199", "mk")} data-native-key="priority-199">
                      {ui.text("priority-200", "2")}
                    </span>
                    <button
                      type={"button"}
                      className={ui.className("priority-201", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="priority-201"
                      onClick={(event) => ui.activate("priority-201", event)}
                    ></button>
                  </h3>
                  {ui.text("priority-202", "\n      ")}
                  <div
                    className={ui.className("priority-203", "tablewrap")}
                    style={{ border: "0" }}
                    data-native-key="priority-203"
                  >
                    <table
                      className={ui.className("priority-204", "rubric")}
                      style={{ minWidth: "0" }}
                      data-native-key="priority-204"
                    >
                      {ui.text("priority-205", "\n        ")}
                      <thead data-native-key="priority-206">
                        <tr
                          data-native-key="priority-207"
                          onClick={(event) => ui.activate("priority-207", event)}
                        >
                          <th
                            className={ui.className("priority-208", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Factor"}
                            aria-sort={"none"}
                            data-native-key="priority-208"
                            onClick={(event) => ui.activate("priority-208", event)}
                          >
                            {ui.text("priority-209", "Factor")}
                          </th>
                          <th
                            className={ui.className("priority-210", "r gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Max"}
                            aria-sort={"none"}
                            data-native-key="priority-210"
                            onClick={(event) => ui.activate("priority-210", event)}
                          >
                            {ui.text("priority-211", "Max")}
                          </th>
                          <th
                            className={ui.className("priority-212", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Rule"}
                            aria-sort={"none"}
                            data-native-key="priority-212"
                            onClick={(event) => ui.activate("priority-212", event)}
                          >
                            {ui.text("priority-213", "Rule")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="priority-214">
                        {ui.rows(
                          "priority-214",
                          <>
                            {ui.text("priority-215", "\n        ")}
                            {ui.visible("priority-216") && (
                              <tr
                                data-native-key="priority-216"
                                onClick={(event) => ui.activate("priority-216", event)}
                              >
                                <td data-native-key="priority-217">{ui.text("priority-218", "Volume")}</td>
                                <td
                                  className={ui.className("priority-219", "r")}
                                  data-native-key="priority-219"
                                >
                                  {ui.text("priority-220", "30")}
                                </td>
                                <td data-native-key="priority-221">
                                  {ui.text(
                                    "priority-222",
                                    "LPG kg/month: ≥ 75,000 = 30 · ≥ 50,000 = 25 · ≥ 25,000 = 18 · ≥ 10,000 = 10 · any = 4 · unknown = 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.text("priority-223", "\n        ")}
                            {ui.visible("priority-224") && (
                              <tr
                                data-native-key="priority-224"
                                onClick={(event) => ui.activate("priority-224", event)}
                              >
                                <td data-native-key="priority-225">
                                  {ui.text("priority-226", "Customer saving")}
                                </td>
                                <td
                                  className={ui.className("priority-227", "r")}
                                  data-native-key="priority-227"
                                >
                                  {ui.text("priority-228", "20")}
                                </td>
                                <td data-native-key="priority-229">
                                  {ui.text(
                                    "priority-230",
                                    "₹/month at current prices: ≥ 5 L = 20 · ≥ 3 L = 16 · ≥ 1.5 L = 12 · ≥ 50 k = 7 · positive = 3 · negative = 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.text("priority-231", "\n        ")}
                            {ui.visible("priority-232") && (
                              <tr
                                data-native-key="priority-232"
                                onClick={(event) => ui.activate("priority-232", event)}
                              >
                                <td data-native-key="priority-233">{ui.text("priority-234", "Fuel fit")}</td>
                                <td
                                  className={ui.className("priority-235", "r")}
                                  data-native-key="priority-235"
                                >
                                  {ui.text("priority-236", "15")}
                                </td>
                                <td data-native-key="priority-237">
                                  {ui.text(
                                    "priority-238",
                                    "Tyre oil 15 · FO 13 · LDO 12 · HSD / SKO 10 · coal / biomass 5 · unknown 3 · already gas 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.text("priority-239", "\n        ")}
                            {ui.visible("priority-240") && (
                              <tr
                                data-native-key="priority-240"
                                onClick={(event) => ui.activate("priority-240", event)}
                              >
                                <td data-native-key="priority-241">
                                  {ui.text("priority-242", "Contact quality")}
                                </td>
                                <td
                                  className={ui.className("priority-243", "r")}
                                  data-native-key="priority-243"
                                >
                                  {ui.text("priority-244", "15")}
                                </td>
                                <td data-native-key="priority-245">
                                  {ui.text(
                                    "priority-246",
                                    "Decision-maker 8 / manager or engineer 5 / unknown 2 · +4 mobile on file · +3 email on file",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.text("priority-247", "\n        ")}
                            {ui.visible("priority-248") && (
                              <tr
                                data-native-key="priority-248"
                                onClick={(event) => ui.activate("priority-248", event)}
                              >
                                <td data-native-key="priority-249">{ui.text("priority-250", "Stage")}</td>
                                <td
                                  className={ui.className("priority-251", "r")}
                                  data-native-key="priority-251"
                                >
                                  {ui.text("priority-252", "20")}
                                </td>
                                <td data-native-key="priority-253">
                                  {ui.text(
                                    "priority-254",
                                    "New 2 · Contacted 5 · Qualified 8 · Site Survey 12 · Proposal Sent 15 · Negotiation 18 · Won 20 · On Hold 3 · Lost 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.text("priority-255", "\n        ")}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                  {ui.text("priority-256", "\n      ")}
                  <div
                    className={ui.className("priority-257", "note")}
                    style={{ marginTop: "8px" }}
                    data-native-key="priority-257"
                  >
                    {ui.text(
                      "priority-258",
                      "Thresholds and points are editable here by Admin; every lead is re-scored on save. ",
                    )}
                    <b data-native-key="priority-259">{ui.text("priority-260", "Retail Business")}</b>
                    {ui.text("priority-261", " and ")}
                    <b data-native-key="priority-262">{ui.text("priority-263", "SAAS / TEaaS")}</b>
                    {ui.text("priority-264", " leads are scored by the cards below.")}
                  </div>
                  {ui.text("priority-265", "\n    ")}
                </div>
                {ui.text("priority-266", "\n    ")}
                <div className={ui.className("priority-267", "stack")} data-native-key="priority-267">
                  {ui.text("priority-268", "\n      ")}
                  <div className={ui.className("priority-269", "card v11box")} data-native-key="priority-269">
                    <h3
                      className={ui.className("priority-270", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="priority-270"
                      onClick={(event) => ui.fold("priority-270", event)}
                    >
                      {ui.text("priority-271", "Price basis ")}
                      <small data-native-key="priority-272">
                        {ui.text("priority-273", "drives every estimate")}
                      </small>
                      <span className={ui.className("priority-274", "mk")} data-native-key="priority-274">
                        {ui.text("priority-275", "3")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("priority-276", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="priority-276"
                        onClick={(event) => ui.activate("priority-276", event)}
                      ></button>
                    </h3>
                    {ui.text("priority-277", "\n        ")}
                    <div className={ui.className("priority-278", "grid2")} data-native-key="priority-278">
                      {ui.text("priority-279", "\n          ")}
                      <div className={ui.className("priority-280", "field")} data-native-key="priority-280">
                        <label data-native-key="priority-281">
                          {ui.text("priority-282", "HPCL LPG price before GST (₹/kg)")}
                        </label>
                        <input
                          className={ui.className("priority-283", "input mono")}
                          data-native-key="priority-283"
                          value={ui.value("priority-283", "133.63")}
                          onChange={(event) => ui.change("priority-283", event.target.value, event)}
                        />
                        <span className={ui.className("priority-284", "hint")} data-native-key="priority-284">
                          {ui.text("priority-285", "Notified monthly — update on the 1st")}
                        </span>
                      </div>
                      {ui.text("priority-286", "\n          ")}
                      <div className={ui.className("priority-287", "field")} data-native-key="priority-287">
                        <label data-native-key="priority-288">
                          {ui.text("priority-289", "Prices as of")}
                        </label>
                        <input
                          className={ui.className("priority-290", "input mono")}
                          data-native-key="priority-290"
                          value={ui.value("priority-290", "Sep-2026")}
                          onChange={(event) => ui.change("priority-290", event.target.value, event)}
                        />
                      </div>
                      {ui.text("priority-291", "\n          ")}
                      <div className={ui.className("priority-292", "field")} data-native-key="priority-292">
                        <label data-native-key="priority-293">
                          {ui.text("priority-294", "Internal net-off (₹/kg)")}
                        </label>
                        <input
                          className={ui.className("priority-295", "input mono")}
                          data-native-key="priority-295"
                          value={ui.value("priority-295", "12.00")}
                          onChange={(event) => ui.change("priority-295", event.target.value, event)}
                        />
                        <span className={ui.className("priority-296", "hint")} data-native-key="priority-296">
                          {ui.text(
                            "priority-297",
                            "Used in the maths only · never in downloads or proposals",
                          )}
                          <span className={ui.className("priority-298", "mk")} data-native-key="priority-298">
                            {ui.text("priority-299", "4")}
                          </span>
                        </span>
                      </div>
                      {ui.text("priority-300", "\n          ")}
                      <div className={ui.className("priority-301", "field")} data-native-key="priority-301">
                        <label data-native-key="priority-302">
                          {ui.text("priority-303", "Transport, liquid fuel (₹/L incl. GST)")}
                        </label>
                        <input
                          className={ui.className("priority-304", "input mono")}
                          data-native-key="priority-304"
                          value={ui.value("priority-304", "2.36")}
                          onChange={(event) => ui.change("priority-304", event.target.value, event)}
                        />
                      </div>
                      {ui.text("priority-305", "\n          ")}
                      <div className={ui.className("priority-306", "field")} data-native-key="priority-306">
                        <label data-native-key="priority-307">
                          {ui.text("priority-308", "Maintenance loading (% of fuel cost)")}
                        </label>
                        <input
                          className={ui.className("priority-309", "input mono")}
                          data-native-key="priority-309"
                          value={ui.value("priority-309", "1")}
                          onChange={(event) => ui.change("priority-309", event.target.value, event)}
                        />
                      </div>
                      {ui.text("priority-310", "\n          ")}
                      <div className={ui.className("priority-311", "field")} data-native-key="priority-311">
                        <label data-native-key="priority-312">
                          {ui.text("priority-313", "Standard BOQ funded (₹)")}
                        </label>
                        <input
                          className={ui.className("priority-314", "input mono")}
                          data-native-key="priority-314"
                          value={ui.value("priority-314", "89,84,534.54")}
                          onChange={(event) => ui.change("priority-314", event.target.value, event)}
                        />
                      </div>
                      {ui.text("priority-315", "\n        ")}
                    </div>
                    {ui.text("priority-316", "\n        ")}
                    <div
                      className={ui.className("priority-317", "tablewrap")}
                      style={{ border: "0", marginTop: "12px" }}
                      data-native-key="priority-317"
                    >
                      <table
                        className={ui.className("priority-318", "pricetable")}
                        style={{ minWidth: "0" }}
                        data-native-key="priority-318"
                      >
                        <thead data-native-key="priority-319">
                          <tr
                            data-native-key="priority-320"
                            onClick={(event) => ui.activate("priority-320", event)}
                          >
                            <th
                              className={ui.className("priority-321", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Fuel"}
                              aria-sort={"none"}
                              data-native-key="priority-321"
                              onClick={(event) => ui.activate("priority-321", event)}
                            >
                              {ui.text("priority-322", "Fuel")}
                            </th>
                            <th
                              className={ui.className("priority-323", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Unit"}
                              aria-sort={"none"}
                              data-native-key="priority-323"
                              onClick={(event) => ui.activate("priority-323", event)}
                            >
                              {ui.text("priority-324", "Unit")}
                            </th>
                            <th
                              className={ui.className("priority-325", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by kg LPG / unit"}
                              aria-sort={"none"}
                              data-native-key="priority-325"
                              onClick={(event) => ui.activate("priority-325", event)}
                            >
                              {ui.text("priority-326", "kg LPG / unit")}
                            </th>
                            <th
                              className={ui.className("priority-327", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Benchmark ₹/unit"}
                              aria-sort={"none"}
                              data-native-key="priority-327"
                              onClick={(event) => ui.activate("priority-327", event)}
                            >
                              {ui.text("priority-328", "Benchmark ₹/unit")}
                            </th>
                            <th
                              className={ui.className("priority-329", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by Adder ₹/unit"}
                              aria-sort={"none"}
                              data-native-key="priority-329"
                              onClick={(event) => ui.activate("priority-329", event)}
                            >
                              {ui.text("priority-330", "Adder ₹/unit")}
                            </th>
                            <th
                              className={ui.className("priority-331", "gs-h")}
                              tabIndex={"0"}
                              title={"Sort by CO₂ kg / unit"}
                              aria-sort={"none"}
                              data-native-key="priority-331"
                              onClick={(event) => ui.activate("priority-331", event)}
                            >
                              {ui.text("priority-332", "CO₂ kg / unit")}
                            </th>
                          </tr>
                        </thead>
                        <tbody data-native-key="priority-333">
                          {ui.rows(
                            "priority-333",
                            <>
                              {ui.text("priority-334", "\n        ")}
                              {ui.visible("priority-335") && (
                                <tr
                                  data-native-key="priority-335"
                                  onClick={(event) => ui.activate("priority-335", event)}
                                >
                                  <td data-native-key="priority-336">
                                    <b data-native-key="priority-337">
                                      {ui.text("priority-338", "Furnace oil (FO)")}
                                    </b>
                                    {ui.text("priority-339", " ")}
                                    <span
                                      className={ui.className("priority-340", "muted")}
                                      data-native-key="priority-340"
                                    >
                                      {ui.text("priority-341", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-342", "mono")}
                                    data-native-key="priority-342"
                                  >
                                    {ui.text("priority-343", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-344", "mono")}
                                    data-native-key="priority-344"
                                  >
                                    {ui.text("priority-345", "0.600")}
                                  </td>
                                  <td data-native-key="priority-346">
                                    <input
                                      data-native-key="priority-347"
                                      value={ui.value("priority-347", "73.30")}
                                      onChange={(event) =>
                                        ui.change("priority-347", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-348">
                                    <input
                                      data-native-key="priority-349"
                                      value={ui.value("priority-349", "2")}
                                      onChange={(event) =>
                                        ui.change("priority-349", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-350", "mono")}
                                    data-native-key="priority-350"
                                  >
                                    {ui.text("priority-351", "3.100")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-352") && (
                                <tr
                                  data-native-key="priority-352"
                                  onClick={(event) => ui.activate("priority-352", event)}
                                >
                                  <td data-native-key="priority-353">
                                    <b data-native-key="priority-354">
                                      {ui.text("priority-355", "LSHS (low-sulphur heavy stock)")}
                                    </b>
                                    {ui.text("priority-356", " ")}
                                    <span
                                      className={ui.className("priority-357", "muted")}
                                      data-native-key="priority-357"
                                    >
                                      {ui.text("priority-358", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-359", "mono")}
                                    data-native-key="priority-359"
                                  >
                                    {ui.text("priority-360", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-361", "mono")}
                                    data-native-key="priority-361"
                                  >
                                    {ui.text("priority-362", "0.642")}
                                  </td>
                                  <td data-native-key="priority-363">
                                    <input
                                      data-native-key="priority-364"
                                      value={ui.value("priority-364", "70.00")}
                                      onChange={(event) =>
                                        ui.change("priority-364", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-365">
                                    <input
                                      data-native-key="priority-366"
                                      value={ui.value("priority-366", "2")}
                                      onChange={(event) =>
                                        ui.change("priority-366", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-367", "mono")}
                                    data-native-key="priority-367"
                                  >
                                    {ui.text("priority-368", "3.000")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-369") && (
                                <tr
                                  data-native-key="priority-369"
                                  onClick={(event) => ui.activate("priority-369", event)}
                                >
                                  <td data-native-key="priority-370">
                                    <b data-native-key="priority-371">
                                      {ui.text("priority-372", "Light diesel oil (LDO)")}
                                    </b>
                                    {ui.text("priority-373", " ")}
                                    <span
                                      className={ui.className("priority-374", "muted")}
                                      data-native-key="priority-374"
                                    >
                                      {ui.text("priority-375", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-376", "mono")}
                                    data-native-key="priority-376"
                                  >
                                    {ui.text("priority-377", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-378", "mono")}
                                    data-native-key="priority-378"
                                  >
                                    {ui.text("priority-379", "0.680")}
                                  </td>
                                  <td data-native-key="priority-380">
                                    <input
                                      data-native-key="priority-381"
                                      value={ui.value("priority-381", "107.00")}
                                      onChange={(event) =>
                                        ui.change("priority-381", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-382">
                                    <input
                                      data-native-key="priority-383"
                                      value={ui.value("priority-383", "2")}
                                      onChange={(event) =>
                                        ui.change("priority-383", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-384", "mono")}
                                    data-native-key="priority-384"
                                  >
                                    {ui.text("priority-385", "2.676")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-386") && (
                                <tr
                                  data-native-key="priority-386"
                                  onClick={(event) => ui.activate("priority-386", event)}
                                >
                                  <td data-native-key="priority-387">
                                    <b data-native-key="priority-388">
                                      {ui.text("priority-389", "HSD / diesel")}
                                    </b>
                                    {ui.text("priority-390", " ")}
                                    <span
                                      className={ui.className("priority-391", "muted")}
                                      data-native-key="priority-391"
                                    >
                                      {ui.text("priority-392", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-393", "mono")}
                                    data-native-key="priority-393"
                                  >
                                    {ui.text("priority-394", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-395", "mono")}
                                    data-native-key="priority-395"
                                  >
                                    {ui.text("priority-396", "0.650")}
                                  </td>
                                  <td data-native-key="priority-397">
                                    <input
                                      data-native-key="priority-398"
                                      value={ui.value("priority-398", "95.65")}
                                      onChange={(event) =>
                                        ui.change("priority-398", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-399">
                                    <input
                                      data-native-key="priority-400"
                                      value={ui.value("priority-400", "0")}
                                      onChange={(event) =>
                                        ui.change("priority-400", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-401", "mono")}
                                    data-native-key="priority-401"
                                  >
                                    {ui.text("priority-402", "2.676")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-403") && (
                                <tr
                                  data-native-key="priority-403"
                                  onClick={(event) => ui.activate("priority-403", event)}
                                >
                                  <td data-native-key="priority-404">
                                    <b data-native-key="priority-405">
                                      {ui.text("priority-406", "SKO / kerosene")}
                                    </b>
                                    {ui.text("priority-407", " ")}
                                    <span
                                      className={ui.className("priority-408", "muted")}
                                      data-native-key="priority-408"
                                    >
                                      {ui.text("priority-409", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-410", "mono")}
                                    data-native-key="priority-410"
                                  >
                                    {ui.text("priority-411", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-412", "mono")}
                                    data-native-key="priority-412"
                                  >
                                    {ui.text("priority-413", "0.650")}
                                  </td>
                                  <td data-native-key="priority-414">
                                    <input
                                      data-native-key="priority-415"
                                      value={ui.value("priority-415", "80.00")}
                                      onChange={(event) =>
                                        ui.change("priority-415", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-416">
                                    <input
                                      data-native-key="priority-417"
                                      value={ui.value("priority-417", "0")}
                                      onChange={(event) =>
                                        ui.change("priority-417", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-418", "mono")}
                                    data-native-key="priority-418"
                                  >
                                    {ui.text("priority-419", "2.520")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-420") && (
                                <tr
                                  data-native-key="priority-420"
                                  onClick={(event) => ui.activate("priority-420", event)}
                                >
                                  <td data-native-key="priority-421">
                                    <b data-native-key="priority-422">
                                      {ui.text("priority-423", "Tyre pyrolysis oil (sold as LDO)")}
                                    </b>
                                    {ui.text("priority-424", " ")}
                                    <span
                                      className={ui.className("priority-425", "muted")}
                                      data-native-key="priority-425"
                                    >
                                      {ui.text("priority-426", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-427", "mono")}
                                    data-native-key="priority-427"
                                  >
                                    {ui.text("priority-428", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-429", "mono")}
                                    data-native-key="priority-429"
                                  >
                                    {ui.text("priority-430", "0.500")}
                                  </td>
                                  <td data-native-key="priority-431">
                                    <input
                                      data-native-key="priority-432"
                                      value={ui.value("priority-432", "58.00")}
                                      onChange={(event) =>
                                        ui.change("priority-432", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-433">
                                    <input
                                      data-native-key="priority-434"
                                      value={ui.value("priority-434", "2")}
                                      onChange={(event) =>
                                        ui.change("priority-434", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-435", "mono")}
                                    data-native-key="priority-435"
                                  >
                                    {ui.text("priority-436", "2.676")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-437") && (
                                <tr
                                  data-native-key="priority-437"
                                  onClick={(event) => ui.activate("priority-437", event)}
                                >
                                  <td data-native-key="priority-438">
                                    <b data-native-key="priority-439">
                                      {ui.text("priority-440", "Plastic pyrolysis oil")}
                                    </b>
                                    {ui.text("priority-441", " ")}
                                    <span
                                      className={ui.className("priority-442", "muted")}
                                      data-native-key="priority-442"
                                    >
                                      {ui.text("priority-443", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-444", "mono")}
                                    data-native-key="priority-444"
                                  >
                                    {ui.text("priority-445", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-446", "mono")}
                                    data-native-key="priority-446"
                                  >
                                    {ui.text("priority-447", "0.587")}
                                  </td>
                                  <td data-native-key="priority-448">
                                    <input
                                      data-native-key="priority-449"
                                      value={ui.value("priority-449", "50.00")}
                                      onChange={(event) =>
                                        ui.change("priority-449", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-450">
                                    <input
                                      data-native-key="priority-451"
                                      value={ui.value("priority-451", "2")}
                                      onChange={(event) =>
                                        ui.change("priority-451", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-452", "mono")}
                                    data-native-key="priority-452"
                                  >
                                    {ui.text("priority-453", "2.700")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-454") && (
                                <tr
                                  data-native-key="priority-454"
                                  onClick={(event) => ui.activate("priority-454", event)}
                                >
                                  <td data-native-key="priority-455">
                                    <b data-native-key="priority-456">
                                      {ui.text("priority-457", "Used / waste lube oil")}
                                    </b>
                                    {ui.text("priority-458", " ")}
                                    <span
                                      className={ui.className("priority-459", "muted")}
                                      data-native-key="priority-459"
                                    >
                                      {ui.text("priority-460", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-461", "mono")}
                                    data-native-key="priority-461"
                                  >
                                    {ui.text("priority-462", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-463", "mono")}
                                    data-native-key="priority-463"
                                  >
                                    {ui.text("priority-464", "0.603")}
                                  </td>
                                  <td data-native-key="priority-465">
                                    <input
                                      data-native-key="priority-466"
                                      value={ui.value("priority-466", "40.00")}
                                      onChange={(event) =>
                                        ui.change("priority-466", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-467">
                                    <input
                                      data-native-key="priority-468"
                                      value={ui.value("priority-468", "2")}
                                      onChange={(event) =>
                                        ui.change("priority-468", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-469", "mono")}
                                    data-native-key="priority-469"
                                  >
                                    {ui.text("priority-470", "2.900")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-471") && (
                                <tr
                                  data-native-key="priority-471"
                                  onClick={(event) => ui.activate("priority-471", event)}
                                >
                                  <td data-native-key="priority-472">
                                    <b data-native-key="priority-473">
                                      {ui.text("priority-474", "Biodiesel (B100)")}
                                    </b>
                                    {ui.text("priority-475", " ")}
                                    <span
                                      className={ui.className("priority-476", "muted")}
                                      data-native-key="priority-476"
                                    >
                                      {ui.text("priority-477", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-478", "mono")}
                                    data-native-key="priority-478"
                                  >
                                    {ui.text("priority-479", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-480", "mono")}
                                    data-native-key="priority-480"
                                  >
                                    {ui.text("priority-481", "0.620")}
                                  </td>
                                  <td data-native-key="priority-482">
                                    <input
                                      data-native-key="priority-483"
                                      value={ui.value("priority-483", "90.00")}
                                      onChange={(event) =>
                                        ui.change("priority-483", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-484">
                                    <input
                                      data-native-key="priority-485"
                                      value={ui.value("priority-485", "0")}
                                      onChange={(event) =>
                                        ui.change("priority-485", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-486", "mono")}
                                    data-native-key="priority-486"
                                  >
                                    {ui.text("priority-487", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-488") && (
                                <tr
                                  data-native-key="priority-488"
                                  onClick={(event) => ui.activate("priority-488", event)}
                                >
                                  <td data-native-key="priority-489">
                                    <b data-native-key="priority-490">{ui.text("priority-491", "Naphtha")}</b>
                                    {ui.text("priority-492", " ")}
                                    <span
                                      className={ui.className("priority-493", "muted")}
                                      data-native-key="priority-493"
                                    >
                                      {ui.text("priority-494", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-495", "mono")}
                                    data-native-key="priority-495"
                                  >
                                    {ui.text("priority-496", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-497", "mono")}
                                    data-native-key="priority-497"
                                  >
                                    {ui.text("priority-498", "0.582")}
                                  </td>
                                  <td data-native-key="priority-499">
                                    <input
                                      data-native-key="priority-500"
                                      value={ui.value("priority-500", "75.00")}
                                      onChange={(event) =>
                                        ui.change("priority-500", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-501">
                                    <input
                                      data-native-key="priority-502"
                                      value={ui.value("priority-502", "0")}
                                      onChange={(event) =>
                                        ui.change("priority-502", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-503", "mono")}
                                    data-native-key="priority-503"
                                  >
                                    {ui.text("priority-504", "2.300")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-505") && (
                                <tr
                                  data-native-key="priority-505"
                                  onClick={(event) => ui.activate("priority-505", event)}
                                >
                                  <td data-native-key="priority-506">
                                    <b data-native-key="priority-507">
                                      {ui.text("priority-508", "Spent solvent (co-fired)")}
                                    </b>
                                    {ui.text("priority-509", " ")}
                                    <span
                                      className={ui.className("priority-510", "muted")}
                                      data-native-key="priority-510"
                                    >
                                      {ui.text("priority-511", "Liquid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-512", "mono")}
                                    data-native-key="priority-512"
                                  >
                                    {ui.text("priority-513", "L")}
                                  </td>
                                  <td
                                    className={ui.className("priority-514", "mono")}
                                    data-native-key="priority-514"
                                  >
                                    {ui.text("priority-515", "0.471")}
                                  </td>
                                  <td data-native-key="priority-516">
                                    <input
                                      data-native-key="priority-517"
                                      value={ui.value("priority-517", "10.00")}
                                      onChange={(event) =>
                                        ui.change("priority-517", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-518">
                                    <input
                                      data-native-key="priority-519"
                                      value={ui.value("priority-519", "0")}
                                      onChange={(event) =>
                                        ui.change("priority-519", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-520", "mono")}
                                    data-native-key="priority-520"
                                  >
                                    {ui.text("priority-521", "2.000")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-522") && (
                                <tr
                                  data-native-key="priority-522"
                                  onClick={(event) => ui.activate("priority-522", event)}
                                >
                                  <td data-native-key="priority-523">
                                    <b data-native-key="priority-524">
                                      {ui.text("priority-525", "Indian coal (G-grade)")}
                                    </b>
                                    {ui.text("priority-526", " ")}
                                    <span
                                      className={ui.className("priority-527", "muted")}
                                      data-native-key="priority-527"
                                    >
                                      {ui.text("priority-528", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-529", "mono")}
                                    data-native-key="priority-529"
                                  >
                                    {ui.text("priority-530", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-531", "mono")}
                                    data-native-key="priority-531"
                                  >
                                    {ui.text("priority-532", "0.242")}
                                  </td>
                                  <td data-native-key="priority-533">
                                    <input
                                      data-native-key="priority-534"
                                      value={ui.value("priority-534", "9.00")}
                                      onChange={(event) =>
                                        ui.change("priority-534", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-535">
                                    <input
                                      data-native-key="priority-536"
                                      value={ui.value("priority-536", "1")}
                                      onChange={(event) =>
                                        ui.change("priority-536", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-537", "mono")}
                                    data-native-key="priority-537"
                                  >
                                    {ui.text("priority-538", "1.610")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-539") && (
                                <tr
                                  data-native-key="priority-539"
                                  onClick={(event) => ui.activate("priority-539", event)}
                                >
                                  <td data-native-key="priority-540">
                                    <b data-native-key="priority-541">
                                      {ui.text("priority-542", "Imported coal")}
                                    </b>
                                    {ui.text("priority-543", " ")}
                                    <span
                                      className={ui.className("priority-544", "muted")}
                                      data-native-key="priority-544"
                                    >
                                      {ui.text("priority-545", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-546", "mono")}
                                    data-native-key="priority-546"
                                  >
                                    {ui.text("priority-547", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-548", "mono")}
                                    data-native-key="priority-548"
                                  >
                                    {ui.text("priority-549", "0.363")}
                                  </td>
                                  <td data-native-key="priority-550">
                                    <input
                                      data-native-key="priority-551"
                                      value={ui.value("priority-551", "13.00")}
                                      onChange={(event) =>
                                        ui.change("priority-551", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-552">
                                    <input
                                      data-native-key="priority-553"
                                      value={ui.value("priority-553", "1")}
                                      onChange={(event) =>
                                        ui.change("priority-553", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-554", "mono")}
                                    data-native-key="priority-554"
                                  >
                                    {ui.text("priority-555", "2.370")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-556") && (
                                <tr
                                  data-native-key="priority-556"
                                  onClick={(event) => ui.activate("priority-556", event)}
                                >
                                  <td data-native-key="priority-557">
                                    <b data-native-key="priority-558">{ui.text("priority-559", "Lignite")}</b>
                                    {ui.text("priority-560", " ")}
                                    <span
                                      className={ui.className("priority-561", "muted")}
                                      data-native-key="priority-561"
                                    >
                                      {ui.text("priority-562", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-563", "mono")}
                                    data-native-key="priority-563"
                                  >
                                    {ui.text("priority-564", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-565", "mono")}
                                    data-native-key="priority-565"
                                  >
                                    {ui.text("priority-566", "0.168")}
                                  </td>
                                  <td data-native-key="priority-567">
                                    <input
                                      data-native-key="priority-568"
                                      value={ui.value("priority-568", "4.00")}
                                      onChange={(event) =>
                                        ui.change("priority-568", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-569">
                                    <input
                                      data-native-key="priority-570"
                                      value={ui.value("priority-570", "1")}
                                      onChange={(event) =>
                                        ui.change("priority-570", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-571", "mono")}
                                    data-native-key="priority-571"
                                  >
                                    {ui.text("priority-572", "1.270")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-573") && (
                                <tr
                                  data-native-key="priority-573"
                                  onClick={(event) => ui.activate("priority-573", event)}
                                >
                                  <td data-native-key="priority-574">
                                    <b data-native-key="priority-575">
                                      {ui.text("priority-576", "Pet coke")}
                                    </b>
                                    {ui.text("priority-577", " ")}
                                    <span
                                      className={ui.className("priority-578", "muted")}
                                      data-native-key="priority-578"
                                    >
                                      {ui.text("priority-579", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-580", "mono")}
                                    data-native-key="priority-580"
                                  >
                                    {ui.text("priority-581", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-582", "mono")}
                                    data-native-key="priority-582"
                                  >
                                    {ui.text("priority-583", "0.522")}
                                  </td>
                                  <td data-native-key="priority-584">
                                    <input
                                      data-native-key="priority-585"
                                      value={ui.value("priority-585", "14.00")}
                                      onChange={(event) =>
                                        ui.change("priority-585", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-586">
                                    <input
                                      data-native-key="priority-587"
                                      value={ui.value("priority-587", "1")}
                                      onChange={(event) =>
                                        ui.change("priority-587", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-588", "mono")}
                                    data-native-key="priority-588"
                                  >
                                    {ui.text("priority-589", "3.270")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-590") && (
                                <tr
                                  data-native-key="priority-590"
                                  onClick={(event) => ui.activate("priority-590", event)}
                                >
                                  <td data-native-key="priority-591">
                                    <b data-native-key="priority-592">
                                      {ui.text("priority-593", "Met / foundry coke")}
                                    </b>
                                    {ui.text("priority-594", " ")}
                                    <span
                                      className={ui.className("priority-595", "muted")}
                                      data-native-key="priority-595"
                                    >
                                      {ui.text("priority-596", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-597", "mono")}
                                    data-native-key="priority-597"
                                  >
                                    {ui.text("priority-598", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-599", "mono")}
                                    data-native-key="priority-599"
                                  >
                                    {ui.text("priority-600", "0.363")}
                                  </td>
                                  <td data-native-key="priority-601">
                                    <input
                                      data-native-key="priority-602"
                                      value={ui.value("priority-602", "35.00")}
                                      onChange={(event) =>
                                        ui.change("priority-602", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-603">
                                    <input
                                      data-native-key="priority-604"
                                      value={ui.value("priority-604", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-604", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-605", "mono")}
                                    data-native-key="priority-605"
                                  >
                                    {ui.text("priority-606", "2.910")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-607") && (
                                <tr
                                  data-native-key="priority-607"
                                  onClick={(event) => ui.activate("priority-607", event)}
                                >
                                  <td data-native-key="priority-608">
                                    <b data-native-key="priority-609">
                                      {ui.text("priority-610", "Firewood")}
                                    </b>
                                    {ui.text("priority-611", " ")}
                                    <span
                                      className={ui.className("priority-612", "muted")}
                                      data-native-key="priority-612"
                                    >
                                      {ui.text("priority-613", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-614", "mono")}
                                    data-native-key="priority-614"
                                  >
                                    {ui.text("priority-615", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-616", "mono")}
                                    data-native-key="priority-616"
                                  >
                                    {ui.text("priority-617", "0.154")}
                                  </td>
                                  <td data-native-key="priority-618">
                                    <input
                                      data-native-key="priority-619"
                                      value={ui.value("priority-619", "6.00")}
                                      onChange={(event) =>
                                        ui.change("priority-619", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-620">
                                    <input
                                      data-native-key="priority-621"
                                      value={ui.value("priority-621", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-621", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-622", "mono")}
                                    data-native-key="priority-622"
                                  >
                                    {ui.text("priority-623", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-624") && (
                                <tr
                                  data-native-key="priority-624"
                                  onClick={(event) => ui.activate("priority-624", event)}
                                >
                                  <td data-native-key="priority-625">
                                    <b data-native-key="priority-626">
                                      {ui.text("priority-627", "Biomass briquettes / pellets")}
                                    </b>
                                    {ui.text("priority-628", " ")}
                                    <span
                                      className={ui.className("priority-629", "muted")}
                                      data-native-key="priority-629"
                                    >
                                      {ui.text("priority-630", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-631", "mono")}
                                    data-native-key="priority-631"
                                  >
                                    {ui.text("priority-632", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-633", "mono")}
                                    data-native-key="priority-633"
                                  >
                                    {ui.text("priority-634", "0.230")}
                                  </td>
                                  <td data-native-key="priority-635">
                                    <input
                                      data-native-key="priority-636"
                                      value={ui.value("priority-636", "8.00")}
                                      onChange={(event) =>
                                        ui.change("priority-636", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-637">
                                    <input
                                      data-native-key="priority-638"
                                      value={ui.value("priority-638", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-638", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-639", "mono")}
                                    data-native-key="priority-639"
                                  >
                                    {ui.text("priority-640", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-641") && (
                                <tr
                                  data-native-key="priority-641"
                                  onClick={(event) => ui.activate("priority-641", event)}
                                >
                                  <td data-native-key="priority-642">
                                    <b data-native-key="priority-643">
                                      {ui.text("priority-644", "Rice husk")}
                                    </b>
                                    {ui.text("priority-645", " ")}
                                    <span
                                      className={ui.className("priority-646", "muted")}
                                      data-native-key="priority-646"
                                    >
                                      {ui.text("priority-647", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-648", "mono")}
                                    data-native-key="priority-648"
                                  >
                                    {ui.text("priority-649", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-650", "mono")}
                                    data-native-key="priority-650"
                                  >
                                    {ui.text("priority-651", "0.179")}
                                  </td>
                                  <td data-native-key="priority-652">
                                    <input
                                      data-native-key="priority-653"
                                      value={ui.value("priority-653", "4.00")}
                                      onChange={(event) =>
                                        ui.change("priority-653", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-654">
                                    <input
                                      data-native-key="priority-655"
                                      value={ui.value("priority-655", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-655", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-656", "mono")}
                                    data-native-key="priority-656"
                                  >
                                    {ui.text("priority-657", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-658") && (
                                <tr
                                  data-native-key="priority-658"
                                  onClick={(event) => ui.activate("priority-658", event)}
                                >
                                  <td data-native-key="priority-659">
                                    <b data-native-key="priority-660">{ui.text("priority-661", "Bagasse")}</b>
                                    {ui.text("priority-662", " ")}
                                    <span
                                      className={ui.className("priority-663", "muted")}
                                      data-native-key="priority-663"
                                    >
                                      {ui.text("priority-664", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-665", "mono")}
                                    data-native-key="priority-665"
                                  >
                                    {ui.text("priority-666", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-667", "mono")}
                                    data-native-key="priority-667"
                                  >
                                    {ui.text("priority-668", "0.123")}
                                  </td>
                                  <td data-native-key="priority-669">
                                    <input
                                      data-native-key="priority-670"
                                      value={ui.value("priority-670", "2.50")}
                                      onChange={(event) =>
                                        ui.change("priority-670", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-671">
                                    <input
                                      data-native-key="priority-672"
                                      value={ui.value("priority-672", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-672", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-673", "mono")}
                                    data-native-key="priority-673"
                                  >
                                    {ui.text("priority-674", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-675") && (
                                <tr
                                  data-native-key="priority-675"
                                  onClick={(event) => ui.activate("priority-675", event)}
                                >
                                  <td data-native-key="priority-676">
                                    <b data-native-key="priority-677">
                                      {ui.text("priority-678", "Saw dust / wood chips")}
                                    </b>
                                    {ui.text("priority-679", " ")}
                                    <span
                                      className={ui.className("priority-680", "muted")}
                                      data-native-key="priority-680"
                                    >
                                      {ui.text("priority-681", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-682", "mono")}
                                    data-native-key="priority-682"
                                  >
                                    {ui.text("priority-683", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-684", "mono")}
                                    data-native-key="priority-684"
                                  >
                                    {ui.text("priority-685", "0.168")}
                                  </td>
                                  <td data-native-key="priority-686">
                                    <input
                                      data-native-key="priority-687"
                                      value={ui.value("priority-687", "4.00")}
                                      onChange={(event) =>
                                        ui.change("priority-687", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-688">
                                    <input
                                      data-native-key="priority-689"
                                      value={ui.value("priority-689", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-689", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-690", "mono")}
                                    data-native-key="priority-690"
                                  >
                                    {ui.text("priority-691", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-692") && (
                                <tr
                                  data-native-key="priority-692"
                                  onClick={(event) => ui.activate("priority-692", event)}
                                >
                                  <td data-native-key="priority-693">
                                    <b data-native-key="priority-694">
                                      {ui.text("priority-695", "Groundnut / coconut shell")}
                                    </b>
                                    {ui.text("priority-696", " ")}
                                    <span
                                      className={ui.className("priority-697", "muted")}
                                      data-native-key="priority-697"
                                    >
                                      {ui.text("priority-698", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-699", "mono")}
                                    data-native-key="priority-699"
                                  >
                                    {ui.text("priority-700", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-701", "mono")}
                                    data-native-key="priority-701"
                                  >
                                    {ui.text("priority-702", "0.224")}
                                  </td>
                                  <td data-native-key="priority-703">
                                    <input
                                      data-native-key="priority-704"
                                      value={ui.value("priority-704", "6.00")}
                                      onChange={(event) =>
                                        ui.change("priority-704", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-705">
                                    <input
                                      data-native-key="priority-706"
                                      value={ui.value("priority-706", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-706", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-707", "mono")}
                                    data-native-key="priority-707"
                                  >
                                    {ui.text("priority-708", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-709") && (
                                <tr
                                  data-native-key="priority-709"
                                  onClick={(event) => ui.activate("priority-709", event)}
                                >
                                  <td data-native-key="priority-710">
                                    <b data-native-key="priority-711">
                                      {ui.text("priority-712", "Agro-waste (mustard husk, cotton stalk)")}
                                    </b>
                                    {ui.text("priority-713", " ")}
                                    <span
                                      className={ui.className("priority-714", "muted")}
                                      data-native-key="priority-714"
                                    >
                                      {ui.text("priority-715", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-716", "mono")}
                                    data-native-key="priority-716"
                                  >
                                    {ui.text("priority-717", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-718", "mono")}
                                    data-native-key="priority-718"
                                  >
                                    {ui.text("priority-719", "0.196")}
                                  </td>
                                  <td data-native-key="priority-720">
                                    <input
                                      data-native-key="priority-721"
                                      value={ui.value("priority-721", "3.50")}
                                      onChange={(event) =>
                                        ui.change("priority-721", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-722">
                                    <input
                                      data-native-key="priority-723"
                                      value={ui.value("priority-723", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-723", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-724", "mono")}
                                    data-native-key="priority-724"
                                  >
                                    {ui.text("priority-725", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-726") && (
                                <tr
                                  data-native-key="priority-726"
                                  onClick={(event) => ui.activate("priority-726", event)}
                                >
                                  <td data-native-key="priority-727">
                                    <b data-native-key="priority-728">
                                      {ui.text("priority-729", "Charcoal")}
                                    </b>
                                    {ui.text("priority-730", " ")}
                                    <span
                                      className={ui.className("priority-731", "muted")}
                                      data-native-key="priority-731"
                                    >
                                      {ui.text("priority-732", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-733", "mono")}
                                    data-native-key="priority-733"
                                  >
                                    {ui.text("priority-734", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-735", "mono")}
                                    data-native-key="priority-735"
                                  >
                                    {ui.text("priority-736", "0.363")}
                                  </td>
                                  <td data-native-key="priority-737">
                                    <input
                                      data-native-key="priority-738"
                                      value={ui.value("priority-738", "30.00")}
                                      onChange={(event) =>
                                        ui.change("priority-738", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-739">
                                    <input
                                      data-native-key="priority-740"
                                      value={ui.value("priority-740", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-740", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-741", "mono")}
                                    data-native-key="priority-741"
                                  >
                                    {ui.text("priority-742", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-743") && (
                                <tr
                                  data-native-key="priority-743"
                                  onClick={(event) => ui.activate("priority-743", event)}
                                >
                                  <td data-native-key="priority-744">
                                    <b data-native-key="priority-745">
                                      {ui.text("priority-746", "Cow-dung cake")}
                                    </b>
                                    {ui.text("priority-747", " ")}
                                    <span
                                      className={ui.className("priority-748", "muted")}
                                      data-native-key="priority-748"
                                    >
                                      {ui.text("priority-749", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-750", "mono")}
                                    data-native-key="priority-750"
                                  >
                                    {ui.text("priority-751", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-752", "mono")}
                                    data-native-key="priority-752"
                                  >
                                    {ui.text("priority-753", "0.093")}
                                  </td>
                                  <td data-native-key="priority-754">
                                    <input
                                      data-native-key="priority-755"
                                      value={ui.value("priority-755", "3.00")}
                                      onChange={(event) =>
                                        ui.change("priority-755", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-756">
                                    <input
                                      data-native-key="priority-757"
                                      value={ui.value("priority-757", "0.5")}
                                      onChange={(event) =>
                                        ui.change("priority-757", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-758", "mono")}
                                    data-native-key="priority-758"
                                  >
                                    {ui.text("priority-759", "biogenic")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-760") && (
                                <tr
                                  data-native-key="priority-760"
                                  onClick={(event) => ui.activate("priority-760", event)}
                                >
                                  <td data-native-key="priority-761">
                                    <b data-native-key="priority-762">
                                      {ui.text("priority-763", "RDF / MSW pellets")}
                                    </b>
                                    {ui.text("priority-764", " ")}
                                    <span
                                      className={ui.className("priority-765", "muted")}
                                      data-native-key="priority-765"
                                    >
                                      {ui.text("priority-766", "Solid")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-767", "mono")}
                                    data-native-key="priority-767"
                                  >
                                    {ui.text("priority-768", "kg")}
                                  </td>
                                  <td
                                    className={ui.className("priority-769", "mono")}
                                    data-native-key="priority-769"
                                  >
                                    {ui.text("priority-770", "0.168")}
                                  </td>
                                  <td data-native-key="priority-771">
                                    <input
                                      data-native-key="priority-772"
                                      value={ui.value("priority-772", "2.00")}
                                      onChange={(event) =>
                                        ui.change("priority-772", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-773">
                                    <input
                                      data-native-key="priority-774"
                                      value={ui.value("priority-774", "1")}
                                      onChange={(event) =>
                                        ui.change("priority-774", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-775", "mono")}
                                    data-native-key="priority-775"
                                  >
                                    {ui.text("priority-776", "0.900")}
                                  </td>
                                </tr>
                              )}
                              {ui.visible("priority-777") && (
                                <tr
                                  data-native-key="priority-777"
                                  onClick={(event) => ui.activate("priority-777", event)}
                                >
                                  <td data-native-key="priority-778">
                                    <b data-native-key="priority-779">
                                      {ui.text(
                                        "priority-780",
                                        "Electricity (resistance / induction heating)",
                                      )}
                                    </b>
                                    {ui.text("priority-781", " ")}
                                    <span
                                      className={ui.className("priority-782", "muted")}
                                      data-native-key="priority-782"
                                    >
                                      {ui.text("priority-783", "Electric")}
                                    </span>
                                  </td>
                                  <td
                                    className={ui.className("priority-784", "mono")}
                                    data-native-key="priority-784"
                                  >
                                    {ui.text("priority-785", "kWh")}
                                  </td>
                                  <td
                                    className={ui.className("priority-786", "mono")}
                                    data-native-key="priority-786"
                                  >
                                    {ui.text("priority-787", "0.076")}
                                  </td>
                                  <td data-native-key="priority-788">
                                    <input
                                      data-native-key="priority-789"
                                      value={ui.value("priority-789", "8.50")}
                                      onChange={(event) =>
                                        ui.change("priority-789", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td data-native-key="priority-790">
                                    <input
                                      data-native-key="priority-791"
                                      value={ui.value("priority-791", "0")}
                                      onChange={(event) =>
                                        ui.change("priority-791", event.target.value, event)
                                      }
                                    />
                                  </td>
                                  <td
                                    className={ui.className("priority-792", "mono")}
                                    data-native-key="priority-792"
                                  >
                                    {ui.text("priority-793", "0.716")}
                                  </td>
                                </tr>
                              )}
                              {ui.text("priority-794", "\n        ")}
                            </>,
                          )}
                        </tbody>
                      </table>
                    </div>
                    {ui.text("priority-795", "\n        ")}
                    <div
                      className={ui.className("priority-796", "note")}
                      style={{ marginTop: "8px" }}
                      data-native-key="priority-796"
                    >
                      {ui.text(
                        "priority-797",
                        "Liquids per litre, solids per kg, electricity per kWh. FO ₹73.30 and tyre oil ₹58 are the Sep-2026 proposal figures; LDO ₹107 reproduces the KNR / K2 per-tonne numbers; every other benchmark is a placeholder for Admin to confirm from supplier invoices. Factors and NCVs are maintained in ",
                      )}
                      <b data-native-key="priority-798">{ui.text("priority-799", "Masters")}</b>
                      {ui.text("priority-800", ". LPG CO₂ 2.9816 kg/kg (GHG Protocol / IPCC 2006).")}
                    </div>
                    {ui.text("priority-801", "\n      ")}
                  </div>
                  {ui.text("priority-802", "\n      ")}
                  <div className={ui.className("priority-803", "card v11box")} data-native-key="priority-803">
                    <h3
                      className={ui.className("priority-804", "v11h")}
                      aria-expanded={"true"}
                      tabIndex={"0"}
                      data-native-key="priority-804"
                      onClick={(event) => ui.fold("priority-804", event)}
                    >
                      {ui.text("priority-805", "Follow-up cadence ")}
                      <small data-native-key="priority-806">
                        {ui.text("priority-807", "auto-suggested dates")}
                      </small>
                      <span className={ui.className("priority-808", "mk")} data-native-key="priority-808">
                        {ui.text("priority-809", "5")}
                      </span>
                      <button
                        type={"button"}
                        className={ui.className("priority-810", "v11chev")}
                        aria-label={"Fold or open this box"}
                        tabIndex={"-1"}
                        data-native-key="priority-810"
                        onClick={(event) => ui.activate("priority-810", event)}
                      ></button>
                    </h3>
                    {ui.text("priority-811", "\n        ")}
                    <div
                      className={ui.className("priority-812", "checks")}
                      style={{ gridTemplateColumns: "1fr 1fr 1fr" }}
                      data-native-key="priority-812"
                    >
                      <div data-native-key="priority-813">
                        <b data-native-key="priority-814">{ui.text("priority-815", "New")}</b>
                        {ui.text("priority-816", " +2 d")}
                      </div>
                      <div data-native-key="priority-817">
                        <b data-native-key="priority-818">{ui.text("priority-819", "Contacted")}</b>
                        {ui.text("priority-820", " +3 d")}
                      </div>
                      <div data-native-key="priority-821">
                        <b data-native-key="priority-822">{ui.text("priority-823", "Qualified")}</b>
                        {ui.text("priority-824", " +7 d")}
                      </div>
                      <div data-native-key="priority-825">
                        <b data-native-key="priority-826">{ui.text("priority-827", "Site Survey")}</b>
                        {ui.text("priority-828", " +7 d")}
                      </div>
                      <div data-native-key="priority-829">
                        <b data-native-key="priority-830">{ui.text("priority-831", "Proposal Sent")}</b>
                        {ui.text("priority-832", " +3 d")}
                      </div>
                      <div data-native-key="priority-833">
                        <b data-native-key="priority-834">{ui.text("priority-835", "Negotiation")}</b>
                        {ui.text("priority-836", " +2 d")}
                      </div>
                      <div data-native-key="priority-837">
                        <b data-native-key="priority-838">{ui.text("priority-839", "On Hold")}</b>
                        {ui.text("priority-840", " +30 d")}
                      </div>
                    </div>
                    {ui.text("priority-841", "\n      ")}
                  </div>
                  {ui.text("priority-842", "\n      ")}
                  <div className={ui.className("priority-843", "toolbar")} data-native-key="priority-843">
                    <button
                      className={ui.className("priority-844", "btn primary")}
                      type={"button"}
                      data-native-key="priority-844"
                      onClick={(event) => ui.activate("priority-844", event)}
                    >
                      {ui.text("priority-845", "Save parameters")}
                    </button>
                    <button
                      className={ui.className("priority-846", "btn")}
                      type={"button"}
                      data-native-key="priority-846"
                      onClick={(event) => ui.activate("priority-846", event)}
                    >
                      {ui.text("priority-847", "Reset to proposal defaults")}
                    </button>
                    <span className={ui.className("priority-848", "count")} data-native-key="priority-848">
                      {ui.text("priority-849", "Saved by Admin · re-scores 8 leads")}
                    </span>
                  </div>
                  {ui.text("priority-850", "\n    ")}
                </div>
                {ui.text("priority-851", "\n  ")}
              </div>
              <div
                className={ui.className("priority-852", "grid2")}
                style={{ alignItems: "start", marginTop: "16px" }}
                data-native-key="priority-852"
              >
                <div className={ui.className("priority-853", "card v11box")} data-native-key="priority-853">
                  <h3
                    className={ui.className("priority-854", "v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="priority-854"
                    onClick={(event) => ui.fold("priority-854", event)}
                  >
                    {ui.text("priority-855", "Retail Business — price list & margin ")}
                    <small data-native-key="priority-856">
                      {ui.text("priority-857", "₹ per cylinder · Admin updates monthly")}
                    </small>
                    <button
                      type={"button"}
                      className={ui.className("priority-858", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="priority-858"
                      onClick={(event) => ui.activate("priority-858", event)}
                    ></button>
                  </h3>
                  <div
                    className={ui.className("priority-859", "field")}
                    style={{ maxWidth: "220px" }}
                    data-native-key="priority-859"
                  >
                    <label data-native-key="priority-860">{ui.text("priority-861", "Prices as of")}</label>
                    <input
                      className={ui.className("priority-862", "input mono")}
                      id={"v12rpm"}
                      data-native-key="priority-862"
                      value={ui.value("priority-862", "Dec-2026")}
                      onChange={(event) => ui.change("priority-862", event.target.value, event)}
                    />
                  </div>
                  <div
                    className={ui.className("priority-863", "tablewrap")}
                    style={{ border: "0", marginTop: "8px" }}
                    data-native-key="priority-863"
                  >
                    <table className={ui.className("priority-864", "v12rp")} data-native-key="priority-864">
                      <thead data-native-key="priority-865">
                        <tr
                          data-native-key="priority-866"
                          onClick={(event) => ui.activate("priority-866", event)}
                        >
                          <th
                            className={ui.className("priority-867", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Cylinder"}
                            aria-sort={"none"}
                            data-native-key="priority-867"
                            onClick={(event) => ui.activate("priority-867", event)}
                          >
                            {ui.text("priority-868", "Cylinder")}
                          </th>
                          <th
                            className={ui.className("priority-869", "r gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Our price ₹ incl. GST"}
                            aria-sort={"none"}
                            data-native-key="priority-869"
                            onClick={(event) => ui.activate("priority-869", event)}
                          >
                            {ui.text("priority-870", "Our price ₹ incl. GST")}
                          </th>
                          <th
                            className={ui.className("priority-871", "r gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Our margin ₹ / cylinder"}
                            aria-sort={"none"}
                            data-native-key="priority-871"
                            onClick={(event) => ui.activate("priority-871", event)}
                          >
                            {ui.text("priority-872", "Our margin ₹ / cylinder")}
                          </th>
                          <th
                            className={ui.className("priority-873", "r gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="priority-873"
                            onClick={(event) => ui.activate("priority-873", event)}
                          >
                            {ui.text("priority-874", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="priority-875">
                        {ui.rows(
                          "priority-875",
                          <>
                            {ui.visible("priority-876") && (
                              <tr
                                data-c={"17 kg"}
                                data-native-key="priority-876"
                                onClick={(event) => ui.activate("priority-876", event)}
                              >
                                <td data-native-key="priority-877">
                                  <b data-native-key="priority-878">{ui.text("priority-879", "17 kg")}</b>
                                </td>
                                <td
                                  className={ui.className("priority-880", "r")}
                                  data-native-key="priority-880"
                                >
                                  <input
                                    className={ui.className("priority-881", "input mono")}
                                    data-k={"0"}
                                    data-native-key="priority-881"
                                    value={ui.value("priority-881", "1480")}
                                    onChange={(event) => ui.change("priority-881", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-882", "r")}
                                  data-native-key="priority-882"
                                >
                                  <input
                                    className={ui.className("priority-883", "input mono")}
                                    data-k={"1"}
                                    data-native-key="priority-883"
                                    value={ui.value("priority-883", "150")}
                                    onChange={(event) => ui.change("priority-883", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-884", "r mono")}
                                  data-n={""}
                                  data-native-key="priority-884"
                                  onClick={(event) => ui.activate("priority-884", event)}
                                >
                                  {ui.text("priority-885", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-886") && (
                              <tr
                                data-c={"19 kg"}
                                data-native-key="priority-886"
                                onClick={(event) => ui.activate("priority-886", event)}
                              >
                                <td data-native-key="priority-887">
                                  <b data-native-key="priority-888">{ui.text("priority-889", "19 kg")}</b>
                                </td>
                                <td
                                  className={ui.className("priority-890", "r")}
                                  data-native-key="priority-890"
                                >
                                  <input
                                    className={ui.className("priority-891", "input mono")}
                                    data-k={"0"}
                                    data-native-key="priority-891"
                                    value={ui.value("priority-891", "1690")}
                                    onChange={(event) => ui.change("priority-891", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-892", "r")}
                                  data-native-key="priority-892"
                                >
                                  <input
                                    className={ui.className("priority-893", "input mono")}
                                    data-k={"1"}
                                    data-native-key="priority-893"
                                    value={ui.value("priority-893", "165")}
                                    onChange={(event) => ui.change("priority-893", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-894", "r mono")}
                                  data-n={""}
                                  data-native-key="priority-894"
                                  onClick={(event) => ui.activate("priority-894", event)}
                                >
                                  {ui.text("priority-895", "13")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-896") && (
                              <tr
                                data-c={"21 kg"}
                                data-native-key="priority-896"
                                onClick={(event) => ui.activate("priority-896", event)}
                              >
                                <td data-native-key="priority-897">
                                  <b data-native-key="priority-898">{ui.text("priority-899", "21 kg")}</b>
                                </td>
                                <td
                                  className={ui.className("priority-900", "r")}
                                  data-native-key="priority-900"
                                >
                                  <input
                                    className={ui.className("priority-901", "input mono")}
                                    data-k={"0"}
                                    data-native-key="priority-901"
                                    value={ui.value("priority-901", "1860")}
                                    onChange={(event) => ui.change("priority-901", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-902", "r")}
                                  data-native-key="priority-902"
                                >
                                  <input
                                    className={ui.className("priority-903", "input mono")}
                                    data-k={"1"}
                                    data-native-key="priority-903"
                                    value={ui.value("priority-903", "180")}
                                    onChange={(event) => ui.change("priority-903", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-904", "r mono")}
                                  data-n={""}
                                  data-native-key="priority-904"
                                  onClick={(event) => ui.activate("priority-904", event)}
                                >
                                  {ui.text("priority-905", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-906") && (
                              <tr
                                data-c={"33 kg"}
                                data-native-key="priority-906"
                                onClick={(event) => ui.activate("priority-906", event)}
                              >
                                <td data-native-key="priority-907">
                                  <b data-native-key="priority-908">{ui.text("priority-909", "33 kg")}</b>
                                </td>
                                <td
                                  className={ui.className("priority-910", "r")}
                                  data-native-key="priority-910"
                                >
                                  <input
                                    className={ui.className("priority-911", "input mono")}
                                    data-k={"0"}
                                    data-native-key="priority-911"
                                    value={ui.value("priority-911", "2920")}
                                    onChange={(event) => ui.change("priority-911", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-912", "r")}
                                  data-native-key="priority-912"
                                >
                                  <input
                                    className={ui.className("priority-913", "input mono")}
                                    data-k={"1"}
                                    data-native-key="priority-913"
                                    value={ui.value("priority-913", "260")}
                                    onChange={(event) => ui.change("priority-913", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-914", "r mono")}
                                  data-n={""}
                                  data-native-key="priority-914"
                                  onClick={(event) => ui.activate("priority-914", event)}
                                >
                                  {ui.text("priority-915", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-916") && (
                              <tr
                                data-c={"35 kg"}
                                data-native-key="priority-916"
                                onClick={(event) => ui.activate("priority-916", event)}
                              >
                                <td data-native-key="priority-917">
                                  <b data-native-key="priority-918">{ui.text("priority-919", "35 kg")}</b>
                                </td>
                                <td
                                  className={ui.className("priority-920", "r")}
                                  data-native-key="priority-920"
                                >
                                  <input
                                    className={ui.className("priority-921", "input mono")}
                                    data-k={"0"}
                                    data-native-key="priority-921"
                                    value={ui.value("priority-921", "3090")}
                                    onChange={(event) => ui.change("priority-921", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-922", "r")}
                                  data-native-key="priority-922"
                                >
                                  <input
                                    className={ui.className("priority-923", "input mono")}
                                    data-k={"1"}
                                    data-native-key="priority-923"
                                    value={ui.value("priority-923", "275")}
                                    onChange={(event) => ui.change("priority-923", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-924", "r mono")}
                                  data-n={""}
                                  data-native-key="priority-924"
                                  onClick={(event) => ui.activate("priority-924", event)}
                                >
                                  {ui.text("priority-925", "0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-926") && (
                              <tr
                                data-c={"47.5 kg"}
                                data-native-key="priority-926"
                                onClick={(event) => ui.activate("priority-926", event)}
                              >
                                <td data-native-key="priority-927">
                                  <b data-native-key="priority-928">{ui.text("priority-929", "47.5 kg")}</b>
                                </td>
                                <td
                                  className={ui.className("priority-930", "r")}
                                  data-native-key="priority-930"
                                >
                                  <input
                                    className={ui.className("priority-931", "input mono")}
                                    data-k={"0"}
                                    data-native-key="priority-931"
                                    value={ui.value("priority-931", "4190")}
                                    onChange={(event) => ui.change("priority-931", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-932", "r")}
                                  data-native-key="priority-932"
                                >
                                  <input
                                    className={ui.className("priority-933", "input mono")}
                                    data-k={"1"}
                                    data-native-key="priority-933"
                                    value={ui.value("priority-933", "370")}
                                    onChange={(event) => ui.change("priority-933", event.target.value, event)}
                                  />
                                </td>
                                <td
                                  className={ui.className("priority-934", "r mono")}
                                  data-n={""}
                                  data-native-key="priority-934"
                                  onClick={(event) => ui.activate("priority-934", event)}
                                >
                                  {ui.text("priority-935", "9")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div
                    className={ui.className("priority-936", "grid2")}
                    style={{ marginTop: "12px" }}
                    data-native-key="priority-936"
                  >
                    <div className={ui.className("priority-937", "field")} data-native-key="priority-937">
                      <label data-native-key="priority-938">
                        {ui.text("priority-939", "Score 0 at margin / month (₹)")}
                      </label>
                      <input
                        className={ui.className("priority-940", "input mono")}
                        id={"v12lo"}
                        data-native-key="priority-940"
                        value={ui.value("priority-940", "10000")}
                        onChange={(event) => ui.change("priority-940", event.target.value, event)}
                      />
                    </div>
                    <div className={ui.className("priority-941", "field")} data-native-key="priority-941">
                      <label data-native-key="priority-942">
                        {ui.text("priority-943", "Score 100 at margin / month (₹)")}
                      </label>
                      <input
                        className={ui.className("priority-944", "input mono")}
                        id={"v12hi"}
                        data-native-key="priority-944"
                        value={ui.value("priority-944", "500000")}
                        onChange={(event) => ui.change("priority-944", event.target.value, event)}
                      />
                    </div>
                  </div>
                  <div
                    className={ui.className("priority-945", "note")}
                    style={{ marginTop: "8px" }}
                    data-native-key="priority-945"
                  >
                    {ui.text(
                      "priority-946",
                      "Margin = cylinders/month × (our margin − discount we offer). Score is a straight line between the two values above; High ≥ 70 · Medium 45–69 · Low < 45. Our price fills each new cylinder line; the engineer can change it on the lead. Deal value = cylinders/month × our price × 12. ",
                    )}
                    <span id={"v12rps"} data-native-key="priority-947"></span>
                  </div>
                </div>
                <div className={ui.className("priority-948", "card v11box")} data-native-key="priority-948">
                  <h3
                    className={ui.className("priority-949", "v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="priority-949"
                    onClick={(event) => ui.fold("priority-949", event)}
                  >
                    {ui.text("priority-950", "SAAS / TEaaS — score rubric ")}
                    <small data-native-key="priority-951">
                      {ui.text("priority-952", "100 points · Industrial rubric on the heat load")}
                    </small>
                    <button
                      type={"button"}
                      className={ui.className("priority-953", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="priority-953"
                      onClick={(event) => ui.activate("priority-953", event)}
                    ></button>
                  </h3>
                  <div
                    className={ui.className("priority-954", "tablewrap")}
                    style={{ border: "0" }}
                    data-native-key="priority-954"
                  >
                    <table
                      className={ui.className("priority-955", "rubric")}
                      style={{ minWidth: "0" }}
                      data-native-key="priority-955"
                    >
                      <thead data-native-key="priority-956">
                        <tr
                          data-native-key="priority-957"
                          onClick={(event) => ui.activate("priority-957", event)}
                        >
                          <th
                            className={ui.className("priority-958", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Factor"}
                            aria-sort={"none"}
                            data-native-key="priority-958"
                            onClick={(event) => ui.activate("priority-958", event)}
                          >
                            {ui.text("priority-959", "Factor")}
                          </th>
                          <th
                            className={ui.className("priority-960", "r gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Max"}
                            aria-sort={"none"}
                            data-native-key="priority-960"
                            onClick={(event) => ui.activate("priority-960", event)}
                          >
                            {ui.text("priority-961", "Max")}
                          </th>
                          <th
                            className={ui.className("priority-962", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Rule"}
                            aria-sort={"none"}
                            data-native-key="priority-962"
                            onClick={(event) => ui.activate("priority-962", event)}
                          >
                            {ui.text("priority-963", "Rule")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="priority-964">
                        {ui.rows(
                          "priority-964",
                          <>
                            {ui.visible("priority-965") && (
                              <tr
                                data-native-key="priority-965"
                                onClick={(event) => ui.activate("priority-965", event)}
                              >
                                <td data-native-key="priority-966">{ui.text("priority-967", "Heat load")}</td>
                                <td
                                  className={ui.className("priority-968", "r")}
                                  data-native-key="priority-968"
                                >
                                  {ui.text("priority-969", "30")}
                                </td>
                                <td data-native-key="priority-970">
                                  {ui.text(
                                    "priority-971",
                                    "kcal/hr (boiler = steam kg/hr × 600): ≥ 30 L = 30 · ≥ 15 L = 25 · ≥ 7.5 L = 18 · ≥ 3 L = 10 · any = 4 · unknown = 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-972") && (
                              <tr
                                data-native-key="priority-972"
                                onClick={(event) => ui.activate("priority-972", event)}
                              >
                                <td data-native-key="priority-973">
                                  {ui.text("priority-974", "Customer saving")}
                                </td>
                                <td
                                  className={ui.className("priority-975", "r")}
                                  data-native-key="priority-975"
                                >
                                  {ui.text("priority-976", "20")}
                                </td>
                                <td data-native-key="priority-977">
                                  {ui.text(
                                    "priority-978",
                                    "fuel bill today − TEaaS bill, ₹/month: ≥ 5 L = 20 · ≥ 3 L = 16 · ≥ 1.5 L = 12 · ≥ 50 k = 7 · positive = 3 · negative or unknown = 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-979") && (
                              <tr
                                data-native-key="priority-979"
                                onClick={(event) => ui.activate("priority-979", event)}
                              >
                                <td data-native-key="priority-980">
                                  {ui.text("priority-981", "Fuel today")}
                                </td>
                                <td
                                  className={ui.className("priority-982", "r")}
                                  data-native-key="priority-982"
                                >
                                  {ui.text("priority-983", "15")}
                                </td>
                                <td data-native-key="priority-984">
                                  {ui.text(
                                    "priority-985",
                                    "Tyre oil 15 · FO / LSHS 13 · LDO 12 · HSD / SKO 10 · coal / biomass 5 · unknown 3 · already gas 0",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-986") && (
                              <tr
                                data-native-key="priority-986"
                                onClick={(event) => ui.activate("priority-986", event)}
                              >
                                <td data-native-key="priority-987">
                                  {ui.text("priority-988", "Contact quality")}
                                </td>
                                <td
                                  className={ui.className("priority-989", "r")}
                                  data-native-key="priority-989"
                                >
                                  {ui.text("priority-990", "15")}
                                </td>
                                <td data-native-key="priority-991">
                                  {ui.text(
                                    "priority-992",
                                    "Decision-maker 8 / manager or engineer 5 / unknown 2 · +4 contact on file · +3 email on file",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.visible("priority-993") && (
                              <tr
                                data-native-key="priority-993"
                                onClick={(event) => ui.activate("priority-993", event)}
                              >
                                <td data-native-key="priority-994">{ui.text("priority-995", "Stage")}</td>
                                <td
                                  className={ui.className("priority-996", "r")}
                                  data-native-key="priority-996"
                                >
                                  {ui.text("priority-997", "20")}
                                </td>
                                <td data-native-key="priority-998">
                                  {ui.text("priority-999", "Same as Industrial")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div
                    className={ui.className("priority-1000", "note")}
                    style={{ marginTop: "8px" }}
                    data-native-key="priority-1000"
                  >
                    {ui.text(
                      "priority-1001",
                      "Tariffs (₹ per tonne of steam, ₹ per 1,000 kcal) and the contract tenure are entered on each lead.",
                    )}
                  </div>
                </div>
              </div>
              <div
                className={ui.className("priority-1002", "card v7pb v11box")}
                style={{ marginTop: "16px" }}
                data-native-key="priority-1002"
              >
                <h3
                  className={ui.className("priority-1003", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="priority-1003"
                  onClick={(event) => ui.fold("priority-1003", event)}
                >
                  {ui.text("priority-1004", "Price basis history ")}
                  <small data-native-key="priority-1005">
                    {ui.text("priority-1006", "7 records · used by every report")}
                  </small>
                  <button
                    type={"button"}
                    className={ui.className("priority-1007", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="priority-1007"
                    onClick={(event) => ui.activate("priority-1007", event)}
                  ></button>
                </h3>
                <div
                  className={ui.className("priority-1008", "note")}
                  style={{ margin: "0 0 10px" }}
                  data-native-key="priority-1008"
                >
                  {ui.text(
                    "priority-1009",
                    "A record is kept on the 1st of every month and whenever an admin changes a price. Each record applies ",
                  )}
                  <b data-native-key="priority-1010">{ui.text("priority-1011", "from")}</b>
                  {ui.text("priority-1012", " its start date ")}
                  <b data-native-key="priority-1013">{ui.text("priority-1014", "until")}</b>
                  {ui.text(
                    "priority-1015",
                    " the date you set — or, if none, until the next record starts. Estimates, scores and every report use the record in force on that date. Next monthly record: ",
                  )}
                  <b data-native-key="priority-1016">{ui.text("priority-1017", "01-Jan-2027")}</b>
                  {ui.text("priority-1018", ".")}
                </div>
                <div className={ui.className("priority-1019", "tablewrap")} data-native-key="priority-1019">
                  <table className={ui.className("priority-1020", "v7pbt")} data-native-key="priority-1020">
                    <thead data-native-key="priority-1021">
                      <tr
                        data-native-key="priority-1022"
                        onClick={(event) => ui.activate("priority-1022", event)}
                      >
                        <th
                          className={ui.className("priority-1023", "sno")}
                          data-native-key="priority-1023"
                          onClick={(event) => ui.activate("priority-1023", event)}
                        >
                          {ui.text("priority-1024", "S.No")}
                        </th>
                        <th
                          data-native-key="priority-1025"
                          onClick={(event) => ui.activate("priority-1025", event)}
                        ></th>
                        <th
                          className={ui.className("priority-1026", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Applies"}
                          aria-sort={"none"}
                          data-native-key="priority-1026"
                          onClick={(event) => ui.activate("priority-1026", event)}
                        >
                          {ui.text("priority-1027", "Applies")}
                        </th>
                        <th
                          className={ui.className("priority-1028", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="priority-1028"
                          onClick={(event) => ui.activate("priority-1028", event)}
                        >
                          {ui.text("priority-1029", "Month")}
                        </th>
                        <th
                          className={ui.className("priority-1030", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="priority-1030"
                          onClick={(event) => ui.activate("priority-1030", event)}
                        >
                          {ui.text("priority-1031", "LPG ₹/kg")}
                        </th>
                        <th
                          className={ui.className("priority-1032", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="priority-1032"
                          onClick={(event) => ui.activate("priority-1032", event)}
                        >
                          {ui.text("priority-1033", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("priority-1034", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="priority-1034"
                          onClick={(event) => ui.activate("priority-1034", event)}
                        >
                          {ui.text("priority-1035", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("priority-1036", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="priority-1036"
                          onClick={(event) => ui.activate("priority-1036", event)}
                        >
                          {ui.text("priority-1037", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("priority-1038", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Tyre oil ₹/L"}
                          aria-sort={"none"}
                          data-native-key="priority-1038"
                          onClick={(event) => ui.activate("priority-1038", event)}
                        >
                          {ui.text("priority-1039", "Tyre oil ₹/L")}
                        </th>
                        <th
                          className={ui.className("priority-1040", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Coal ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="priority-1040"
                          onClick={(event) => ui.activate("priority-1040", event)}
                        >
                          {ui.text("priority-1041", "Coal ₹/kg")}
                        </th>
                        <th
                          className={ui.className("priority-1042", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Transport"}
                          aria-sort={"none"}
                          data-native-key="priority-1042"
                          onClick={(event) => ui.activate("priority-1042", event)}
                        >
                          {ui.text("priority-1043", "Transport")}
                        </th>
                        <th
                          className={ui.className("priority-1044", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Why"}
                          aria-sort={"none"}
                          data-native-key="priority-1044"
                          onClick={(event) => ui.activate("priority-1044", event)}
                        >
                          {ui.text("priority-1045", "Why")}
                        </th>
                        <th
                          className={ui.className("priority-1046", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by By"}
                          aria-sort={"none"}
                          data-native-key="priority-1046"
                          onClick={(event) => ui.activate("priority-1046", event)}
                        >
                          {ui.text("priority-1047", "By")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="priority-1048">
                      {ui.rows(
                        "priority-1048",
                        <>
                          {ui.visible("priority-1049") && (
                            <tr
                              data-pbid={"PB-013"}
                              className={ui.className("priority-1049", "on")}
                              data-native-key="priority-1049"
                              onClick={(event) => ui.activate("priority-1049", event)}
                            >
                              <td
                                className={ui.className("priority-1050", "sno")}
                                data-native-key="priority-1050"
                              >
                                {ui.text("priority-1051", "1")}
                              </td>
                              <td
                                className={ui.className("priority-1052", "nowrap")}
                                data-native-key="priority-1052"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1053", "btn sm")}
                                  data-pbedit={"PB-013"}
                                  data-native-key="priority-1053"
                                  onClick={(event) => ui.activate("priority-1053", event)}
                                >
                                  {ui.text("priority-1054", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1055", "nowrap")}
                                data-native-key="priority-1055"
                              >
                                <b data-native-key="priority-1056">
                                  {ui.text("priority-1057", "01-Dec-2026")}
                                </b>
                                {ui.text("priority-1058", " → ")}
                                <span
                                  className={ui.className("priority-1059", "muted")}
                                  data-native-key="priority-1059"
                                >
                                  {ui.text("priority-1060", "until changed")}
                                </span>
                                {ui.text("priority-1061", " ")}
                                <span
                                  className={ui.className("priority-1062", "pill active")}
                                  data-native-key="priority-1062"
                                >
                                  {ui.text("priority-1063", "in force")}
                                </span>
                                <small
                                  className={ui.className("priority-1064", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1064"
                                >
                                  {ui.text("priority-1065", "PB-013")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1066", "nowrap")}
                                data-native-key="priority-1066"
                              >
                                {ui.text("priority-1067", "Dec-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1068", "r mono")}
                                data-native-key="priority-1068"
                              >
                                {ui.text("priority-1069", "129.70")}
                              </td>
                              <td
                                className={ui.className("priority-1070", "r mono")}
                                data-native-key="priority-1070"
                              >
                                {ui.text("priority-1071", "111.50")}
                              </td>
                              <td
                                className={ui.className("priority-1072", "r mono")}
                                data-native-key="priority-1072"
                              >
                                {ui.text("priority-1073", "74.80")}
                              </td>
                              <td
                                className={ui.className("priority-1074", "r mono")}
                                data-native-key="priority-1074"
                              >
                                {ui.text("priority-1075", "96.90")}
                              </td>
                              <td
                                className={ui.className("priority-1076", "r mono")}
                                data-native-key="priority-1076"
                              >
                                {ui.text("priority-1077", "59.00")}
                              </td>
                              <td
                                className={ui.className("priority-1078", "r mono")}
                                data-native-key="priority-1078"
                              >
                                {ui.text("priority-1079", "9.20")}
                              </td>
                              <td
                                className={ui.className("priority-1080", "r mono")}
                                data-native-key="priority-1080"
                              >
                                {ui.text("priority-1081", "2.40")}
                              </td>
                              <td
                                className={ui.className("priority-1082", "v7pbwhy")}
                                data-native-key="priority-1082"
                              >
                                {ui.text("priority-1083", "Monthly · HPCL notified price")}
                              </td>
                              <td
                                className={ui.className("priority-1084", "nowrap")}
                                data-native-key="priority-1084"
                              >
                                {ui.text("priority-1085", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1086", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1086"
                                >
                                  {ui.text("priority-1087", "2026-12-01 09:55")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("priority-1088") && (
                            <tr
                              data-pbid={"PB-012"}
                              className={ui.className("priority-1088", "")}
                              data-native-key="priority-1088"
                              onClick={(event) => ui.activate("priority-1088", event)}
                            >
                              <td
                                className={ui.className("priority-1089", "sno")}
                                data-native-key="priority-1089"
                              >
                                {ui.text("priority-1090", "2")}
                              </td>
                              <td
                                className={ui.className("priority-1091", "nowrap")}
                                data-native-key="priority-1091"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1092", "btn sm")}
                                  data-pbedit={"PB-012"}
                                  data-native-key="priority-1092"
                                  onClick={(event) => ui.activate("priority-1092", event)}
                                >
                                  {ui.text("priority-1093", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1094", "nowrap")}
                                data-native-key="priority-1094"
                              >
                                <b data-native-key="priority-1095">
                                  {ui.text("priority-1096", "16-Nov-2026")}
                                </b>
                                {ui.text("priority-1097", " → ")}
                                <span
                                  className={ui.className("priority-1098", "muted")}
                                  data-native-key="priority-1098"
                                >
                                  {ui.text("priority-1099", "30-Nov-2026")}
                                </span>
                                <small
                                  className={ui.className("priority-1100", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1100"
                                >
                                  {ui.text("priority-1101", "PB-012")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1102", "nowrap")}
                                data-native-key="priority-1102"
                              >
                                {ui.text("priority-1103", "Nov-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1104", "r mono")}
                                data-native-key="priority-1104"
                              >
                                {ui.text("priority-1105", "131.85")}
                              </td>
                              <td
                                className={ui.className("priority-1106", "r mono")}
                                data-native-key="priority-1106"
                              >
                                {ui.text("priority-1107", "111.50")}
                              </td>
                              <td
                                className={ui.className("priority-1108", "r mono")}
                                data-native-key="priority-1108"
                              >
                                {ui.text("priority-1109", "74.40")}
                              </td>
                              <td
                                className={ui.className("priority-1110", "r mono")}
                                data-native-key="priority-1110"
                              >
                                {ui.text("priority-1111", "96.40")}
                              </td>
                              <td
                                className={ui.className("priority-1112", "r mono")}
                                data-native-key="priority-1112"
                              >
                                {ui.text("priority-1113", "59.00")}
                              </td>
                              <td
                                className={ui.className("priority-1114", "r mono")}
                                data-native-key="priority-1114"
                              >
                                {ui.text("priority-1115", "9.20")}
                              </td>
                              <td
                                className={ui.className("priority-1116", "r mono")}
                                data-native-key="priority-1116"
                              >
                                {ui.text("priority-1117", "2.40")}
                              </td>
                              <td
                                className={ui.className("priority-1118", "v7pbwhy")}
                                data-native-key="priority-1118"
                              >
                                {ui.text(
                                  "priority-1119",
                                  "Changed by admin · LDO up ₹2.50/L after the refinery revision",
                                )}
                              </td>
                              <td
                                className={ui.className("priority-1120", "nowrap")}
                                data-native-key="priority-1120"
                              >
                                {ui.text("priority-1121", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1122", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1122"
                                >
                                  {ui.text("priority-1123", "2026-11-16 15:30")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("priority-1124") && (
                            <tr
                              data-pbid={"PB-011"}
                              className={ui.className("priority-1124", "")}
                              data-native-key="priority-1124"
                              onClick={(event) => ui.activate("priority-1124", event)}
                            >
                              <td
                                className={ui.className("priority-1125", "sno")}
                                data-native-key="priority-1125"
                              >
                                {ui.text("priority-1126", "3")}
                              </td>
                              <td
                                className={ui.className("priority-1127", "nowrap")}
                                data-native-key="priority-1127"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1128", "btn sm")}
                                  data-pbedit={"PB-011"}
                                  data-native-key="priority-1128"
                                  onClick={(event) => ui.activate("priority-1128", event)}
                                >
                                  {ui.text("priority-1129", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1130", "nowrap")}
                                data-native-key="priority-1130"
                              >
                                <b data-native-key="priority-1131">
                                  {ui.text("priority-1132", "01-Nov-2026")}
                                </b>
                                {ui.text("priority-1133", " → ")}
                                <span
                                  className={ui.className("priority-1134", "muted")}
                                  data-native-key="priority-1134"
                                >
                                  {ui.text("priority-1135", "15-Nov-2026")}
                                </span>
                                <small
                                  className={ui.className("priority-1136", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1136"
                                >
                                  {ui.text("priority-1137", "PB-011")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1138", "nowrap")}
                                data-native-key="priority-1138"
                              >
                                {ui.text("priority-1139", "Nov-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1140", "r mono")}
                                data-native-key="priority-1140"
                              >
                                {ui.text("priority-1141", "131.85")}
                              </td>
                              <td
                                className={ui.className("priority-1142", "r mono")}
                                data-native-key="priority-1142"
                              >
                                {ui.text("priority-1143", "109.00")}
                              </td>
                              <td
                                className={ui.className("priority-1144", "r mono")}
                                data-native-key="priority-1144"
                              >
                                {ui.text("priority-1145", "74.40")}
                              </td>
                              <td
                                className={ui.className("priority-1146", "r mono")}
                                data-native-key="priority-1146"
                              >
                                {ui.text("priority-1147", "96.40")}
                              </td>
                              <td
                                className={ui.className("priority-1148", "r mono")}
                                data-native-key="priority-1148"
                              >
                                {ui.text("priority-1149", "59.00")}
                              </td>
                              <td
                                className={ui.className("priority-1150", "r mono")}
                                data-native-key="priority-1150"
                              >
                                {ui.text("priority-1151", "9.20")}
                              </td>
                              <td
                                className={ui.className("priority-1152", "r mono")}
                                data-native-key="priority-1152"
                              >
                                {ui.text("priority-1153", "2.40")}
                              </td>
                              <td
                                className={ui.className("priority-1154", "v7pbwhy")}
                                data-native-key="priority-1154"
                              >
                                {ui.text("priority-1155", "Monthly · HPCL notified price")}
                              </td>
                              <td
                                className={ui.className("priority-1156", "nowrap")}
                                data-native-key="priority-1156"
                              >
                                {ui.text("priority-1157", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1158", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1158"
                                >
                                  {ui.text("priority-1159", "2026-11-01 10:10")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("priority-1160") && (
                            <tr
                              data-pbid={"PB-010"}
                              className={ui.className("priority-1160", "")}
                              data-native-key="priority-1160"
                              onClick={(event) => ui.activate("priority-1160", event)}
                            >
                              <td
                                className={ui.className("priority-1161", "sno")}
                                data-native-key="priority-1161"
                              >
                                {ui.text("priority-1162", "4")}
                              </td>
                              <td
                                className={ui.className("priority-1163", "nowrap")}
                                data-native-key="priority-1163"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1164", "btn sm")}
                                  data-pbedit={"PB-010"}
                                  data-native-key="priority-1164"
                                  onClick={(event) => ui.activate("priority-1164", event)}
                                >
                                  {ui.text("priority-1165", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1166", "nowrap")}
                                data-native-key="priority-1166"
                              >
                                <b data-native-key="priority-1167">
                                  {ui.text("priority-1168", "01-Oct-2026")}
                                </b>
                                {ui.text("priority-1169", " → ")}
                                <span
                                  className={ui.className("priority-1170", "muted")}
                                  data-native-key="priority-1170"
                                >
                                  {ui.text("priority-1171", "31-Oct-2026")}
                                </span>
                                <small
                                  className={ui.className("priority-1172", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1172"
                                >
                                  {ui.text("priority-1173", "PB-010")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1174", "nowrap")}
                                data-native-key="priority-1174"
                              >
                                {ui.text("priority-1175", "Oct-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1176", "r mono")}
                                data-native-key="priority-1176"
                              >
                                {ui.text("priority-1177", "135.10")}
                              </td>
                              <td
                                className={ui.className("priority-1178", "r mono")}
                                data-native-key="priority-1178"
                              >
                                {ui.text("priority-1179", "108.20")}
                              </td>
                              <td
                                className={ui.className("priority-1180", "r mono")}
                                data-native-key="priority-1180"
                              >
                                {ui.text("priority-1181", "73.90")}
                              </td>
                              <td
                                className={ui.className("priority-1182", "r mono")}
                                data-native-key="priority-1182"
                              >
                                {ui.text("priority-1183", "96.10")}
                              </td>
                              <td
                                className={ui.className("priority-1184", "r mono")}
                                data-native-key="priority-1184"
                              >
                                {ui.text("priority-1185", "58.00")}
                              </td>
                              <td
                                className={ui.className("priority-1186", "r mono")}
                                data-native-key="priority-1186"
                              >
                                {ui.text("priority-1187", "9.00")}
                              </td>
                              <td
                                className={ui.className("priority-1188", "r mono")}
                                data-native-key="priority-1188"
                              >
                                {ui.text("priority-1189", "2.36")}
                              </td>
                              <td
                                className={ui.className("priority-1190", "v7pbwhy")}
                                data-native-key="priority-1190"
                              >
                                {ui.text("priority-1191", "Monthly · HPCL notified price")}
                              </td>
                              <td
                                className={ui.className("priority-1192", "nowrap")}
                                data-native-key="priority-1192"
                              >
                                {ui.text("priority-1193", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1194", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1194"
                                >
                                  {ui.text("priority-1195", "2026-10-01 09:40")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("priority-1196") && (
                            <tr
                              data-pbid={"PB-009"}
                              className={ui.className("priority-1196", "")}
                              data-native-key="priority-1196"
                              onClick={(event) => ui.activate("priority-1196", event)}
                            >
                              <td
                                className={ui.className("priority-1197", "sno")}
                                data-native-key="priority-1197"
                              >
                                {ui.text("priority-1198", "5")}
                              </td>
                              <td
                                className={ui.className("priority-1199", "nowrap")}
                                data-native-key="priority-1199"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1200", "btn sm")}
                                  data-pbedit={"PB-009"}
                                  data-native-key="priority-1200"
                                  onClick={(event) => ui.activate("priority-1200", event)}
                                >
                                  {ui.text("priority-1201", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1202", "nowrap")}
                                data-native-key="priority-1202"
                              >
                                <b data-native-key="priority-1203">
                                  {ui.text("priority-1204", "01-Sep-2026")}
                                </b>
                                {ui.text("priority-1205", " → ")}
                                <span
                                  className={ui.className("priority-1206", "muted")}
                                  data-native-key="priority-1206"
                                >
                                  {ui.text("priority-1207", "30-Sep-2026")}
                                </span>
                                <small
                                  className={ui.className("priority-1208", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1208"
                                >
                                  {ui.text("priority-1209", "PB-009")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1210", "nowrap")}
                                data-native-key="priority-1210"
                              >
                                {ui.text("priority-1211", "Sep-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1212", "r mono")}
                                data-native-key="priority-1212"
                              >
                                {ui.text("priority-1213", "133.63")}
                              </td>
                              <td
                                className={ui.className("priority-1214", "r mono")}
                                data-native-key="priority-1214"
                              >
                                {ui.text("priority-1215", "107.00")}
                              </td>
                              <td
                                className={ui.className("priority-1216", "r mono")}
                                data-native-key="priority-1216"
                              >
                                {ui.text("priority-1217", "73.30")}
                              </td>
                              <td
                                className={ui.className("priority-1218", "r mono")}
                                data-native-key="priority-1218"
                              >
                                {ui.text("priority-1219", "95.65")}
                              </td>
                              <td
                                className={ui.className("priority-1220", "r mono")}
                                data-native-key="priority-1220"
                              >
                                {ui.text("priority-1221", "58.00")}
                              </td>
                              <td
                                className={ui.className("priority-1222", "r mono")}
                                data-native-key="priority-1222"
                              >
                                {ui.text("priority-1223", "9.00")}
                              </td>
                              <td
                                className={ui.className("priority-1224", "r mono")}
                                data-native-key="priority-1224"
                              >
                                {ui.text("priority-1225", "2.36")}
                              </td>
                              <td
                                className={ui.className("priority-1226", "v7pbwhy")}
                                data-native-key="priority-1226"
                              >
                                {ui.text("priority-1227", "Monthly · HPCL notified price")}
                              </td>
                              <td
                                className={ui.className("priority-1228", "nowrap")}
                                data-native-key="priority-1228"
                              >
                                {ui.text("priority-1229", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1230", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1230"
                                >
                                  {ui.text("priority-1231", "2026-09-01 10:20")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("priority-1232") && (
                            <tr
                              data-pbid={"PB-008"}
                              className={ui.className("priority-1232", "")}
                              data-native-key="priority-1232"
                              onClick={(event) => ui.activate("priority-1232", event)}
                            >
                              <td
                                className={ui.className("priority-1233", "sno")}
                                data-native-key="priority-1233"
                              >
                                {ui.text("priority-1234", "6")}
                              </td>
                              <td
                                className={ui.className("priority-1235", "nowrap")}
                                data-native-key="priority-1235"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1236", "btn sm")}
                                  data-pbedit={"PB-008"}
                                  data-native-key="priority-1236"
                                  onClick={(event) => ui.activate("priority-1236", event)}
                                >
                                  {ui.text("priority-1237", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1238", "nowrap")}
                                data-native-key="priority-1238"
                              >
                                <b data-native-key="priority-1239">
                                  {ui.text("priority-1240", "01-Aug-2026")}
                                </b>
                                {ui.text("priority-1241", " → ")}
                                <span
                                  className={ui.className("priority-1242", "muted")}
                                  data-native-key="priority-1242"
                                >
                                  {ui.text("priority-1243", "31-Aug-2026")}
                                </span>
                                <small
                                  className={ui.className("priority-1244", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1244"
                                >
                                  {ui.text("priority-1245", "PB-008")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1246", "nowrap")}
                                data-native-key="priority-1246"
                              >
                                {ui.text("priority-1247", "Aug-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1248", "r mono")}
                                data-native-key="priority-1248"
                              >
                                {ui.text("priority-1249", "130.15")}
                              </td>
                              <td
                                className={ui.className("priority-1250", "r mono")}
                                data-native-key="priority-1250"
                              >
                                {ui.text("priority-1251", "105.80")}
                              </td>
                              <td
                                className={ui.className("priority-1252", "r mono")}
                                data-native-key="priority-1252"
                              >
                                {ui.text("priority-1253", "72.00")}
                              </td>
                              <td
                                className={ui.className("priority-1254", "r mono")}
                                data-native-key="priority-1254"
                              >
                                {ui.text("priority-1255", "94.60")}
                              </td>
                              <td
                                className={ui.className("priority-1256", "r mono")}
                                data-native-key="priority-1256"
                              >
                                {ui.text("priority-1257", "57.00")}
                              </td>
                              <td
                                className={ui.className("priority-1258", "r mono")}
                                data-native-key="priority-1258"
                              >
                                {ui.text("priority-1259", "8.80")}
                              </td>
                              <td
                                className={ui.className("priority-1260", "r mono")}
                                data-native-key="priority-1260"
                              >
                                {ui.text("priority-1261", "2.30")}
                              </td>
                              <td
                                className={ui.className("priority-1262", "v7pbwhy")}
                                data-native-key="priority-1262"
                              >
                                {ui.text("priority-1263", "Monthly · HPCL notified price")}
                              </td>
                              <td
                                className={ui.className("priority-1264", "nowrap")}
                                data-native-key="priority-1264"
                              >
                                {ui.text("priority-1265", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1266", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1266"
                                >
                                  {ui.text("priority-1267", "2026-08-01 09:50")}
                                </small>
                              </td>
                            </tr>
                          )}
                          {ui.visible("priority-1268") && (
                            <tr
                              data-pbid={"PB-007"}
                              className={ui.className("priority-1268", "")}
                              data-native-key="priority-1268"
                              onClick={(event) => ui.activate("priority-1268", event)}
                            >
                              <td
                                className={ui.className("priority-1269", "sno")}
                                data-native-key="priority-1269"
                              >
                                {ui.text("priority-1270", "7")}
                              </td>
                              <td
                                className={ui.className("priority-1271", "nowrap")}
                                data-native-key="priority-1271"
                              >
                                <button
                                  type={"button"}
                                  className={ui.className("priority-1272", "btn sm")}
                                  data-pbedit={"PB-007"}
                                  data-native-key="priority-1272"
                                  onClick={(event) => ui.activate("priority-1272", event)}
                                >
                                  {ui.text("priority-1273", "Edit")}
                                </button>
                              </td>
                              <td
                                className={ui.className("priority-1274", "nowrap")}
                                data-native-key="priority-1274"
                              >
                                <b data-native-key="priority-1275">
                                  {ui.text("priority-1276", "01-Jul-2026")}
                                </b>
                                {ui.text("priority-1277", " → ")}
                                <span
                                  className={ui.className("priority-1278", "muted")}
                                  data-native-key="priority-1278"
                                >
                                  {ui.text("priority-1279", "31-Jul-2026")}
                                </span>
                                <small
                                  className={ui.className("priority-1280", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1280"
                                >
                                  {ui.text("priority-1281", "PB-007")}
                                </small>
                              </td>
                              <td
                                className={ui.className("priority-1282", "nowrap")}
                                data-native-key="priority-1282"
                              >
                                {ui.text("priority-1283", "Jul-2026")}
                              </td>
                              <td
                                className={ui.className("priority-1284", "r mono")}
                                data-native-key="priority-1284"
                              >
                                {ui.text("priority-1285", "128.40")}
                              </td>
                              <td
                                className={ui.className("priority-1286", "r mono")}
                                data-native-key="priority-1286"
                              >
                                {ui.text("priority-1287", "104.50")}
                              </td>
                              <td
                                className={ui.className("priority-1288", "r mono")}
                                data-native-key="priority-1288"
                              >
                                {ui.text("priority-1289", "71.20")}
                              </td>
                              <td
                                className={ui.className("priority-1290", "r mono")}
                                data-native-key="priority-1290"
                              >
                                {ui.text("priority-1291", "94.10")}
                              </td>
                              <td
                                className={ui.className("priority-1292", "r mono")}
                                data-native-key="priority-1292"
                              >
                                {ui.text("priority-1293", "56.00")}
                              </td>
                              <td
                                className={ui.className("priority-1294", "r mono")}
                                data-native-key="priority-1294"
                              >
                                {ui.text("priority-1295", "8.80")}
                              </td>
                              <td
                                className={ui.className("priority-1296", "r mono")}
                                data-native-key="priority-1296"
                              >
                                {ui.text("priority-1297", "2.30")}
                              </td>
                              <td
                                className={ui.className("priority-1298", "v7pbwhy")}
                                data-native-key="priority-1298"
                              >
                                {ui.text("priority-1299", "Monthly · HPCL notified price")}
                              </td>
                              <td
                                className={ui.className("priority-1300", "nowrap")}
                                data-native-key="priority-1300"
                              >
                                {ui.text("priority-1301", "Rajender Reddy")}
                                <small
                                  className={ui.className("priority-1302", "muted")}
                                  style={{ display: "block" }}
                                  data-native-key="priority-1302"
                                >
                                  {ui.text("priority-1303", "2026-07-01 10:05")}
                                </small>
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
                <div
                  className={ui.className("priority-1304", "toolbar")}
                  style={{ marginTop: "10px", display: "flex", gap: "8px", flexWrap: "wrap" }}
                  data-native-key="priority-1304"
                >
                  <button
                    type={"button"}
                    className={ui.className("priority-1305", "btn v7pbm")}
                    data-native-key="priority-1305"
                    onClick={(event) => ui.activate("priority-1305", event)}
                  >
                    {ui.text("priority-1306", "+ New record (choose dates)")}
                  </button>
                  <button
                    type={"button"}
                    className={ui.className("priority-1307", "btn v7pbc")}
                    data-native-key="priority-1307"
                    onClick={(event) => ui.activate("priority-1307", event)}
                  >
                    {ui.text("priority-1308", "Download history (CSV)")}
                  </button>
                  <span
                    className={ui.className("priority-1309", "muted")}
                    style={{ fontSize: "12px", alignSelf: "center" }}
                    data-native-key="priority-1309"
                  >
                    {ui.text("priority-1310", "Changing a price above and pressing ")}
                    <b data-native-key="priority-1311">{ui.text("priority-1312", "Save parameters")}</b>
                    {ui.text("priority-1313", " also adds a record, from today.")}
                  </span>
                </div>
              </div>
              {ui.text("priority-1314", "\n")}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
