// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report17Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-17">
      <section
        className={ui.className("report-17-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-17-1"
      >
        <div className={ui.className("report-17-2", "app-shell")} data-native-key="report-17-2">
          <aside className={ui.className("report-17-3", "app-side")} data-native-key="report-17-3">
            {ui.text("report-17-4", "\n  ")}
            <a
              className={ui.className("report-17-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-17-5"
              onClick={(event) => ui.activate("report-17-5", event)}
            >
              <span
                className={ui.className("report-17-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-17-6"
                onClick={(event) => ui.activate("report-17-6", event)}
              ></span>
            </a>
            {ui.text("report-17-7", "\n  ")}
            <nav className={ui.className("report-17-8", "app-nav")} data-native-key="report-17-8">
              {ui.text("report-17-9", "\n    ")}
              <div className={ui.className("report-17-10", "nav-group")} data-native-key="report-17-10">
                <a
                  className={ui.className("report-17-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-17-11"
                  onClick={(event) => ui.activate("report-17-11", event)}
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
                    data-native-key="report-17-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-17-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-17-14"></path>
                  </svg>
                  {ui.text("report-17-15", "Today ")}
                  <span
                    className={ui.className("report-17-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-16"
                  >
                    {ui.text("report-17-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-17-18"
                  onClick={(event) => ui.activate("report-17-18", event)}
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
                    data-native-key="report-17-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-17-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-17-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-17-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-17-23"></rect>
                  </svg>
                  {ui.text("report-17-24", "Dashboard ")}
                  <span
                    className={ui.className("report-17-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-25"
                  >
                    {ui.text("report-17-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-17-27"
                  onClick={(event) => ui.activate("report-17-27", event)}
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
                    data-native-key="report-17-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-17-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-17-30"></path>
                  </svg>
                  {ui.text("report-17-31", "Tasks")}
                  <span
                    className={ui.className("report-17-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-17-32"
                    onClick={(event) => ui.activate("report-17-32", event)}
                  >
                    {ui.text("report-17-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-17-34"
                  onClick={(event) => ui.activate("report-17-34", event)}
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
                    data-native-key="report-17-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-17-36"></path>
                  </svg>
                  {ui.text("report-17-37", "Leads")}
                  <span
                    className={ui.className("report-17-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-17-38"
                    onClick={(event) => ui.activate("report-17-38", event)}
                  >
                    {ui.text("report-17-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-17-40"
                  onClick={(event) => ui.activate("report-17-40", event)}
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
                    data-native-key="report-17-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-17-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-17-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-17-44"></circle>
                  </svg>
                  {ui.text("report-17-45", "Vendors")}
                  <span
                    className={ui.className("report-17-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-17-46"
                    onClick={(event) => ui.activate("report-17-46", event)}
                  >
                    {ui.text("report-17-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-17-48"
                  onClick={(event) => ui.activate("report-17-48", event)}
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
                    data-native-key="report-17-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-17-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-17-51"></path>
                  </svg>
                  {ui.text("report-17-52", "Inventory ")}
                  <span
                    className={ui.className("report-17-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-53"
                  >
                    {ui.text("report-17-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-17-55"
                  onClick={(event) => ui.activate("report-17-55", event)}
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
                    data-native-key="report-17-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-17-57"></circle>
                    <path
                      d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"}
                      data-native-key="report-17-58"
                    ></path>
                  </svg>
                  {ui.text("report-17-59", "People ")}
                  <span
                    className={ui.className("report-17-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-60"
                  >
                    {ui.text("report-17-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-17-62"
                  onClick={(event) => ui.activate("report-17-62", event)}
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
                    data-native-key="report-17-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-17-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-17-65"></path>
                  </svg>
                  {ui.text("report-17-66", "Leave ")}
                  <span
                    className={ui.className("report-17-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-67"
                  >
                    {ui.text("report-17-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-17-69"
                  onClick={(event) => ui.activate("report-17-69", event)}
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
                    data-native-key="report-17-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-17-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-17-72"
                    ></path>
                  </svg>
                  {ui.text("report-17-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-17-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-17-74"
                  onClick={(event) => ui.activate("report-17-74", event)}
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
                    data-native-key="report-17-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-17-76"
                    ></path>
                  </svg>
                  {ui.text("report-17-77", "Announcements ")}
                  <span
                    className={ui.className("report-17-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-78"
                  >
                    {ui.text("report-17-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-17-80"
                  onClick={(event) => ui.activate("report-17-80", event)}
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
                    data-native-key="report-17-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-17-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-17-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-17-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-17-85"></rect>
                  </svg>
                  {ui.text("report-17-86", "Reports")}
                </a>
              </div>
              {ui.text("report-17-87", "\n    ")}
              <div className={ui.className("report-17-88", "nav-group")} data-native-key="report-17-88">
                <h6 data-native-key="report-17-89">{ui.text("report-17-90", "Admin")}</h6>
                <a
                  className={ui.className("report-17-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-17-91"
                  onClick={(event) => ui.activate("report-17-91", event)}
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
                    data-native-key="report-17-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-17-93"
                    ></path>
                  </svg>
                  {ui.text("report-17-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-17-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-17-95"
                  onClick={(event) => ui.activate("report-17-95", event)}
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
                    data-native-key="report-17-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-17-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-17-98"
                    ></path>
                  </svg>
                  {ui.text("report-17-99", "Masters")}
                  <span
                    className={ui.className("report-17-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-17-100"
                  >
                    {ui.text("report-17-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-17-102"
                  onClick={(event) => ui.activate("report-17-102", event)}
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
                    data-native-key="report-17-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-17-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-17-105"></path>
                  </svg>
                  {ui.text("report-17-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-17-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-17-107"
                  onClick={(event) => ui.activate("report-17-107", event)}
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
                    data-native-key="report-17-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-17-109"
                    ></path>
                  </svg>
                  {ui.text("report-17-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-17-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-17-111"
                  onClick={(event) => ui.activate("report-17-111", event)}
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
                    data-native-key="report-17-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-17-113"></path>
                  </svg>
                  {ui.text("report-17-114", "System activity ")}
                  <span
                    className={ui.className("report-17-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-115"
                  >
                    {ui.text("report-17-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-17-117"
                  onClick={(event) => ui.activate("report-17-117", event)}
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
                    data-native-key="report-17-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-17-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-17-120"></path>
                  </svg>
                  {ui.text("report-17-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-17-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-122"
                  >
                    {ui.text("report-17-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-17-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-17-124"
                  onClick={(event) => ui.activate("report-17-124", event)}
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
                    data-native-key="report-17-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-17-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-17-127"
                    ></path>
                  </svg>
                  {ui.text("report-17-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-17-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-17-129"
                  onClick={(event) => ui.activate("report-17-129", event)}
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
                    data-native-key="report-17-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-17-131"
                    ></path>
                  </svg>
                  {ui.text("report-17-132", "Trash ")}
                  <span
                    className={ui.className("report-17-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-17-133"
                  >
                    {ui.text("report-17-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-17-135", "\n  ")}
            </nav>
            {ui.text("report-17-136", "\n  ")}
            <div
              className={ui.className("report-17-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-17-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-17-138", "avatar")} data-native-key="report-17-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-17-140">
                <div className={ui.className("report-17-141", "ws-name")} data-native-key="report-17-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-17-143", "ws-meta")} data-native-key="report-17-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-17-145", "\n")}
          </aside>
          <div className={ui.className("report-17-146", "app-main")} data-native-key="report-17-146">
            <div className={ui.className("report-17-147", "topbar")} data-native-key="report-17-147">
              <div data-native-key="report-17-148">
                <div className={ui.className("report-17-149", "crumb")} data-native-key="report-17-149">
                  <a
                    href={"#"}
                    className={ui.className("report-17-150", "rv-crumb")}
                    data-native-key="report-17-150"
                    onClick={(event) => ui.activate("report-17-150", event)}
                  >
                    {ui.text("report-17-151", "Reports")}
                  </a>
                  {ui.text("report-17-152", " › ")}
                  <b data-native-key="report-17-153">
                    {ui.text("report-17-154", "Report 16 · SAAS - TEaaS pipeline")}
                  </b>
                </div>
                <h1 data-native-key="report-17-155">{ui.heading("report-17-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-17-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-17-157"
              >
                {ui.text("report-17-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-17-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-17-159"
                onClick={(event) => ui.activate("report-17-159", event)}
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
                  data-native-key="report-17-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-17-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-17-162"></path>
                </svg>
                {ui.text("report-17-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-17-164">{ui.text("report-17-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-17-166", "\n")}
            <div className={ui.className("report-17-167", "content rpt")} data-native-key="report-17-167">
              {ui.text("report-17-168", "\n  ")}
              <div
                className={ui.className("report-17-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-169"
                onClick={(event) => ui.activate("report-17-169", event)}
              >
                <div className={ui.className("report-17-170", "v7libh")} data-native-key="report-17-170">
                  <div data-native-key="report-17-171">
                    <h3 data-native-key="report-17-172" onClick={(event) => ui.fold("report-17-172", event)}>
                      {ui.text("report-17-173", "Report library ")}
                      <small data-native-key="report-17-174">
                        <span
                          className={ui.className("report-17-175", "v12rn")}
                          data-native-key="report-17-175"
                        >
                          {ui.text("report-17-176", "16")}
                        </span>
                        {ui.text(
                          "report-17-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-17-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-17-178"
                    >
                      {ui.text(
                        "report-17-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-17-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-17-180"
                    value={ui.value("report-17-180", "")}
                    onChange={(event) => ui.change("report-17-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-17-181", "v7libg")} data-native-key="report-17-181">
                  <div
                    className={ui.className("report-17-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-17-182"
                    onClick={(event) => ui.activate("report-17-182", event)}
                  >
                    <div className={ui.className("report-17-183", "n")} data-native-key="report-17-183">
                      {ui.text("report-17-184", "01")}
                    </div>
                    <div className={ui.className("report-17-185", "b")} data-native-key="report-17-185">
                      <b data-native-key="report-17-186">{ui.text("report-17-187", "Lead pipeline")}</b>
                      <small data-native-key="report-17-188">
                        {ui.text(
                          "report-17-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-190", "rv-open")}
                        data-native-key="report-17-190"
                      >
                        {ui.text("report-17-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-17-192"
                    onClick={(event) => ui.activate("report-17-192", event)}
                  >
                    <div className={ui.className("report-17-193", "n")} data-native-key="report-17-193">
                      {ui.text("report-17-194", "02")}
                    </div>
                    <div className={ui.className("report-17-195", "b")} data-native-key="report-17-195">
                      <b data-native-key="report-17-196">{ui.text("report-17-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-17-198">
                        {ui.text(
                          "report-17-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-200", "rv-open")}
                        data-native-key="report-17-200"
                      >
                        {ui.text("report-17-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-17-202"
                    onClick={(event) => ui.activate("report-17-202", event)}
                  >
                    <div className={ui.className("report-17-203", "n")} data-native-key="report-17-203">
                      {ui.text("report-17-204", "03")}
                    </div>
                    <div className={ui.className("report-17-205", "b")} data-native-key="report-17-205">
                      <b data-native-key="report-17-206">{ui.text("report-17-207", "Tasks")}</b>
                      <small data-native-key="report-17-208">
                        {ui.text(
                          "report-17-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-210", "rv-open")}
                        data-native-key="report-17-210"
                      >
                        {ui.text("report-17-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-17-212"
                    onClick={(event) => ui.activate("report-17-212", event)}
                  >
                    <div className={ui.className("report-17-213", "n")} data-native-key="report-17-213">
                      {ui.text("report-17-214", "04")}
                    </div>
                    <div className={ui.className("report-17-215", "b")} data-native-key="report-17-215">
                      <b data-native-key="report-17-216">{ui.text("report-17-217", "Team performance")}</b>
                      <small data-native-key="report-17-218">
                        {ui.text(
                          "report-17-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-220", "rv-open")}
                        data-native-key="report-17-220"
                      >
                        {ui.text("report-17-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-17-222"
                    onClick={(event) => ui.activate("report-17-222", event)}
                  >
                    <div className={ui.className("report-17-223", "n")} data-native-key="report-17-223">
                      {ui.text("report-17-224", "05")}
                    </div>
                    <div className={ui.className("report-17-225", "b")} data-native-key="report-17-225">
                      <b data-native-key="report-17-226">{ui.text("report-17-227", "Field day report")}</b>
                      <small data-native-key="report-17-228">
                        {ui.text(
                          "report-17-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-230", "rv-open")}
                        data-native-key="report-17-230"
                      >
                        {ui.text("report-17-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-17-232"
                    onClick={(event) => ui.activate("report-17-232", event)}
                  >
                    <div className={ui.className("report-17-233", "n")} data-native-key="report-17-233">
                      {ui.text("report-17-234", "06")}
                    </div>
                    <div className={ui.className("report-17-235", "b")} data-native-key="report-17-235">
                      <b data-native-key="report-17-236">{ui.text("report-17-237", "Site check-ins")}</b>
                      <small data-native-key="report-17-238">
                        {ui.text(
                          "report-17-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-240", "rv-open")}
                        data-native-key="report-17-240"
                      >
                        {ui.text("report-17-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-17-242"
                    onClick={(event) => ui.activate("report-17-242", event)}
                  >
                    <div className={ui.className("report-17-243", "n")} data-native-key="report-17-243">
                      {ui.text("report-17-244", "07")}
                    </div>
                    <div className={ui.className("report-17-245", "b")} data-native-key="report-17-245">
                      <b data-native-key="report-17-246">{ui.text("report-17-247", "Attendance")}</b>
                      <small data-native-key="report-17-248">
                        {ui.text(
                          "report-17-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-250", "rv-open")}
                        data-native-key="report-17-250"
                      >
                        {ui.text("report-17-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-17-252"
                    onClick={(event) => ui.activate("report-17-252", event)}
                  >
                    <div className={ui.className("report-17-253", "n")} data-native-key="report-17-253">
                      {ui.text("report-17-254", "08")}
                    </div>
                    <div className={ui.className("report-17-255", "b")} data-native-key="report-17-255">
                      <b data-native-key="report-17-256">{ui.text("report-17-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-17-258">
                        {ui.text(
                          "report-17-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-260", "rv-open")}
                        data-native-key="report-17-260"
                      >
                        {ui.text("report-17-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-17-262"
                    onClick={(event) => ui.activate("report-17-262", event)}
                  >
                    <div className={ui.className("report-17-263", "n")} data-native-key="report-17-263">
                      {ui.text("report-17-264", "09")}
                    </div>
                    <div className={ui.className("report-17-265", "b")} data-native-key="report-17-265">
                      <b data-native-key="report-17-266">
                        {ui.text("report-17-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-17-268">
                        {ui.text(
                          "report-17-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-270", "rv-open")}
                        data-native-key="report-17-270"
                      >
                        {ui.text("report-17-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-17-272"
                    onClick={(event) => ui.activate("report-17-272", event)}
                  >
                    <div className={ui.className("report-17-273", "n")} data-native-key="report-17-273">
                      {ui.text("report-17-274", "10")}
                    </div>
                    <div className={ui.className("report-17-275", "b")} data-native-key="report-17-275">
                      <b data-native-key="report-17-276">{ui.text("report-17-277", "Purchase orders")}</b>
                      <small data-native-key="report-17-278">
                        {ui.text(
                          "report-17-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-280", "rv-open")}
                        data-native-key="report-17-280"
                      >
                        {ui.text("report-17-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-17-282"
                    onClick={(event) => ui.activate("report-17-282", event)}
                  >
                    <div className={ui.className("report-17-283", "n")} data-native-key="report-17-283">
                      {ui.text("report-17-284", "11")}
                    </div>
                    <div className={ui.className("report-17-285", "b")} data-native-key="report-17-285">
                      <b data-native-key="report-17-286">{ui.text("report-17-287", "Proposals")}</b>
                      <small data-native-key="report-17-288">
                        {ui.text(
                          "report-17-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-290", "rv-open")}
                        data-native-key="report-17-290"
                      >
                        {ui.text("report-17-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-17-292"
                    onClick={(event) => ui.activate("report-17-292", event)}
                  >
                    <div className={ui.className("report-17-293", "n")} data-native-key="report-17-293">
                      {ui.text("report-17-294", "12")}
                    </div>
                    <div className={ui.className("report-17-295", "b")} data-native-key="report-17-295">
                      <b data-native-key="report-17-296">{ui.text("report-17-297", "System activity")}</b>
                      <small data-native-key="report-17-298">
                        {ui.text(
                          "report-17-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-300", "rv-open")}
                        data-native-key="report-17-300"
                      >
                        {ui.text("report-17-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-17-302"
                    onClick={(event) => ui.activate("report-17-302", event)}
                  >
                    <div className={ui.className("report-17-303", "n")} data-native-key="report-17-303">
                      {ui.text("report-17-304", "13")}
                    </div>
                    <div className={ui.className("report-17-305", "b")} data-native-key="report-17-305">
                      <b data-native-key="report-17-306">{ui.text("report-17-307", "Price basis history")}</b>
                      <small data-native-key="report-17-308">
                        {ui.text(
                          "report-17-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-310", "rv-open")}
                        data-native-key="report-17-310"
                      >
                        {ui.text("report-17-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-17-312"
                    onClick={(event) => ui.activate("report-17-312", event)}
                  >
                    <div className={ui.className("report-17-313", "n")} data-native-key="report-17-313">
                      {ui.text("report-17-314", "14")}
                    </div>
                    <div className={ui.className("report-17-315", "b")} data-native-key="report-17-315">
                      <b data-native-key="report-17-316">
                        {ui.text("report-17-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-17-318">
                        {ui.text(
                          "report-17-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-320", "rv-open")}
                        data-native-key="report-17-320"
                      >
                        {ui.text("report-17-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-17-322"
                    onClick={(event) => ui.activate("report-17-322", event)}
                  >
                    <div className={ui.className("report-17-323", "n")} data-native-key="report-17-323">
                      {ui.text("report-17-324", "15")}
                    </div>
                    <div className={ui.className("report-17-325", "b")} data-native-key="report-17-325">
                      <b data-native-key="report-17-326">
                        {ui.text("report-17-327", "Retail Business leads")}
                      </b>
                      <small data-native-key="report-17-328">
                        {ui.text(
                          "report-17-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-330", "rv-open")}
                        data-native-key="report-17-330"
                      >
                        {ui.text("report-17-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-17-332"
                    onClick={(event) => ui.activate("report-17-332", event)}
                  >
                    <div className={ui.className("report-17-333", "n")} data-native-key="report-17-333">
                      {ui.text("report-17-334", "16")}
                    </div>
                    <div className={ui.className("report-17-335", "b")} data-native-key="report-17-335">
                      <b data-native-key="report-17-336">
                        {ui.text("report-17-337", "SAAS / TEaaS pipeline")}
                      </b>
                      <small data-native-key="report-17-338">
                        {ui.text(
                          "report-17-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-340", "rv-open")}
                        data-native-key="report-17-340"
                      >
                        {ui.text("report-17-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-17-342"
                    onClick={(event) => ui.activate("report-17-342", event)}
                  >
                    <div className={ui.className("report-17-343", "n")} data-native-key="report-17-343">
                      {ui.text("report-17-344", "17")}
                    </div>
                    <div className={ui.className("report-17-345", "b")} data-native-key="report-17-345">
                      <b data-native-key="report-17-346">
                        {ui.text("report-17-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-17-348">
                        {ui.text(
                          "report-17-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-17-350", "rv-open")}
                        data-native-key="report-17-350"
                      >
                        {ui.text("report-17-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-17-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-352"
                onClick={(event) => ui.activate("report-17-352", event)}
              >
                {ui.text("report-17-353", "\n    ")}
                <label data-native-key="report-17-354">
                  {ui.text("report-17-355", "Date range")}
                  <select
                    className={ui.className("report-17-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-17-356"
                    value={ui.value("report-17-356", "6")}
                    onChange={(event) => ui.change("report-17-356", event.target.value, event)}
                  >
                    <option data-native-key="report-17-357">{ui.text("report-17-358", "Today")}</option>
                    <option data-native-key="report-17-359">{ui.text("report-17-360", "Yesterday")}</option>
                    <option data-native-key="report-17-361">{ui.text("report-17-362", "Last week")}</option>
                    <option data-native-key="report-17-363">
                      {ui.text("report-17-364", "Last 3 months")}
                    </option>
                    <option data-native-key="report-17-365">
                      {ui.text("report-17-366", "Last 6 months")}
                    </option>
                    <option data-native-key="report-17-367">
                      {ui.text("report-17-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-17-369">
                      {ui.text("report-17-370", "Custom dates…")}
                    </option>
                  </select>
                </label>
                <span
                  className={ui.className("report-17-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-17-371"
                >
                  <label data-native-key="report-17-372">
                    {ui.text("report-17-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-17-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-17-374"
                      value={ui.value("report-17-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-17-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-17-375">
                    {ui.text("report-17-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-17-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-17-377"
                      value={ui.value("report-17-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-17-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-17-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-17-378"
                    onClick={(event) => ui.activate("report-17-378", event)}
                  >
                    {ui.text("report-17-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-17-380", "\n    ")}
                <label data-native-key="report-17-381">
                  {ui.text("report-17-382", "State")}
                  <select
                    className={ui.className("report-17-383", "select")}
                    id={"rptState"}
                    data-native-key="report-17-383"
                    value={ui.value("report-17-383", "all")}
                    onChange={(event) => ui.change("report-17-383", event.target.value, event)}
                  >
                    <option data-native-key="report-17-384">{ui.text("report-17-385", "All states")}</option>
                    <option data-native-key="report-17-386">{ui.text("report-17-387", "Telangana")}</option>
                    <option data-native-key="report-17-388">
                      {ui.text("report-17-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-17-390">{ui.text("report-17-391", "Karnataka")}</option>
                    <option data-native-key="report-17-392">{ui.text("report-17-393", "Odisha")}</option>
                    <option data-native-key="report-17-394">{ui.text("report-17-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-17-396", "\n    ")}
                <label data-native-key="report-17-397">
                  {ui.text("report-17-398", "Sales engineer")}
                  <select
                    className={ui.className("report-17-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-17-399"
                    value={ui.value("report-17-399", "all")}
                    onChange={(event) => ui.change("report-17-399", event.target.value, event)}
                  >
                    <option data-native-key="report-17-400">
                      {ui.text("report-17-401", "All engineers")}
                    </option>
                    <option data-native-key="report-17-402">
                      {ui.text("report-17-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-17-404">
                      {ui.text("report-17-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-17-406">
                      {ui.text("report-17-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-17-408">
                      {ui.text("report-17-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-17-410">
                      {ui.text("report-17-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-17-412">
                      {ui.text("report-17-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-17-414">
                      {ui.text("report-17-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-17-416">
                      {ui.text("report-17-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-17-418">
                      {ui.text("report-17-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-17-420">
                      {ui.text("report-17-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-17-422", "\n    ")}
                <span
                  className={ui.className("report-17-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-17-423"
                >
                  {ui.text("report-17-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-17-425"></span>
                {ui.text("report-17-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-17-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-17-427"
                  onClick={(event) => ui.activate("report-17-427", event)}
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
                    data-native-key="report-17-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-17-429"></path>
                  </svg>
                  {ui.text("report-17-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-17-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-17-431"
                  onClick={(event) => ui.activate("report-17-431", event)}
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
                    data-native-key="report-17-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-17-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-17-434"></path>
                  </svg>
                  {ui.text("report-17-435", " Download PDF")}
                </button>
                <span className={ui.className("report-17-436", "mk")} data-native-key="report-17-436">
                  {ui.text("report-17-437", "1")}
                </span>
                {ui.text("report-17-438", "\n  ")}
              </div>
              {ui.text("report-17-439", "\n  ")}
              <div
                className={ui.className("report-17-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-440"
                onClick={(event) => ui.activate("report-17-440", event)}
              ></div>
              {ui.text("report-17-441", "\n  ")}
              <div
                className={ui.className("report-17-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-442"
                onClick={(event) => ui.activate("report-17-442", event)}
              >
                <div className={ui.className("report-17-443", "rk")} data-native-key="report-17-443">
                  <div className={ui.className("report-17-444", "l")} data-native-key="report-17-444">
                    {ui.text("report-17-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-17-446", "v")} data-native-key="report-17-446">
                    {ui.text("report-17-447", "53")}
                  </div>
                  <div className={ui.className("report-17-448", "s")} data-native-key="report-17-448">
                    <span className={ui.className("report-17-449", "dl")} data-native-key="report-17-449">
                      {ui.text("report-17-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-451", "kpi-sp")}
                    data-native-key="report-17-451"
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
                      data-native-key="report-17-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-17-454", "rk")} data-native-key="report-17-454">
                  <div className={ui.className("report-17-455", "l")} data-native-key="report-17-455">
                    {ui.text("report-17-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-17-457", "v")} data-native-key="report-17-457">
                    {ui.text("report-17-458", "26")}
                  </div>
                  <div className={ui.className("report-17-459", "s")} data-native-key="report-17-459">
                    <span className={ui.className("report-17-460", "dl")} data-native-key="report-17-460">
                      {ui.text("report-17-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-462", "kpi-sp")}
                    data-native-key="report-17-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-17-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-17-465", "rk")} data-native-key="report-17-465">
                  <div className={ui.className("report-17-466", "l")} data-native-key="report-17-466">
                    {ui.text("report-17-467", "Won")}
                  </div>
                  <div className={ui.className("report-17-468", "v")} data-native-key="report-17-468">
                    {ui.text("report-17-469", "11")}
                  </div>
                  <div className={ui.className("report-17-470", "s")} data-native-key="report-17-470">
                    <span className={ui.className("report-17-471", "dl")} data-native-key="report-17-471">
                      {ui.text("report-17-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-473", "kpi-sp")}
                    data-native-key="report-17-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-17-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-17-476", "rk")} data-native-key="report-17-476">
                  <div className={ui.className("report-17-477", "l")} data-native-key="report-17-477">
                    {ui.text("report-17-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-17-479", "v")} data-native-key="report-17-479">
                    {ui.text("report-17-480", "42 %")}
                  </div>
                  <div className={ui.className("report-17-481", "s")} data-native-key="report-17-481">
                    <span className={ui.className("report-17-482", "dl")} data-native-key="report-17-482">
                      {ui.text("report-17-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-484", "kpi-sp")}
                    data-native-key="report-17-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-17-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-17-487", "rk")} data-native-key="report-17-487">
                  <div className={ui.className("report-17-488", "l")} data-native-key="report-17-488">
                    {ui.text("report-17-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-17-490", "v")} data-native-key="report-17-490">
                    {ui.text("report-17-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-17-492", "s")} data-native-key="report-17-492">
                    <span className={ui.className("report-17-493", "dl")} data-native-key="report-17-493">
                      {ui.text("report-17-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-495", "kpi-sp")}
                    data-native-key="report-17-495"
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
                      data-native-key="report-17-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-17-498", "rk")} data-native-key="report-17-498">
                  <div className={ui.className("report-17-499", "l")} data-native-key="report-17-499">
                    {ui.text("report-17-500", "Visits")}
                  </div>
                  <div className={ui.className("report-17-501", "v")} data-native-key="report-17-501">
                    {ui.text("report-17-502", "2,846")}
                  </div>
                  <div className={ui.className("report-17-503", "s")} data-native-key="report-17-503">
                    <span className={ui.className("report-17-504", "dl")} data-native-key="report-17-504">
                      {ui.text("report-17-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-506", "kpi-sp")}
                    data-native-key="report-17-506"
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
                      data-native-key="report-17-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-17-509", "rk")} data-native-key="report-17-509">
                  <div className={ui.className("report-17-510", "l")} data-native-key="report-17-510">
                    {ui.text("report-17-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-17-512", "v")} data-native-key="report-17-512">
                    {ui.text("report-17-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-17-514", "s")} data-native-key="report-17-514">
                    <span className={ui.className("report-17-515", "dl")} data-native-key="report-17-515">
                      {ui.text("report-17-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-17-517", "kpi-sp")}
                    data-native-key="report-17-517"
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
                      data-native-key="report-17-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-17-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-17-520", "\n\n  ")}
              <div
                className={ui.className("report-17-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-521"
                onClick={(event) => ui.activate("report-17-521", event)}
              >
                <h3
                  className={ui.className("report-17-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-17-522"
                  onClick={(event) => ui.fold("report-17-522", event)}
                >
                  {ui.text("report-17-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-17-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-17-524"
                    onClick={(event) => ui.activate("report-17-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-17-525">
                  {ui.text("report-17-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-17-527", "\n  ")}
              <div
                className={ui.className("report-17-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-528"
                onClick={(event) => ui.activate("report-17-528", event)}
              >
                {ui.text("report-17-529", "\n    ")}
                <div
                  className={ui.className("report-17-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-17-530"
                  onClick={(event) => ui.activate("report-17-530", event)}
                >
                  {ui.text("report-17-531", "\n  ")}
                  <div
                    className={ui.className("report-17-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-532"
                    onClick={(event) => ui.fold("report-17-532", event)}
                  >
                    <div data-native-key="report-17-533">
                      <h4
                        data-native-key="report-17-534"
                        onClick={(event) => ui.fold("report-17-534", event)}
                      >
                        {ui.text("report-17-535", "Leads created and won, by month")}
                        <span className={ui.className("report-17-536", "mk")} data-native-key="report-17-536">
                          {ui.text("report-17-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-538", "sub")} data-native-key="report-17-538">
                        {ui.text(
                          "report-17-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-540", "\n    ")}
                    <div
                      className={ui.className("report-17-541", "rc-tools")}
                      data-native-key="report-17-541"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-542", "on")}
                        data-native-key="report-17-542"
                        onClick={(event) => ui.activate("report-17-542", event)}
                      >
                        {ui.text("report-17-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-544"
                        onClick={(event) => ui.activate("report-17-544", event)}
                      >
                        {ui.text("report-17-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-546"
                        onClick={(event) => ui.activate("report-17-546", event)}
                      >
                        {ui.text("report-17-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-548"
                      onClick={(event) => ui.activate("report-17-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-549", "\n  ")}
                  <div className={ui.className("report-17-550", "rc-plot")} data-native-key="report-17-550">
                    <div
                      className={ui.className("report-17-551", "rc-legend")}
                      data-native-key="report-17-551"
                    >
                      <span data-native-key="report-17-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-17-553"
                        ></i>
                        {ui.text("report-17-554", "Leads created")}
                      </span>
                      <span data-native-key="report-17-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-17-556"
                        ></i>
                        {ui.text("report-17-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-558"
                      onClick={(event) => ui.activate("report-17-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-560"
                      >
                        {ui.text("report-17-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-563"
                      >
                        {ui.text("report-17-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-566"
                      >
                        {ui.text("report-17-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-569"
                      >
                        {ui.text("report-17-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-572"
                      >
                        {ui.text("report-17-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-574"
                      >
                        {ui.text("report-17-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-576"
                      >
                        {ui.text("report-17-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-578"
                      >
                        {ui.text("report-17-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-580"
                      >
                        {ui.text("report-17-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-582"
                      >
                        {ui.text("report-17-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-584"
                      >
                        {ui.text("report-17-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-17-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-17-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-17-588"
                      >
                        {ui.text("report-17-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-17-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-17-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-17-592"
                      >
                        {ui.text("report-17-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-17-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-17-594"
                      ></line>
                      <g className={ui.className("report-17-595", "xd")} data-native-key="report-17-595"></g>
                      <rect
                        className={ui.className("report-17-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-17-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-597"
                  >
                    <table data-native-key="report-17-598">
                      <thead data-native-key="report-17-599">
                        <tr
                          data-native-key="report-17-600"
                          onClick={(event) => ui.activate("report-17-600", event)}
                        >
                          <th
                            className={ui.className("report-17-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-17-601"
                            onClick={(event) => ui.activate("report-17-601", event)}
                          >
                            {ui.text("report-17-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-17-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-17-603"
                            onClick={(event) => ui.activate("report-17-603", event)}
                          >
                            {ui.text("report-17-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-17-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-17-605"
                            onClick={(event) => ui.activate("report-17-605", event)}
                          >
                            {ui.text("report-17-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-607">
                        {ui.rows(
                          "report-17-607",
                          <>
                            {ui.visible("report-17-608") && (
                              <tr
                                data-native-key="report-17-608"
                                onClick={(event) => ui.activate("report-17-608", event)}
                              >
                                <td data-native-key="report-17-609">{ui.text("report-17-610", "Jun 26")}</td>
                                <td data-native-key="report-17-611">{ui.text("report-17-612", "4")}</td>
                                <td data-native-key="report-17-613">{ui.text("report-17-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-615") && (
                              <tr
                                data-native-key="report-17-615"
                                onClick={(event) => ui.activate("report-17-615", event)}
                              >
                                <td data-native-key="report-17-616">{ui.text("report-17-617", "Jul 26")}</td>
                                <td data-native-key="report-17-618">{ui.text("report-17-619", "10")}</td>
                                <td data-native-key="report-17-620">{ui.text("report-17-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-622") && (
                              <tr
                                data-native-key="report-17-622"
                                onClick={(event) => ui.activate("report-17-622", event)}
                              >
                                <td data-native-key="report-17-623">{ui.text("report-17-624", "Aug 26")}</td>
                                <td data-native-key="report-17-625">{ui.text("report-17-626", "10")}</td>
                                <td data-native-key="report-17-627">{ui.text("report-17-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-629") && (
                              <tr
                                data-native-key="report-17-629"
                                onClick={(event) => ui.activate("report-17-629", event)}
                              >
                                <td data-native-key="report-17-630">{ui.text("report-17-631", "Sep 26")}</td>
                                <td data-native-key="report-17-632">{ui.text("report-17-633", "10")}</td>
                                <td data-native-key="report-17-634">{ui.text("report-17-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-636") && (
                              <tr
                                data-native-key="report-17-636"
                                onClick={(event) => ui.activate("report-17-636", event)}
                              >
                                <td data-native-key="report-17-637">{ui.text("report-17-638", "Oct 26")}</td>
                                <td data-native-key="report-17-639">{ui.text("report-17-640", "11")}</td>
                                <td data-native-key="report-17-641">{ui.text("report-17-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-643") && (
                              <tr
                                data-native-key="report-17-643"
                                onClick={(event) => ui.activate("report-17-643", event)}
                              >
                                <td data-native-key="report-17-644">{ui.text("report-17-645", "Nov 26")}</td>
                                <td data-native-key="report-17-646">{ui.text("report-17-647", "8")}</td>
                                <td data-native-key="report-17-648">{ui.text("report-17-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-650", "\n    ")}
                <div
                  className={ui.className("report-17-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-17-651"
                  onClick={(event) => ui.activate("report-17-651", event)}
                >
                  {ui.text("report-17-652", "\n  ")}
                  <div
                    className={ui.className("report-17-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-653"
                    onClick={(event) => ui.fold("report-17-653", event)}
                  >
                    <div data-native-key="report-17-654">
                      <h4
                        data-native-key="report-17-655"
                        onClick={(event) => ui.fold("report-17-655", event)}
                      >
                        {ui.text("report-17-656", "Pipeline funnel")}
                        <span className={ui.className("report-17-657", "mk")} data-native-key="report-17-657">
                          {ui.text("report-17-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-659", "sub")} data-native-key="report-17-659">
                        {ui.text(
                          "report-17-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-661", "\n    ")}
                    <div
                      className={ui.className("report-17-662", "rc-tools")}
                      data-native-key="report-17-662"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-663", "on")}
                        data-native-key="report-17-663"
                        onClick={(event) => ui.activate("report-17-663", event)}
                      >
                        {ui.text("report-17-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-665"
                        onClick={(event) => ui.activate("report-17-665", event)}
                      >
                        {ui.text("report-17-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-667"
                        onClick={(event) => ui.activate("report-17-667", event)}
                      >
                        {ui.text("report-17-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-669"
                      onClick={(event) => ui.activate("report-17-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-670", "\n  ")}
                  <div className={ui.className("report-17-671", "rc-plot")} data-native-key="report-17-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-672"
                      onClick={(event) => ui.activate("report-17-672", event)}
                    >
                      <g
                        className={ui.className("report-17-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-17-673"
                        onClick={(event) => ui.activate("report-17-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-675"
                        >
                          {ui.text("report-17-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-17-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-678"
                        >
                          {ui.text("report-17-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-17-680"
                        onClick={(event) => ui.activate("report-17-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-682"
                        >
                          {ui.text("report-17-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-17-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-685"
                        >
                          {ui.text("report-17-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-687"
                        >
                          {ui.text("report-17-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-17-689"
                        onClick={(event) => ui.activate("report-17-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-691"
                        >
                          {ui.text("report-17-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-17-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-694"
                        >
                          {ui.text("report-17-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-696"
                        >
                          {ui.text("report-17-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-17-698"
                        onClick={(event) => ui.activate("report-17-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-700"
                        >
                          {ui.text("report-17-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-17-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-703"
                        >
                          {ui.text("report-17-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-705"
                        >
                          {ui.text("report-17-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-17-707"
                        onClick={(event) => ui.activate("report-17-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-709"
                        >
                          {ui.text("report-17-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-17-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-712"
                        >
                          {ui.text("report-17-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-714"
                        >
                          {ui.text("report-17-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-716"
                        onClick={(event) => ui.activate("report-17-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-718"
                        >
                          {ui.text("report-17-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-721"
                        >
                          {ui.text("report-17-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-723"
                        >
                          {ui.text("report-17-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-725"
                  >
                    <table data-native-key="report-17-726">
                      <thead data-native-key="report-17-727">
                        <tr
                          data-native-key="report-17-728"
                          onClick={(event) => ui.activate("report-17-728", event)}
                        >
                          <th
                            className={ui.className("report-17-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-17-729"
                            onClick={(event) => ui.activate("report-17-729", event)}
                          >
                            {ui.text("report-17-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-17-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-17-731"
                            onClick={(event) => ui.activate("report-17-731", event)}
                          >
                            {ui.text("report-17-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-733">
                        {ui.rows(
                          "report-17-733",
                          <>
                            {ui.visible("report-17-734") && (
                              <tr
                                data-native-key="report-17-734"
                                onClick={(event) => ui.activate("report-17-734", event)}
                              >
                                <td data-native-key="report-17-735">{ui.text("report-17-736", "New")}</td>
                                <td data-native-key="report-17-737">{ui.text("report-17-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-739") && (
                              <tr
                                data-native-key="report-17-739"
                                onClick={(event) => ui.activate("report-17-739", event)}
                              >
                                <td data-native-key="report-17-740">
                                  {ui.text("report-17-741", "Contacted")}
                                </td>
                                <td data-native-key="report-17-742">{ui.text("report-17-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-744") && (
                              <tr
                                data-native-key="report-17-744"
                                onClick={(event) => ui.activate("report-17-744", event)}
                              >
                                <td data-native-key="report-17-745">
                                  {ui.text("report-17-746", "Qualified")}
                                </td>
                                <td data-native-key="report-17-747">{ui.text("report-17-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-749") && (
                              <tr
                                data-native-key="report-17-749"
                                onClick={(event) => ui.activate("report-17-749", event)}
                              >
                                <td data-native-key="report-17-750">
                                  {ui.text("report-17-751", "Site survey")}
                                </td>
                                <td data-native-key="report-17-752">{ui.text("report-17-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-754") && (
                              <tr
                                data-native-key="report-17-754"
                                onClick={(event) => ui.activate("report-17-754", event)}
                              >
                                <td data-native-key="report-17-755">
                                  {ui.text("report-17-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-17-757">{ui.text("report-17-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-759") && (
                              <tr
                                data-native-key="report-17-759"
                                onClick={(event) => ui.activate("report-17-759", event)}
                              >
                                <td data-native-key="report-17-760">{ui.text("report-17-761", "Won")}</td>
                                <td data-native-key="report-17-762">{ui.text("report-17-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-764", "\n  ")}
              </div>
              {ui.text("report-17-765", "\n\n  ")}
              <div
                className={ui.className("report-17-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-766"
                onClick={(event) => ui.activate("report-17-766", event)}
              >
                <h3
                  className={ui.className("report-17-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-17-767"
                  onClick={(event) => ui.fold("report-17-767", event)}
                >
                  {ui.text("report-17-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-17-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-17-769"
                    onClick={(event) => ui.activate("report-17-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-17-770">
                  {ui.text("report-17-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-17-772", "\n  ")}
              <div
                className={ui.className("report-17-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-773"
                onClick={(event) => ui.activate("report-17-773", event)}
              >
                {ui.text("report-17-774", "\n    ")}
                <div
                  className={ui.className("report-17-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-17-775"
                  onClick={(event) => ui.activate("report-17-775", event)}
                >
                  {ui.text("report-17-776", "\n  ")}
                  <div
                    className={ui.className("report-17-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-777"
                    onClick={(event) => ui.fold("report-17-777", event)}
                  >
                    <div data-native-key="report-17-778">
                      <h4
                        data-native-key="report-17-779"
                        onClick={(event) => ui.fold("report-17-779", event)}
                      >
                        {ui.text("report-17-780", "Leads by current fuel")}
                        <span className={ui.className("report-17-781", "mk")} data-native-key="report-17-781">
                          {ui.text("report-17-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-783", "sub")} data-native-key="report-17-783">
                        {ui.text("report-17-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-17-785", "\n    ")}
                    <div
                      className={ui.className("report-17-786", "rc-tools")}
                      data-native-key="report-17-786"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-787", "on")}
                        data-native-key="report-17-787"
                        onClick={(event) => ui.activate("report-17-787", event)}
                      >
                        {ui.text("report-17-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-789"
                        onClick={(event) => ui.activate("report-17-789", event)}
                      >
                        {ui.text("report-17-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-791"
                        onClick={(event) => ui.activate("report-17-791", event)}
                      >
                        {ui.text("report-17-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-793"
                      onClick={(event) => ui.activate("report-17-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-794", "\n  ")}
                  <div className={ui.className("report-17-795", "rc-plot")} data-native-key="report-17-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-796"
                      onClick={(event) => ui.activate("report-17-796", event)}
                    >
                      <g
                        className={ui.className("report-17-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-797"
                        onClick={(event) => ui.activate("report-17-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-799"
                        >
                          {ui.text("report-17-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-802"
                        >
                          {ui.text("report-17-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-804"
                        onClick={(event) => ui.activate("report-17-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-806"
                        >
                          {ui.text("report-17-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-809"
                        >
                          {ui.text("report-17-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-811"
                        onClick={(event) => ui.activate("report-17-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-813"
                        >
                          {ui.text("report-17-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-816"
                        >
                          {ui.text("report-17-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-818"
                        onClick={(event) => ui.activate("report-17-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-820"
                        >
                          {ui.text("report-17-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-823"
                        >
                          {ui.text("report-17-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-825"
                        onClick={(event) => ui.activate("report-17-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-827"
                        >
                          {ui.text("report-17-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-830"
                        >
                          {ui.text("report-17-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-832"
                        onClick={(event) => ui.activate("report-17-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-834"
                        >
                          {ui.text("report-17-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-837"
                        >
                          {ui.text("report-17-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-839"
                        onClick={(event) => ui.activate("report-17-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-841"
                        >
                          {ui.text("report-17-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-844"
                        >
                          {ui.text("report-17-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-846"
                  >
                    <table data-native-key="report-17-847">
                      <thead data-native-key="report-17-848">
                        <tr
                          data-native-key="report-17-849"
                          onClick={(event) => ui.activate("report-17-849", event)}
                        >
                          <th
                            className={ui.className("report-17-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-17-850"
                            onClick={(event) => ui.activate("report-17-850", event)}
                          >
                            {ui.text("report-17-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-17-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-17-852"
                            onClick={(event) => ui.activate("report-17-852", event)}
                          >
                            {ui.text("report-17-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-854">
                        {ui.rows(
                          "report-17-854",
                          <>
                            {ui.visible("report-17-855") && (
                              <tr
                                data-native-key="report-17-855"
                                onClick={(event) => ui.activate("report-17-855", event)}
                              >
                                <td data-native-key="report-17-856">
                                  {ui.text("report-17-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-17-858">{ui.text("report-17-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-860") && (
                              <tr
                                data-native-key="report-17-860"
                                onClick={(event) => ui.activate("report-17-860", event)}
                              >
                                <td data-native-key="report-17-861">{ui.text("report-17-862", "LDO")}</td>
                                <td data-native-key="report-17-863">{ui.text("report-17-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-865") && (
                              <tr
                                data-native-key="report-17-865"
                                onClick={(event) => ui.activate("report-17-865", event)}
                              >
                                <td data-native-key="report-17-866">
                                  {ui.text("report-17-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-17-868">{ui.text("report-17-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-870") && (
                              <tr
                                data-native-key="report-17-870"
                                onClick={(event) => ui.activate("report-17-870", event)}
                              >
                                <td data-native-key="report-17-871">
                                  {ui.text("report-17-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-17-873">{ui.text("report-17-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-875") && (
                              <tr
                                data-native-key="report-17-875"
                                onClick={(event) => ui.activate("report-17-875", event)}
                              >
                                <td data-native-key="report-17-876">
                                  {ui.text("report-17-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-17-878">{ui.text("report-17-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-880") && (
                              <tr
                                data-native-key="report-17-880"
                                onClick={(event) => ui.activate("report-17-880", event)}
                              >
                                <td data-native-key="report-17-881">{ui.text("report-17-882", "Coal")}</td>
                                <td data-native-key="report-17-883">{ui.text("report-17-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-885") && (
                              <tr
                                data-native-key="report-17-885"
                                onClick={(event) => ui.activate("report-17-885", event)}
                              >
                                <td data-native-key="report-17-886">
                                  {ui.text("report-17-887", "To confirm")}
                                </td>
                                <td data-native-key="report-17-888">{ui.text("report-17-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-890", "\n    ")}
                <div
                  className={ui.className("report-17-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-17-891"
                  onClick={(event) => ui.activate("report-17-891", event)}
                >
                  {ui.text("report-17-892", "\n  ")}
                  <div
                    className={ui.className("report-17-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-893"
                    onClick={(event) => ui.fold("report-17-893", event)}
                  >
                    <div data-native-key="report-17-894">
                      <h4
                        data-native-key="report-17-895"
                        onClick={(event) => ui.fold("report-17-895", event)}
                      >
                        {ui.text("report-17-896", "Leads by plant type")}
                        <span className={ui.className("report-17-897", "mk")} data-native-key="report-17-897">
                          {ui.text("report-17-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-899", "sub")} data-native-key="report-17-899">
                        {ui.text("report-17-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-17-901", "\n    ")}
                    <div
                      className={ui.className("report-17-902", "rc-tools")}
                      data-native-key="report-17-902"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-903", "on")}
                        data-native-key="report-17-903"
                        onClick={(event) => ui.activate("report-17-903", event)}
                      >
                        {ui.text("report-17-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-905"
                        onClick={(event) => ui.activate("report-17-905", event)}
                      >
                        {ui.text("report-17-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-907"
                        onClick={(event) => ui.activate("report-17-907", event)}
                      >
                        {ui.text("report-17-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-909"
                      onClick={(event) => ui.activate("report-17-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-910", "\n  ")}
                  <div className={ui.className("report-17-911", "rc-plot")} data-native-key="report-17-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-912"
                      onClick={(event) => ui.activate("report-17-912", event)}
                    >
                      <g
                        className={ui.className("report-17-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-913"
                        onClick={(event) => ui.activate("report-17-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-915"
                        >
                          {ui.text("report-17-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-918"
                        >
                          {ui.text("report-17-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-920"
                        onClick={(event) => ui.activate("report-17-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-922"
                        >
                          {ui.text("report-17-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-925"
                        >
                          {ui.text("report-17-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-927"
                        onClick={(event) => ui.activate("report-17-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-929"
                        >
                          {ui.text("report-17-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-932"
                        >
                          {ui.text("report-17-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-934"
                        onClick={(event) => ui.activate("report-17-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-936"
                        >
                          {ui.text("report-17-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-939"
                        >
                          {ui.text("report-17-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-941"
                        onClick={(event) => ui.activate("report-17-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-943"
                        >
                          {ui.text("report-17-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-946"
                        >
                          {ui.text("report-17-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-948"
                        onClick={(event) => ui.activate("report-17-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-950"
                        >
                          {ui.text("report-17-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-953"
                        >
                          {ui.text("report-17-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-955"
                        onClick={(event) => ui.activate("report-17-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-957"
                        >
                          {ui.text("report-17-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-960"
                        >
                          {ui.text("report-17-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-962"
                        onClick={(event) => ui.activate("report-17-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-964"
                        >
                          {ui.text("report-17-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-967"
                        >
                          {ui.text("report-17-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-969"
                        onClick={(event) => ui.activate("report-17-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-971"
                        >
                          {ui.text("report-17-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-974"
                        >
                          {ui.text("report-17-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-976"
                  >
                    <table data-native-key="report-17-977">
                      <thead data-native-key="report-17-978">
                        <tr
                          data-native-key="report-17-979"
                          onClick={(event) => ui.activate("report-17-979", event)}
                        >
                          <th
                            className={ui.className("report-17-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-17-980"
                            onClick={(event) => ui.activate("report-17-980", event)}
                          >
                            {ui.text("report-17-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-17-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-17-982"
                            onClick={(event) => ui.activate("report-17-982", event)}
                          >
                            {ui.text("report-17-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-984">
                        {ui.rows(
                          "report-17-984",
                          <>
                            {ui.visible("report-17-985") && (
                              <tr
                                data-native-key="report-17-985"
                                onClick={(event) => ui.activate("report-17-985", event)}
                              >
                                <td data-native-key="report-17-986">
                                  {ui.text("report-17-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-17-988">{ui.text("report-17-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-990") && (
                              <tr
                                data-native-key="report-17-990"
                                onClick={(event) => ui.activate("report-17-990", event)}
                              >
                                <td data-native-key="report-17-991">
                                  {ui.text("report-17-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-17-993">{ui.text("report-17-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-995") && (
                              <tr
                                data-native-key="report-17-995"
                                onClick={(event) => ui.activate("report-17-995", event)}
                              >
                                <td data-native-key="report-17-996">
                                  {ui.text("report-17-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-17-998">{ui.text("report-17-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1000") && (
                              <tr
                                data-native-key="report-17-1000"
                                onClick={(event) => ui.activate("report-17-1000", event)}
                              >
                                <td data-native-key="report-17-1001">
                                  {ui.text("report-17-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-17-1003">{ui.text("report-17-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1005") && (
                              <tr
                                data-native-key="report-17-1005"
                                onClick={(event) => ui.activate("report-17-1005", event)}
                              >
                                <td data-native-key="report-17-1006">
                                  {ui.text("report-17-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-17-1008">{ui.text("report-17-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1010") && (
                              <tr
                                data-native-key="report-17-1010"
                                onClick={(event) => ui.activate("report-17-1010", event)}
                              >
                                <td data-native-key="report-17-1011">
                                  {ui.text("report-17-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-17-1013">{ui.text("report-17-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1015") && (
                              <tr
                                data-native-key="report-17-1015"
                                onClick={(event) => ui.activate("report-17-1015", event)}
                              >
                                <td data-native-key="report-17-1016">
                                  {ui.text("report-17-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-17-1018">{ui.text("report-17-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1020") && (
                              <tr
                                data-native-key="report-17-1020"
                                onClick={(event) => ui.activate("report-17-1020", event)}
                              >
                                <td data-native-key="report-17-1021">
                                  {ui.text("report-17-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-17-1023">{ui.text("report-17-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1025") && (
                              <tr
                                data-native-key="report-17-1025"
                                onClick={(event) => ui.activate("report-17-1025", event)}
                              >
                                <td data-native-key="report-17-1026">
                                  {ui.text("report-17-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-17-1028">{ui.text("report-17-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1030", "\n  ")}
              </div>
              {ui.text("report-17-1031", "\n  ")}
              <div
                className={ui.className("report-17-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-1032"
                onClick={(event) => ui.activate("report-17-1032", event)}
              >
                {ui.text("report-17-1033", "\n    ")}
                <div
                  className={ui.className("report-17-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-17-1034"
                  onClick={(event) => ui.activate("report-17-1034", event)}
                >
                  {ui.text("report-17-1035", "\n  ")}
                  <div
                    className={ui.className("report-17-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1036"
                    onClick={(event) => ui.fold("report-17-1036", event)}
                  >
                    <div data-native-key="report-17-1037">
                      <h4
                        data-native-key="report-17-1038"
                        onClick={(event) => ui.fold("report-17-1038", event)}
                      >
                        {ui.text("report-17-1039", "Leads by source")}
                        <span
                          className={ui.className("report-17-1040", "mk")}
                          data-native-key="report-17-1040"
                        >
                          {ui.text("report-17-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1042", "sub")} data-native-key="report-17-1042">
                        {ui.text("report-17-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-17-1044", "\n    ")}
                    <div
                      className={ui.className("report-17-1045", "rc-tools")}
                      data-native-key="report-17-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1046", "on")}
                        data-native-key="report-17-1046"
                        onClick={(event) => ui.activate("report-17-1046", event)}
                      >
                        {ui.text("report-17-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1048"
                        onClick={(event) => ui.activate("report-17-1048", event)}
                      >
                        {ui.text("report-17-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1050"
                        onClick={(event) => ui.activate("report-17-1050", event)}
                      >
                        {ui.text("report-17-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1052"
                      onClick={(event) => ui.activate("report-17-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1053", "\n  ")}
                  <div className={ui.className("report-17-1054", "rc-plot")} data-native-key="report-17-1054">
                    <div
                      className={ui.className("report-17-1055", "rc-legend")}
                      data-native-key="report-17-1055"
                    >
                      <span data-native-key="report-17-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-17-1057"></i>
                        {ui.text("report-17-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-17-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-17-1060"></i>
                        {ui.text("report-17-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-17-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-17-1063"></i>
                        {ui.text("report-17-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-17-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-17-1066"></i>
                        {ui.text("report-17-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-17-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-17-1069"></i>
                        {ui.text("report-17-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1071"
                      onClick={(event) => ui.activate("report-17-1071", event)}
                    >
                      <g
                        className={ui.className("report-17-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-17-1072"
                        onClick={(event) => ui.activate("report-17-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-17-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-1074"
                        >
                          {ui.text("report-17-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-17-1076"
                        onClick={(event) => ui.activate("report-17-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-17-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-1078"
                        >
                          {ui.text("report-17-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-17-1080"
                        onClick={(event) => ui.activate("report-17-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-17-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-1082"
                        >
                          {ui.text("report-17-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-17-1084"
                        onClick={(event) => ui.activate("report-17-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-17-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-1086"
                        >
                          {ui.text("report-17-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-17-1088"
                        onClick={(event) => ui.activate("report-17-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-17-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-1090"
                        >
                          {ui.text("report-17-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-17-1092"
                      >
                        {ui.text("report-17-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1094"
                      >
                        {ui.text("report-17-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-1096"
                  >
                    <table data-native-key="report-17-1097">
                      <thead data-native-key="report-17-1098">
                        <tr
                          data-native-key="report-17-1099"
                          onClick={(event) => ui.activate("report-17-1099", event)}
                        >
                          <th
                            className={ui.className("report-17-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-17-1100"
                            onClick={(event) => ui.activate("report-17-1100", event)}
                          >
                            {ui.text("report-17-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-17-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-17-1102"
                            onClick={(event) => ui.activate("report-17-1102", event)}
                          >
                            {ui.text("report-17-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-17-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-17-1104"
                            onClick={(event) => ui.activate("report-17-1104", event)}
                          >
                            {ui.text("report-17-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-1106">
                        {ui.rows(
                          "report-17-1106",
                          <>
                            {ui.visible("report-17-1107") && (
                              <tr
                                data-native-key="report-17-1107"
                                onClick={(event) => ui.activate("report-17-1107", event)}
                              >
                                <td data-native-key="report-17-1108">
                                  {ui.text("report-17-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-17-1110">{ui.text("report-17-1111", "12")}</td>
                                <td data-native-key="report-17-1112">{ui.text("report-17-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1114") && (
                              <tr
                                data-native-key="report-17-1114"
                                onClick={(event) => ui.activate("report-17-1114", event)}
                              >
                                <td data-native-key="report-17-1115">
                                  {ui.text("report-17-1116", "Referral")}
                                </td>
                                <td data-native-key="report-17-1117">{ui.text("report-17-1118", "19")}</td>
                                <td data-native-key="report-17-1119">{ui.text("report-17-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1121") && (
                              <tr
                                data-native-key="report-17-1121"
                                onClick={(event) => ui.activate("report-17-1121", event)}
                              >
                                <td data-native-key="report-17-1122">
                                  {ui.text("report-17-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-17-1124">{ui.text("report-17-1125", "13")}</td>
                                <td data-native-key="report-17-1126">{ui.text("report-17-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1128") && (
                              <tr
                                data-native-key="report-17-1128"
                                onClick={(event) => ui.activate("report-17-1128", event)}
                              >
                                <td data-native-key="report-17-1129">
                                  {ui.text("report-17-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-17-1131">{ui.text("report-17-1132", "6")}</td>
                                <td data-native-key="report-17-1133">{ui.text("report-17-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1135") && (
                              <tr
                                data-native-key="report-17-1135"
                                onClick={(event) => ui.activate("report-17-1135", event)}
                              >
                                <td data-native-key="report-17-1136">{ui.text("report-17-1137", "Other")}</td>
                                <td data-native-key="report-17-1138">{ui.text("report-17-1139", "3")}</td>
                                <td data-native-key="report-17-1140">{ui.text("report-17-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1142", "\n  ")}
              </div>
              {ui.text("report-17-1143", "\n\n  ")}
              <div
                className={ui.className("report-17-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-1144"
                onClick={(event) => ui.activate("report-17-1144", event)}
              >
                <h3
                  className={ui.className("report-17-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-17-1145"
                  onClick={(event) => ui.fold("report-17-1145", event)}
                >
                  {ui.text("report-17-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-17-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-17-1147"
                    onClick={(event) => ui.activate("report-17-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-17-1148">
                  {ui.text("report-17-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-17-1150", "\n  ")}
              <div
                className={ui.className("report-17-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-1151"
                onClick={(event) => ui.activate("report-17-1151", event)}
              >
                {ui.text("report-17-1152", "\n    ")}
                <div
                  className={ui.className("report-17-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-17-1153"
                  onClick={(event) => ui.activate("report-17-1153", event)}
                >
                  {ui.text("report-17-1154", "\n  ")}
                  <div
                    className={ui.className("report-17-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1155"
                    onClick={(event) => ui.fold("report-17-1155", event)}
                  >
                    <div data-native-key="report-17-1156">
                      <h4
                        data-native-key="report-17-1157"
                        onClick={(event) => ui.fold("report-17-1157", event)}
                      >
                        {ui.text("report-17-1158", "Customer saving by stage")}
                        <span
                          className={ui.className("report-17-1159", "mk")}
                          data-native-key="report-17-1159"
                        >
                          {ui.text("report-17-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1161", "sub")} data-native-key="report-17-1161">
                        {ui.text(
                          "report-17-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-1163", "\n    ")}
                    <div
                      className={ui.className("report-17-1164", "rc-tools")}
                      data-native-key="report-17-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1165", "on")}
                        data-native-key="report-17-1165"
                        onClick={(event) => ui.activate("report-17-1165", event)}
                      >
                        {ui.text("report-17-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1167"
                        onClick={(event) => ui.activate("report-17-1167", event)}
                      >
                        {ui.text("report-17-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1169"
                        onClick={(event) => ui.activate("report-17-1169", event)}
                      >
                        {ui.text("report-17-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1171"
                      onClick={(event) => ui.activate("report-17-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1172", "\n  ")}
                  <div className={ui.className("report-17-1173", "rc-plot")} data-native-key="report-17-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1174"
                      onClick={(event) => ui.activate("report-17-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1176"
                      >
                        {ui.text("report-17-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1179"
                      >
                        {ui.text("report-17-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1182"
                      >
                        {ui.text("report-17-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1185"
                      >
                        {ui.text("report-17-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1188"
                      >
                        {ui.text("report-17-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-17-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-17-1190"
                        onClick={(event) => ui.activate("report-17-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-17-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1193"
                      >
                        {ui.text("report-17-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-17-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-17-1195"
                        onClick={(event) => ui.activate("report-17-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-17-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1198"
                      >
                        {ui.text("report-17-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-17-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-17-1200"
                        onClick={(event) => ui.activate("report-17-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-17-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1203"
                      >
                        {ui.text("report-17-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-17-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-17-1205"
                        onClick={(event) => ui.activate("report-17-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-17-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1208"
                      >
                        {ui.text("report-17-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-17-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-17-1210"
                        onClick={(event) => ui.activate("report-17-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-17-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-17-1213"
                      >
                        {ui.text("report-17-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1215"
                      >
                        {ui.text("report-17-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-17-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-1217"
                        onClick={(event) => ui.activate("report-17-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-17-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-17-1220"
                      >
                        {ui.text("report-17-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1222"
                      >
                        {ui.text("report-17-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-1224"
                  >
                    <table data-native-key="report-17-1225">
                      <thead data-native-key="report-17-1226">
                        <tr
                          data-native-key="report-17-1227"
                          onClick={(event) => ui.activate("report-17-1227", event)}
                        >
                          <th
                            className={ui.className("report-17-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-17-1228"
                            onClick={(event) => ui.activate("report-17-1228", event)}
                          >
                            {ui.text("report-17-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-17-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-17-1230"
                            onClick={(event) => ui.activate("report-17-1230", event)}
                          >
                            {ui.text("report-17-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-1232">
                        {ui.rows(
                          "report-17-1232",
                          <>
                            {ui.visible("report-17-1233") && (
                              <tr
                                data-native-key="report-17-1233"
                                onClick={(event) => ui.activate("report-17-1233", event)}
                              >
                                <td data-native-key="report-17-1234">{ui.text("report-17-1235", "New")}</td>
                                <td data-native-key="report-17-1236">
                                  {ui.text("report-17-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1238") && (
                              <tr
                                data-native-key="report-17-1238"
                                onClick={(event) => ui.activate("report-17-1238", event)}
                              >
                                <td data-native-key="report-17-1239">
                                  {ui.text("report-17-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-17-1241">
                                  {ui.text("report-17-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1243") && (
                              <tr
                                data-native-key="report-17-1243"
                                onClick={(event) => ui.activate("report-17-1243", event)}
                              >
                                <td data-native-key="report-17-1244">
                                  {ui.text("report-17-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-17-1246">
                                  {ui.text("report-17-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1248") && (
                              <tr
                                data-native-key="report-17-1248"
                                onClick={(event) => ui.activate("report-17-1248", event)}
                              >
                                <td data-native-key="report-17-1249">
                                  {ui.text("report-17-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-17-1251">
                                  {ui.text("report-17-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1253") && (
                              <tr
                                data-native-key="report-17-1253"
                                onClick={(event) => ui.activate("report-17-1253", event)}
                              >
                                <td data-native-key="report-17-1254">
                                  {ui.text("report-17-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-17-1256">
                                  {ui.text("report-17-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1258") && (
                              <tr
                                data-native-key="report-17-1258"
                                onClick={(event) => ui.activate("report-17-1258", event)}
                              >
                                <td data-native-key="report-17-1259">{ui.text("report-17-1260", "Won")}</td>
                                <td data-native-key="report-17-1261">
                                  {ui.text("report-17-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1263", "\n    ")}
                <div
                  className={ui.className("report-17-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-17-1264"
                  onClick={(event) => ui.activate("report-17-1264", event)}
                >
                  {ui.text("report-17-1265", "\n  ")}
                  <div
                    className={ui.className("report-17-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1266"
                    onClick={(event) => ui.fold("report-17-1266", event)}
                  >
                    <div data-native-key="report-17-1267">
                      <h4
                        data-native-key="report-17-1268"
                        onClick={(event) => ui.fold("report-17-1268", event)}
                      >
                        {ui.text("report-17-1269", "LPG volume committed by won leads")}
                        <span
                          className={ui.className("report-17-1270", "mk")}
                          data-native-key="report-17-1270"
                        >
                          {ui.text("report-17-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1272", "sub")} data-native-key="report-17-1272">
                        {ui.text(
                          "report-17-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-1274", "\n    ")}
                    <div
                      className={ui.className("report-17-1275", "rc-tools")}
                      data-native-key="report-17-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1276", "on")}
                        data-native-key="report-17-1276"
                        onClick={(event) => ui.activate("report-17-1276", event)}
                      >
                        {ui.text("report-17-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1278"
                        onClick={(event) => ui.activate("report-17-1278", event)}
                      >
                        {ui.text("report-17-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1280"
                        onClick={(event) => ui.activate("report-17-1280", event)}
                      >
                        {ui.text("report-17-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1282"
                      onClick={(event) => ui.activate("report-17-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1283", "\n  ")}
                  <div className={ui.className("report-17-1284", "rc-plot")} data-native-key="report-17-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1285"
                      onClick={(event) => ui.activate("report-17-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1287"
                      >
                        {ui.text("report-17-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1290"
                      >
                        {ui.text("report-17-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1293"
                      >
                        {ui.text("report-17-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1296"
                      >
                        {ui.text("report-17-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1299"
                      >
                        {ui.text("report-17-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1301"
                      >
                        {ui.text("report-17-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1303"
                      >
                        {ui.text("report-17-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1305"
                      >
                        {ui.text("report-17-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1307"
                      >
                        {ui.text("report-17-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1309"
                      >
                        {ui.text("report-17-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1311"
                      >
                        {ui.text("report-17-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-17-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-17-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-17-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-17-1316"
                      >
                        {ui.text("report-17-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-17-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-17-1318"
                      ></line>
                      <g
                        className={ui.className("report-17-1319", "xd")}
                        data-native-key="report-17-1319"
                      ></g>
                      <rect
                        className={ui.className("report-17-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-17-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-1321"
                  >
                    <table data-native-key="report-17-1322">
                      <thead data-native-key="report-17-1323">
                        <tr
                          data-native-key="report-17-1324"
                          onClick={(event) => ui.activate("report-17-1324", event)}
                        >
                          <th
                            className={ui.className("report-17-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-17-1325"
                            onClick={(event) => ui.activate("report-17-1325", event)}
                          >
                            {ui.text("report-17-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-17-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-17-1327"
                            onClick={(event) => ui.activate("report-17-1327", event)}
                          >
                            {ui.text("report-17-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-1329">
                        {ui.rows(
                          "report-17-1329",
                          <>
                            {ui.visible("report-17-1330") && (
                              <tr
                                data-native-key="report-17-1330"
                                onClick={(event) => ui.activate("report-17-1330", event)}
                              >
                                <td data-native-key="report-17-1331">
                                  {ui.text("report-17-1332", "Jun 26")}
                                </td>
                                <td data-native-key="report-17-1333">{ui.text("report-17-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1335") && (
                              <tr
                                data-native-key="report-17-1335"
                                onClick={(event) => ui.activate("report-17-1335", event)}
                              >
                                <td data-native-key="report-17-1336">
                                  {ui.text("report-17-1337", "Jul 26")}
                                </td>
                                <td data-native-key="report-17-1338">{ui.text("report-17-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1340") && (
                              <tr
                                data-native-key="report-17-1340"
                                onClick={(event) => ui.activate("report-17-1340", event)}
                              >
                                <td data-native-key="report-17-1341">
                                  {ui.text("report-17-1342", "Aug 26")}
                                </td>
                                <td data-native-key="report-17-1343">{ui.text("report-17-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1345") && (
                              <tr
                                data-native-key="report-17-1345"
                                onClick={(event) => ui.activate("report-17-1345", event)}
                              >
                                <td data-native-key="report-17-1346">
                                  {ui.text("report-17-1347", "Sep 26")}
                                </td>
                                <td data-native-key="report-17-1348">{ui.text("report-17-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1350") && (
                              <tr
                                data-native-key="report-17-1350"
                                onClick={(event) => ui.activate("report-17-1350", event)}
                              >
                                <td data-native-key="report-17-1351">
                                  {ui.text("report-17-1352", "Oct 26")}
                                </td>
                                <td data-native-key="report-17-1353">{ui.text("report-17-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1355") && (
                              <tr
                                data-native-key="report-17-1355"
                                onClick={(event) => ui.activate("report-17-1355", event)}
                              >
                                <td data-native-key="report-17-1356">
                                  {ui.text("report-17-1357", "Nov 26")}
                                </td>
                                <td data-native-key="report-17-1358">{ui.text("report-17-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-17-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-1361"
                onClick={(event) => ui.activate("report-17-1361", event)}
              >
                <div
                  className={ui.className("report-17-1362", "rc-h")}
                  data-native-key="report-17-1362"
                  onClick={(event) => ui.fold("report-17-1362", event)}
                >
                  <div data-native-key="report-17-1363">
                    <h4
                      data-native-key="report-17-1364"
                      onClick={(event) => ui.fold("report-17-1364", event)}
                    >
                      {ui.text("report-17-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-17-1366", "mk")} data-native-key="report-17-1366">
                        {ui.text("report-17-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-17-1368", "sub")} data-native-key="report-17-1368">
                      {ui.text(
                        "report-17-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-1370", "rc-tools")}
                    data-native-key="report-17-1370"
                  >
                    <button
                      type={"button"}
                      className={ui.className("report-17-1371", "v7pbgo")}
                      data-native-key="report-17-1371"
                      onClick={(event) => ui.activate("report-17-1371", event)}
                    >
                      {ui.text("report-17-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-17-1373", "tablewrap")} data-native-key="report-17-1373">
                  <table className={ui.className("report-17-1374", "v7pbt")} data-native-key="report-17-1374">
                    <thead data-native-key="report-17-1375">
                      <tr
                        data-native-key="report-17-1376"
                        onClick={(event) => ui.activate("report-17-1376", event)}
                      >
                        <th
                          className={ui.className("report-17-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-17-1377"
                          onClick={(event) => ui.activate("report-17-1377", event)}
                        >
                          {ui.text("report-17-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-17-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-17-1379"
                          onClick={(event) => ui.activate("report-17-1379", event)}
                        >
                          {ui.text("report-17-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-17-1381"
                          onClick={(event) => ui.activate("report-17-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-17-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-17-1382"
                          onClick={(event) => ui.activate("report-17-1382", event)}
                        >
                          {ui.text("report-17-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-17-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-17-1384"
                          onClick={(event) => ui.activate("report-17-1384", event)}
                        >
                          {ui.text("report-17-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-17-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-17-1386"
                          onClick={(event) => ui.activate("report-17-1386", event)}
                        >
                          {ui.text("report-17-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-17-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-17-1388"
                          onClick={(event) => ui.activate("report-17-1388", event)}
                        >
                          {ui.text("report-17-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-17-1390">
                      {ui.rows(
                        "report-17-1390",
                        <>
                          {ui.visible("report-17-1391") && (
                            <tr
                              data-native-key="report-17-1391"
                              onClick={(event) => ui.activate("report-17-1391", event)}
                            >
                              <td
                                className={ui.className("report-17-1392", "nowrap")}
                                data-native-key="report-17-1392"
                              >
                                <b data-native-key="report-17-1393">
                                  {ui.text("report-17-1394", "Jul-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-17-1395", "r mono")}
                                data-native-key="report-17-1395"
                              >
                                {ui.text("report-17-1396", "128.40")}
                              </td>
                              <td data-native-key="report-17-1397">
                                <span
                                  className={ui.className("report-17-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-17-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-17-1399", "r mono")}
                                data-native-key="report-17-1399"
                              >
                                {ui.text("report-17-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-17-1401", "r mono")}
                                data-native-key="report-17-1401"
                              >
                                {ui.text("report-17-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-17-1403", "r mono")}
                                data-native-key="report-17-1403"
                              >
                                {ui.text("report-17-1404", "94.10")}
                              </td>
                              <td data-native-key="report-17-1405">
                                {ui.text("report-17-1406", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-17-1407") && (
                            <tr
                              data-native-key="report-17-1407"
                              onClick={(event) => ui.activate("report-17-1407", event)}
                            >
                              <td
                                className={ui.className("report-17-1408", "nowrap")}
                                data-native-key="report-17-1408"
                              >
                                <b data-native-key="report-17-1409">
                                  {ui.text("report-17-1410", "Aug-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-17-1411", "r mono")}
                                data-native-key="report-17-1411"
                              >
                                {ui.text("report-17-1412", "130.15")}
                              </td>
                              <td data-native-key="report-17-1413">
                                <span
                                  className={ui.className("report-17-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-17-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-17-1415", "r mono")}
                                data-native-key="report-17-1415"
                              >
                                {ui.text("report-17-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-17-1417", "r mono")}
                                data-native-key="report-17-1417"
                              >
                                {ui.text("report-17-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-17-1419", "r mono")}
                                data-native-key="report-17-1419"
                              >
                                {ui.text("report-17-1420", "94.60")}
                              </td>
                              <td data-native-key="report-17-1421">
                                {ui.text("report-17-1422", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-17-1423") && (
                            <tr
                              data-native-key="report-17-1423"
                              onClick={(event) => ui.activate("report-17-1423", event)}
                            >
                              <td
                                className={ui.className("report-17-1424", "nowrap")}
                                data-native-key="report-17-1424"
                              >
                                <b data-native-key="report-17-1425">
                                  {ui.text("report-17-1426", "Sep-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-17-1427", "r mono")}
                                data-native-key="report-17-1427"
                              >
                                {ui.text("report-17-1428", "133.63")}
                              </td>
                              <td data-native-key="report-17-1429">
                                <span
                                  className={ui.className("report-17-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-17-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-17-1431", "r mono")}
                                data-native-key="report-17-1431"
                              >
                                {ui.text("report-17-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-17-1433", "r mono")}
                                data-native-key="report-17-1433"
                              >
                                {ui.text("report-17-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-17-1435", "r mono")}
                                data-native-key="report-17-1435"
                              >
                                {ui.text("report-17-1436", "95.65")}
                              </td>
                              <td data-native-key="report-17-1437">
                                {ui.text("report-17-1438", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-17-1439") && (
                            <tr
                              data-native-key="report-17-1439"
                              onClick={(event) => ui.activate("report-17-1439", event)}
                            >
                              <td
                                className={ui.className("report-17-1440", "nowrap")}
                                data-native-key="report-17-1440"
                              >
                                <b data-native-key="report-17-1441">
                                  {ui.text("report-17-1442", "Oct-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-17-1443", "r mono")}
                                data-native-key="report-17-1443"
                              >
                                {ui.text("report-17-1444", "135.10")}
                              </td>
                              <td data-native-key="report-17-1445">
                                <span
                                  className={ui.className("report-17-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-17-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-17-1447", "r mono")}
                                data-native-key="report-17-1447"
                              >
                                {ui.text("report-17-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-17-1449", "r mono")}
                                data-native-key="report-17-1449"
                              >
                                {ui.text("report-17-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-17-1451", "r mono")}
                                data-native-key="report-17-1451"
                              >
                                {ui.text("report-17-1452", "96.10")}
                              </td>
                              <td data-native-key="report-17-1453">
                                {ui.text("report-17-1454", "1 record")}
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-17-1455") && (
                            <tr
                              data-native-key="report-17-1455"
                              onClick={(event) => ui.activate("report-17-1455", event)}
                            >
                              <td
                                className={ui.className("report-17-1456", "nowrap")}
                                data-native-key="report-17-1456"
                              >
                                <b data-native-key="report-17-1457">
                                  {ui.text("report-17-1458", "Nov-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-17-1459", "r mono")}
                                data-native-key="report-17-1459"
                              >
                                {ui.text("report-17-1460", "131.85")}
                              </td>
                              <td data-native-key="report-17-1461">
                                <span
                                  className={ui.className("report-17-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-17-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-17-1463", "r mono")}
                                data-native-key="report-17-1463"
                              >
                                <s
                                  className={ui.className("report-17-1464", "muted")}
                                  data-native-key="report-17-1464"
                                >
                                  {ui.text("report-17-1465", "109.00")}
                                </s>
                                {ui.text("report-17-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-17-1467", "r mono")}
                                data-native-key="report-17-1467"
                              >
                                {ui.text("report-17-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-17-1469", "r mono")}
                                data-native-key="report-17-1469"
                              >
                                {ui.text("report-17-1470", "96.40")}
                              </td>
                              <td data-native-key="report-17-1471">
                                {ui.text("report-17-1472", "2 records ")}
                                <span
                                  className={ui.className("report-17-1473", "pill warn")}
                                  data-native-key="report-17-1473"
                                >
                                  {ui.text("report-17-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-17-1475") && (
                            <tr
                              data-native-key="report-17-1475"
                              onClick={(event) => ui.activate("report-17-1475", event)}
                            >
                              <td
                                className={ui.className("report-17-1476", "nowrap")}
                                data-native-key="report-17-1476"
                              >
                                <b data-native-key="report-17-1477">
                                  {ui.text("report-17-1478", "Dec-2026")}
                                </b>
                              </td>
                              <td
                                className={ui.className("report-17-1479", "r mono")}
                                data-native-key="report-17-1479"
                              >
                                {ui.text("report-17-1480", "129.70")}
                              </td>
                              <td data-native-key="report-17-1481">
                                <span
                                  className={ui.className("report-17-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-17-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-17-1483", "r mono")}
                                data-native-key="report-17-1483"
                              >
                                {ui.text("report-17-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-17-1485", "r mono")}
                                data-native-key="report-17-1485"
                              >
                                {ui.text("report-17-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-17-1487", "r mono")}
                                data-native-key="report-17-1487"
                              >
                                {ui.text("report-17-1488", "96.90")}
                              </td>
                              <td data-native-key="report-17-1489">
                                {ui.text("report-17-1490", "1 record")}
                              </td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-17-1491", "\n\n  ")}
              <div
                className={ui.className("report-17-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-1492"
                onClick={(event) => ui.activate("report-17-1492", event)}
              >
                <h3
                  className={ui.className("report-17-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-17-1493"
                  onClick={(event) => ui.fold("report-17-1493", event)}
                >
                  {ui.text("report-17-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-17-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-17-1495"
                    onClick={(event) => ui.activate("report-17-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-17-1496">
                  {ui.text("report-17-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-17-1498", "\n  ")}
              <div
                className={ui.className("report-17-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-1499"
                onClick={(event) => ui.activate("report-17-1499", event)}
              >
                {ui.text("report-17-1500", "\n    ")}
                <div
                  className={ui.className("report-17-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-17-1501"
                  onClick={(event) => ui.activate("report-17-1501", event)}
                >
                  {ui.text("report-17-1502", "\n  ")}
                  <div
                    className={ui.className("report-17-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1503"
                    onClick={(event) => ui.fold("report-17-1503", event)}
                  >
                    <div data-native-key="report-17-1504">
                      <h4
                        data-native-key="report-17-1505"
                        onClick={(event) => ui.fold("report-17-1505", event)}
                      >
                        {ui.text("report-17-1506", "Visits per month")}
                        <span
                          className={ui.className("report-17-1507", "mk")}
                          data-native-key="report-17-1507"
                        >
                          {ui.text("report-17-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1509", "sub")} data-native-key="report-17-1509">
                        {ui.text(
                          "report-17-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-1511", "\n    ")}
                    <div
                      className={ui.className("report-17-1512", "rc-tools")}
                      data-native-key="report-17-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1513", "on")}
                        data-native-key="report-17-1513"
                        onClick={(event) => ui.activate("report-17-1513", event)}
                      >
                        {ui.text("report-17-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1515"
                        onClick={(event) => ui.activate("report-17-1515", event)}
                      >
                        {ui.text("report-17-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1517"
                        onClick={(event) => ui.activate("report-17-1517", event)}
                      >
                        {ui.text("report-17-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1519"
                      onClick={(event) => ui.activate("report-17-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1520", "\n  ")}
                  <div className={ui.className("report-17-1521", "rc-plot")} data-native-key="report-17-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1522"
                      onClick={(event) => ui.activate("report-17-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1524"
                      >
                        {ui.text("report-17-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1527"
                      >
                        {ui.text("report-17-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1530"
                      >
                        {ui.text("report-17-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1533"
                      >
                        {ui.text("report-17-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-17-1536"
                      >
                        {ui.text("report-17-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-17-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1538"
                        onClick={(event) => ui.activate("report-17-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1541"
                      >
                        {ui.text("report-17-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-17-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1543"
                        onClick={(event) => ui.activate("report-17-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-17-1546"
                      >
                        {ui.text("report-17-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1548"
                      >
                        {ui.text("report-17-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-17-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1550"
                        onClick={(event) => ui.activate("report-17-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1553"
                      >
                        {ui.text("report-17-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-17-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1555"
                        onClick={(event) => ui.activate("report-17-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1558"
                      >
                        {ui.text("report-17-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-17-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1560"
                        onClick={(event) => ui.activate("report-17-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1563"
                      >
                        {ui.text("report-17-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-17-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1565"
                        onClick={(event) => ui.activate("report-17-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-17-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-17-1568"
                      >
                        {ui.text("report-17-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1570"
                      >
                        {ui.text("report-17-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-1572"
                  >
                    <table data-native-key="report-17-1573">
                      <thead data-native-key="report-17-1574">
                        <tr
                          data-native-key="report-17-1575"
                          onClick={(event) => ui.activate("report-17-1575", event)}
                        >
                          <th
                            className={ui.className("report-17-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-17-1576"
                            onClick={(event) => ui.activate("report-17-1576", event)}
                          >
                            {ui.text("report-17-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-17-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-17-1578"
                            onClick={(event) => ui.activate("report-17-1578", event)}
                          >
                            {ui.text("report-17-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-1580">
                        {ui.rows(
                          "report-17-1580",
                          <>
                            {ui.visible("report-17-1581") && (
                              <tr
                                data-native-key="report-17-1581"
                                onClick={(event) => ui.activate("report-17-1581", event)}
                              >
                                <td data-native-key="report-17-1582">
                                  {ui.text("report-17-1583", "Jun 26")}
                                </td>
                                <td data-native-key="report-17-1584">{ui.text("report-17-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1586") && (
                              <tr
                                data-native-key="report-17-1586"
                                onClick={(event) => ui.activate("report-17-1586", event)}
                              >
                                <td data-native-key="report-17-1587">
                                  {ui.text("report-17-1588", "Jul 26")}
                                </td>
                                <td data-native-key="report-17-1589">{ui.text("report-17-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1591") && (
                              <tr
                                data-native-key="report-17-1591"
                                onClick={(event) => ui.activate("report-17-1591", event)}
                              >
                                <td data-native-key="report-17-1592">
                                  {ui.text("report-17-1593", "Aug 26")}
                                </td>
                                <td data-native-key="report-17-1594">{ui.text("report-17-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1596") && (
                              <tr
                                data-native-key="report-17-1596"
                                onClick={(event) => ui.activate("report-17-1596", event)}
                              >
                                <td data-native-key="report-17-1597">
                                  {ui.text("report-17-1598", "Sep 26")}
                                </td>
                                <td data-native-key="report-17-1599">{ui.text("report-17-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1601") && (
                              <tr
                                data-native-key="report-17-1601"
                                onClick={(event) => ui.activate("report-17-1601", event)}
                              >
                                <td data-native-key="report-17-1602">
                                  {ui.text("report-17-1603", "Oct 26")}
                                </td>
                                <td data-native-key="report-17-1604">{ui.text("report-17-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1606") && (
                              <tr
                                data-native-key="report-17-1606"
                                onClick={(event) => ui.activate("report-17-1606", event)}
                              >
                                <td data-native-key="report-17-1607">
                                  {ui.text("report-17-1608", "Nov 26")}
                                </td>
                                <td data-native-key="report-17-1609">{ui.text("report-17-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1611", "\n    ")}
                <div
                  className={ui.className("report-17-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-17-1612"
                  onClick={(event) => ui.activate("report-17-1612", event)}
                >
                  {ui.text("report-17-1613", "\n  ")}
                  <div
                    className={ui.className("report-17-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1614"
                    onClick={(event) => ui.fold("report-17-1614", event)}
                  >
                    <div data-native-key="report-17-1615">
                      <h4
                        data-native-key="report-17-1616"
                        onClick={(event) => ui.fold("report-17-1616", event)}
                      >
                        {ui.text("report-17-1617", "Visit outcomes")}
                        <span
                          className={ui.className("report-17-1618", "mk")}
                          data-native-key="report-17-1618"
                        >
                          {ui.text("report-17-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1620", "sub")} data-native-key="report-17-1620">
                        {ui.text("report-17-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-17-1622", "\n    ")}
                    <div
                      className={ui.className("report-17-1623", "rc-tools")}
                      data-native-key="report-17-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1624", "on")}
                        data-native-key="report-17-1624"
                        onClick={(event) => ui.activate("report-17-1624", event)}
                      >
                        {ui.text("report-17-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1626"
                        onClick={(event) => ui.activate("report-17-1626", event)}
                      >
                        {ui.text("report-17-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1628"
                        onClick={(event) => ui.activate("report-17-1628", event)}
                      >
                        {ui.text("report-17-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1630"
                      onClick={(event) => ui.activate("report-17-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1631", "\n  ")}
                  <div className={ui.className("report-17-1632", "rc-plot")} data-native-key="report-17-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1633"
                      onClick={(event) => ui.activate("report-17-1633", event)}
                    >
                      <g
                        className={ui.className("report-17-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1634"
                        onClick={(event) => ui.activate("report-17-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1636"
                        >
                          {ui.text("report-17-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1639"
                        >
                          {ui.text("report-17-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1641"
                        onClick={(event) => ui.activate("report-17-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1643"
                        >
                          {ui.text("report-17-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1646"
                        >
                          {ui.text("report-17-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1648"
                        onClick={(event) => ui.activate("report-17-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1650"
                        >
                          {ui.text("report-17-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1653"
                        >
                          {ui.text("report-17-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1655"
                        onClick={(event) => ui.activate("report-17-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1657"
                        >
                          {ui.text("report-17-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1660"
                        >
                          {ui.text("report-17-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1662"
                        onClick={(event) => ui.activate("report-17-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1664"
                        >
                          {ui.text("report-17-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1667"
                        >
                          {ui.text("report-17-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1669"
                        onClick={(event) => ui.activate("report-17-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1671"
                        >
                          {ui.text("report-17-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1674"
                        >
                          {ui.text("report-17-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1676"
                        onClick={(event) => ui.activate("report-17-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1678"
                        >
                          {ui.text("report-17-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1681"
                        >
                          {ui.text("report-17-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1683"
                        onClick={(event) => ui.activate("report-17-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1685"
                        >
                          {ui.text("report-17-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1688"
                        >
                          {ui.text("report-17-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1690"
                        onClick={(event) => ui.activate("report-17-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1692"
                        >
                          {ui.text("report-17-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1695"
                        >
                          {ui.text("report-17-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1697"
                        onClick={(event) => ui.activate("report-17-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1699"
                        >
                          {ui.text("report-17-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1702"
                        >
                          {ui.text("report-17-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1704"
                        onClick={(event) => ui.activate("report-17-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1706"
                        >
                          {ui.text("report-17-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1709"
                        >
                          {ui.text("report-17-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-1711"
                  >
                    <table data-native-key="report-17-1712">
                      <thead data-native-key="report-17-1713">
                        <tr
                          data-native-key="report-17-1714"
                          onClick={(event) => ui.activate("report-17-1714", event)}
                        >
                          <th
                            className={ui.className("report-17-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-17-1715"
                            onClick={(event) => ui.activate("report-17-1715", event)}
                          >
                            {ui.text("report-17-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-17-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-17-1717"
                            onClick={(event) => ui.activate("report-17-1717", event)}
                          >
                            {ui.text("report-17-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-1719">
                        {ui.rows(
                          "report-17-1719",
                          <>
                            {ui.visible("report-17-1720") && (
                              <tr
                                data-native-key="report-17-1720"
                                onClick={(event) => ui.activate("report-17-1720", event)}
                              >
                                <td data-native-key="report-17-1721">
                                  {ui.text("report-17-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-17-1723">{ui.text("report-17-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1725") && (
                              <tr
                                data-native-key="report-17-1725"
                                onClick={(event) => ui.activate("report-17-1725", event)}
                              >
                                <td data-native-key="report-17-1726">
                                  {ui.text("report-17-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-17-1728">{ui.text("report-17-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1730") && (
                              <tr
                                data-native-key="report-17-1730"
                                onClick={(event) => ui.activate("report-17-1730", event)}
                              >
                                <td data-native-key="report-17-1731">
                                  {ui.text("report-17-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-17-1733">{ui.text("report-17-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1735") && (
                              <tr
                                data-native-key="report-17-1735"
                                onClick={(event) => ui.activate("report-17-1735", event)}
                              >
                                <td data-native-key="report-17-1736">
                                  {ui.text("report-17-1737", "Interested")}
                                </td>
                                <td data-native-key="report-17-1738">{ui.text("report-17-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1740") && (
                              <tr
                                data-native-key="report-17-1740"
                                onClick={(event) => ui.activate("report-17-1740", event)}
                              >
                                <td data-native-key="report-17-1741">
                                  {ui.text("report-17-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-17-1743">{ui.text("report-17-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1745") && (
                              <tr
                                data-native-key="report-17-1745"
                                onClick={(event) => ui.activate("report-17-1745", event)}
                              >
                                <td data-native-key="report-17-1746">
                                  {ui.text("report-17-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-17-1748">{ui.text("report-17-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1750") && (
                              <tr
                                data-native-key="report-17-1750"
                                onClick={(event) => ui.activate("report-17-1750", event)}
                              >
                                <td data-native-key="report-17-1751">
                                  {ui.text("report-17-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-17-1753">{ui.text("report-17-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1755") && (
                              <tr
                                data-native-key="report-17-1755"
                                onClick={(event) => ui.activate("report-17-1755", event)}
                              >
                                <td data-native-key="report-17-1756">
                                  {ui.text("report-17-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-17-1758">{ui.text("report-17-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1760") && (
                              <tr
                                data-native-key="report-17-1760"
                                onClick={(event) => ui.activate("report-17-1760", event)}
                              >
                                <td data-native-key="report-17-1761">
                                  {ui.text("report-17-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-17-1763">{ui.text("report-17-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1765") && (
                              <tr
                                data-native-key="report-17-1765"
                                onClick={(event) => ui.activate("report-17-1765", event)}
                              >
                                <td data-native-key="report-17-1766">
                                  {ui.text("report-17-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-17-1768">{ui.text("report-17-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-1770") && (
                              <tr
                                data-native-key="report-17-1770"
                                onClick={(event) => ui.activate("report-17-1770", event)}
                              >
                                <td data-native-key="report-17-1771">
                                  {ui.text("report-17-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-17-1773">{ui.text("report-17-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1775", "\n    ")}
                <div
                  className={ui.className("report-17-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-17-1776"
                  onClick={(event) => ui.activate("report-17-1776", event)}
                >
                  {ui.text("report-17-1777", "\n  ")}
                  <div
                    className={ui.className("report-17-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1778"
                    onClick={(event) => ui.fold("report-17-1778", event)}
                  >
                    <div data-native-key="report-17-1779">
                      <h4
                        data-native-key="report-17-1780"
                        onClick={(event) => ui.fold("report-17-1780", event)}
                      >
                        {ui.text("report-17-1781", "Visits by engineer")}
                        <span
                          className={ui.className("report-17-1782", "mk")}
                          data-native-key="report-17-1782"
                        >
                          {ui.text("report-17-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1784", "sub")} data-native-key="report-17-1784">
                        {ui.text(
                          "report-17-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-1786", "\n    ")}
                    <div
                      className={ui.className("report-17-1787", "rc-tools")}
                      data-native-key="report-17-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1788", "on")}
                        data-native-key="report-17-1788"
                        onClick={(event) => ui.activate("report-17-1788", event)}
                      >
                        {ui.text("report-17-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1790"
                        onClick={(event) => ui.activate("report-17-1790", event)}
                      >
                        {ui.text("report-17-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1792"
                        onClick={(event) => ui.activate("report-17-1792", event)}
                      >
                        {ui.text("report-17-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1794"
                      onClick={(event) => ui.activate("report-17-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1795", "\n  ")}
                  <div className={ui.className("report-17-1796", "rc-plot")} data-native-key="report-17-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1797"
                      onClick={(event) => ui.activate("report-17-1797", event)}
                    >
                      <g
                        className={ui.className("report-17-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1798"
                        onClick={(event) => ui.activate("report-17-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1800"
                        >
                          {ui.text("report-17-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1803"
                        >
                          {ui.text("report-17-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-1805"
                        >
                          {ui.text("report-17-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1807"
                        onClick={(event) => ui.activate("report-17-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1809"
                        >
                          {ui.text("report-17-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1812"
                        >
                          {ui.text("report-17-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-1814"
                        >
                          {ui.text("report-17-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1816"
                        onClick={(event) => ui.activate("report-17-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1818"
                        >
                          {ui.text("report-17-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1821"
                        >
                          {ui.text("report-17-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-1823"
                        >
                          {ui.text("report-17-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1825"
                        onClick={(event) => ui.activate("report-17-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1827"
                        >
                          {ui.text("report-17-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1830"
                        >
                          {ui.text("report-17-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-1832"
                        >
                          {ui.text("report-17-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1834"
                        onClick={(event) => ui.activate("report-17-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1836"
                        >
                          {ui.text("report-17-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1839"
                        >
                          {ui.text("report-17-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-1841"
                        >
                          {ui.text("report-17-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-1843"
                        onClick={(event) => ui.activate("report-17-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-1845"
                        >
                          {ui.text("report-17-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-1848"
                        >
                          {ui.text("report-17-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-17-1850"
                        >
                          {ui.text("report-17-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-1852"
                  >
                    <table data-native-key="report-17-1853">
                      <thead data-native-key="report-17-1854">
                        <tr
                          data-native-key="report-17-1855"
                          onClick={(event) => ui.activate("report-17-1855", event)}
                        >
                          <th
                            className={ui.className("report-17-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-17-1856"
                            onClick={(event) => ui.activate("report-17-1856", event)}
                          >
                            {ui.text("report-17-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-17-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-17-1858"
                            onClick={(event) => ui.activate("report-17-1858", event)}
                          >
                            {ui.text("report-17-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-17-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-17-1860"
                            onClick={(event) => ui.activate("report-17-1860", event)}
                          >
                            {ui.text("report-17-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-1862">
                        {ui.rows(
                          "report-17-1862",
                          <>
                            {ui.visible("report-17-1863") && (
                              <tr
                                data-native-key="report-17-1863"
                                onClick={(event) => ui.activate("report-17-1863", event)}
                              >
                                <td data-native-key="report-17-1864">
                                  {ui.text("report-17-1865", "Akshay")}
                                </td>
                                <td data-native-key="report-17-1866">{ui.text("report-17-1867", "528")}</td>
                                <td data-native-key="report-17-1868">
                                  {ui.text("report-17-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1870") && (
                              <tr
                                data-native-key="report-17-1870"
                                onClick={(event) => ui.activate("report-17-1870", event)}
                              >
                                <td data-native-key="report-17-1871">
                                  {ui.text("report-17-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-17-1873">{ui.text("report-17-1874", "519")}</td>
                                <td data-native-key="report-17-1875">
                                  {ui.text("report-17-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1877") && (
                              <tr
                                data-native-key="report-17-1877"
                                onClick={(event) => ui.activate("report-17-1877", event)}
                              >
                                <td data-native-key="report-17-1878">
                                  {ui.text("report-17-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-17-1880">{ui.text("report-17-1881", "511")}</td>
                                <td data-native-key="report-17-1882">
                                  {ui.text("report-17-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1884") && (
                              <tr
                                data-native-key="report-17-1884"
                                onClick={(event) => ui.activate("report-17-1884", event)}
                              >
                                <td data-native-key="report-17-1885">{ui.text("report-17-1886", "Priya")}</td>
                                <td data-native-key="report-17-1887">{ui.text("report-17-1888", "507")}</td>
                                <td data-native-key="report-17-1889">
                                  {ui.text("report-17-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1891") && (
                              <tr
                                data-native-key="report-17-1891"
                                onClick={(event) => ui.activate("report-17-1891", event)}
                              >
                                <td data-native-key="report-17-1892">
                                  {ui.text("report-17-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-17-1894">{ui.text("report-17-1895", "487")}</td>
                                <td data-native-key="report-17-1896">
                                  {ui.text("report-17-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-1898") && (
                              <tr
                                data-native-key="report-17-1898"
                                onClick={(event) => ui.activate("report-17-1898", event)}
                              >
                                <td data-native-key="report-17-1899">{ui.text("report-17-1900", "Anil")}</td>
                                <td data-native-key="report-17-1901">{ui.text("report-17-1902", "294")}</td>
                                <td data-native-key="report-17-1903">
                                  {ui.text("report-17-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-1905", "\n    ")}
                <div
                  className={ui.className("report-17-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-17-1906"
                  onClick={(event) => ui.activate("report-17-1906", event)}
                >
                  {ui.text("report-17-1907", "\n  ")}
                  <div
                    className={ui.className("report-17-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-1908"
                    onClick={(event) => ui.fold("report-17-1908", event)}
                  >
                    <div data-native-key="report-17-1909">
                      <h4
                        data-native-key="report-17-1910"
                        onClick={(event) => ui.fold("report-17-1910", event)}
                      >
                        {ui.text("report-17-1911", "When visits happen")}
                        <span
                          className={ui.className("report-17-1912", "mk")}
                          data-native-key="report-17-1912"
                        >
                          {ui.text("report-17-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-1914", "sub")} data-native-key="report-17-1914">
                        {ui.text("report-17-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-17-1916", "\n    ")}
                    <div
                      className={ui.className("report-17-1917", "rc-tools")}
                      data-native-key="report-17-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-1918", "on")}
                        data-native-key="report-17-1918"
                        onClick={(event) => ui.activate("report-17-1918", event)}
                      >
                        {ui.text("report-17-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-1920"
                        onClick={(event) => ui.activate("report-17-1920", event)}
                      >
                        {ui.text("report-17-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-1922"
                        onClick={(event) => ui.activate("report-17-1922", event)}
                      >
                        {ui.text("report-17-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-1924"
                      onClick={(event) => ui.activate("report-17-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-1925", "\n  ")}
                  <div className={ui.className("report-17-1926", "rc-plot")} data-native-key="report-17-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-1927"
                      onClick={(event) => ui.activate("report-17-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1928"
                      >
                        {ui.text("report-17-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1930"
                      >
                        {ui.text("report-17-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1932"
                      >
                        {ui.text("report-17-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1934"
                      >
                        {ui.text("report-17-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-1936"
                      >
                        {ui.text("report-17-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-17-1938"
                      >
                        {ui.text("report-17-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-17-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-1940"
                        onClick={(event) => ui.activate("report-17-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1942"
                        >
                          {ui.text("report-17-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-1944"
                        onClick={(event) => ui.activate("report-17-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1946"
                        >
                          {ui.text("report-17-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-17-1948"
                        onClick={(event) => ui.activate("report-17-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-17-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1950"
                        >
                          {ui.text("report-17-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-17-1952"
                        onClick={(event) => ui.activate("report-17-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-17-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1954"
                        >
                          {ui.text("report-17-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-17-1956"
                        onClick={(event) => ui.activate("report-17-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-17-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1958"
                        >
                          {ui.text("report-17-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-17-1960"
                      >
                        {ui.text("report-17-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-17-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-1962"
                        onClick={(event) => ui.activate("report-17-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1964"
                        >
                          {ui.text("report-17-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-1966"
                        onClick={(event) => ui.activate("report-17-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1968"
                        >
                          {ui.text("report-17-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-17-1970"
                        onClick={(event) => ui.activate("report-17-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-17-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1972"
                        >
                          {ui.text("report-17-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-17-1974"
                        onClick={(event) => ui.activate("report-17-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-17-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1976"
                        >
                          {ui.text("report-17-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-1978"
                        onClick={(event) => ui.activate("report-17-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1980"
                        >
                          {ui.text("report-17-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-17-1982"
                      >
                        {ui.text("report-17-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-17-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-1984"
                        onClick={(event) => ui.activate("report-17-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1986"
                        >
                          {ui.text("report-17-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-1988"
                        onClick={(event) => ui.activate("report-17-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1990"
                        >
                          {ui.text("report-17-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-17-1992"
                        onClick={(event) => ui.activate("report-17-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-17-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1994"
                        >
                          {ui.text("report-17-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-17-1996"
                        onClick={(event) => ui.activate("report-17-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-17-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-1998"
                        >
                          {ui.text("report-17-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-17-2000"
                        onClick={(event) => ui.activate("report-17-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-17-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2002"
                        >
                          {ui.text("report-17-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-17-2004"
                      >
                        {ui.text("report-17-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-17-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-2006"
                        onClick={(event) => ui.activate("report-17-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2008"
                        >
                          {ui.text("report-17-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-2010"
                        onClick={(event) => ui.activate("report-17-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2012"
                        >
                          {ui.text("report-17-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-17-2014"
                        onClick={(event) => ui.activate("report-17-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-17-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2016"
                        >
                          {ui.text("report-17-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-17-2018"
                        onClick={(event) => ui.activate("report-17-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-17-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2020"
                        >
                          {ui.text("report-17-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-17-2022"
                        onClick={(event) => ui.activate("report-17-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-17-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2024"
                        >
                          {ui.text("report-17-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-17-2026"
                      >
                        {ui.text("report-17-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-17-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-2028"
                        onClick={(event) => ui.activate("report-17-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2030"
                        >
                          {ui.text("report-17-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-2032"
                        onClick={(event) => ui.activate("report-17-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2034"
                        >
                          {ui.text("report-17-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-17-2036"
                        onClick={(event) => ui.activate("report-17-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-17-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2038"
                        >
                          {ui.text("report-17-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-17-2040"
                        onClick={(event) => ui.activate("report-17-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-17-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2042"
                        >
                          {ui.text("report-17-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-17-2044"
                        onClick={(event) => ui.activate("report-17-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-17-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2046"
                        >
                          {ui.text("report-17-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-17-2048"
                      >
                        {ui.text("report-17-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-17-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-17-2050"
                        onClick={(event) => ui.activate("report-17-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-17-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2052"
                        >
                          {ui.text("report-17-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-17-2054"
                        onClick={(event) => ui.activate("report-17-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-17-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2056"
                        >
                          {ui.text("report-17-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-17-2058"
                        onClick={(event) => ui.activate("report-17-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-17-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2060"
                        >
                          {ui.text("report-17-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-17-2062"
                        onClick={(event) => ui.activate("report-17-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-17-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2064"
                        >
                          {ui.text("report-17-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-17-2066"
                        onClick={(event) => ui.activate("report-17-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-17-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-17-2068"
                        >
                          {ui.text("report-17-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-17-2070", "rc-scale")}
                      data-native-key="report-17-2070"
                    >
                      <span data-native-key="report-17-2071">{ui.text("report-17-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-17-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-17-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-17-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-17-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-17-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-17-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-17-2079"></i>
                      <span data-native-key="report-17-2080">{ui.text("report-17-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-2082"
                  >
                    <table data-native-key="report-17-2083">
                      <thead data-native-key="report-17-2084">
                        <tr
                          data-native-key="report-17-2085"
                          onClick={(event) => ui.activate("report-17-2085", event)}
                        >
                          <th
                            className={ui.className("report-17-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-17-2086"
                            onClick={(event) => ui.activate("report-17-2086", event)}
                          >
                            {ui.text("report-17-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-17-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-17-2088"
                            onClick={(event) => ui.activate("report-17-2088", event)}
                          >
                            {ui.text("report-17-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-17-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-17-2090"
                            onClick={(event) => ui.activate("report-17-2090", event)}
                          >
                            {ui.text("report-17-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-17-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-17-2092"
                            onClick={(event) => ui.activate("report-17-2092", event)}
                          >
                            {ui.text("report-17-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-17-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-17-2094"
                            onClick={(event) => ui.activate("report-17-2094", event)}
                          >
                            {ui.text("report-17-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-17-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-17-2096"
                            onClick={(event) => ui.activate("report-17-2096", event)}
                          >
                            {ui.text("report-17-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-2098">
                        {ui.rows(
                          "report-17-2098",
                          <>
                            {ui.visible("report-17-2099") && (
                              <tr
                                data-native-key="report-17-2099"
                                onClick={(event) => ui.activate("report-17-2099", event)}
                              >
                                <td data-native-key="report-17-2100">{ui.text("report-17-2101", "Mon")}</td>
                                <td data-native-key="report-17-2102">{ui.text("report-17-2103", "30")}</td>
                                <td data-native-key="report-17-2104">{ui.text("report-17-2105", "237")}</td>
                                <td data-native-key="report-17-2106">{ui.text("report-17-2107", "150")}</td>
                                <td data-native-key="report-17-2108">{ui.text("report-17-2109", "69")}</td>
                                <td data-native-key="report-17-2110">{ui.text("report-17-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2112") && (
                              <tr
                                data-native-key="report-17-2112"
                                onClick={(event) => ui.activate("report-17-2112", event)}
                              >
                                <td data-native-key="report-17-2113">{ui.text("report-17-2114", "Tue")}</td>
                                <td data-native-key="report-17-2115">{ui.text("report-17-2116", "25")}</td>
                                <td data-native-key="report-17-2117">{ui.text("report-17-2118", "236")}</td>
                                <td data-native-key="report-17-2119">{ui.text("report-17-2120", "148")}</td>
                                <td data-native-key="report-17-2121">{ui.text("report-17-2122", "58")}</td>
                                <td data-native-key="report-17-2123">{ui.text("report-17-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2125") && (
                              <tr
                                data-native-key="report-17-2125"
                                onClick={(event) => ui.activate("report-17-2125", event)}
                              >
                                <td data-native-key="report-17-2126">{ui.text("report-17-2127", "Wed")}</td>
                                <td data-native-key="report-17-2128">{ui.text("report-17-2129", "28")}</td>
                                <td data-native-key="report-17-2130">{ui.text("report-17-2131", "235")}</td>
                                <td data-native-key="report-17-2132">{ui.text("report-17-2133", "153")}</td>
                                <td data-native-key="report-17-2134">{ui.text("report-17-2135", "63")}</td>
                                <td data-native-key="report-17-2136">{ui.text("report-17-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2138") && (
                              <tr
                                data-native-key="report-17-2138"
                                onClick={(event) => ui.activate("report-17-2138", event)}
                              >
                                <td data-native-key="report-17-2139">{ui.text("report-17-2140", "Thu")}</td>
                                <td data-native-key="report-17-2141">{ui.text("report-17-2142", "28")}</td>
                                <td data-native-key="report-17-2143">{ui.text("report-17-2144", "232")}</td>
                                <td data-native-key="report-17-2145">{ui.text("report-17-2146", "147")}</td>
                                <td data-native-key="report-17-2147">{ui.text("report-17-2148", "68")}</td>
                                <td data-native-key="report-17-2149">{ui.text("report-17-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2151") && (
                              <tr
                                data-native-key="report-17-2151"
                                onClick={(event) => ui.activate("report-17-2151", event)}
                              >
                                <td data-native-key="report-17-2152">{ui.text("report-17-2153", "Fri")}</td>
                                <td data-native-key="report-17-2154">{ui.text("report-17-2155", "18")}</td>
                                <td data-native-key="report-17-2156">{ui.text("report-17-2157", "238")}</td>
                                <td data-native-key="report-17-2158">{ui.text("report-17-2159", "150")}</td>
                                <td data-native-key="report-17-2160">{ui.text("report-17-2161", "68")}</td>
                                <td data-native-key="report-17-2162">{ui.text("report-17-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2164") && (
                              <tr
                                data-native-key="report-17-2164"
                                onClick={(event) => ui.activate("report-17-2164", event)}
                              >
                                <td data-native-key="report-17-2165">{ui.text("report-17-2166", "Sat")}</td>
                                <td data-native-key="report-17-2167">{ui.text("report-17-2168", "19")}</td>
                                <td data-native-key="report-17-2169">{ui.text("report-17-2170", "236")}</td>
                                <td data-native-key="report-17-2171">{ui.text("report-17-2172", "149")}</td>
                                <td data-native-key="report-17-2173">{ui.text("report-17-2174", "60")}</td>
                                <td data-native-key="report-17-2175">{ui.text("report-17-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-2177", "\n  ")}
              </div>
              {ui.text("report-17-2178", "\n\n  ")}
              <div
                className={ui.className("report-17-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-2179"
                onClick={(event) => ui.activate("report-17-2179", event)}
              >
                <h3
                  className={ui.className("report-17-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-17-2180"
                  onClick={(event) => ui.fold("report-17-2180", event)}
                >
                  {ui.text("report-17-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-17-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-17-2182"
                    onClick={(event) => ui.activate("report-17-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-17-2183">
                  {ui.text("report-17-2184", "The Vendors module")}
                </span>
              </div>
              {ui.text("report-17-2185", "\n  ")}
              <div
                className={ui.className("report-17-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-2186"
                onClick={(event) => ui.activate("report-17-2186", event)}
              >
                {ui.text("report-17-2187", "\n    ")}
                <div
                  className={ui.className("report-17-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-17-2188"
                  onClick={(event) => ui.activate("report-17-2188", event)}
                >
                  {ui.text("report-17-2189", "\n  ")}
                  <div
                    className={ui.className("report-17-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-2190"
                    onClick={(event) => ui.fold("report-17-2190", event)}
                  >
                    <div data-native-key="report-17-2191">
                      <h4
                        data-native-key="report-17-2192"
                        onClick={(event) => ui.fold("report-17-2192", event)}
                      >
                        {ui.text("report-17-2193", "Vendors by item category")}
                        <span
                          className={ui.className("report-17-2194", "mk")}
                          data-native-key="report-17-2194"
                        >
                          {ui.text("report-17-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-2196", "sub")} data-native-key="report-17-2196">
                        {ui.text("report-17-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-17-2198", "\n    ")}
                    <div
                      className={ui.className("report-17-2199", "rc-tools")}
                      data-native-key="report-17-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-2200", "on")}
                        data-native-key="report-17-2200"
                        onClick={(event) => ui.activate("report-17-2200", event)}
                      >
                        {ui.text("report-17-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-2202"
                        onClick={(event) => ui.activate("report-17-2202", event)}
                      >
                        {ui.text("report-17-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-2204"
                        onClick={(event) => ui.activate("report-17-2204", event)}
                      >
                        {ui.text("report-17-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-2206"
                      onClick={(event) => ui.activate("report-17-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-2207", "\n  ")}
                  <div className={ui.className("report-17-2208", "rc-plot")} data-native-key="report-17-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-2209"
                      onClick={(event) => ui.activate("report-17-2209", event)}
                    >
                      <g
                        className={ui.className("report-17-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2210"
                        onClick={(event) => ui.activate("report-17-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2212"
                        >
                          {ui.text("report-17-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2215"
                        >
                          {ui.text("report-17-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2217"
                        onClick={(event) => ui.activate("report-17-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2219"
                        >
                          {ui.text("report-17-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2222"
                        >
                          {ui.text("report-17-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2224"
                        onClick={(event) => ui.activate("report-17-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2226"
                        >
                          {ui.text("report-17-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2229"
                        >
                          {ui.text("report-17-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2231"
                        onClick={(event) => ui.activate("report-17-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2233"
                        >
                          {ui.text("report-17-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2236"
                        >
                          {ui.text("report-17-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2238"
                        onClick={(event) => ui.activate("report-17-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2240"
                        >
                          {ui.text("report-17-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2243"
                        >
                          {ui.text("report-17-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2245"
                        onClick={(event) => ui.activate("report-17-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2247"
                        >
                          {ui.text("report-17-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2250"
                        >
                          {ui.text("report-17-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2252"
                        onClick={(event) => ui.activate("report-17-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2254"
                        >
                          {ui.text("report-17-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2257"
                        >
                          {ui.text("report-17-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2259"
                        onClick={(event) => ui.activate("report-17-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2261"
                        >
                          {ui.text("report-17-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2264"
                        >
                          {ui.text("report-17-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2266"
                        onClick={(event) => ui.activate("report-17-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2268"
                        >
                          {ui.text("report-17-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2271"
                        >
                          {ui.text("report-17-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2273"
                        onClick={(event) => ui.activate("report-17-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-17-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2275"
                        >
                          {ui.text("report-17-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2278"
                        >
                          {ui.text("report-17-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-2280"
                  >
                    <table data-native-key="report-17-2281">
                      <thead data-native-key="report-17-2282">
                        <tr
                          data-native-key="report-17-2283"
                          onClick={(event) => ui.activate("report-17-2283", event)}
                        >
                          <th
                            className={ui.className("report-17-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-17-2284"
                            onClick={(event) => ui.activate("report-17-2284", event)}
                          >
                            {ui.text("report-17-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-17-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-17-2286"
                            onClick={(event) => ui.activate("report-17-2286", event)}
                          >
                            {ui.text("report-17-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-2288">
                        {ui.rows(
                          "report-17-2288",
                          <>
                            {ui.visible("report-17-2289") && (
                              <tr
                                data-native-key="report-17-2289"
                                onClick={(event) => ui.activate("report-17-2289", event)}
                              >
                                <td data-native-key="report-17-2290">
                                  {ui.text("report-17-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-17-2292">{ui.text("report-17-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2294") && (
                              <tr
                                data-native-key="report-17-2294"
                                onClick={(event) => ui.activate("report-17-2294", event)}
                              >
                                <td data-native-key="report-17-2295">
                                  {ui.text("report-17-2296", "Valves")}
                                </td>
                                <td data-native-key="report-17-2297">{ui.text("report-17-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2299") && (
                              <tr
                                data-native-key="report-17-2299"
                                onClick={(event) => ui.activate("report-17-2299", event)}
                              >
                                <td data-native-key="report-17-2300">
                                  {ui.text("report-17-2301", "Burners")}
                                </td>
                                <td data-native-key="report-17-2302">{ui.text("report-17-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2304") && (
                              <tr
                                data-native-key="report-17-2304"
                                onClick={(event) => ui.activate("report-17-2304", event)}
                              >
                                <td data-native-key="report-17-2305">
                                  {ui.text("report-17-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-17-2307">{ui.text("report-17-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2309") && (
                              <tr
                                data-native-key="report-17-2309"
                                onClick={(event) => ui.activate("report-17-2309", event)}
                              >
                                <td data-native-key="report-17-2310">
                                  {ui.text("report-17-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-17-2312">{ui.text("report-17-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2314") && (
                              <tr
                                data-native-key="report-17-2314"
                                onClick={(event) => ui.activate("report-17-2314", event)}
                              >
                                <td data-native-key="report-17-2315">
                                  {ui.text("report-17-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-17-2317">{ui.text("report-17-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2319") && (
                              <tr
                                data-native-key="report-17-2319"
                                onClick={(event) => ui.activate("report-17-2319", event)}
                              >
                                <td data-native-key="report-17-2320">
                                  {ui.text("report-17-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-17-2322">{ui.text("report-17-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2324") && (
                              <tr
                                data-native-key="report-17-2324"
                                onClick={(event) => ui.activate("report-17-2324", event)}
                              >
                                <td data-native-key="report-17-2325">
                                  {ui.text("report-17-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-17-2327">{ui.text("report-17-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2329") && (
                              <tr
                                data-native-key="report-17-2329"
                                onClick={(event) => ui.activate("report-17-2329", event)}
                              >
                                <td data-native-key="report-17-2330">
                                  {ui.text("report-17-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-17-2332">{ui.text("report-17-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2334") && (
                              <tr
                                data-native-key="report-17-2334"
                                onClick={(event) => ui.activate("report-17-2334", event)}
                              >
                                <td data-native-key="report-17-2335">
                                  {ui.text("report-17-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-17-2337">{ui.text("report-17-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-2339", "\n    ")}
                <div
                  className={ui.className("report-17-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-17-2340"
                  onClick={(event) => ui.activate("report-17-2340", event)}
                >
                  {ui.text("report-17-2341", "\n  ")}
                  <div
                    className={ui.className("report-17-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-2342"
                    onClick={(event) => ui.fold("report-17-2342", event)}
                  >
                    <div data-native-key="report-17-2343">
                      <h4
                        data-native-key="report-17-2344"
                        onClick={(event) => ui.fold("report-17-2344", event)}
                      >
                        {ui.text("report-17-2345", "BOQ coverage")}
                        <span
                          className={ui.className("report-17-2346", "mk")}
                          data-native-key="report-17-2346"
                        >
                          {ui.text("report-17-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-2348", "sub")} data-native-key="report-17-2348">
                        {ui.text(
                          "report-17-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-2350", "\n    ")}
                    <div
                      className={ui.className("report-17-2351", "rc-tools")}
                      data-native-key="report-17-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-2352", "on")}
                        data-native-key="report-17-2352"
                        onClick={(event) => ui.activate("report-17-2352", event)}
                      >
                        {ui.text("report-17-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-2354"
                        onClick={(event) => ui.activate("report-17-2354", event)}
                      >
                        {ui.text("report-17-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-2356"
                        onClick={(event) => ui.activate("report-17-2356", event)}
                      >
                        {ui.text("report-17-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-2358"
                      onClick={(event) => ui.activate("report-17-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-2359", "\n  ")}
                  <div className={ui.className("report-17-2360", "rc-plot")} data-native-key="report-17-2360">
                    <div
                      className={ui.className("report-17-2361", "rc-meter")}
                      data-native-key="report-17-2361"
                    >
                      <div
                        className={ui.className("report-17-2362", "m-top")}
                        data-native-key="report-17-2362"
                      >
                        <b data-native-key="report-17-2363">{ui.text("report-17-2364", "9 of 13")}</b>
                        {ui.text("report-17-2365", " heads have an active vendor")}
                        <span data-native-key="report-17-2366">{ui.text("report-17-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-17-2368", "m-track")}
                        data-native-key="report-17-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-17-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-17-2370", "m-note")}
                        data-native-key="report-17-2370"
                      >
                        {ui.text(
                          "report-17-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-2372"
                  >
                    <table data-native-key="report-17-2373">
                      <thead data-native-key="report-17-2374">
                        <tr
                          data-native-key="report-17-2375"
                          onClick={(event) => ui.activate("report-17-2375", event)}
                        >
                          <th
                            className={ui.className("report-17-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-17-2376"
                            onClick={(event) => ui.activate("report-17-2376", event)}
                          >
                            {ui.text("report-17-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-17-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-17-2378"
                            onClick={(event) => ui.activate("report-17-2378", event)}
                          >
                            {ui.text("report-17-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-2380">
                        {ui.rows(
                          "report-17-2380",
                          <>
                            {ui.visible("report-17-2381") && (
                              <tr
                                data-native-key="report-17-2381"
                                onClick={(event) => ui.activate("report-17-2381", event)}
                              >
                                <td data-native-key="report-17-2382">
                                  {ui.text("report-17-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-17-2384">{ui.text("report-17-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2386") && (
                              <tr
                                data-native-key="report-17-2386"
                                onClick={(event) => ui.activate("report-17-2386", event)}
                              >
                                <td data-native-key="report-17-2387">
                                  {ui.text("report-17-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-17-2389">{ui.text("report-17-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2391") && (
                              <tr
                                data-native-key="report-17-2391"
                                onClick={(event) => ui.activate("report-17-2391", event)}
                              >
                                <td data-native-key="report-17-2392">
                                  {ui.text("report-17-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-17-2394">{ui.text("report-17-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-2396", "\n  ")}
              </div>
              {ui.text("report-17-2397", "\n  ")}
              <div
                className={ui.className("report-17-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-17-2398"
                onClick={(event) => ui.activate("report-17-2398", event)}
              >
                {ui.text("report-17-2399", "\n    ")}
                <div
                  className={ui.className("report-17-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-17-2400"
                  onClick={(event) => ui.activate("report-17-2400", event)}
                >
                  {ui.text("report-17-2401", "\n  ")}
                  <div
                    className={ui.className("report-17-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-17-2402"
                    onClick={(event) => ui.fold("report-17-2402", event)}
                  >
                    <div data-native-key="report-17-2403">
                      <h4
                        data-native-key="report-17-2404"
                        onClick={(event) => ui.fold("report-17-2404", event)}
                      >
                        {ui.text("report-17-2405", "Price spread between quotes")}
                        <span
                          className={ui.className("report-17-2406", "mk")}
                          data-native-key="report-17-2406"
                        >
                          {ui.text("report-17-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-17-2408", "sub")} data-native-key="report-17-2408">
                        {ui.text(
                          "report-17-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-17-2410", "\n    ")}
                    <div
                      className={ui.className("report-17-2411", "rc-tools")}
                      data-native-key="report-17-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-17-2412", "on")}
                        data-native-key="report-17-2412"
                        onClick={(event) => ui.activate("report-17-2412", event)}
                      >
                        {ui.text("report-17-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-17-2414"
                        onClick={(event) => ui.activate("report-17-2414", event)}
                      >
                        {ui.text("report-17-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-17-2416"
                        onClick={(event) => ui.activate("report-17-2416", event)}
                      >
                        {ui.text("report-17-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-17-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-17-2418"
                      onClick={(event) => ui.activate("report-17-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-17-2419", "\n  ")}
                  <div className={ui.className("report-17-2420", "rc-plot")} data-native-key="report-17-2420">
                    <div
                      className={ui.className("report-17-2421", "rc-legend")}
                      data-native-key="report-17-2421"
                    >
                      <span data-native-key="report-17-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-17-2423"></i>
                        {ui.text("report-17-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-17-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-17-2426"></i>
                        {ui.text("report-17-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-17-2428"
                      onClick={(event) => ui.activate("report-17-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2430"
                      >
                        {ui.text("report-17-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2433"
                      >
                        {ui.text("report-17-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2436"
                      >
                        {ui.text("report-17-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2439"
                      >
                        {ui.text("report-17-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2442"
                      >
                        {ui.text("report-17-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-17-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2445"
                      >
                        {ui.text("report-17-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-17-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2447"
                        onClick={(event) => ui.activate("report-17-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-17-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2449"
                        >
                          {ui.text("report-17-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2454"
                        >
                          {ui.text("report-17-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2456"
                        onClick={(event) => ui.activate("report-17-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-17-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2458"
                        >
                          {ui.text("report-17-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2463"
                        >
                          {ui.text("report-17-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2465"
                        onClick={(event) => ui.activate("report-17-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-17-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2467"
                        >
                          {ui.text("report-17-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2472"
                        >
                          {ui.text("report-17-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2474"
                        onClick={(event) => ui.activate("report-17-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-17-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2476"
                        >
                          {ui.text("report-17-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2481"
                        >
                          {ui.text("report-17-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2483"
                        onClick={(event) => ui.activate("report-17-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-17-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2485"
                        >
                          {ui.text("report-17-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2490"
                        >
                          {ui.text("report-17-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-17-2492"
                        onClick={(event) => ui.activate("report-17-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-17-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2494"
                        >
                          {ui.text("report-17-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-17-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-17-2499"
                        >
                          {ui.text("report-17-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-17-2501"
                  >
                    <table data-native-key="report-17-2502">
                      <thead data-native-key="report-17-2503">
                        <tr
                          data-native-key="report-17-2504"
                          onClick={(event) => ui.activate("report-17-2504", event)}
                        >
                          <th
                            className={ui.className("report-17-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-17-2505"
                            onClick={(event) => ui.activate("report-17-2505", event)}
                          >
                            {ui.text("report-17-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-17-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-17-2507"
                            onClick={(event) => ui.activate("report-17-2507", event)}
                          >
                            {ui.text("report-17-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-17-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-17-2509"
                            onClick={(event) => ui.activate("report-17-2509", event)}
                          >
                            {ui.text("report-17-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-17-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-17-2511"
                            onClick={(event) => ui.activate("report-17-2511", event)}
                          >
                            {ui.text("report-17-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-2513">
                        {ui.rows(
                          "report-17-2513",
                          <>
                            {ui.visible("report-17-2514") && (
                              <tr
                                data-native-key="report-17-2514"
                                onClick={(event) => ui.activate("report-17-2514", event)}
                              >
                                <td data-native-key="report-17-2515">
                                  {ui.text("report-17-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-17-2517">
                                  {ui.text("report-17-2518", "18,400")}
                                </td>
                                <td data-native-key="report-17-2519">
                                  {ui.text("report-17-2520", "24,900")}
                                </td>
                                <td data-native-key="report-17-2521">{ui.text("report-17-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2523") && (
                              <tr
                                data-native-key="report-17-2523"
                                onClick={(event) => ui.activate("report-17-2523", event)}
                              >
                                <td data-native-key="report-17-2524">
                                  {ui.text("report-17-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-17-2526">{ui.text("report-17-2527", "3,150")}</td>
                                <td data-native-key="report-17-2528">{ui.text("report-17-2529", "4,480")}</td>
                                <td data-native-key="report-17-2530">{ui.text("report-17-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2532") && (
                              <tr
                                data-native-key="report-17-2532"
                                onClick={(event) => ui.activate("report-17-2532", event)}
                              >
                                <td data-native-key="report-17-2533">
                                  {ui.text("report-17-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-17-2535">{ui.text("report-17-2536", "9,800")}</td>
                                <td data-native-key="report-17-2537">
                                  {ui.text("report-17-2538", "12,250")}
                                </td>
                                <td data-native-key="report-17-2539">{ui.text("report-17-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2541") && (
                              <tr
                                data-native-key="report-17-2541"
                                onClick={(event) => ui.activate("report-17-2541", event)}
                              >
                                <td data-native-key="report-17-2542">
                                  {ui.text("report-17-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-17-2544">
                                  {ui.text("report-17-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-17-2546">
                                  {ui.text("report-17-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-17-2548">{ui.text("report-17-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2550") && (
                              <tr
                                data-native-key="report-17-2550"
                                onClick={(event) => ui.activate("report-17-2550", event)}
                              >
                                <td data-native-key="report-17-2551">
                                  {ui.text("report-17-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-17-2553">{ui.text("report-17-2554", "268")}</td>
                                <td data-native-key="report-17-2555">{ui.text("report-17-2556", "331")}</td>
                                <td data-native-key="report-17-2557">{ui.text("report-17-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-17-2559") && (
                              <tr
                                data-native-key="report-17-2559"
                                onClick={(event) => ui.activate("report-17-2559", event)}
                              >
                                <td data-native-key="report-17-2560">
                                  {ui.text("report-17-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-17-2562">
                                  {ui.text("report-17-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-17-2564">
                                  {ui.text("report-17-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-17-2566">{ui.text("report-17-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-17-2568", "\n  ")}
              </div>
              {ui.text("report-17-2569", "\n")}
              <div className={ui.className("report-17-2570", "rv")} data-native-key="report-17-2570">
                <div className={ui.className("report-17-2571", "rv-hero")} data-native-key="report-17-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-17-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-17-2572"
                    onClick={(event) => ui.activate("report-17-2572", event)}
                  >
                    {ui.text("report-17-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-17-2574", "rv-hrow")} data-native-key="report-17-2574">
                    <div
                      className={ui.className("report-17-2575", "rv-htxt")}
                      data-native-key="report-17-2575"
                    >
                      <span
                        className={ui.className("report-17-2576", "rv-no")}
                        data-native-key="report-17-2576"
                      >
                        {ui.text("report-17-2577", "REPORT 16")}
                      </span>
                      <h2
                        data-native-key="report-17-2578"
                        onClick={(event) => ui.fold("report-17-2578", event)}
                      >
                        {ui.text("report-17-2579", "SAAS - TEaaS pipeline")}
                      </h2>
                      <p data-native-key="report-17-2580">
                        {ui.text(
                          "report-17-2581",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-17-2582", "rv-dl")} data-native-key="report-17-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-17-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-17-2583"
                        onClick={(event) => ui.activate("report-17-2583", event)}
                      >
                        {ui.text("report-17-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-17-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-17-2585"
                        onClick={(event) => ui.activate("report-17-2585", event)}
                      >
                        {ui.text("report-17-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className={ui.className("report-17-2587", "card rv-ctl")}
                  data-native-key="report-17-2587"
                >
                  <label data-native-key="report-17-2588">
                    {ui.text("report-17-2589", "Owner")}
                    <select
                      className={ui.className("report-17-2590", "select")}
                      data-rvf={"owner"}
                      data-native-key="report-17-2590"
                      value={ui.value("report-17-2590", "")}
                      onChange={(event) => ui.change("report-17-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-17-2591">{ui.text("report-17-2592", "All")}</option>
                      <option data-native-key="report-17-2593">{ui.text("report-17-2594", "Akshay")}</option>
                      <option data-native-key="report-17-2595">
                        {ui.text("report-17-2596", "Amit Patil")}
                      </option>
                      <option data-native-key="report-17-2597">
                        {ui.text("report-17-2598", "Bijay Nayak")}
                      </option>
                      <option data-native-key="report-17-2599">
                        {ui.text("report-17-2600", "Naveen Kumar S")}
                      </option>
                      <option data-native-key="report-17-2601">
                        {ui.text("report-17-2602", "Sneha Verma")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-17-2603">
                    {ui.text("report-17-2604", "State")}
                    <select
                      className={ui.className("report-17-2605", "select")}
                      data-rvf={"state"}
                      data-native-key="report-17-2605"
                      value={ui.value("report-17-2605", "")}
                      onChange={(event) => ui.change("report-17-2605", event.target.value, event)}
                    >
                      <option data-native-key="report-17-2606">{ui.text("report-17-2607", "All")}</option>
                      <option data-native-key="report-17-2608">
                        {ui.text("report-17-2609", "Andhra Pradesh")}
                      </option>
                      <option data-native-key="report-17-2610">
                        {ui.text("report-17-2611", "Maharashtra")}
                      </option>
                      <option data-native-key="report-17-2612">{ui.text("report-17-2613", "Odisha")}</option>
                      <option data-native-key="report-17-2614">
                        {ui.text("report-17-2615", "Telangana")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-17-2616">
                    {ui.text("report-17-2617", "Status")}
                    <select
                      className={ui.className("report-17-2618", "select")}
                      data-rvf={"status"}
                      data-native-key="report-17-2618"
                      value={ui.value("report-17-2618", "")}
                      onChange={(event) => ui.change("report-17-2618", event.target.value, event)}
                    >
                      <option data-native-key="report-17-2619">{ui.text("report-17-2620", "All")}</option>
                      <option data-native-key="report-17-2621">{ui.text("report-17-2622", "Open")}</option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-17-2623", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-17-2623"
                    onClick={(event) => ui.activate("report-17-2623", event)}
                  >
                    {ui.text("report-17-2624", "Reset")}
                  </button>
                  <div
                    className={ui.className("report-17-2625", "rv-scope")}
                    data-native-key="report-17-2625"
                  >
                    <b data-native-key="report-17-2626">
                      {ui.text("report-17-2627", "Status as on 03 Dec 2026 · not tied to a date")}
                    </b>
                    {ui.text("report-17-2628", " · No filters (everything) · 6 of 6 rows")}
                    <span
                      className={ui.className("report-17-2629", "rv-hint")}
                      data-native-key="report-17-2629"
                    >
                      {ui.text("report-17-2630", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-17-2631", "rv-tiles")} data-native-key="report-17-2631">
                  <div
                    className={ui.className("report-17-2632", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind TEaaS leads"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-17-2632"
                    onClick={(event) => ui.activate("report-17-2632", event)}
                  >
                    <div className={ui.className("report-17-2633", "l")} data-native-key="report-17-2633">
                      {ui.text("report-17-2634", "TEaaS leads")}
                    </div>
                    <div className={ui.className("report-17-2635", "v")} data-native-key="report-17-2635">
                      {ui.text("report-17-2636", "6")}
                    </div>
                    <div
                      className={ui.className("report-17-2637", "s")}
                      data-native-key="report-17-2637"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-17-2638", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Heat load (open)"}
                    style={{ "--a": "#C08A1E", "--t": "#FBF1DC" }}
                    data-native-key="report-17-2638"
                    onClick={(event) => ui.activate("report-17-2638", event)}
                  >
                    <div className={ui.className("report-17-2639", "l")} data-native-key="report-17-2639">
                      {ui.text("report-17-2640", "Heat load (open)")}
                    </div>
                    <div className={ui.className("report-17-2641", "v")} data-native-key="report-17-2641">
                      {ui.text("report-17-2642", "97.0")}
                    </div>
                    <div className={ui.className("report-17-2643", "s")} data-native-key="report-17-2643">
                      {ui.text("report-17-2644", "lakh kcal / hr")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-2645", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind TEaaS billing / month (open)"}
                    style={{ "--a": "#23875A", "--t": "#E3F1E7" }}
                    data-native-key="report-17-2645"
                    onClick={(event) => ui.activate("report-17-2645", event)}
                  >
                    <div className={ui.className("report-17-2646", "l")} data-native-key="report-17-2646">
                      {ui.text("report-17-2647", "TEaaS billing / month (open)")}
                    </div>
                    <div className={ui.className("report-17-2648", "v")} data-native-key="report-17-2648">
                      {ui.text("report-17-2649", "₹2.49 Cr")}
                    </div>
                    <div
                      className={ui.className("report-17-2650", "s")}
                      data-native-key="report-17-2650"
                    ></div>
                  </div>
                  <div
                    className={ui.className("report-17-2651", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Customer saving / month"}
                    style={{ "--a": "#2F5D8A", "--t": "#E3EBF4" }}
                    data-native-key="report-17-2651"
                    onClick={(event) => ui.activate("report-17-2651", event)}
                  >
                    <div className={ui.className("report-17-2652", "l")} data-native-key="report-17-2652">
                      {ui.text("report-17-2653", "Customer saving / month")}
                    </div>
                    <div className={ui.className("report-17-2654", "v")} data-native-key="report-17-2654">
                      {ui.text("report-17-2655", "₹1.79 Cr")}
                    </div>
                    <div className={ui.className("report-17-2656", "s")} data-native-key="report-17-2656">
                      {ui.text("report-17-2657", "leads with a saving")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-2658", "rv-tile")}
                    data-kpi={"4"}
                    title={"Click to see the rows behind Contract value (open)"}
                    style={{ "--a": "#6B4E8C", "--t": "#EEE8F3" }}
                    data-native-key="report-17-2658"
                    onClick={(event) => ui.activate("report-17-2658", event)}
                  >
                    <div className={ui.className("report-17-2659", "l")} data-native-key="report-17-2659">
                      {ui.text("report-17-2660", "Contract value (open)")}
                    </div>
                    <div className={ui.className("report-17-2661", "v sm")} data-native-key="report-17-2661">
                      {ui.text("report-17-2662", "₹253.92 Cr")}
                    </div>
                    <div className={ui.className("report-17-2663", "s")} data-native-key="report-17-2663">
                      {ui.text("report-17-2664", "bill × 12 × tenure")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-17-2665", "rv-tile")}
                    data-kpi={"5"}
                    title={"Click to see the rows behind High priority"}
                    style={{ "--a": "#2E7D74", "--t": "#E2F0EE" }}
                    data-native-key="report-17-2665"
                    onClick={(event) => ui.activate("report-17-2665", event)}
                  >
                    <div className={ui.className("report-17-2666", "l")} data-native-key="report-17-2666">
                      {ui.text("report-17-2667", "High priority")}
                    </div>
                    <div className={ui.className("report-17-2668", "v")} data-native-key="report-17-2668">
                      {ui.text("report-17-2669", "3")}
                    </div>
                    <div
                      className={ui.className("report-17-2670", "s")}
                      data-native-key="report-17-2670"
                    ></div>
                  </div>
                </div>
                <div className={ui.className("report-17-2671", "rv-bd")} data-native-key="report-17-2671">
                  <div
                    className={ui.className("report-17-2672", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-17-2672"
                  >
                    <h4
                      data-native-key="report-17-2673"
                      onClick={(event) => ui.fold("report-17-2673", event)}
                    >
                      {ui.text("report-17-2674", "TEaaS billing a month by stage")}
                    </h4>
                    <div className={ui.className("report-17-2675", "sub")} data-native-key="report-17-2675">
                      {ui.text("report-17-2676", "At the tariff quoted on each lead")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-17-2677"
                      onClick={(event) => ui.activate("report-17-2677", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-17-2678"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-17-2679"
                      >
                        {ui.text("report-17-2680", "₹0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-17-2681"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-17-2682"
                      >
                        {ui.text("report-17-2683", "₹25.0L")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-17-2684"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-17-2685"
                      >
                        {ui.text("report-17-2686", "₹50.0L")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-17-2687"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-17-2688"
                      >
                        {ui.text("report-17-2689", "₹75.0L")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-17-2690"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-17-2691"
                      >
                        {ui.text("report-17-2692", "₹1.0Cr")}
                      </text>
                      <g
                        className={ui.className("report-17-2693", "dd")}
                        data-dd={"0"}
                        data-cat={"New"}
                        data-native-key="report-17-2693"
                        onClick={(event) => ui.activate("report-17-2693", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-17-2694"
                        ></rect>
                        <text
                          x={"88.16666666666666"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-17-2695"
                        >
                          {ui.text("report-17-2696", "New")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-17-2697", "dd")}
                        data-dd={"0"}
                        data-cat={"New"}
                        x={"71.16666666666666"}
                        y={"182.672768"}
                        width={"34"}
                        height={"17.327232"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-17-2697"
                        onClick={(event) => ui.activate("report-17-2697", event)}
                      ></rect>
                      <g
                        className={ui.className("report-17-2699", "dd")}
                        data-dd={"0"}
                        data-cat={"New"}
                        data-native-key="report-17-2699"
                        onClick={(event) => ui.activate("report-17-2699", event)}
                      >
                        <text
                          x={"88.16666666666666"}
                          y={"177.672768"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-2700"
                        >
                          {ui.text("report-17-2701", "₹9.7L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2702", "dd")}
                        data-dd={"0"}
                        data-cat={"Contacted"}
                        data-native-key="report-17-2702"
                        onClick={(event) => ui.activate("report-17-2702", event)}
                      >
                        <rect
                          x={"130.33333333333331"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-17-2703"
                        ></rect>
                        <text
                          x={"172.49999999999997"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-17-2704"
                        >
                          {ui.text("report-17-2705", "Contacted")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-17-2706", "dd")}
                        data-dd={"0"}
                        data-cat={"Contacted"}
                        x={"155.49999999999997"}
                        y={"163.494336"}
                        width={"34"}
                        height={"36.505663999999996"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-17-2706"
                        onClick={(event) => ui.activate("report-17-2706", event)}
                      ></rect>
                      <g
                        className={ui.className("report-17-2708", "dd")}
                        data-dd={"0"}
                        data-cat={"Contacted"}
                        data-native-key="report-17-2708"
                        onClick={(event) => ui.activate("report-17-2708", event)}
                      >
                        <text
                          x={"172.49999999999997"}
                          y={"158.494336"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-2709"
                        >
                          {ui.text("report-17-2710", "₹20.5L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2711", "dd")}
                        data-dd={"0"}
                        data-cat={"Qualified"}
                        data-native-key="report-17-2711"
                        onClick={(event) => ui.activate("report-17-2711", event)}
                      >
                        <rect
                          x={"214.66666666666666"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-17-2712"
                        ></rect>
                        <text
                          x={"256.8333333333333"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-17-2713"
                        >
                          {ui.text("report-17-2714", "Qualified")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-17-2715", "dd")}
                        data-dd={"0"}
                        data-cat={"Qualified"}
                        x={"239.83333333333331"}
                        y={"54.16816"}
                        width={"34"}
                        height={"145.83184"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-17-2715"
                        onClick={(event) => ui.activate("report-17-2715", event)}
                      ></rect>
                      <g
                        className={ui.className("report-17-2717", "dd")}
                        data-dd={"0"}
                        data-cat={"Qualified"}
                        data-native-key="report-17-2717"
                        onClick={(event) => ui.activate("report-17-2717", event)}
                      >
                        <text
                          x={"256.8333333333333"}
                          y={"49.16816"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-2718"
                        >
                          {ui.text("report-17-2719", "₹81.9L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2720", "dd")}
                        data-dd={"0"}
                        data-cat={"Site Survey"}
                        data-native-key="report-17-2720"
                        onClick={(event) => ui.activate("report-17-2720", event)}
                      >
                        <rect
                          x={"299"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-17-2721"
                        ></rect>
                        <text
                          x={"341.1666666666667"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-17-2722"
                        >
                          {ui.text("report-17-2723", "Site Survey")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-17-2724", "dd")}
                        data-dd={"0"}
                        data-cat={"Site Survey"}
                        x={"324.1666666666667"}
                        y={"133.18592"}
                        width={"34"}
                        height={"66.81408"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-17-2724"
                        onClick={(event) => ui.activate("report-17-2724", event)}
                      ></rect>
                      <g
                        className={ui.className("report-17-2726", "dd")}
                        data-dd={"0"}
                        data-cat={"Site Survey"}
                        data-native-key="report-17-2726"
                        onClick={(event) => ui.activate("report-17-2726", event)}
                      >
                        <text
                          x={"341.1666666666667"}
                          y={"128.18592"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-2727"
                        >
                          {ui.text("report-17-2728", "₹37.5L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2729", "dd")}
                        data-dd={"0"}
                        data-cat={"Proposal Sent"}
                        data-native-key="report-17-2729"
                        onClick={(event) => ui.activate("report-17-2729", event)}
                      >
                        <rect
                          x={"383.3333333333333"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-17-2730"
                        ></rect>
                        <text
                          x={"425.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-17-2731"
                        >
                          {ui.text("report-17-2732", "Proposal Se…")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-17-2733", "dd")}
                        data-dd={"0"}
                        data-cat={"Proposal Sent"}
                        x={"408.5"}
                        y={"69.27679999999998"}
                        width={"34"}
                        height={"130.72320000000002"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-17-2733"
                        onClick={(event) => ui.activate("report-17-2733", event)}
                      ></rect>
                      <g
                        className={ui.className("report-17-2735", "dd")}
                        data-dd={"0"}
                        data-cat={"Proposal Sent"}
                        data-native-key="report-17-2735"
                        onClick={(event) => ui.activate("report-17-2735", event)}
                      >
                        <text
                          x={"425.5"}
                          y={"64.27679999999998"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-2736"
                        >
                          {ui.text("report-17-2737", "₹73.4L")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2738", "dd")}
                        data-dd={"0"}
                        data-cat={"Negotiation"}
                        data-native-key="report-17-2738"
                        onClick={(event) => ui.activate("report-17-2738", event)}
                      >
                        <rect
                          x={"467.66666666666663"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-17-2739"
                        ></rect>
                        <text
                          x={"509.8333333333333"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-17-2740"
                        >
                          {ui.text("report-17-2741", "Negotiation")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-17-2742", "dd")}
                        data-dd={"0"}
                        data-cat={"Negotiation"}
                        x={"492.8333333333333"}
                        y={"153.34976"}
                        width={"34"}
                        height={"46.65024"}
                        rx={"3"}
                        fill={"#1B5E3F"}
                        data-native-key="report-17-2742"
                        onClick={(event) => ui.activate("report-17-2742", event)}
                      ></rect>
                      <g
                        className={ui.className("report-17-2744", "dd")}
                        data-dd={"0"}
                        data-cat={"Negotiation"}
                        data-native-key="report-17-2744"
                        onClick={(event) => ui.activate("report-17-2744", event)}
                      >
                        <text
                          x={"509.8333333333333"}
                          y={"148.34976"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-17-2745"
                        >
                          {ui.text("report-17-2746", "₹26.2L")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-2747", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-17-2747"
                  >
                    <h4
                      data-native-key="report-17-2748"
                      onClick={(event) => ui.fold("report-17-2748", event)}
                    >
                      {ui.text("report-17-2749", "Heat load by industry")}
                    </h4>
                    <div className={ui.className("report-17-2750", "sub")} data-native-key="report-17-2750">
                      {ui.text("report-17-2751", "lakh kcal per hour")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-17-2752"
                      onClick={(event) => ui.activate("report-17-2752", event)}
                    >
                      <path
                        className={ui.className("report-17-2753", "dd")}
                        data-dd={"1"}
                        data-cat={"Textiles, dyeing & processing"}
                        d={
                          "M92.00 12.00 A80 80 0 0 1 156.57 139.23 L132.36 121.52 A50 50 0 0 0 92.00 42.00 Z"
                        }
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2753"
                        onClick={(event) => ui.activate("report-17-2753", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2755", "dd")}
                        data-dd={"1"}
                        data-cat={"Pharma & bulk drugs"}
                        d={
                          "M156.57 139.23 A80 80 0 0 1 74.02 169.95 L80.76 140.72 A50 50 0 0 0 132.36 121.52 Z"
                        }
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2755"
                        onClick={(event) => ui.activate("report-17-2755", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2757", "dd")}
                        data-dd={"1"}
                        data-cat={"Agro processing (rice, spices, tea, seeds)"}
                        d={
                          "M74.02 169.95 A80 80 0 0 1 14.35 111.24 L43.47 104.03 A50 50 0 0 0 80.76 140.72 Z"
                        }
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2757"
                        onClick={(event) => ui.activate("report-17-2757", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2759", "dd")}
                        data-dd={"1"}
                        data-cat={"Dairy"}
                        d={"M14.35 111.24 A80 80 0 0 1 32.32 38.73 L54.70 58.70 A50 50 0 0 0 43.47 104.03 Z"}
                        fill={"#B5462B"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2759"
                        onClick={(event) => ui.activate("report-17-2759", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2761", "dd")}
                        data-dd={"1"}
                        data-cat={"Bakery & biscuits"}
                        d={"M32.32 38.73 A80 80 0 0 1 71.50 14.67 L79.19 43.67 A50 50 0 0 0 54.70 58.70 Z"}
                        fill={"#6B4E8C"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2761"
                        onClick={(event) => ui.activate("report-17-2761", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2763", "dd")}
                        data-dd={"1"}
                        data-cat={"Hot-dip galvanizing"}
                        d={"M71.50 14.67 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 79.19 43.67 Z"}
                        fill={"#2E7D74"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2763"
                        onClick={(event) => ui.activate("report-17-2763", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-17-2765"
                      >
                        {ui.text("report-17-2766", "97.0")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2767"
                      >
                        {ui.text("report-17-2768", "total")}
                      </text>
                      <g
                        className={ui.className("report-17-2769", "dd")}
                        data-dd={"1"}
                        data-cat={"Textiles, dyeing & processing"}
                        data-native-key="report-17-2769"
                        onClick={(event) => ui.activate("report-17-2769", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2770"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2771"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2772"
                        >
                          {ui.text("report-17-2773", "Textiles, dyeing & proces…")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2774"
                        >
                          {ui.text("report-17-2775", "34.0  ·  35%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2776", "dd")}
                        data-dd={"1"}
                        data-cat={"Pharma & bulk drugs"}
                        data-native-key="report-17-2776"
                        onClick={(event) => ui.activate("report-17-2776", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2777"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-17-2778"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2779"
                        >
                          {ui.text("report-17-2780", "Pharma & bulk drugs")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2781"
                        >
                          {ui.text("report-17-2782", "18.0  ·  19%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2783", "dd")}
                        data-dd={"1"}
                        data-cat={"Agro processing (rice, spices, tea, seeds)"}
                        data-native-key="report-17-2783"
                        onClick={(event) => ui.activate("report-17-2783", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2784"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-17-2785"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2786"
                        >
                          {ui.text("report-17-2787", "Agro processing (rice, sp…")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2788"
                        >
                          {ui.text("report-17-2789", "17.0  ·  18%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2790", "dd")}
                        data-dd={"1"}
                        data-cat={"Dairy"}
                        data-native-key="report-17-2790"
                        onClick={(event) => ui.activate("report-17-2790", event)}
                      >
                        <rect
                          x={"204"}
                          y={"73"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2791"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"78"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#B5462B"}
                          data-native-key="report-17-2792"
                        ></rect>
                        <text
                          x={"230"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2793"
                        >
                          {ui.text("report-17-2794", "Dairy")}
                        </text>
                        <text
                          x={"520"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2795"
                        >
                          {ui.text("report-17-2796", "15.0  ·  15%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2797", "dd")}
                        data-dd={"1"}
                        data-cat={"Bakery & biscuits"}
                        data-native-key="report-17-2797"
                        onClick={(event) => ui.activate("report-17-2797", event)}
                      >
                        <rect
                          x={"204"}
                          y={"95"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2798"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"100"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#6B4E8C"}
                          data-native-key="report-17-2799"
                        ></rect>
                        <text
                          x={"230"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2800"
                        >
                          {ui.text("report-17-2801", "Bakery & biscuits")}
                        </text>
                        <text
                          x={"520"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2802"
                        >
                          {ui.text("report-17-2803", "9.0  ·  9%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2804", "dd")}
                        data-dd={"1"}
                        data-cat={"Hot-dip galvanizing"}
                        data-native-key="report-17-2804"
                        onClick={(event) => ui.activate("report-17-2804", event)}
                      >
                        <rect
                          x={"204"}
                          y={"117"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2805"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"122"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2E7D74"}
                          data-native-key="report-17-2806"
                        ></rect>
                        <text
                          x={"230"}
                          y={"132"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2807"
                        >
                          {ui.text("report-17-2808", "Hot-dip galvanizing")}
                        </text>
                        <text
                          x={"520"}
                          y={"132"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2809"
                        >
                          {ui.text("report-17-2810", "4.0  ·  4%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-2811", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-17-2811"
                  >
                    <h4
                      data-native-key="report-17-2812"
                      onClick={(event) => ui.fold("report-17-2812", event)}
                    >
                      {ui.text("report-17-2813", "Fuel bill today by company")}
                    </h4>
                    <div className={ui.className("report-17-2814", "sub")} data-native-key="report-17-2814">
                      {ui.text("report-17-2815", "₹ per month the customer pays now")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-17-2816"
                      onClick={(event) => ui.activate("report-17-2816", event)}
                    >
                      <path
                        className={ui.className("report-17-2817", "dd")}
                        data-dd={"2"}
                        data-cat={"Medchal Pharma Labs Pvt Ltd"}
                        d={
                          "M92.00 12.00 A80 80 0 0 1 138.51 157.09 L121.07 132.68 A50 50 0 0 0 92.00 42.00 Z"
                        }
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2817"
                        onClick={(event) => ui.activate("report-17-2817", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2819", "dd")}
                        data-dd={"2"}
                        data-cat={"Sri Lakshmi Dairy Products Pvt Ltd"}
                        d={
                          "M138.51 157.09 A80 80 0 0 1 42.86 155.13 L61.29 131.46 A50 50 0 0 0 121.07 132.68 Z"
                        }
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2819"
                        onClick={(event) => ui.activate("report-17-2819", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2821", "dd")}
                        data-dd={"2"}
                        data-cat={"Mahaveer Textile Processors"}
                        d={"M42.86 155.13 A80 80 0 0 1 14.87 70.78 L43.79 78.74 A50 50 0 0 0 61.29 131.46 Z"}
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2821"
                        onClick={(event) => ui.activate("report-17-2821", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2823", "dd")}
                        data-dd={"2"}
                        data-cat={"Nizam Biscuits Pvt Ltd"}
                        d={"M14.87 70.78 A80 80 0 0 1 47.11 25.78 L63.95 50.61 A50 50 0 0 0 43.79 78.74 Z"}
                        fill={"#B5462B"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2823"
                        onClick={(event) => ui.activate("report-17-2823", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2825", "dd")}
                        data-dd={"2"}
                        data-cat={"Krishna Galvanisers"}
                        d={"M47.11 25.78 A80 80 0 0 1 76.67 13.48 L82.42 42.93 A50 50 0 0 0 63.95 50.61 Z"}
                        fill={"#6B4E8C"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2825"
                        onClick={(event) => ui.activate("report-17-2825", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2827", "dd")}
                        data-dd={"2"}
                        data-cat={"Godavari Rice Industries"}
                        d={"M76.67 13.48 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 82.42 42.93 Z"}
                        fill={"#2E7D74"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2827"
                        onClick={(event) => ui.activate("report-17-2827", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-17-2829"
                      >
                        {ui.text("report-17-2830", "₹4.2Cr")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2831"
                      >
                        {ui.text("report-17-2832", "total")}
                      </text>
                      <g
                        className={ui.className("report-17-2833", "dd")}
                        data-dd={"2"}
                        data-cat={"Medchal Pharma Labs Pvt Ltd"}
                        data-native-key="report-17-2833"
                        onClick={(event) => ui.activate("report-17-2833", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2834"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2835"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2836"
                        >
                          {ui.text("report-17-2837", "Medchal Pharma Labs Pvt L…")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2838"
                        >
                          {ui.text("report-17-2839", "₹1.7Cr  ·  40%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2840", "dd")}
                        data-dd={"2"}
                        data-cat={"Sri Lakshmi Dairy Products Pvt Ltd"}
                        data-native-key="report-17-2840"
                        onClick={(event) => ui.activate("report-17-2840", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2841"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-17-2842"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2843"
                        >
                          {ui.text("report-17-2844", "Sri Lakshmi Dairy Product…")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2845"
                        >
                          {ui.text("report-17-2846", "₹85.1L  ·  20%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2847", "dd")}
                        data-dd={"2"}
                        data-cat={"Mahaveer Textile Processors"}
                        data-native-key="report-17-2847"
                        onClick={(event) => ui.activate("report-17-2847", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2848"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-17-2849"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2850"
                        >
                          {ui.text("report-17-2851", "Mahaveer Textile Processo…")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2852"
                        >
                          {ui.text("report-17-2853", "₹78.2L  ·  19%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2854", "dd")}
                        data-dd={"2"}
                        data-cat={"Nizam Biscuits Pvt Ltd"}
                        data-native-key="report-17-2854"
                        onClick={(event) => ui.activate("report-17-2854", event)}
                      >
                        <rect
                          x={"204"}
                          y={"73"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2855"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"78"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#B5462B"}
                          data-native-key="report-17-2856"
                        ></rect>
                        <text
                          x={"230"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2857"
                        >
                          {ui.text("report-17-2858", "Nizam Biscuits Pvt Ltd")}
                        </text>
                        <text
                          x={"520"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2859"
                        >
                          {ui.text("report-17-2860", "₹46.9L  ·  11%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2861", "dd")}
                        data-dd={"2"}
                        data-cat={"Krishna Galvanisers"}
                        data-native-key="report-17-2861"
                        onClick={(event) => ui.activate("report-17-2861", event)}
                      >
                        <rect
                          x={"204"}
                          y={"95"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2862"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"100"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#6B4E8C"}
                          data-native-key="report-17-2863"
                        ></rect>
                        <text
                          x={"230"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2864"
                        >
                          {ui.text("report-17-2865", "Krishna Galvanisers")}
                        </text>
                        <text
                          x={"520"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2866"
                        >
                          {ui.text("report-17-2867", "₹26.8L  ·  6%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2868", "dd")}
                        data-dd={"2"}
                        data-cat={"Godavari Rice Industries"}
                        data-native-key="report-17-2868"
                        onClick={(event) => ui.activate("report-17-2868", event)}
                      >
                        <rect
                          x={"204"}
                          y={"117"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2869"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"122"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2E7D74"}
                          data-native-key="report-17-2870"
                        ></rect>
                        <text
                          x={"230"}
                          y={"132"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2871"
                        >
                          {ui.text("report-17-2872", "Godavari Rice Industries")}
                        </text>
                        <text
                          x={"520"}
                          y={"132"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2873"
                        >
                          {ui.text("report-17-2874", "₹12.8L  ·  3%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-17-2875", "rv-card")}
                    style={{ "--a": "#2F5D8A" }}
                    data-native-key="report-17-2875"
                  >
                    <h4
                      data-native-key="report-17-2876"
                      onClick={(event) => ui.fold("report-17-2876", event)}
                    >
                      {ui.text("report-17-2877", "Leads by current fuel")}
                    </h4>
                    <div className={ui.className("report-17-2878", "sub")} data-native-key="report-17-2878">
                      {ui.text("report-17-2879", "Count of rows")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-17-2880"
                      onClick={(event) => ui.activate("report-17-2880", event)}
                    >
                      <path
                        className={ui.className("report-17-2881", "dd")}
                        data-dd={"3"}
                        data-cat={"Furnace oil (FO)"}
                        d={
                          "M92.00 12.00 A80 80 0 0 1 161.28 132.00 L135.30 117.00 A50 50 0 0 0 92.00 42.00 Z"
                        }
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2881"
                        onClick={(event) => ui.activate("report-17-2881", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2883", "dd")}
                        data-dd={"3"}
                        data-cat={"Indian coal (G-grade)"}
                        d={
                          "M161.28 132.00 A80 80 0 0 1 92.00 172.00 L92.00 142.00 A50 50 0 0 0 135.30 117.00 Z"
                        }
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2883"
                        onClick={(event) => ui.activate("report-17-2883", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2885", "dd")}
                        data-dd={"3"}
                        data-cat={"HSD / diesel"}
                        d={
                          "M92.00 172.00 A80 80 0 0 1 22.72 132.00 L48.70 117.00 A50 50 0 0 0 92.00 142.00 Z"
                        }
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2885"
                        onClick={(event) => ui.activate("report-17-2885", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2887", "dd")}
                        data-dd={"3"}
                        data-cat={"Rice husk"}
                        d={"M22.72 132.00 A80 80 0 0 1 22.72 52.00 L48.70 67.00 A50 50 0 0 0 48.70 117.00 Z"}
                        fill={"#B5462B"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2887"
                        onClick={(event) => ui.activate("report-17-2887", event)}
                      ></path>
                      <path
                        className={ui.className("report-17-2889", "dd")}
                        data-dd={"3"}
                        data-cat={"Light diesel oil (LDO)"}
                        d={"M22.72 52.00 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 48.70 67.00 Z"}
                        fill={"#6B4E8C"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-17-2889"
                        onClick={(event) => ui.activate("report-17-2889", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-17-2891"
                      >
                        {ui.text("report-17-2892", "6")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-17-2893"
                      >
                        {ui.text("report-17-2894", "total")}
                      </text>
                      <g
                        className={ui.className("report-17-2895", "dd")}
                        data-dd={"3"}
                        data-cat={"Furnace oil (FO)"}
                        data-native-key="report-17-2895"
                        onClick={(event) => ui.activate("report-17-2895", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2896"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-17-2897"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2898"
                        >
                          {ui.text("report-17-2899", "Furnace oil (FO)")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2900"
                        >
                          {ui.text("report-17-2901", "2  ·  33%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2902", "dd")}
                        data-dd={"3"}
                        data-cat={"Indian coal (G-grade)"}
                        data-native-key="report-17-2902"
                        onClick={(event) => ui.activate("report-17-2902", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2903"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-17-2904"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2905"
                        >
                          {ui.text("report-17-2906", "Indian coal (G-grade)")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2907"
                        >
                          {ui.text("report-17-2908", "1  ·  17%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2909", "dd")}
                        data-dd={"3"}
                        data-cat={"HSD / diesel"}
                        data-native-key="report-17-2909"
                        onClick={(event) => ui.activate("report-17-2909", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2910"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-17-2911"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2912"
                        >
                          {ui.text("report-17-2913", "HSD / diesel")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2914"
                        >
                          {ui.text("report-17-2915", "1  ·  17%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2916", "dd")}
                        data-dd={"3"}
                        data-cat={"Rice husk"}
                        data-native-key="report-17-2916"
                        onClick={(event) => ui.activate("report-17-2916", event)}
                      >
                        <rect
                          x={"204"}
                          y={"73"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2917"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"78"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#B5462B"}
                          data-native-key="report-17-2918"
                        ></rect>
                        <text
                          x={"230"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2919"
                        >
                          {ui.text("report-17-2920", "Rice husk")}
                        </text>
                        <text
                          x={"520"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2921"
                        >
                          {ui.text("report-17-2922", "1  ·  17%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-17-2923", "dd")}
                        data-dd={"3"}
                        data-cat={"Light diesel oil (LDO)"}
                        data-native-key="report-17-2923"
                        onClick={(event) => ui.activate("report-17-2923", event)}
                      >
                        <rect
                          x={"204"}
                          y={"95"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-17-2924"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"100"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#6B4E8C"}
                          data-native-key="report-17-2925"
                        ></rect>
                        <text
                          x={"230"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-17-2926"
                        >
                          {ui.text("report-17-2927", "Light diesel oil (LDO)")}
                        </text>
                        <text
                          x={"520"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-17-2928"
                        >
                          {ui.text("report-17-2929", "1  ·  17%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-17-2930", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-17-2930"
                >
                  <h4 data-native-key="report-17-2931" onClick={(event) => ui.fold("report-17-2931", event)}>
                    {ui.text("report-17-2932", "All rows")}
                  </h4>
                  <div className={ui.className("report-17-2933", "sub")} data-native-key="report-17-2933">
                    {ui.text(
                      "report-17-2934",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads › SAAS / TEaaS tab and the TEaaS lead form (equipment, fuel, tariff, tenure)",
                    )}
                  </div>
                  <div className={ui.className("report-17-2935", "rv-tbl")} data-native-key="report-17-2935">
                    <table
                      className={ui.className("report-17-2936", "rv-t")}
                      data-native-key="report-17-2936"
                    >
                      <thead data-native-key="report-17-2937">
                        <tr
                          data-native-key="report-17-2938"
                          onClick={(event) => ui.activate("report-17-2938", event)}
                        >
                          <th
                            className={ui.className("report-17-2939", "gs-h stk")}
                            data-rvs={"id"}
                            tabIndex={"0"}
                            title={"Sort by Lead ID"}
                            aria-sort={"none"}
                            data-native-key="report-17-2939"
                            onClick={(event) => ui.activate("report-17-2939", event)}
                          >
                            {ui.text("report-17-2940", "Lead ID")}
                          </th>
                          <th
                            className={ui.className("report-17-2941", "w gs-h stk stk2")}
                            data-rvs={"n"}
                            tabIndex={"0"}
                            title={"Sort by Company"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-17-2941"
                            onClick={(event) => ui.activate("report-17-2941", event)}
                          >
                            {ui.text("report-17-2942", "Company")}
                          </th>
                          <th
                            className={ui.className("report-17-2943", "gs-h")}
                            data-rvs={"city"}
                            tabIndex={"0"}
                            title={"Sort by City"}
                            aria-sort={"none"}
                            data-native-key="report-17-2943"
                            onClick={(event) => ui.activate("report-17-2943", event)}
                          >
                            {ui.text("report-17-2944", "City")}
                          </th>
                          <th
                            className={ui.className("report-17-2945", "gs-h")}
                            data-rvs={"state"}
                            tabIndex={"0"}
                            title={"Sort by State"}
                            aria-sort={"none"}
                            data-native-key="report-17-2945"
                            onClick={(event) => ui.activate("report-17-2945", event)}
                          >
                            {ui.text("report-17-2946", "State")}
                          </th>
                          <th
                            className={ui.className("report-17-2947", "w gs-h")}
                            data-rvs={"ind"}
                            tabIndex={"0"}
                            title={"Sort by Industry"}
                            aria-sort={"none"}
                            data-native-key="report-17-2947"
                            onClick={(event) => ui.activate("report-17-2947", event)}
                          >
                            {ui.text("report-17-2948", "Industry")}
                          </th>
                          <th
                            className={ui.className("report-17-2949", "w gs-h")}
                            data-rvs={"equip"}
                            tabIndex={"0"}
                            title={"Sort by Equipment"}
                            aria-sort={"none"}
                            data-native-key="report-17-2949"
                            onClick={(event) => ui.activate("report-17-2949", event)}
                          >
                            {ui.text("report-17-2950", "Equipment")}
                          </th>
                          <th
                            className={ui.className("report-17-2951", "r gs-h")}
                            data-rvs={"neq"}
                            tabIndex={"0"}
                            title={"Sort by No. of units"}
                            aria-sort={"none"}
                            data-native-key="report-17-2951"
                            onClick={(event) => ui.activate("report-17-2951", event)}
                          >
                            {ui.text("report-17-2952", "No. of units")}
                          </th>
                          <th
                            className={ui.className("report-17-2953", "r gs-h")}
                            data-rvs={"kcal"}
                            tabIndex={"0"}
                            title={"Sort by Heat load kcal/hr"}
                            aria-sort={"none"}
                            data-native-key="report-17-2953"
                            onClick={(event) => ui.activate("report-17-2953", event)}
                          >
                            {ui.text("report-17-2954", "Heat load kcal/hr")}
                          </th>
                          <th
                            className={ui.className("report-17-2955", "r gs-h")}
                            data-rvs={"lk"}
                            tabIndex={"0"}
                            title={"Sort by Heat load lakh kcal/hr"}
                            aria-sort={"none"}
                            data-native-key="report-17-2955"
                            onClick={(event) => ui.activate("report-17-2955", event)}
                          >
                            {ui.text("report-17-2956", "Heat load lakh kcal/hr")}
                          </th>
                          <th
                            className={ui.className("report-17-2957", "r gs-h")}
                            data-rvs={"steam"}
                            tabIndex={"0"}
                            title={"Sort by Steam kg/hr"}
                            aria-sort={"none"}
                            data-native-key="report-17-2957"
                            onClick={(event) => ui.activate("report-17-2957", event)}
                          >
                            {ui.text("report-17-2958", "Steam kg/hr")}
                          </th>
                          <th
                            className={ui.className("report-17-2959", "r gs-h")}
                            data-rvs={"gcal"}
                            tabIndex={"0"}
                            title={"Sort by Heat Gcal / month"}
                            aria-sort={"none"}
                            data-native-key="report-17-2959"
                            onClick={(event) => ui.activate("report-17-2959", event)}
                          >
                            {ui.text("report-17-2960", "Heat Gcal / month")}
                          </th>
                          <th
                            className={ui.className("report-17-2961", "gs-h")}
                            data-rvs={"fuel"}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-17-2961"
                            onClick={(event) => ui.activate("report-17-2961", event)}
                          >
                            {ui.text("report-17-2962", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-17-2963", "r gs-h")}
                            data-rvs={"cost"}
                            tabIndex={"0"}
                            title={"Sort by Fuel bill today ₹ / month"}
                            aria-sort={"none"}
                            data-native-key="report-17-2963"
                            onClick={(event) => ui.activate("report-17-2963", event)}
                          >
                            {ui.text("report-17-2964", "Fuel bill today ₹ / month")}
                          </th>
                          <th
                            className={ui.className("report-17-2965", "r gs-h")}
                            data-rvs={"tst"}
                            tabIndex={"0"}
                            title={"Sort by Tariff ₹ / t steam"}
                            aria-sort={"none"}
                            data-native-key="report-17-2965"
                            onClick={(event) => ui.activate("report-17-2965", event)}
                          >
                            {ui.text("report-17-2966", "Tariff ₹ / t steam")}
                          </th>
                          <th
                            className={ui.className("report-17-2967", "r gs-h")}
                            data-rvs={"tkc"}
                            tabIndex={"0"}
                            title={"Sort by Tariff ₹ / 1,000 kcal"}
                            aria-sort={"none"}
                            data-native-key="report-17-2967"
                            onClick={(event) => ui.activate("report-17-2967", event)}
                          >
                            {ui.text("report-17-2968", "Tariff ₹ / 1,000 kcal")}
                          </th>
                          <th
                            className={ui.className("report-17-2969", "r gs-h")}
                            data-rvs={"bill"}
                            tabIndex={"0"}
                            title={"Sort by TEaaS bill ₹ / month"}
                            aria-sort={"none"}
                            data-native-key="report-17-2969"
                            onClick={(event) => ui.activate("report-17-2969", event)}
                          >
                            {ui.text("report-17-2970", "TEaaS bill ₹ / month")}
                          </th>
                          <th
                            className={ui.className("report-17-2971", "r gs-h")}
                            data-rvs={"sav"}
                            tabIndex={"0"}
                            title={"Sort by Customer saving ₹ / month"}
                            aria-sort={"none"}
                            data-native-key="report-17-2971"
                            onClick={(event) => ui.activate("report-17-2971", event)}
                          >
                            {ui.text("report-17-2972", "Customer saving ₹ / month")}
                          </th>
                          <th
                            className={ui.className("report-17-2973", "gs-h")}
                            data-rvs={"supply"}
                            tabIndex={"0"}
                            title={"Sort by We supply"}
                            aria-sort={"none"}
                            data-native-key="report-17-2973"
                            onClick={(event) => ui.activate("report-17-2973", event)}
                          >
                            {ui.text("report-17-2974", "We supply")}
                          </th>
                          <th
                            className={ui.className("report-17-2975", "r gs-h")}
                            data-rvs={"ten"}
                            tabIndex={"0"}
                            title={"Sort by Tenure (years)"}
                            aria-sort={"none"}
                            data-native-key="report-17-2975"
                            onClick={(event) => ui.activate("report-17-2975", event)}
                          >
                            {ui.text("report-17-2976", "Tenure (years)")}
                          </th>
                          <th
                            className={ui.className("report-17-2977", "r gs-h")}
                            data-rvs={"cv"}
                            tabIndex={"0"}
                            title={"Sort by Contract value ₹"}
                            aria-sort={"none"}
                            data-native-key="report-17-2977"
                            onClick={(event) => ui.activate("report-17-2977", event)}
                          >
                            {ui.text("report-17-2978", "Contract value ₹")}
                          </th>
                          <th
                            className={ui.className("report-17-2979", "gs-h")}
                            data-rvs={"st"}
                            tabIndex={"0"}
                            title={"Sort by Stage"}
                            aria-sort={"none"}
                            data-native-key="report-17-2979"
                            onClick={(event) => ui.activate("report-17-2979", event)}
                          >
                            {ui.text("report-17-2980", "Stage")}
                          </th>
                          <th
                            className={ui.className("report-17-2981", "gs-h")}
                            data-rvs={"status"}
                            tabIndex={"0"}
                            title={"Sort by Status"}
                            aria-sort={"none"}
                            data-native-key="report-17-2981"
                            onClick={(event) => ui.activate("report-17-2981", event)}
                          >
                            {ui.text("report-17-2982", "Status")}
                          </th>
                          <th
                            className={ui.className("report-17-2983", "gs-h")}
                            data-rvs={"owner"}
                            tabIndex={"0"}
                            title={"Sort by Owner"}
                            aria-sort={"none"}
                            data-native-key="report-17-2983"
                            onClick={(event) => ui.activate("report-17-2983", event)}
                          >
                            {ui.text("report-17-2984", "Owner")}
                          </th>
                          <th
                            className={ui.className("report-17-2985", "r gs-h")}
                            data-rvs={"score"}
                            tabIndex={"0"}
                            title={"Sort by Score"}
                            aria-sort={"none"}
                            data-native-key="report-17-2985"
                            onClick={(event) => ui.activate("report-17-2985", event)}
                          >
                            {ui.text("report-17-2986", "Score")}
                          </th>
                          <th
                            className={ui.className("report-17-2987", "gs-h")}
                            data-rvs={"band"}
                            tabIndex={"0"}
                            title={"Sort by Priority"}
                            aria-sort={"none"}
                            data-native-key="report-17-2987"
                            onClick={(event) => ui.activate("report-17-2987", event)}
                          >
                            {ui.text("report-17-2988", "Priority")}
                          </th>
                          <th
                            className={ui.className("report-17-2989", "gs-h")}
                            data-rvs={"fu"}
                            tabIndex={"0"}
                            title={"Sort by Next follow-up"}
                            aria-sort={"none"}
                            data-native-key="report-17-2989"
                            onClick={(event) => ui.activate("report-17-2989", event)}
                          >
                            {ui.text("report-17-2990", "Next follow-up")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-2991">
                        {ui.rows(
                          "report-17-2991",
                          <>
                            {ui.visible("report-17-2992") && (
                              <tr
                                data-lead={"L-0545"}
                                title={"Open L-0545"}
                                data-native-key="report-17-2992"
                                onClick={(event) => ui.activate("report-17-2992", event)}
                              >
                                <td
                                  className={ui.className("report-17-2993", "stk")}
                                  data-native-key="report-17-2993"
                                >
                                  {ui.text("report-17-2994", "L-0545")}
                                </td>
                                <td
                                  className={ui.className("report-17-2995", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-2995"
                                >
                                  {ui.text("report-17-2996", "Sri Lakshmi Dairy Products Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-2997">
                                  {ui.text("report-17-2998", "Shamshabad")}
                                </td>
                                <td data-native-key="report-17-2999">
                                  {ui.text("report-17-3000", "Telangana")}
                                </td>
                                <td
                                  className={ui.className("report-17-3001", "w")}
                                  data-native-key="report-17-3001"
                                >
                                  {ui.text("report-17-3002", "Dairy")}
                                </td>
                                <td
                                  className={ui.className("report-17-3003", "w")}
                                  data-native-key="report-17-3003"
                                >
                                  {ui.text(
                                    "report-17-3004",
                                    "Boiler 2 TPH · Hot water generator 3 L kcal/hr",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3005", "r num")}
                                  data-native-key="report-17-3005"
                                >
                                  {ui.text("report-17-3006", "2")}
                                </td>
                                <td
                                  className={ui.className("report-17-3007", "r num")}
                                  data-native-key="report-17-3007"
                                >
                                  {ui.text("report-17-3008", "15,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3009", "r num")}
                                  data-native-key="report-17-3009"
                                >
                                  {ui.text("report-17-3010", "15.0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3011", "r num")}
                                  data-native-key="report-17-3011"
                                >
                                  {ui.text("report-17-3012", "2,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3013", "r num")}
                                  data-native-key="report-17-3013"
                                >
                                  {ui.text("report-17-3014", "864.0")}
                                </td>
                                <td data-native-key="report-17-3015">
                                  {ui.text("report-17-3016", "Furnace oil (FO)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3017", "r num")}
                                  data-native-key="report-17-3017"
                                >
                                  {ui.text("report-17-3018", "₹85.10 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3019", "r num")}
                                  data-native-key="report-17-3019"
                                >
                                  {ui.text("report-17-3020", "₹2,600")}
                                </td>
                                <td
                                  className={ui.className("report-17-3021", "r num")}
                                  data-native-key="report-17-3021"
                                >
                                  {ui.text("report-17-3022", "₹4.40")}
                                </td>
                                <td
                                  className={ui.className("report-17-3023", "r num")}
                                  data-native-key="report-17-3023"
                                >
                                  {ui.text("report-17-3024", "₹37.54 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3025", "r num")}
                                  data-native-key="report-17-3025"
                                >
                                  {ui.text("report-17-3026", "₹47.56 L")}
                                </td>
                                <td data-native-key="report-17-3027">
                                  {ui.text("report-17-3028", "Gas / Biomass (Briquettes)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3029", "r num")}
                                  data-native-key="report-17-3029"
                                >
                                  {ui.text("report-17-3030", "10")}
                                </td>
                                <td
                                  className={ui.className("report-17-3031", "r num")}
                                  data-native-key="report-17-3031"
                                >
                                  {ui.text("report-17-3032", "₹45.04 Cr")}
                                </td>
                                <td data-native-key="report-17-3033">
                                  {ui.text("report-17-3034", "Site Survey")}
                                </td>
                                <td data-native-key="report-17-3035">
                                  <span
                                    className={ui.className("report-17-3036", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-17-3036"
                                  >
                                    {ui.text("report-17-3037", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3038">
                                  {ui.text("report-17-3039", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-17-3040", "r num")}
                                  data-native-key="report-17-3040"
                                >
                                  {ui.text("report-17-3041", "85")}
                                </td>
                                <td data-native-key="report-17-3042">
                                  <span
                                    className={ui.className("report-17-3043", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-17-3043"
                                  >
                                    {ui.text("report-17-3044", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3045">
                                  {ui.text("report-17-3046", "06-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3047") && (
                              <tr
                                data-lead={"L-0546"}
                                title={"Open L-0546"}
                                data-native-key="report-17-3047"
                                onClick={(event) => ui.activate("report-17-3047", event)}
                              >
                                <td
                                  className={ui.className("report-17-3048", "stk")}
                                  data-native-key="report-17-3048"
                                >
                                  {ui.text("report-17-3049", "L-0546")}
                                </td>
                                <td
                                  className={ui.className("report-17-3050", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3050"
                                >
                                  {ui.text("report-17-3051", "Mahaveer Textile Processors")}
                                </td>
                                <td data-native-key="report-17-3052">
                                  {ui.text("report-17-3053", "Ichalkaranji")}
                                </td>
                                <td data-native-key="report-17-3054">
                                  {ui.text("report-17-3055", "Maharashtra")}
                                </td>
                                <td
                                  className={ui.className("report-17-3056", "w")}
                                  data-native-key="report-17-3056"
                                >
                                  {ui.text("report-17-3057", "Textiles, dyeing & processing")}
                                </td>
                                <td
                                  className={ui.className("report-17-3058", "w")}
                                  data-native-key="report-17-3058"
                                >
                                  {ui.text(
                                    "report-17-3059",
                                    "Boiler 4 TPH · Thermic fluid heater 10 L kcal/hr",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3060", "r num")}
                                  data-native-key="report-17-3060"
                                >
                                  {ui.text("report-17-3061", "2")}
                                </td>
                                <td
                                  className={ui.className("report-17-3062", "r num")}
                                  data-native-key="report-17-3062"
                                >
                                  {ui.text("report-17-3063", "34,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3064", "r num")}
                                  data-native-key="report-17-3064"
                                >
                                  {ui.text("report-17-3065", "34.0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3066", "r num")}
                                  data-native-key="report-17-3066"
                                >
                                  {ui.text("report-17-3067", "4,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3068", "r num")}
                                  data-native-key="report-17-3068"
                                >
                                  {ui.text("report-17-3069", "2094.4")}
                                </td>
                                <td data-native-key="report-17-3070">
                                  {ui.text("report-17-3071", "Indian coal (G-grade)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3072", "r num")}
                                  data-native-key="report-17-3072"
                                >
                                  {ui.text("report-17-3073", "₹78.20 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3074", "r num")}
                                  data-native-key="report-17-3074"
                                >
                                  {ui.text("report-17-3075", "₹2,350")}
                                </td>
                                <td
                                  className={ui.className("report-17-3076", "r num")}
                                  data-native-key="report-17-3076"
                                >
                                  {ui.text("report-17-3077", "₹3.90")}
                                </td>
                                <td
                                  className={ui.className("report-17-3078", "r num")}
                                  data-native-key="report-17-3078"
                                >
                                  {ui.text("report-17-3079", "₹81.93 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3080", "r num neg")}
                                  data-native-key="report-17-3080"
                                >
                                  {ui.text("report-17-3081", "₹-3.73 L")}
                                </td>
                                <td data-native-key="report-17-3082">
                                  {ui.text("report-17-3083", "Biomass (Rice husk)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3084", "r num")}
                                  data-native-key="report-17-3084"
                                >
                                  {ui.text("report-17-3085", "7")}
                                </td>
                                <td
                                  className={ui.className("report-17-3086", "r num")}
                                  data-native-key="report-17-3086"
                                >
                                  {ui.text("report-17-3087", "₹68.82 Cr")}
                                </td>
                                <td data-native-key="report-17-3088">
                                  {ui.text("report-17-3089", "Qualified")}
                                </td>
                                <td data-native-key="report-17-3090">
                                  <span
                                    className={ui.className("report-17-3091", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-17-3091"
                                  >
                                    {ui.text("report-17-3092", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3093">
                                  {ui.text("report-17-3094", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-17-3095", "r num")}
                                  data-native-key="report-17-3095"
                                >
                                  {ui.text("report-17-3096", "55")}
                                </td>
                                <td data-native-key="report-17-3097">
                                  <span
                                    className={ui.className("report-17-3098", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-17-3098"
                                  >
                                    {ui.text("report-17-3099", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3100">
                                  {ui.text("report-17-3101", "08-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3102") && (
                              <tr
                                data-lead={"L-0547"}
                                title={"Open L-0547"}
                                data-native-key="report-17-3102"
                                onClick={(event) => ui.activate("report-17-3102", event)}
                              >
                                <td
                                  className={ui.className("report-17-3103", "stk")}
                                  data-native-key="report-17-3103"
                                >
                                  {ui.text("report-17-3104", "L-0547")}
                                </td>
                                <td
                                  className={ui.className("report-17-3105", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3105"
                                >
                                  {ui.text("report-17-3106", "Medchal Pharma Labs Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3107">
                                  {ui.text("report-17-3108", "Medchal")}
                                </td>
                                <td data-native-key="report-17-3109">
                                  {ui.text("report-17-3110", "Telangana")}
                                </td>
                                <td
                                  className={ui.className("report-17-3111", "w")}
                                  data-native-key="report-17-3111"
                                >
                                  {ui.text("report-17-3112", "Pharma & bulk drugs")}
                                </td>
                                <td
                                  className={ui.className("report-17-3113", "w")}
                                  data-native-key="report-17-3113"
                                >
                                  {ui.text("report-17-3114", "Boiler 3 TPH")}
                                </td>
                                <td
                                  className={ui.className("report-17-3115", "r num")}
                                  data-native-key="report-17-3115"
                                >
                                  {ui.text("report-17-3116", "1")}
                                </td>
                                <td
                                  className={ui.className("report-17-3117", "r num")}
                                  data-native-key="report-17-3117"
                                >
                                  {ui.text("report-17-3118", "18,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3119", "r num")}
                                  data-native-key="report-17-3119"
                                >
                                  {ui.text("report-17-3120", "18.0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3121", "r num")}
                                  data-native-key="report-17-3121"
                                >
                                  {ui.text("report-17-3122", "3,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3123", "r num")}
                                  data-native-key="report-17-3123"
                                >
                                  {ui.text("report-17-3124", "1296.0")}
                                </td>
                                <td data-native-key="report-17-3125">
                                  {ui.text("report-17-3126", "HSD / diesel")}
                                </td>
                                <td
                                  className={ui.className("report-17-3127", "r num")}
                                  data-native-key="report-17-3127"
                                >
                                  {ui.text("report-17-3128", "₹1.67 Cr")}
                                </td>
                                <td
                                  className={ui.className("report-17-3129", "r num")}
                                  data-native-key="report-17-3129"
                                >
                                  {ui.text("report-17-3130", "₹3,400")}
                                </td>
                                <td
                                  className={ui.className("report-17-3131", "r num")}
                                  data-native-key="report-17-3131"
                                ></td>
                                <td
                                  className={ui.className("report-17-3132", "r num")}
                                  data-native-key="report-17-3132"
                                >
                                  {ui.text("report-17-3133", "₹73.44 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3134", "r num")}
                                  data-native-key="report-17-3134"
                                >
                                  {ui.text("report-17-3135", "₹93.95 L")}
                                </td>
                                <td data-native-key="report-17-3136">{ui.text("report-17-3137", "Gas")}</td>
                                <td
                                  className={ui.className("report-17-3138", "r num")}
                                  data-native-key="report-17-3138"
                                >
                                  {ui.text("report-17-3139", "10")}
                                </td>
                                <td
                                  className={ui.className("report-17-3140", "r num")}
                                  data-native-key="report-17-3140"
                                >
                                  {ui.text("report-17-3141", "₹88.13 Cr")}
                                </td>
                                <td data-native-key="report-17-3142">
                                  {ui.text("report-17-3143", "Proposal Sent")}
                                </td>
                                <td data-native-key="report-17-3144">
                                  <span
                                    className={ui.className("report-17-3145", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-17-3145"
                                  >
                                    {ui.text("report-17-3146", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3147">
                                  {ui.text("report-17-3148", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-17-3149", "r num")}
                                  data-native-key="report-17-3149"
                                >
                                  {ui.text("report-17-3150", "85")}
                                </td>
                                <td data-native-key="report-17-3151">
                                  <span
                                    className={ui.className("report-17-3152", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-17-3152"
                                  >
                                    {ui.text("report-17-3153", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3154">
                                  {ui.text("report-17-3155", "04-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3156") && (
                              <tr
                                data-lead={"L-0548"}
                                title={"Open L-0548"}
                                data-native-key="report-17-3156"
                                onClick={(event) => ui.activate("report-17-3156", event)}
                              >
                                <td
                                  className={ui.className("report-17-3157", "stk")}
                                  data-native-key="report-17-3157"
                                >
                                  {ui.text("report-17-3158", "L-0548")}
                                </td>
                                <td
                                  className={ui.className("report-17-3159", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3159"
                                >
                                  {ui.text("report-17-3160", "Godavari Rice Industries")}
                                </td>
                                <td data-native-key="report-17-3161">
                                  {ui.text("report-17-3162", "Kakinada")}
                                </td>
                                <td data-native-key="report-17-3163">
                                  {ui.text("report-17-3164", "Andhra Pradesh")}
                                </td>
                                <td
                                  className={ui.className("report-17-3165", "w")}
                                  data-native-key="report-17-3165"
                                >
                                  {ui.text("report-17-3166", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3167", "w")}
                                  data-native-key="report-17-3167"
                                >
                                  {ui.text(
                                    "report-17-3168",
                                    "Boiler 1.5 TPH · Hot air generator 8 L kcal/hr",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3169", "r num")}
                                  data-native-key="report-17-3169"
                                >
                                  {ui.text("report-17-3170", "2")}
                                </td>
                                <td
                                  className={ui.className("report-17-3171", "r num")}
                                  data-native-key="report-17-3171"
                                >
                                  {ui.text("report-17-3172", "17,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3173", "r num")}
                                  data-native-key="report-17-3173"
                                >
                                  {ui.text("report-17-3174", "17.0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3175", "r num")}
                                  data-native-key="report-17-3175"
                                >
                                  {ui.text("report-17-3176", "1,500")}
                                </td>
                                <td
                                  className={ui.className("report-17-3177", "r num")}
                                  data-native-key="report-17-3177"
                                >
                                  {ui.text("report-17-3178", "707.2")}
                                </td>
                                <td data-native-key="report-17-3179">
                                  {ui.text("report-17-3180", "Rice husk")}
                                </td>
                                <td
                                  className={ui.className("report-17-3181", "r num")}
                                  data-native-key="report-17-3181"
                                >
                                  {ui.text("report-17-3182", "₹12.80 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3183", "r num")}
                                  data-native-key="report-17-3183"
                                >
                                  {ui.text("report-17-3184", "₹1,900")}
                                </td>
                                <td
                                  className={ui.className("report-17-3185", "r num")}
                                  data-native-key="report-17-3185"
                                >
                                  {ui.text("report-17-3186", "₹2.60")}
                                </td>
                                <td
                                  className={ui.className("report-17-3187", "r num")}
                                  data-native-key="report-17-3187"
                                >
                                  {ui.text("report-17-3188", "₹20.51 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3189", "r num neg")}
                                  data-native-key="report-17-3189"
                                >
                                  {ui.text("report-17-3190", "₹-7.71 L")}
                                </td>
                                <td data-native-key="report-17-3191">
                                  {ui.text("report-17-3192", "Biomass (Rice husk)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3193", "r num")}
                                  data-native-key="report-17-3193"
                                >
                                  {ui.text("report-17-3194", "5")}
                                </td>
                                <td
                                  className={ui.className("report-17-3195", "r num")}
                                  data-native-key="report-17-3195"
                                >
                                  {ui.text("report-17-3196", "₹12.31 Cr")}
                                </td>
                                <td data-native-key="report-17-3197">
                                  {ui.text("report-17-3198", "Contacted")}
                                </td>
                                <td data-native-key="report-17-3199">
                                  <span
                                    className={ui.className("report-17-3200", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-17-3200"
                                  >
                                    {ui.text("report-17-3201", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3202">
                                  {ui.text("report-17-3203", "Naveen Kumar S")}
                                </td>
                                <td
                                  className={ui.className("report-17-3204", "r num")}
                                  data-native-key="report-17-3204"
                                >
                                  {ui.text("report-17-3205", "47")}
                                </td>
                                <td data-native-key="report-17-3206">
                                  <span
                                    className={ui.className("report-17-3207", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-17-3207"
                                  >
                                    {ui.text("report-17-3208", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3209">
                                  {ui.text("report-17-3210", "03-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3211") && (
                              <tr
                                data-lead={"L-0549"}
                                title={"Open L-0549"}
                                data-native-key="report-17-3211"
                                onClick={(event) => ui.activate("report-17-3211", event)}
                              >
                                <td
                                  className={ui.className("report-17-3212", "stk")}
                                  data-native-key="report-17-3212"
                                >
                                  {ui.text("report-17-3213", "L-0549")}
                                </td>
                                <td
                                  className={ui.className("report-17-3214", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3214"
                                >
                                  {ui.text("report-17-3215", "Krishna Galvanisers")}
                                </td>
                                <td data-native-key="report-17-3216">
                                  {ui.text("report-17-3217", "Jharsuguda")}
                                </td>
                                <td data-native-key="report-17-3218">
                                  {ui.text("report-17-3219", "Odisha")}
                                </td>
                                <td
                                  className={ui.className("report-17-3220", "w")}
                                  data-native-key="report-17-3220"
                                >
                                  {ui.text("report-17-3221", "Hot-dip galvanizing")}
                                </td>
                                <td
                                  className={ui.className("report-17-3222", "w")}
                                  data-native-key="report-17-3222"
                                >
                                  {ui.text("report-17-3223", "Hot water generator 4 L kcal/hr")}
                                </td>
                                <td
                                  className={ui.className("report-17-3224", "r num")}
                                  data-native-key="report-17-3224"
                                >
                                  {ui.text("report-17-3225", "1")}
                                </td>
                                <td
                                  className={ui.className("report-17-3226", "r num")}
                                  data-native-key="report-17-3226"
                                >
                                  {ui.text("report-17-3227", "4,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3228", "r num")}
                                  data-native-key="report-17-3228"
                                >
                                  {ui.text("report-17-3229", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3230", "r num")}
                                  data-native-key="report-17-3230"
                                >
                                  {ui.text("report-17-3231", "0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3232", "r num")}
                                  data-native-key="report-17-3232"
                                >
                                  {ui.text("report-17-3233", "187.2")}
                                </td>
                                <td data-native-key="report-17-3234">
                                  {ui.text("report-17-3235", "Light diesel oil (LDO)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3236", "r num")}
                                  data-native-key="report-17-3236"
                                >
                                  {ui.text("report-17-3237", "₹26.75 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3238", "r num")}
                                  data-native-key="report-17-3238"
                                ></td>
                                <td
                                  className={ui.className("report-17-3239", "r num")}
                                  data-native-key="report-17-3239"
                                >
                                  {ui.text("report-17-3240", "₹5.20")}
                                </td>
                                <td
                                  className={ui.className("report-17-3241", "r num")}
                                  data-native-key="report-17-3241"
                                >
                                  {ui.text("report-17-3242", "₹9.73 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3243", "r num")}
                                  data-native-key="report-17-3243"
                                >
                                  {ui.text("report-17-3244", "₹17.02 L")}
                                </td>
                                <td data-native-key="report-17-3245">{ui.text("report-17-3246", "Gas")}</td>
                                <td
                                  className={ui.className("report-17-3247", "r num")}
                                  data-native-key="report-17-3247"
                                >
                                  {ui.text("report-17-3248", "7")}
                                </td>
                                <td
                                  className={ui.className("report-17-3249", "r num")}
                                  data-native-key="report-17-3249"
                                >
                                  {ui.text("report-17-3250", "₹8.18 Cr")}
                                </td>
                                <td data-native-key="report-17-3251">{ui.text("report-17-3252", "New")}</td>
                                <td data-native-key="report-17-3253">
                                  <span
                                    className={ui.className("report-17-3254", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-17-3254"
                                  >
                                    {ui.text("report-17-3255", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3256">
                                  {ui.text("report-17-3257", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-17-3258", "r num")}
                                  data-native-key="report-17-3258"
                                >
                                  {ui.text("report-17-3259", "53")}
                                </td>
                                <td data-native-key="report-17-3260">
                                  <span
                                    className={ui.className("report-17-3261", "rv-pill")}
                                    style={{ background: "#FFF2CC", color: "#8A6400" }}
                                    data-native-key="report-17-3261"
                                  >
                                    {ui.text("report-17-3262", "Medium")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3263">
                                  {ui.text("report-17-3264", "07-Dec-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3265") && (
                              <tr
                                data-lead={"L-0550"}
                                title={"Open L-0550"}
                                data-native-key="report-17-3265"
                                onClick={(event) => ui.activate("report-17-3265", event)}
                              >
                                <td
                                  className={ui.className("report-17-3266", "stk")}
                                  data-native-key="report-17-3266"
                                >
                                  {ui.text("report-17-3267", "L-0550")}
                                </td>
                                <td
                                  className={ui.className("report-17-3268", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3268"
                                >
                                  {ui.text("report-17-3269", "Nizam Biscuits Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3270">
                                  {ui.text("report-17-3271", "Patancheru")}
                                </td>
                                <td data-native-key="report-17-3272">
                                  {ui.text("report-17-3273", "Telangana")}
                                </td>
                                <td
                                  className={ui.className("report-17-3274", "w")}
                                  data-native-key="report-17-3274"
                                >
                                  {ui.text("report-17-3275", "Bakery & biscuits")}
                                </td>
                                <td
                                  className={ui.className("report-17-3276", "w")}
                                  data-native-key="report-17-3276"
                                >
                                  {ui.text(
                                    "report-17-3277",
                                    "Thermic fluid heater 6 L kcal/hr · Hot air generator 3 L kcal/hr",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3278", "r num")}
                                  data-native-key="report-17-3278"
                                >
                                  {ui.text("report-17-3279", "2")}
                                </td>
                                <td
                                  className={ui.className("report-17-3280", "r num")}
                                  data-native-key="report-17-3280"
                                >
                                  {ui.text("report-17-3281", "9,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3282", "r num")}
                                  data-native-key="report-17-3282"
                                >
                                  {ui.text("report-17-3283", "9.0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3284", "r num")}
                                  data-native-key="report-17-3284"
                                >
                                  {ui.text("report-17-3285", "0")}
                                </td>
                                <td
                                  className={ui.className("report-17-3286", "r num")}
                                  data-native-key="report-17-3286"
                                >
                                  {ui.text("report-17-3287", "468.0")}
                                </td>
                                <td data-native-key="report-17-3288">
                                  {ui.text("report-17-3289", "Furnace oil (FO)")}
                                </td>
                                <td
                                  className={ui.className("report-17-3290", "r num")}
                                  data-native-key="report-17-3290"
                                >
                                  {ui.text("report-17-3291", "₹46.91 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3292", "r num")}
                                  data-native-key="report-17-3292"
                                ></td>
                                <td
                                  className={ui.className("report-17-3293", "r num")}
                                  data-native-key="report-17-3293"
                                >
                                  {ui.text("report-17-3294", "₹5.60")}
                                </td>
                                <td
                                  className={ui.className("report-17-3295", "r num")}
                                  data-native-key="report-17-3295"
                                >
                                  {ui.text("report-17-3296", "₹26.21 L")}
                                </td>
                                <td
                                  className={ui.className("report-17-3297", "r num")}
                                  data-native-key="report-17-3297"
                                >
                                  {ui.text("report-17-3298", "₹20.70 L")}
                                </td>
                                <td data-native-key="report-17-3299">{ui.text("report-17-3300", "Gas")}</td>
                                <td
                                  className={ui.className("report-17-3301", "r num")}
                                  data-native-key="report-17-3301"
                                >
                                  {ui.text("report-17-3302", "10")}
                                </td>
                                <td
                                  className={ui.className("report-17-3303", "r num")}
                                  data-native-key="report-17-3303"
                                >
                                  {ui.text("report-17-3304", "₹31.45 Cr")}
                                </td>
                                <td data-native-key="report-17-3305">
                                  {ui.text("report-17-3306", "Negotiation")}
                                </td>
                                <td data-native-key="report-17-3307">
                                  <span
                                    className={ui.className("report-17-3308", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-17-3308"
                                  >
                                    {ui.text("report-17-3309", "Open")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3310">
                                  {ui.text("report-17-3311", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-17-3312", "r num")}
                                  data-native-key="report-17-3312"
                                >
                                  {ui.text("report-17-3313", "84")}
                                </td>
                                <td data-native-key="report-17-3314">
                                  <span
                                    className={ui.className("report-17-3315", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-17-3315"
                                  >
                                    {ui.text("report-17-3316", "High")}
                                  </span>
                                </td>
                                <td data-native-key="report-17-3317">
                                  {ui.text("report-17-3318", "05-Dec-2026")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  className={ui.className("report-17-3319", "rv-card")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-17-3319"
                >
                  <h4 data-native-key="report-17-3320" onClick={(event) => ui.fold("report-17-3320", event)}>
                    {ui.text("report-17-3321", "Every boiler and heater on a TEaaS lead")}
                  </h4>
                  <div className={ui.className("report-17-3322", "sub")} data-native-key="report-17-3322">
                    {ui.text(
                      "report-17-3323",
                      "The equipment list follows the lead’s industry (Admin › Masters). Heat load counts a boiler at 600 kcal per kg of steam. · not tied to the period",
                    )}
                  </div>
                  <div className={ui.className("report-17-3324", "rv-tbl")} data-native-key="report-17-3324">
                    <table
                      className={ui.className("report-17-3325", "rv-t")}
                      data-native-key="report-17-3325"
                    >
                      <thead data-native-key="report-17-3326">
                        <tr
                          data-native-key="report-17-3327"
                          onClick={(event) => ui.activate("report-17-3327", event)}
                        >
                          <th
                            className={ui.className("report-17-3328", "stk")}
                            data-native-key="report-17-3328"
                            onClick={(event) => ui.activate("report-17-3328", event)}
                          >
                            {ui.text("report-17-3329", "Lead ID")}
                          </th>
                          <th
                            className={ui.className("report-17-3330", "stk stk2")}
                            style={{ left: "0px" }}
                            data-native-key="report-17-3330"
                            onClick={(event) => ui.activate("report-17-3330", event)}
                          >
                            {ui.text("report-17-3331", "Company")}
                          </th>
                          <th
                            data-native-key="report-17-3332"
                            onClick={(event) => ui.activate("report-17-3332", event)}
                          >
                            {ui.text("report-17-3333", "Equipment")}
                          </th>
                          <th
                            data-native-key="report-17-3334"
                            onClick={(event) => ui.activate("report-17-3334", event)}
                          >
                            {ui.text("report-17-3335", "Specs")}
                          </th>
                          <th
                            className={ui.className("report-17-3336", "r")}
                            data-native-key="report-17-3336"
                            onClick={(event) => ui.activate("report-17-3336", event)}
                          >
                            {ui.text("report-17-3337", "Heat kcal/hr")}
                          </th>
                          <th
                            className={ui.className("report-17-3338", "r")}
                            data-native-key="report-17-3338"
                            onClick={(event) => ui.activate("report-17-3338", event)}
                          >
                            {ui.text("report-17-3339", "Hours / day")}
                          </th>
                          <th
                            className={ui.className("report-17-3340", "r")}
                            data-native-key="report-17-3340"
                            onClick={(event) => ui.activate("report-17-3340", event)}
                          >
                            {ui.text("report-17-3341", "Days / month")}
                          </th>
                          <th
                            className={ui.className("report-17-3342", "r")}
                            data-native-key="report-17-3342"
                            onClick={(event) => ui.activate("report-17-3342", event)}
                          >
                            {ui.text("report-17-3343", "Days / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-17-3344">
                        {ui.rows(
                          "report-17-3344",
                          <>
                            {ui.visible("report-17-3345") && (
                              <tr
                                data-native-key="report-17-3345"
                                onClick={(event) => ui.activate("report-17-3345", event)}
                              >
                                <td
                                  className={ui.className("report-17-3346", "stk")}
                                  data-native-key="report-17-3346"
                                >
                                  {ui.text("report-17-3347", "L-0545")}
                                </td>
                                <td
                                  className={ui.className("report-17-3348", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3348"
                                >
                                  {ui.text("report-17-3349", "Sri Lakshmi Dairy Products Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3350">
                                  {ui.text("report-17-3351", "Boiler")}
                                </td>
                                <td data-native-key="report-17-3352">
                                  {ui.text(
                                    "report-17-3353",
                                    "steam 2000 kg/hr, peak 2600 kg/hr, 10.5 bar(g), feed water 60 °C, condensate 40 %",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3354", "r num")}
                                  data-native-key="report-17-3354"
                                >
                                  {ui.text("report-17-3355", "12,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3356", "r num")}
                                  data-native-key="report-17-3356"
                                >
                                  {ui.text("report-17-3357", "20")}
                                </td>
                                <td
                                  className={ui.className("report-17-3358", "r num")}
                                  data-native-key="report-17-3358"
                                >
                                  {ui.text("report-17-3359", "30")}
                                </td>
                                <td
                                  className={ui.className("report-17-3360", "r num")}
                                  data-native-key="report-17-3360"
                                >
                                  {ui.text("report-17-3361", "360")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3362") && (
                              <tr
                                data-native-key="report-17-3362"
                                onClick={(event) => ui.activate("report-17-3362", event)}
                              >
                                <td
                                  className={ui.className("report-17-3363", "stk")}
                                  data-native-key="report-17-3363"
                                >
                                  {ui.text("report-17-3364", "L-0545")}
                                </td>
                                <td
                                  className={ui.className("report-17-3365", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3365"
                                >
                                  {ui.text("report-17-3366", "Sri Lakshmi Dairy Products Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3367">
                                  {ui.text("report-17-3368", "Hot water generator")}
                                </td>
                                <td data-native-key="report-17-3369">
                                  {ui.text("report-17-3370", "300000 kcal/hr")}
                                </td>
                                <td
                                  className={ui.className("report-17-3371", "r num")}
                                  data-native-key="report-17-3371"
                                >
                                  {ui.text("report-17-3372", "3,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3373", "r num")}
                                  data-native-key="report-17-3373"
                                >
                                  {ui.text("report-17-3374", "16")}
                                </td>
                                <td
                                  className={ui.className("report-17-3375", "r num")}
                                  data-native-key="report-17-3375"
                                >
                                  {ui.text("report-17-3376", "30")}
                                </td>
                                <td
                                  className={ui.className("report-17-3377", "r num")}
                                  data-native-key="report-17-3377"
                                >
                                  {ui.text("report-17-3378", "360")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3379") && (
                              <tr
                                data-native-key="report-17-3379"
                                onClick={(event) => ui.activate("report-17-3379", event)}
                              >
                                <td
                                  className={ui.className("report-17-3380", "stk")}
                                  data-native-key="report-17-3380"
                                >
                                  {ui.text("report-17-3381", "L-0546")}
                                </td>
                                <td
                                  className={ui.className("report-17-3382", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3382"
                                >
                                  {ui.text("report-17-3383", "Mahaveer Textile Processors")}
                                </td>
                                <td data-native-key="report-17-3384">
                                  {ui.text("report-17-3385", "Boiler")}
                                </td>
                                <td data-native-key="report-17-3386">
                                  {ui.text(
                                    "report-17-3387",
                                    "steam 4000 kg/hr, peak 5000 kg/hr, 10.5 bar(g), feed water 70 °C, condensate 55 %",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3388", "r num")}
                                  data-native-key="report-17-3388"
                                >
                                  {ui.text("report-17-3389", "24,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3390", "r num")}
                                  data-native-key="report-17-3390"
                                >
                                  {ui.text("report-17-3391", "22")}
                                </td>
                                <td
                                  className={ui.className("report-17-3392", "r num")}
                                  data-native-key="report-17-3392"
                                >
                                  {ui.text("report-17-3393", "28")}
                                </td>
                                <td
                                  className={ui.className("report-17-3394", "r num")}
                                  data-native-key="report-17-3394"
                                >
                                  {ui.text("report-17-3395", "330")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3396") && (
                              <tr
                                data-native-key="report-17-3396"
                                onClick={(event) => ui.activate("report-17-3396", event)}
                              >
                                <td
                                  className={ui.className("report-17-3397", "stk")}
                                  data-native-key="report-17-3397"
                                >
                                  {ui.text("report-17-3398", "L-0546")}
                                </td>
                                <td
                                  className={ui.className("report-17-3399", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3399"
                                >
                                  {ui.text("report-17-3400", "Mahaveer Textile Processors")}
                                </td>
                                <td data-native-key="report-17-3401">
                                  {ui.text("report-17-3402", "Thermic fluid heater")}
                                </td>
                                <td data-native-key="report-17-3403">
                                  {ui.text("report-17-3404", "1000000 kcal/hr, oil 280 / 250 °C")}
                                </td>
                                <td
                                  className={ui.className("report-17-3405", "r num")}
                                  data-native-key="report-17-3405"
                                >
                                  {ui.text("report-17-3406", "10,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3407", "r num")}
                                  data-native-key="report-17-3407"
                                >
                                  {ui.text("report-17-3408", "22")}
                                </td>
                                <td
                                  className={ui.className("report-17-3409", "r num")}
                                  data-native-key="report-17-3409"
                                >
                                  {ui.text("report-17-3410", "28")}
                                </td>
                                <td
                                  className={ui.className("report-17-3411", "r num")}
                                  data-native-key="report-17-3411"
                                >
                                  {ui.text("report-17-3412", "330")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3413") && (
                              <tr
                                data-native-key="report-17-3413"
                                onClick={(event) => ui.activate("report-17-3413", event)}
                              >
                                <td
                                  className={ui.className("report-17-3414", "stk")}
                                  data-native-key="report-17-3414"
                                >
                                  {ui.text("report-17-3415", "L-0547")}
                                </td>
                                <td
                                  className={ui.className("report-17-3416", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3416"
                                >
                                  {ui.text("report-17-3417", "Medchal Pharma Labs Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3418">
                                  {ui.text("report-17-3419", "Boiler")}
                                </td>
                                <td data-native-key="report-17-3420">
                                  {ui.text(
                                    "report-17-3421",
                                    "steam 3000 kg/hr, peak 3500 kg/hr, 17.5 bar(g), feed water 80 °C, condensate 60 %",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3422", "r num")}
                                  data-native-key="report-17-3422"
                                >
                                  {ui.text("report-17-3423", "18,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3424", "r num")}
                                  data-native-key="report-17-3424"
                                >
                                  {ui.text("report-17-3425", "24")}
                                </td>
                                <td
                                  className={ui.className("report-17-3426", "r num")}
                                  data-native-key="report-17-3426"
                                >
                                  {ui.text("report-17-3427", "30")}
                                </td>
                                <td
                                  className={ui.className("report-17-3428", "r num")}
                                  data-native-key="report-17-3428"
                                >
                                  {ui.text("report-17-3429", "350")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3430") && (
                              <tr
                                data-native-key="report-17-3430"
                                onClick={(event) => ui.activate("report-17-3430", event)}
                              >
                                <td
                                  className={ui.className("report-17-3431", "stk")}
                                  data-native-key="report-17-3431"
                                >
                                  {ui.text("report-17-3432", "L-0548")}
                                </td>
                                <td
                                  className={ui.className("report-17-3433", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3433"
                                >
                                  {ui.text("report-17-3434", "Godavari Rice Industries")}
                                </td>
                                <td data-native-key="report-17-3435">
                                  {ui.text("report-17-3436", "Boiler")}
                                </td>
                                <td data-native-key="report-17-3437">
                                  {ui.text(
                                    "report-17-3438",
                                    "steam 1500 kg/hr, peak 1800 kg/hr, 8 bar(g), feed water 40 °C, condensate 20 %",
                                  )}
                                </td>
                                <td
                                  className={ui.className("report-17-3439", "r num")}
                                  data-native-key="report-17-3439"
                                >
                                  {ui.text("report-17-3440", "9,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3441", "r num")}
                                  data-native-key="report-17-3441"
                                >
                                  {ui.text("report-17-3442", "16")}
                                </td>
                                <td
                                  className={ui.className("report-17-3443", "r num")}
                                  data-native-key="report-17-3443"
                                >
                                  {ui.text("report-17-3444", "26")}
                                </td>
                                <td
                                  className={ui.className("report-17-3445", "r num")}
                                  data-native-key="report-17-3445"
                                >
                                  {ui.text("report-17-3446", "300")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3447") && (
                              <tr
                                data-native-key="report-17-3447"
                                onClick={(event) => ui.activate("report-17-3447", event)}
                              >
                                <td
                                  className={ui.className("report-17-3448", "stk")}
                                  data-native-key="report-17-3448"
                                >
                                  {ui.text("report-17-3449", "L-0548")}
                                </td>
                                <td
                                  className={ui.className("report-17-3450", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3450"
                                >
                                  {ui.text("report-17-3451", "Godavari Rice Industries")}
                                </td>
                                <td data-native-key="report-17-3452">
                                  {ui.text("report-17-3453", "Hot air generator")}
                                </td>
                                <td data-native-key="report-17-3454">
                                  {ui.text("report-17-3455", "800000 kcal/hr, air 110 °C")}
                                </td>
                                <td
                                  className={ui.className("report-17-3456", "r num")}
                                  data-native-key="report-17-3456"
                                >
                                  {ui.text("report-17-3457", "8,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3458", "r num")}
                                  data-native-key="report-17-3458"
                                >
                                  {ui.text("report-17-3459", "16")}
                                </td>
                                <td
                                  className={ui.className("report-17-3460", "r num")}
                                  data-native-key="report-17-3460"
                                >
                                  {ui.text("report-17-3461", "26")}
                                </td>
                                <td
                                  className={ui.className("report-17-3462", "r num")}
                                  data-native-key="report-17-3462"
                                >
                                  {ui.text("report-17-3463", "300")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3464") && (
                              <tr
                                data-native-key="report-17-3464"
                                onClick={(event) => ui.activate("report-17-3464", event)}
                              >
                                <td
                                  className={ui.className("report-17-3465", "stk")}
                                  data-native-key="report-17-3465"
                                >
                                  {ui.text("report-17-3466", "L-0549")}
                                </td>
                                <td
                                  className={ui.className("report-17-3467", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3467"
                                >
                                  {ui.text("report-17-3468", "Krishna Galvanisers")}
                                </td>
                                <td data-native-key="report-17-3469">
                                  {ui.text("report-17-3470", "Hot water generator")}
                                </td>
                                <td data-native-key="report-17-3471">
                                  {ui.text("report-17-3472", "400000 kcal/hr")}
                                </td>
                                <td
                                  className={ui.className("report-17-3473", "r num")}
                                  data-native-key="report-17-3473"
                                >
                                  {ui.text("report-17-3474", "4,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3475", "r num")}
                                  data-native-key="report-17-3475"
                                >
                                  {ui.text("report-17-3476", "18")}
                                </td>
                                <td
                                  className={ui.className("report-17-3477", "r num")}
                                  data-native-key="report-17-3477"
                                >
                                  {ui.text("report-17-3478", "26")}
                                </td>
                                <td
                                  className={ui.className("report-17-3479", "r num")}
                                  data-native-key="report-17-3479"
                                >
                                  {ui.text("report-17-3480", "310")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3481") && (
                              <tr
                                data-native-key="report-17-3481"
                                onClick={(event) => ui.activate("report-17-3481", event)}
                              >
                                <td
                                  className={ui.className("report-17-3482", "stk")}
                                  data-native-key="report-17-3482"
                                >
                                  {ui.text("report-17-3483", "L-0550")}
                                </td>
                                <td
                                  className={ui.className("report-17-3484", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3484"
                                >
                                  {ui.text("report-17-3485", "Nizam Biscuits Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3486">
                                  {ui.text("report-17-3487", "Thermic fluid heater")}
                                </td>
                                <td data-native-key="report-17-3488">
                                  {ui.text("report-17-3489", "600000 kcal/hr, oil 260 / 230 °C")}
                                </td>
                                <td
                                  className={ui.className("report-17-3490", "r num")}
                                  data-native-key="report-17-3490"
                                >
                                  {ui.text("report-17-3491", "6,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3492", "r num")}
                                  data-native-key="report-17-3492"
                                >
                                  {ui.text("report-17-3493", "20")}
                                </td>
                                <td
                                  className={ui.className("report-17-3494", "r num")}
                                  data-native-key="report-17-3494"
                                >
                                  {ui.text("report-17-3495", "26")}
                                </td>
                                <td
                                  className={ui.className("report-17-3496", "r num")}
                                  data-native-key="report-17-3496"
                                >
                                  {ui.text("report-17-3497", "310")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-17-3498") && (
                              <tr
                                data-native-key="report-17-3498"
                                onClick={(event) => ui.activate("report-17-3498", event)}
                              >
                                <td
                                  className={ui.className("report-17-3499", "stk")}
                                  data-native-key="report-17-3499"
                                >
                                  {ui.text("report-17-3500", "L-0550")}
                                </td>
                                <td
                                  className={ui.className("report-17-3501", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-17-3501"
                                >
                                  {ui.text("report-17-3502", "Nizam Biscuits Pvt Ltd")}
                                </td>
                                <td data-native-key="report-17-3503">
                                  {ui.text("report-17-3504", "Hot air generator")}
                                </td>
                                <td data-native-key="report-17-3505">
                                  {ui.text("report-17-3506", "300000 kcal/hr, air 180 °C")}
                                </td>
                                <td
                                  className={ui.className("report-17-3507", "r num")}
                                  data-native-key="report-17-3507"
                                >
                                  {ui.text("report-17-3508", "3,00,000")}
                                </td>
                                <td
                                  className={ui.className("report-17-3509", "r num")}
                                  data-native-key="report-17-3509"
                                >
                                  {ui.text("report-17-3510", "20")}
                                </td>
                                <td
                                  className={ui.className("report-17-3511", "r num")}
                                  data-native-key="report-17-3511"
                                >
                                  {ui.text("report-17-3512", "26")}
                                </td>
                                <td
                                  className={ui.className("report-17-3513", "r num")}
                                  data-native-key="report-17-3513"
                                >
                                  {ui.text("report-17-3514", "310")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  className={ui.className("report-17-3515", "rv-card")}
                  style={{ "--a": "#C9A14A" }}
                  data-native-key="report-17-3515"
                >
                  <h4 data-native-key="report-17-3516" onClick={(event) => ui.fold("report-17-3516", event)}>
                    {ui.text("report-17-3517", "Notes")}
                  </h4>
                  <ul className={ui.className("report-17-3518", "rv-note")} data-native-key="report-17-3518">
                    <li data-native-key="report-17-3519">
                      {ui.text(
                        "report-17-3520",
                        "Saving = fuel bill today − TEaaS bill. A blank or negative saving means TEaaS is dearer than the customer’s fuel today (for example against own rice husk or cheap coal).",
                      )}
                    </li>
                    <li data-native-key="report-17-3521">
                      {ui.text(
                        "report-17-3522",
                        "Score uses the Industrial rubric on the heat load: heat load 30 · saving 20 · current fuel 15 · contact 15 · stage 20.",
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("report-17-3524", "\n")}
        <div
          className={ui.className("report-17-3525", "rc-tip")}
          hidden={true}
          data-native-key="report-17-3525"
        ></div>
      </section>
    </div>
  );
}
