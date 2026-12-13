// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report8Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-8">
      <section
        className={ui.className("report-8-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-8-1"
      >
        <div className={ui.className("report-8-2", "app-shell")} data-native-key="report-8-2">
          <aside className={ui.className("report-8-3", "app-side")} data-native-key="report-8-3">
            {ui.text("report-8-4", "\n  ")}
            <a
              className={ui.className("report-8-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-8-5"
              onClick={(event) => ui.activate("report-8-5", event)}
            >
              <span
                className={ui.className("report-8-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-8-6"
                onClick={(event) => ui.activate("report-8-6", event)}
              ></span>
            </a>
            {ui.text("report-8-7", "\n  ")}
            <nav className={ui.className("report-8-8", "app-nav")} data-native-key="report-8-8">
              {ui.text("report-8-9", "\n    ")}
              <div className={ui.className("report-8-10", "nav-group")} data-native-key="report-8-10">
                <a
                  className={ui.className("report-8-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-8-11"
                  onClick={(event) => ui.activate("report-8-11", event)}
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
                    data-native-key="report-8-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-8-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-8-14"></path>
                  </svg>
                  {ui.text("report-8-15", "Today ")}
                  <span
                    className={ui.className("report-8-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-16"
                  >
                    {ui.text("report-8-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-8-18"
                  onClick={(event) => ui.activate("report-8-18", event)}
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
                    data-native-key="report-8-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-8-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-8-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-8-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-8-23"></rect>
                  </svg>
                  {ui.text("report-8-24", "Dashboard ")}
                  <span
                    className={ui.className("report-8-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-25"
                  >
                    {ui.text("report-8-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-8-27"
                  onClick={(event) => ui.activate("report-8-27", event)}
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
                    data-native-key="report-8-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-8-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-8-30"></path>
                  </svg>
                  {ui.text("report-8-31", "Tasks")}
                  <span
                    className={ui.className("report-8-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-8-32"
                    onClick={(event) => ui.activate("report-8-32", event)}
                  >
                    {ui.text("report-8-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-8-34"
                  onClick={(event) => ui.activate("report-8-34", event)}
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
                    data-native-key="report-8-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-8-36"></path>
                  </svg>
                  {ui.text("report-8-37", "Leads")}
                  <span
                    className={ui.className("report-8-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-8-38"
                    onClick={(event) => ui.activate("report-8-38", event)}
                  >
                    {ui.text("report-8-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-8-40"
                  onClick={(event) => ui.activate("report-8-40", event)}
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
                    data-native-key="report-8-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-8-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-8-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-8-44"></circle>
                  </svg>
                  {ui.text("report-8-45", "Vendors")}
                  <span
                    className={ui.className("report-8-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-8-46"
                    onClick={(event) => ui.activate("report-8-46", event)}
                  >
                    {ui.text("report-8-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-8-48"
                  onClick={(event) => ui.activate("report-8-48", event)}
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
                    data-native-key="report-8-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-8-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-8-51"></path>
                  </svg>
                  {ui.text("report-8-52", "Inventory ")}
                  <span
                    className={ui.className("report-8-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-53"
                  >
                    {ui.text("report-8-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-8-55"
                  onClick={(event) => ui.activate("report-8-55", event)}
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
                    data-native-key="report-8-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-8-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="report-8-58"></path>
                  </svg>
                  {ui.text("report-8-59", "People ")}
                  <span
                    className={ui.className("report-8-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-60"
                  >
                    {ui.text("report-8-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-8-62"
                  onClick={(event) => ui.activate("report-8-62", event)}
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
                    data-native-key="report-8-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-8-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-8-65"></path>
                  </svg>
                  {ui.text("report-8-66", "Leave ")}
                  <span
                    className={ui.className("report-8-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-67"
                  >
                    {ui.text("report-8-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-8-69"
                  onClick={(event) => ui.activate("report-8-69", event)}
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
                    data-native-key="report-8-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-8-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-8-72"
                    ></path>
                  </svg>
                  {ui.text("report-8-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-8-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-8-74"
                  onClick={(event) => ui.activate("report-8-74", event)}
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
                    data-native-key="report-8-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-8-76"
                    ></path>
                  </svg>
                  {ui.text("report-8-77", "Announcements ")}
                  <span
                    className={ui.className("report-8-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-78"
                  >
                    {ui.text("report-8-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-8-80"
                  onClick={(event) => ui.activate("report-8-80", event)}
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
                    data-native-key="report-8-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-8-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-8-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-8-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-8-85"></rect>
                  </svg>
                  {ui.text("report-8-86", "Reports")}
                </a>
              </div>
              {ui.text("report-8-87", "\n    ")}
              <div className={ui.className("report-8-88", "nav-group")} data-native-key="report-8-88">
                <h6 data-native-key="report-8-89">{ui.text("report-8-90", "Admin")}</h6>
                <a
                  className={ui.className("report-8-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-8-91"
                  onClick={(event) => ui.activate("report-8-91", event)}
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
                    data-native-key="report-8-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-8-93"
                    ></path>
                  </svg>
                  {ui.text("report-8-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-8-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-8-95"
                  onClick={(event) => ui.activate("report-8-95", event)}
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
                    data-native-key="report-8-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-8-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-8-98"
                    ></path>
                  </svg>
                  {ui.text("report-8-99", "Masters")}
                  <span
                    className={ui.className("report-8-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-8-100"
                  >
                    {ui.text("report-8-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-8-102"
                  onClick={(event) => ui.activate("report-8-102", event)}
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
                    data-native-key="report-8-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-8-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-8-105"></path>
                  </svg>
                  {ui.text("report-8-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-8-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-8-107"
                  onClick={(event) => ui.activate("report-8-107", event)}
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
                    data-native-key="report-8-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-8-109"
                    ></path>
                  </svg>
                  {ui.text("report-8-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-8-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-8-111"
                  onClick={(event) => ui.activate("report-8-111", event)}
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
                    data-native-key="report-8-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-8-113"></path>
                  </svg>
                  {ui.text("report-8-114", "System activity ")}
                  <span
                    className={ui.className("report-8-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-115"
                  >
                    {ui.text("report-8-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-8-117"
                  onClick={(event) => ui.activate("report-8-117", event)}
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
                    data-native-key="report-8-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-8-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-8-120"></path>
                  </svg>
                  {ui.text("report-8-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-8-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-122"
                  >
                    {ui.text("report-8-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-8-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-8-124"
                  onClick={(event) => ui.activate("report-8-124", event)}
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
                    data-native-key="report-8-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-8-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-8-127"
                    ></path>
                  </svg>
                  {ui.text("report-8-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-8-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-8-129"
                  onClick={(event) => ui.activate("report-8-129", event)}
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
                    data-native-key="report-8-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-8-131"
                    ></path>
                  </svg>
                  {ui.text("report-8-132", "Trash ")}
                  <span
                    className={ui.className("report-8-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-8-133"
                  >
                    {ui.text("report-8-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-8-135", "\n  ")}
            </nav>
            {ui.text("report-8-136", "\n  ")}
            <div
              className={ui.className("report-8-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-8-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-8-138", "avatar")} data-native-key="report-8-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-8-140">
                <div className={ui.className("report-8-141", "ws-name")} data-native-key="report-8-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-8-143", "ws-meta")} data-native-key="report-8-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-8-145", "\n")}
          </aside>
          <div className={ui.className("report-8-146", "app-main")} data-native-key="report-8-146">
            <div className={ui.className("report-8-147", "topbar")} data-native-key="report-8-147">
              <div data-native-key="report-8-148">
                <div className={ui.className("report-8-149", "crumb")} data-native-key="report-8-149">
                  <a
                    href={"#"}
                    className={ui.className("report-8-150", "rv-crumb")}
                    data-native-key="report-8-150"
                    onClick={(event) => ui.activate("report-8-150", event)}
                  >
                    {ui.text("report-8-151", "Reports")}
                  </a>
                  {ui.text("report-8-152", " › ")}
                  <b data-native-key="report-8-153">
                    {ui.text("report-8-154", "Report 08 · Leave & comp-off")}
                  </b>
                </div>
                <h1 data-native-key="report-8-155">{ui.heading("report-8-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-8-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-8-157"
              >
                {ui.text("report-8-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-8-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-8-159"
                onClick={(event) => ui.activate("report-8-159", event)}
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
                  data-native-key="report-8-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-8-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-8-162"></path>
                </svg>
                {ui.text("report-8-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-8-164">{ui.text("report-8-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-8-166", "\n")}
            <div className={ui.className("report-8-167", "content rpt")} data-native-key="report-8-167">
              {ui.text("report-8-168", "\n  ")}
              <div
                className={ui.className("report-8-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-169"
                onClick={(event) => ui.activate("report-8-169", event)}
              >
                <div className={ui.className("report-8-170", "v7libh")} data-native-key="report-8-170">
                  <div data-native-key="report-8-171">
                    <h3 data-native-key="report-8-172" onClick={(event) => ui.fold("report-8-172", event)}>
                      {ui.text("report-8-173", "Report library ")}
                      <small data-native-key="report-8-174">
                        <span
                          className={ui.className("report-8-175", "v12rn")}
                          data-native-key="report-8-175"
                        >
                          {ui.text("report-8-176", "16")}
                        </span>
                        {ui.text(
                          "report-8-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-8-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-8-178"
                    >
                      {ui.text(
                        "report-8-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-8-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-8-180"
                    value={ui.value("report-8-180", "")}
                    onChange={(event) => ui.change("report-8-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-8-181", "v7libg")} data-native-key="report-8-181">
                  <div
                    className={ui.className("report-8-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-8-182"
                    onClick={(event) => ui.activate("report-8-182", event)}
                  >
                    <div className={ui.className("report-8-183", "n")} data-native-key="report-8-183">
                      {ui.text("report-8-184", "01")}
                    </div>
                    <div className={ui.className("report-8-185", "b")} data-native-key="report-8-185">
                      <b data-native-key="report-8-186">{ui.text("report-8-187", "Lead pipeline")}</b>
                      <small data-native-key="report-8-188">
                        {ui.text(
                          "report-8-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-190", "rv-open")}
                        data-native-key="report-8-190"
                      >
                        {ui.text("report-8-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-8-192"
                    onClick={(event) => ui.activate("report-8-192", event)}
                  >
                    <div className={ui.className("report-8-193", "n")} data-native-key="report-8-193">
                      {ui.text("report-8-194", "02")}
                    </div>
                    <div className={ui.className("report-8-195", "b")} data-native-key="report-8-195">
                      <b data-native-key="report-8-196">{ui.text("report-8-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-8-198">
                        {ui.text(
                          "report-8-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-200", "rv-open")}
                        data-native-key="report-8-200"
                      >
                        {ui.text("report-8-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-8-202"
                    onClick={(event) => ui.activate("report-8-202", event)}
                  >
                    <div className={ui.className("report-8-203", "n")} data-native-key="report-8-203">
                      {ui.text("report-8-204", "03")}
                    </div>
                    <div className={ui.className("report-8-205", "b")} data-native-key="report-8-205">
                      <b data-native-key="report-8-206">{ui.text("report-8-207", "Tasks")}</b>
                      <small data-native-key="report-8-208">
                        {ui.text(
                          "report-8-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-210", "rv-open")}
                        data-native-key="report-8-210"
                      >
                        {ui.text("report-8-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-8-212"
                    onClick={(event) => ui.activate("report-8-212", event)}
                  >
                    <div className={ui.className("report-8-213", "n")} data-native-key="report-8-213">
                      {ui.text("report-8-214", "04")}
                    </div>
                    <div className={ui.className("report-8-215", "b")} data-native-key="report-8-215">
                      <b data-native-key="report-8-216">{ui.text("report-8-217", "Team performance")}</b>
                      <small data-native-key="report-8-218">
                        {ui.text(
                          "report-8-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-220", "rv-open")}
                        data-native-key="report-8-220"
                      >
                        {ui.text("report-8-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-8-222"
                    onClick={(event) => ui.activate("report-8-222", event)}
                  >
                    <div className={ui.className("report-8-223", "n")} data-native-key="report-8-223">
                      {ui.text("report-8-224", "05")}
                    </div>
                    <div className={ui.className("report-8-225", "b")} data-native-key="report-8-225">
                      <b data-native-key="report-8-226">{ui.text("report-8-227", "Field day report")}</b>
                      <small data-native-key="report-8-228">
                        {ui.text(
                          "report-8-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-230", "rv-open")}
                        data-native-key="report-8-230"
                      >
                        {ui.text("report-8-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-8-232"
                    onClick={(event) => ui.activate("report-8-232", event)}
                  >
                    <div className={ui.className("report-8-233", "n")} data-native-key="report-8-233">
                      {ui.text("report-8-234", "06")}
                    </div>
                    <div className={ui.className("report-8-235", "b")} data-native-key="report-8-235">
                      <b data-native-key="report-8-236">{ui.text("report-8-237", "Site check-ins")}</b>
                      <small data-native-key="report-8-238">
                        {ui.text(
                          "report-8-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-240", "rv-open")}
                        data-native-key="report-8-240"
                      >
                        {ui.text("report-8-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-8-242"
                    onClick={(event) => ui.activate("report-8-242", event)}
                  >
                    <div className={ui.className("report-8-243", "n")} data-native-key="report-8-243">
                      {ui.text("report-8-244", "07")}
                    </div>
                    <div className={ui.className("report-8-245", "b")} data-native-key="report-8-245">
                      <b data-native-key="report-8-246">{ui.text("report-8-247", "Attendance")}</b>
                      <small data-native-key="report-8-248">
                        {ui.text(
                          "report-8-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-250", "rv-open")}
                        data-native-key="report-8-250"
                      >
                        {ui.text("report-8-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-8-252"
                    onClick={(event) => ui.activate("report-8-252", event)}
                  >
                    <div className={ui.className("report-8-253", "n")} data-native-key="report-8-253">
                      {ui.text("report-8-254", "08")}
                    </div>
                    <div className={ui.className("report-8-255", "b")} data-native-key="report-8-255">
                      <b data-native-key="report-8-256">{ui.text("report-8-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-8-258">
                        {ui.text(
                          "report-8-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-260", "rv-open")}
                        data-native-key="report-8-260"
                      >
                        {ui.text("report-8-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-8-262"
                    onClick={(event) => ui.activate("report-8-262", event)}
                  >
                    <div className={ui.className("report-8-263", "n")} data-native-key="report-8-263">
                      {ui.text("report-8-264", "09")}
                    </div>
                    <div className={ui.className("report-8-265", "b")} data-native-key="report-8-265">
                      <b data-native-key="report-8-266">
                        {ui.text("report-8-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-8-268">
                        {ui.text(
                          "report-8-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-270", "rv-open")}
                        data-native-key="report-8-270"
                      >
                        {ui.text("report-8-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-8-272"
                    onClick={(event) => ui.activate("report-8-272", event)}
                  >
                    <div className={ui.className("report-8-273", "n")} data-native-key="report-8-273">
                      {ui.text("report-8-274", "10")}
                    </div>
                    <div className={ui.className("report-8-275", "b")} data-native-key="report-8-275">
                      <b data-native-key="report-8-276">{ui.text("report-8-277", "Purchase orders")}</b>
                      <small data-native-key="report-8-278">
                        {ui.text(
                          "report-8-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-280", "rv-open")}
                        data-native-key="report-8-280"
                      >
                        {ui.text("report-8-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-8-282"
                    onClick={(event) => ui.activate("report-8-282", event)}
                  >
                    <div className={ui.className("report-8-283", "n")} data-native-key="report-8-283">
                      {ui.text("report-8-284", "11")}
                    </div>
                    <div className={ui.className("report-8-285", "b")} data-native-key="report-8-285">
                      <b data-native-key="report-8-286">{ui.text("report-8-287", "Proposals")}</b>
                      <small data-native-key="report-8-288">
                        {ui.text(
                          "report-8-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-290", "rv-open")}
                        data-native-key="report-8-290"
                      >
                        {ui.text("report-8-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-8-292"
                    onClick={(event) => ui.activate("report-8-292", event)}
                  >
                    <div className={ui.className("report-8-293", "n")} data-native-key="report-8-293">
                      {ui.text("report-8-294", "12")}
                    </div>
                    <div className={ui.className("report-8-295", "b")} data-native-key="report-8-295">
                      <b data-native-key="report-8-296">{ui.text("report-8-297", "System activity")}</b>
                      <small data-native-key="report-8-298">
                        {ui.text(
                          "report-8-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-300", "rv-open")}
                        data-native-key="report-8-300"
                      >
                        {ui.text("report-8-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-8-302"
                    onClick={(event) => ui.activate("report-8-302", event)}
                  >
                    <div className={ui.className("report-8-303", "n")} data-native-key="report-8-303">
                      {ui.text("report-8-304", "13")}
                    </div>
                    <div className={ui.className("report-8-305", "b")} data-native-key="report-8-305">
                      <b data-native-key="report-8-306">{ui.text("report-8-307", "Price basis history")}</b>
                      <small data-native-key="report-8-308">
                        {ui.text(
                          "report-8-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-310", "rv-open")}
                        data-native-key="report-8-310"
                      >
                        {ui.text("report-8-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-8-312"
                    onClick={(event) => ui.activate("report-8-312", event)}
                  >
                    <div className={ui.className("report-8-313", "n")} data-native-key="report-8-313">
                      {ui.text("report-8-314", "14")}
                    </div>
                    <div className={ui.className("report-8-315", "b")} data-native-key="report-8-315">
                      <b data-native-key="report-8-316">
                        {ui.text("report-8-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-8-318">
                        {ui.text(
                          "report-8-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-320", "rv-open")}
                        data-native-key="report-8-320"
                      >
                        {ui.text("report-8-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-8-322"
                    onClick={(event) => ui.activate("report-8-322", event)}
                  >
                    <div className={ui.className("report-8-323", "n")} data-native-key="report-8-323">
                      {ui.text("report-8-324", "15")}
                    </div>
                    <div className={ui.className("report-8-325", "b")} data-native-key="report-8-325">
                      <b data-native-key="report-8-326">{ui.text("report-8-327", "Retail Business leads")}</b>
                      <small data-native-key="report-8-328">
                        {ui.text(
                          "report-8-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-330", "rv-open")}
                        data-native-key="report-8-330"
                      >
                        {ui.text("report-8-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-8-332"
                    onClick={(event) => ui.activate("report-8-332", event)}
                  >
                    <div className={ui.className("report-8-333", "n")} data-native-key="report-8-333">
                      {ui.text("report-8-334", "16")}
                    </div>
                    <div className={ui.className("report-8-335", "b")} data-native-key="report-8-335">
                      <b data-native-key="report-8-336">{ui.text("report-8-337", "SAAS / TEaaS pipeline")}</b>
                      <small data-native-key="report-8-338">
                        {ui.text(
                          "report-8-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-340", "rv-open")}
                        data-native-key="report-8-340"
                      >
                        {ui.text("report-8-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-8-342"
                    onClick={(event) => ui.activate("report-8-342", event)}
                  >
                    <div className={ui.className("report-8-343", "n")} data-native-key="report-8-343">
                      {ui.text("report-8-344", "17")}
                    </div>
                    <div className={ui.className("report-8-345", "b")} data-native-key="report-8-345">
                      <b data-native-key="report-8-346">
                        {ui.text("report-8-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-8-348">
                        {ui.text(
                          "report-8-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-8-350", "rv-open")}
                        data-native-key="report-8-350"
                      >
                        {ui.text("report-8-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-8-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-352"
                onClick={(event) => ui.activate("report-8-352", event)}
              >
                {ui.text("report-8-353", "\n    ")}
                <label data-native-key="report-8-354">
                  {ui.text("report-8-355", "Date range")}
                  <select
                    className={ui.className("report-8-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-8-356"
                    value={ui.value("report-8-356", "6")}
                    onChange={(event) => ui.change("report-8-356", event.target.value, event)}
                  >
                    <option data-native-key="report-8-357">{ui.text("report-8-358", "Today")}</option>
                    <option data-native-key="report-8-359">{ui.text("report-8-360", "Yesterday")}</option>
                    <option data-native-key="report-8-361">{ui.text("report-8-362", "Last week")}</option>
                    <option data-native-key="report-8-363">{ui.text("report-8-364", "Last 3 months")}</option>
                    <option data-native-key="report-8-365">{ui.text("report-8-366", "Last 6 months")}</option>
                    <option data-native-key="report-8-367">
                      {ui.text("report-8-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-8-369">{ui.text("report-8-370", "Custom dates…")}</option>
                  </select>
                </label>
                <span
                  className={ui.className("report-8-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-8-371"
                >
                  <label data-native-key="report-8-372">
                    {ui.text("report-8-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-8-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-8-374"
                      value={ui.value("report-8-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-8-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-8-375">
                    {ui.text("report-8-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-8-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-8-377"
                      value={ui.value("report-8-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-8-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-8-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-8-378"
                    onClick={(event) => ui.activate("report-8-378", event)}
                  >
                    {ui.text("report-8-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-8-380", "\n    ")}
                <label data-native-key="report-8-381">
                  {ui.text("report-8-382", "State")}
                  <select
                    className={ui.className("report-8-383", "select")}
                    id={"rptState"}
                    data-native-key="report-8-383"
                    value={ui.value("report-8-383", "all")}
                    onChange={(event) => ui.change("report-8-383", event.target.value, event)}
                  >
                    <option data-native-key="report-8-384">{ui.text("report-8-385", "All states")}</option>
                    <option data-native-key="report-8-386">{ui.text("report-8-387", "Telangana")}</option>
                    <option data-native-key="report-8-388">
                      {ui.text("report-8-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-8-390">{ui.text("report-8-391", "Karnataka")}</option>
                    <option data-native-key="report-8-392">{ui.text("report-8-393", "Odisha")}</option>
                    <option data-native-key="report-8-394">{ui.text("report-8-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-8-396", "\n    ")}
                <label data-native-key="report-8-397">
                  {ui.text("report-8-398", "Sales engineer")}
                  <select
                    className={ui.className("report-8-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-8-399"
                    value={ui.value("report-8-399", "all")}
                    onChange={(event) => ui.change("report-8-399", event.target.value, event)}
                  >
                    <option data-native-key="report-8-400">{ui.text("report-8-401", "All engineers")}</option>
                    <option data-native-key="report-8-402">
                      {ui.text("report-8-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-8-404">
                      {ui.text("report-8-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-8-406">
                      {ui.text("report-8-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-8-408">
                      {ui.text("report-8-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-8-410">
                      {ui.text("report-8-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-8-412">
                      {ui.text("report-8-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-8-414">
                      {ui.text("report-8-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-8-416">
                      {ui.text("report-8-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-8-418">
                      {ui.text("report-8-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-8-420">
                      {ui.text("report-8-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-8-422", "\n    ")}
                <span
                  className={ui.className("report-8-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-8-423"
                >
                  {ui.text("report-8-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-8-425"></span>
                {ui.text("report-8-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-8-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-8-427"
                  onClick={(event) => ui.activate("report-8-427", event)}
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
                    data-native-key="report-8-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-8-429"></path>
                  </svg>
                  {ui.text("report-8-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-8-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-8-431"
                  onClick={(event) => ui.activate("report-8-431", event)}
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
                    data-native-key="report-8-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-8-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-8-434"></path>
                  </svg>
                  {ui.text("report-8-435", " Download PDF")}
                </button>
                <span className={ui.className("report-8-436", "mk")} data-native-key="report-8-436">
                  {ui.text("report-8-437", "1")}
                </span>
                {ui.text("report-8-438", "\n  ")}
              </div>
              {ui.text("report-8-439", "\n  ")}
              <div
                className={ui.className("report-8-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-440"
                onClick={(event) => ui.activate("report-8-440", event)}
              ></div>
              {ui.text("report-8-441", "\n  ")}
              <div
                className={ui.className("report-8-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-442"
                onClick={(event) => ui.activate("report-8-442", event)}
              >
                <div className={ui.className("report-8-443", "rk")} data-native-key="report-8-443">
                  <div className={ui.className("report-8-444", "l")} data-native-key="report-8-444">
                    {ui.text("report-8-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-8-446", "v")} data-native-key="report-8-446">
                    {ui.text("report-8-447", "53")}
                  </div>
                  <div className={ui.className("report-8-448", "s")} data-native-key="report-8-448">
                    <span className={ui.className("report-8-449", "dl")} data-native-key="report-8-449">
                      {ui.text("report-8-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-451", "kpi-sp")}
                    data-native-key="report-8-451"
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
                      data-native-key="report-8-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-8-454", "rk")} data-native-key="report-8-454">
                  <div className={ui.className("report-8-455", "l")} data-native-key="report-8-455">
                    {ui.text("report-8-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-8-457", "v")} data-native-key="report-8-457">
                    {ui.text("report-8-458", "26")}
                  </div>
                  <div className={ui.className("report-8-459", "s")} data-native-key="report-8-459">
                    <span className={ui.className("report-8-460", "dl")} data-native-key="report-8-460">
                      {ui.text("report-8-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-462", "kpi-sp")}
                    data-native-key="report-8-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-8-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-8-465", "rk")} data-native-key="report-8-465">
                  <div className={ui.className("report-8-466", "l")} data-native-key="report-8-466">
                    {ui.text("report-8-467", "Won")}
                  </div>
                  <div className={ui.className("report-8-468", "v")} data-native-key="report-8-468">
                    {ui.text("report-8-469", "11")}
                  </div>
                  <div className={ui.className("report-8-470", "s")} data-native-key="report-8-470">
                    <span className={ui.className("report-8-471", "dl")} data-native-key="report-8-471">
                      {ui.text("report-8-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-473", "kpi-sp")}
                    data-native-key="report-8-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-8-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-8-476", "rk")} data-native-key="report-8-476">
                  <div className={ui.className("report-8-477", "l")} data-native-key="report-8-477">
                    {ui.text("report-8-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-8-479", "v")} data-native-key="report-8-479">
                    {ui.text("report-8-480", "42 %")}
                  </div>
                  <div className={ui.className("report-8-481", "s")} data-native-key="report-8-481">
                    <span className={ui.className("report-8-482", "dl")} data-native-key="report-8-482">
                      {ui.text("report-8-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-484", "kpi-sp")}
                    data-native-key="report-8-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-8-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-8-487", "rk")} data-native-key="report-8-487">
                  <div className={ui.className("report-8-488", "l")} data-native-key="report-8-488">
                    {ui.text("report-8-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-8-490", "v")} data-native-key="report-8-490">
                    {ui.text("report-8-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-8-492", "s")} data-native-key="report-8-492">
                    <span className={ui.className("report-8-493", "dl")} data-native-key="report-8-493">
                      {ui.text("report-8-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-495", "kpi-sp")}
                    data-native-key="report-8-495"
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
                      data-native-key="report-8-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-8-498", "rk")} data-native-key="report-8-498">
                  <div className={ui.className("report-8-499", "l")} data-native-key="report-8-499">
                    {ui.text("report-8-500", "Visits")}
                  </div>
                  <div className={ui.className("report-8-501", "v")} data-native-key="report-8-501">
                    {ui.text("report-8-502", "2,846")}
                  </div>
                  <div className={ui.className("report-8-503", "s")} data-native-key="report-8-503">
                    <span className={ui.className("report-8-504", "dl")} data-native-key="report-8-504">
                      {ui.text("report-8-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-506", "kpi-sp")}
                    data-native-key="report-8-506"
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
                      data-native-key="report-8-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-8-509", "rk")} data-native-key="report-8-509">
                  <div className={ui.className("report-8-510", "l")} data-native-key="report-8-510">
                    {ui.text("report-8-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-8-512", "v")} data-native-key="report-8-512">
                    {ui.text("report-8-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-8-514", "s")} data-native-key="report-8-514">
                    <span className={ui.className("report-8-515", "dl")} data-native-key="report-8-515">
                      {ui.text("report-8-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-8-517", "kpi-sp")}
                    data-native-key="report-8-517"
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
                      data-native-key="report-8-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-8-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-8-520", "\n\n  ")}
              <div
                className={ui.className("report-8-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-521"
                onClick={(event) => ui.activate("report-8-521", event)}
              >
                <h3
                  className={ui.className("report-8-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-8-522"
                  onClick={(event) => ui.fold("report-8-522", event)}
                >
                  {ui.text("report-8-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-8-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-8-524"
                    onClick={(event) => ui.activate("report-8-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-8-525">
                  {ui.text("report-8-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-8-527", "\n  ")}
              <div
                className={ui.className("report-8-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-528"
                onClick={(event) => ui.activate("report-8-528", event)}
              >
                {ui.text("report-8-529", "\n    ")}
                <div
                  className={ui.className("report-8-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-8-530"
                  onClick={(event) => ui.activate("report-8-530", event)}
                >
                  {ui.text("report-8-531", "\n  ")}
                  <div
                    className={ui.className("report-8-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-532"
                    onClick={(event) => ui.fold("report-8-532", event)}
                  >
                    <div data-native-key="report-8-533">
                      <h4 data-native-key="report-8-534" onClick={(event) => ui.fold("report-8-534", event)}>
                        {ui.text("report-8-535", "Leads created and won, by month")}
                        <span className={ui.className("report-8-536", "mk")} data-native-key="report-8-536">
                          {ui.text("report-8-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-538", "sub")} data-native-key="report-8-538">
                        {ui.text(
                          "report-8-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-540", "\n    ")}
                    <div className={ui.className("report-8-541", "rc-tools")} data-native-key="report-8-541">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-542", "on")}
                        data-native-key="report-8-542"
                        onClick={(event) => ui.activate("report-8-542", event)}
                      >
                        {ui.text("report-8-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-544"
                        onClick={(event) => ui.activate("report-8-544", event)}
                      >
                        {ui.text("report-8-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-546"
                        onClick={(event) => ui.activate("report-8-546", event)}
                      >
                        {ui.text("report-8-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-548"
                      onClick={(event) => ui.activate("report-8-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-549", "\n  ")}
                  <div className={ui.className("report-8-550", "rc-plot")} data-native-key="report-8-550">
                    <div className={ui.className("report-8-551", "rc-legend")} data-native-key="report-8-551">
                      <span data-native-key="report-8-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-8-553"
                        ></i>
                        {ui.text("report-8-554", "Leads created")}
                      </span>
                      <span data-native-key="report-8-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-8-556"
                        ></i>
                        {ui.text("report-8-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-558"
                      onClick={(event) => ui.activate("report-8-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-560"
                      >
                        {ui.text("report-8-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-563"
                      >
                        {ui.text("report-8-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-566"
                      >
                        {ui.text("report-8-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-569"
                      >
                        {ui.text("report-8-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-572"
                      >
                        {ui.text("report-8-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-574"
                      >
                        {ui.text("report-8-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-576"
                      >
                        {ui.text("report-8-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-578"
                      >
                        {ui.text("report-8-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-580"
                      >
                        {ui.text("report-8-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-582"
                      >
                        {ui.text("report-8-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-584"
                      >
                        {ui.text("report-8-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-8-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-8-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-8-588"
                      >
                        {ui.text("report-8-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-8-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-8-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-8-592"
                      >
                        {ui.text("report-8-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-8-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-8-594"
                      ></line>
                      <g className={ui.className("report-8-595", "xd")} data-native-key="report-8-595"></g>
                      <rect
                        className={ui.className("report-8-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-8-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-597"
                  >
                    <table data-native-key="report-8-598">
                      <thead data-native-key="report-8-599">
                        <tr
                          data-native-key="report-8-600"
                          onClick={(event) => ui.activate("report-8-600", event)}
                        >
                          <th
                            className={ui.className("report-8-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-8-601"
                            onClick={(event) => ui.activate("report-8-601", event)}
                          >
                            {ui.text("report-8-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-8-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-8-603"
                            onClick={(event) => ui.activate("report-8-603", event)}
                          >
                            {ui.text("report-8-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-8-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-8-605"
                            onClick={(event) => ui.activate("report-8-605", event)}
                          >
                            {ui.text("report-8-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-607">
                        {ui.rows(
                          "report-8-607",
                          <>
                            {ui.visible("report-8-608") && (
                              <tr
                                data-native-key="report-8-608"
                                onClick={(event) => ui.activate("report-8-608", event)}
                              >
                                <td data-native-key="report-8-609">{ui.text("report-8-610", "Jun 26")}</td>
                                <td data-native-key="report-8-611">{ui.text("report-8-612", "4")}</td>
                                <td data-native-key="report-8-613">{ui.text("report-8-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-615") && (
                              <tr
                                data-native-key="report-8-615"
                                onClick={(event) => ui.activate("report-8-615", event)}
                              >
                                <td data-native-key="report-8-616">{ui.text("report-8-617", "Jul 26")}</td>
                                <td data-native-key="report-8-618">{ui.text("report-8-619", "10")}</td>
                                <td data-native-key="report-8-620">{ui.text("report-8-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-622") && (
                              <tr
                                data-native-key="report-8-622"
                                onClick={(event) => ui.activate("report-8-622", event)}
                              >
                                <td data-native-key="report-8-623">{ui.text("report-8-624", "Aug 26")}</td>
                                <td data-native-key="report-8-625">{ui.text("report-8-626", "10")}</td>
                                <td data-native-key="report-8-627">{ui.text("report-8-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-629") && (
                              <tr
                                data-native-key="report-8-629"
                                onClick={(event) => ui.activate("report-8-629", event)}
                              >
                                <td data-native-key="report-8-630">{ui.text("report-8-631", "Sep 26")}</td>
                                <td data-native-key="report-8-632">{ui.text("report-8-633", "10")}</td>
                                <td data-native-key="report-8-634">{ui.text("report-8-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-636") && (
                              <tr
                                data-native-key="report-8-636"
                                onClick={(event) => ui.activate("report-8-636", event)}
                              >
                                <td data-native-key="report-8-637">{ui.text("report-8-638", "Oct 26")}</td>
                                <td data-native-key="report-8-639">{ui.text("report-8-640", "11")}</td>
                                <td data-native-key="report-8-641">{ui.text("report-8-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-643") && (
                              <tr
                                data-native-key="report-8-643"
                                onClick={(event) => ui.activate("report-8-643", event)}
                              >
                                <td data-native-key="report-8-644">{ui.text("report-8-645", "Nov 26")}</td>
                                <td data-native-key="report-8-646">{ui.text("report-8-647", "8")}</td>
                                <td data-native-key="report-8-648">{ui.text("report-8-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-650", "\n    ")}
                <div
                  className={ui.className("report-8-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-8-651"
                  onClick={(event) => ui.activate("report-8-651", event)}
                >
                  {ui.text("report-8-652", "\n  ")}
                  <div
                    className={ui.className("report-8-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-653"
                    onClick={(event) => ui.fold("report-8-653", event)}
                  >
                    <div data-native-key="report-8-654">
                      <h4 data-native-key="report-8-655" onClick={(event) => ui.fold("report-8-655", event)}>
                        {ui.text("report-8-656", "Pipeline funnel")}
                        <span className={ui.className("report-8-657", "mk")} data-native-key="report-8-657">
                          {ui.text("report-8-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-659", "sub")} data-native-key="report-8-659">
                        {ui.text(
                          "report-8-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-661", "\n    ")}
                    <div className={ui.className("report-8-662", "rc-tools")} data-native-key="report-8-662">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-663", "on")}
                        data-native-key="report-8-663"
                        onClick={(event) => ui.activate("report-8-663", event)}
                      >
                        {ui.text("report-8-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-665"
                        onClick={(event) => ui.activate("report-8-665", event)}
                      >
                        {ui.text("report-8-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-667"
                        onClick={(event) => ui.activate("report-8-667", event)}
                      >
                        {ui.text("report-8-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-669"
                      onClick={(event) => ui.activate("report-8-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-670", "\n  ")}
                  <div className={ui.className("report-8-671", "rc-plot")} data-native-key="report-8-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-672"
                      onClick={(event) => ui.activate("report-8-672", event)}
                    >
                      <g
                        className={ui.className("report-8-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-8-673"
                        onClick={(event) => ui.activate("report-8-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-675"
                        >
                          {ui.text("report-8-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-8-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-678"
                        >
                          {ui.text("report-8-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-8-680"
                        onClick={(event) => ui.activate("report-8-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-682"
                        >
                          {ui.text("report-8-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-8-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-685"
                        >
                          {ui.text("report-8-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-687"
                        >
                          {ui.text("report-8-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-8-689"
                        onClick={(event) => ui.activate("report-8-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-691"
                        >
                          {ui.text("report-8-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-8-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-694"
                        >
                          {ui.text("report-8-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-696"
                        >
                          {ui.text("report-8-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-8-698"
                        onClick={(event) => ui.activate("report-8-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-700"
                        >
                          {ui.text("report-8-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-8-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-703"
                        >
                          {ui.text("report-8-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-705"
                        >
                          {ui.text("report-8-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-8-707"
                        onClick={(event) => ui.activate("report-8-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-709"
                        >
                          {ui.text("report-8-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-8-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-712"
                        >
                          {ui.text("report-8-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-714"
                        >
                          {ui.text("report-8-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-716"
                        onClick={(event) => ui.activate("report-8-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-718"
                        >
                          {ui.text("report-8-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-721"
                        >
                          {ui.text("report-8-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-723"
                        >
                          {ui.text("report-8-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-725"
                  >
                    <table data-native-key="report-8-726">
                      <thead data-native-key="report-8-727">
                        <tr
                          data-native-key="report-8-728"
                          onClick={(event) => ui.activate("report-8-728", event)}
                        >
                          <th
                            className={ui.className("report-8-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-8-729"
                            onClick={(event) => ui.activate("report-8-729", event)}
                          >
                            {ui.text("report-8-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-8-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-8-731"
                            onClick={(event) => ui.activate("report-8-731", event)}
                          >
                            {ui.text("report-8-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-733">
                        {ui.rows(
                          "report-8-733",
                          <>
                            {ui.visible("report-8-734") && (
                              <tr
                                data-native-key="report-8-734"
                                onClick={(event) => ui.activate("report-8-734", event)}
                              >
                                <td data-native-key="report-8-735">{ui.text("report-8-736", "New")}</td>
                                <td data-native-key="report-8-737">{ui.text("report-8-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-739") && (
                              <tr
                                data-native-key="report-8-739"
                                onClick={(event) => ui.activate("report-8-739", event)}
                              >
                                <td data-native-key="report-8-740">{ui.text("report-8-741", "Contacted")}</td>
                                <td data-native-key="report-8-742">{ui.text("report-8-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-744") && (
                              <tr
                                data-native-key="report-8-744"
                                onClick={(event) => ui.activate("report-8-744", event)}
                              >
                                <td data-native-key="report-8-745">{ui.text("report-8-746", "Qualified")}</td>
                                <td data-native-key="report-8-747">{ui.text("report-8-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-749") && (
                              <tr
                                data-native-key="report-8-749"
                                onClick={(event) => ui.activate("report-8-749", event)}
                              >
                                <td data-native-key="report-8-750">
                                  {ui.text("report-8-751", "Site survey")}
                                </td>
                                <td data-native-key="report-8-752">{ui.text("report-8-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-754") && (
                              <tr
                                data-native-key="report-8-754"
                                onClick={(event) => ui.activate("report-8-754", event)}
                              >
                                <td data-native-key="report-8-755">
                                  {ui.text("report-8-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-8-757">{ui.text("report-8-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-759") && (
                              <tr
                                data-native-key="report-8-759"
                                onClick={(event) => ui.activate("report-8-759", event)}
                              >
                                <td data-native-key="report-8-760">{ui.text("report-8-761", "Won")}</td>
                                <td data-native-key="report-8-762">{ui.text("report-8-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-764", "\n  ")}
              </div>
              {ui.text("report-8-765", "\n\n  ")}
              <div
                className={ui.className("report-8-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-766"
                onClick={(event) => ui.activate("report-8-766", event)}
              >
                <h3
                  className={ui.className("report-8-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-8-767"
                  onClick={(event) => ui.fold("report-8-767", event)}
                >
                  {ui.text("report-8-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-8-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-8-769"
                    onClick={(event) => ui.activate("report-8-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-8-770">
                  {ui.text("report-8-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-8-772", "\n  ")}
              <div
                className={ui.className("report-8-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-773"
                onClick={(event) => ui.activate("report-8-773", event)}
              >
                {ui.text("report-8-774", "\n    ")}
                <div
                  className={ui.className("report-8-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-8-775"
                  onClick={(event) => ui.activate("report-8-775", event)}
                >
                  {ui.text("report-8-776", "\n  ")}
                  <div
                    className={ui.className("report-8-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-777"
                    onClick={(event) => ui.fold("report-8-777", event)}
                  >
                    <div data-native-key="report-8-778">
                      <h4 data-native-key="report-8-779" onClick={(event) => ui.fold("report-8-779", event)}>
                        {ui.text("report-8-780", "Leads by current fuel")}
                        <span className={ui.className("report-8-781", "mk")} data-native-key="report-8-781">
                          {ui.text("report-8-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-783", "sub")} data-native-key="report-8-783">
                        {ui.text("report-8-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-8-785", "\n    ")}
                    <div className={ui.className("report-8-786", "rc-tools")} data-native-key="report-8-786">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-787", "on")}
                        data-native-key="report-8-787"
                        onClick={(event) => ui.activate("report-8-787", event)}
                      >
                        {ui.text("report-8-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-789"
                        onClick={(event) => ui.activate("report-8-789", event)}
                      >
                        {ui.text("report-8-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-791"
                        onClick={(event) => ui.activate("report-8-791", event)}
                      >
                        {ui.text("report-8-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-793"
                      onClick={(event) => ui.activate("report-8-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-794", "\n  ")}
                  <div className={ui.className("report-8-795", "rc-plot")} data-native-key="report-8-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-796"
                      onClick={(event) => ui.activate("report-8-796", event)}
                    >
                      <g
                        className={ui.className("report-8-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-797"
                        onClick={(event) => ui.activate("report-8-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-799"
                        >
                          {ui.text("report-8-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-802"
                        >
                          {ui.text("report-8-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-804"
                        onClick={(event) => ui.activate("report-8-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-806"
                        >
                          {ui.text("report-8-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-809"
                        >
                          {ui.text("report-8-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-811"
                        onClick={(event) => ui.activate("report-8-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-813"
                        >
                          {ui.text("report-8-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-816"
                        >
                          {ui.text("report-8-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-818"
                        onClick={(event) => ui.activate("report-8-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-820"
                        >
                          {ui.text("report-8-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-823"
                        >
                          {ui.text("report-8-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-825"
                        onClick={(event) => ui.activate("report-8-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-827"
                        >
                          {ui.text("report-8-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-830"
                        >
                          {ui.text("report-8-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-832"
                        onClick={(event) => ui.activate("report-8-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-834"
                        >
                          {ui.text("report-8-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-837"
                        >
                          {ui.text("report-8-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-839"
                        onClick={(event) => ui.activate("report-8-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-841"
                        >
                          {ui.text("report-8-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-844"
                        >
                          {ui.text("report-8-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-846"
                  >
                    <table data-native-key="report-8-847">
                      <thead data-native-key="report-8-848">
                        <tr
                          data-native-key="report-8-849"
                          onClick={(event) => ui.activate("report-8-849", event)}
                        >
                          <th
                            className={ui.className("report-8-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-8-850"
                            onClick={(event) => ui.activate("report-8-850", event)}
                          >
                            {ui.text("report-8-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-8-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-8-852"
                            onClick={(event) => ui.activate("report-8-852", event)}
                          >
                            {ui.text("report-8-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-854">
                        {ui.rows(
                          "report-8-854",
                          <>
                            {ui.visible("report-8-855") && (
                              <tr
                                data-native-key="report-8-855"
                                onClick={(event) => ui.activate("report-8-855", event)}
                              >
                                <td data-native-key="report-8-856">
                                  {ui.text("report-8-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-8-858">{ui.text("report-8-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-860") && (
                              <tr
                                data-native-key="report-8-860"
                                onClick={(event) => ui.activate("report-8-860", event)}
                              >
                                <td data-native-key="report-8-861">{ui.text("report-8-862", "LDO")}</td>
                                <td data-native-key="report-8-863">{ui.text("report-8-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-865") && (
                              <tr
                                data-native-key="report-8-865"
                                onClick={(event) => ui.activate("report-8-865", event)}
                              >
                                <td data-native-key="report-8-866">
                                  {ui.text("report-8-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-8-868">{ui.text("report-8-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-870") && (
                              <tr
                                data-native-key="report-8-870"
                                onClick={(event) => ui.activate("report-8-870", event)}
                              >
                                <td data-native-key="report-8-871">
                                  {ui.text("report-8-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-8-873">{ui.text("report-8-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-875") && (
                              <tr
                                data-native-key="report-8-875"
                                onClick={(event) => ui.activate("report-8-875", event)}
                              >
                                <td data-native-key="report-8-876">
                                  {ui.text("report-8-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-8-878">{ui.text("report-8-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-880") && (
                              <tr
                                data-native-key="report-8-880"
                                onClick={(event) => ui.activate("report-8-880", event)}
                              >
                                <td data-native-key="report-8-881">{ui.text("report-8-882", "Coal")}</td>
                                <td data-native-key="report-8-883">{ui.text("report-8-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-885") && (
                              <tr
                                data-native-key="report-8-885"
                                onClick={(event) => ui.activate("report-8-885", event)}
                              >
                                <td data-native-key="report-8-886">
                                  {ui.text("report-8-887", "To confirm")}
                                </td>
                                <td data-native-key="report-8-888">{ui.text("report-8-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-890", "\n    ")}
                <div
                  className={ui.className("report-8-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-8-891"
                  onClick={(event) => ui.activate("report-8-891", event)}
                >
                  {ui.text("report-8-892", "\n  ")}
                  <div
                    className={ui.className("report-8-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-893"
                    onClick={(event) => ui.fold("report-8-893", event)}
                  >
                    <div data-native-key="report-8-894">
                      <h4 data-native-key="report-8-895" onClick={(event) => ui.fold("report-8-895", event)}>
                        {ui.text("report-8-896", "Leads by plant type")}
                        <span className={ui.className("report-8-897", "mk")} data-native-key="report-8-897">
                          {ui.text("report-8-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-899", "sub")} data-native-key="report-8-899">
                        {ui.text("report-8-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-8-901", "\n    ")}
                    <div className={ui.className("report-8-902", "rc-tools")} data-native-key="report-8-902">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-903", "on")}
                        data-native-key="report-8-903"
                        onClick={(event) => ui.activate("report-8-903", event)}
                      >
                        {ui.text("report-8-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-905"
                        onClick={(event) => ui.activate("report-8-905", event)}
                      >
                        {ui.text("report-8-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-907"
                        onClick={(event) => ui.activate("report-8-907", event)}
                      >
                        {ui.text("report-8-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-909"
                      onClick={(event) => ui.activate("report-8-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-910", "\n  ")}
                  <div className={ui.className("report-8-911", "rc-plot")} data-native-key="report-8-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-912"
                      onClick={(event) => ui.activate("report-8-912", event)}
                    >
                      <g
                        className={ui.className("report-8-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-913"
                        onClick={(event) => ui.activate("report-8-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-915"
                        >
                          {ui.text("report-8-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-918"
                        >
                          {ui.text("report-8-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-920"
                        onClick={(event) => ui.activate("report-8-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-922"
                        >
                          {ui.text("report-8-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-925"
                        >
                          {ui.text("report-8-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-927"
                        onClick={(event) => ui.activate("report-8-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-929"
                        >
                          {ui.text("report-8-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-932"
                        >
                          {ui.text("report-8-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-934"
                        onClick={(event) => ui.activate("report-8-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-936"
                        >
                          {ui.text("report-8-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-939"
                        >
                          {ui.text("report-8-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-941"
                        onClick={(event) => ui.activate("report-8-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-943"
                        >
                          {ui.text("report-8-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-946"
                        >
                          {ui.text("report-8-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-948"
                        onClick={(event) => ui.activate("report-8-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-950"
                        >
                          {ui.text("report-8-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-953"
                        >
                          {ui.text("report-8-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-955"
                        onClick={(event) => ui.activate("report-8-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-957"
                        >
                          {ui.text("report-8-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-960"
                        >
                          {ui.text("report-8-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-962"
                        onClick={(event) => ui.activate("report-8-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-964"
                        >
                          {ui.text("report-8-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-967"
                        >
                          {ui.text("report-8-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-969"
                        onClick={(event) => ui.activate("report-8-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-971"
                        >
                          {ui.text("report-8-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-974"
                        >
                          {ui.text("report-8-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-976"
                  >
                    <table data-native-key="report-8-977">
                      <thead data-native-key="report-8-978">
                        <tr
                          data-native-key="report-8-979"
                          onClick={(event) => ui.activate("report-8-979", event)}
                        >
                          <th
                            className={ui.className("report-8-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-8-980"
                            onClick={(event) => ui.activate("report-8-980", event)}
                          >
                            {ui.text("report-8-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-8-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-8-982"
                            onClick={(event) => ui.activate("report-8-982", event)}
                          >
                            {ui.text("report-8-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-984">
                        {ui.rows(
                          "report-8-984",
                          <>
                            {ui.visible("report-8-985") && (
                              <tr
                                data-native-key="report-8-985"
                                onClick={(event) => ui.activate("report-8-985", event)}
                              >
                                <td data-native-key="report-8-986">
                                  {ui.text("report-8-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-8-988">{ui.text("report-8-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-990") && (
                              <tr
                                data-native-key="report-8-990"
                                onClick={(event) => ui.activate("report-8-990", event)}
                              >
                                <td data-native-key="report-8-991">
                                  {ui.text("report-8-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-8-993">{ui.text("report-8-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-995") && (
                              <tr
                                data-native-key="report-8-995"
                                onClick={(event) => ui.activate("report-8-995", event)}
                              >
                                <td data-native-key="report-8-996">
                                  {ui.text("report-8-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-8-998">{ui.text("report-8-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1000") && (
                              <tr
                                data-native-key="report-8-1000"
                                onClick={(event) => ui.activate("report-8-1000", event)}
                              >
                                <td data-native-key="report-8-1001">
                                  {ui.text("report-8-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-8-1003">{ui.text("report-8-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1005") && (
                              <tr
                                data-native-key="report-8-1005"
                                onClick={(event) => ui.activate("report-8-1005", event)}
                              >
                                <td data-native-key="report-8-1006">
                                  {ui.text("report-8-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-8-1008">{ui.text("report-8-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1010") && (
                              <tr
                                data-native-key="report-8-1010"
                                onClick={(event) => ui.activate("report-8-1010", event)}
                              >
                                <td data-native-key="report-8-1011">
                                  {ui.text("report-8-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-8-1013">{ui.text("report-8-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1015") && (
                              <tr
                                data-native-key="report-8-1015"
                                onClick={(event) => ui.activate("report-8-1015", event)}
                              >
                                <td data-native-key="report-8-1016">
                                  {ui.text("report-8-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-8-1018">{ui.text("report-8-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1020") && (
                              <tr
                                data-native-key="report-8-1020"
                                onClick={(event) => ui.activate("report-8-1020", event)}
                              >
                                <td data-native-key="report-8-1021">
                                  {ui.text("report-8-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-8-1023">{ui.text("report-8-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1025") && (
                              <tr
                                data-native-key="report-8-1025"
                                onClick={(event) => ui.activate("report-8-1025", event)}
                              >
                                <td data-native-key="report-8-1026">
                                  {ui.text("report-8-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-8-1028">{ui.text("report-8-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1030", "\n  ")}
              </div>
              {ui.text("report-8-1031", "\n  ")}
              <div
                className={ui.className("report-8-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-1032"
                onClick={(event) => ui.activate("report-8-1032", event)}
              >
                {ui.text("report-8-1033", "\n    ")}
                <div
                  className={ui.className("report-8-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-8-1034"
                  onClick={(event) => ui.activate("report-8-1034", event)}
                >
                  {ui.text("report-8-1035", "\n  ")}
                  <div
                    className={ui.className("report-8-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1036"
                    onClick={(event) => ui.fold("report-8-1036", event)}
                  >
                    <div data-native-key="report-8-1037">
                      <h4
                        data-native-key="report-8-1038"
                        onClick={(event) => ui.fold("report-8-1038", event)}
                      >
                        {ui.text("report-8-1039", "Leads by source")}
                        <span className={ui.className("report-8-1040", "mk")} data-native-key="report-8-1040">
                          {ui.text("report-8-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1042", "sub")} data-native-key="report-8-1042">
                        {ui.text("report-8-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-8-1044", "\n    ")}
                    <div
                      className={ui.className("report-8-1045", "rc-tools")}
                      data-native-key="report-8-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1046", "on")}
                        data-native-key="report-8-1046"
                        onClick={(event) => ui.activate("report-8-1046", event)}
                      >
                        {ui.text("report-8-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1048"
                        onClick={(event) => ui.activate("report-8-1048", event)}
                      >
                        {ui.text("report-8-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1050"
                        onClick={(event) => ui.activate("report-8-1050", event)}
                      >
                        {ui.text("report-8-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1052"
                      onClick={(event) => ui.activate("report-8-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1053", "\n  ")}
                  <div className={ui.className("report-8-1054", "rc-plot")} data-native-key="report-8-1054">
                    <div
                      className={ui.className("report-8-1055", "rc-legend")}
                      data-native-key="report-8-1055"
                    >
                      <span data-native-key="report-8-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-8-1057"></i>
                        {ui.text("report-8-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-8-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-8-1060"></i>
                        {ui.text("report-8-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-8-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-8-1063"></i>
                        {ui.text("report-8-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-8-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-8-1066"></i>
                        {ui.text("report-8-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-8-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-8-1069"></i>
                        {ui.text("report-8-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1071"
                      onClick={(event) => ui.activate("report-8-1071", event)}
                    >
                      <g
                        className={ui.className("report-8-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-8-1072"
                        onClick={(event) => ui.activate("report-8-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-8-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-1074"
                        >
                          {ui.text("report-8-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-8-1076"
                        onClick={(event) => ui.activate("report-8-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-8-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-1078"
                        >
                          {ui.text("report-8-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-8-1080"
                        onClick={(event) => ui.activate("report-8-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-8-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-1082"
                        >
                          {ui.text("report-8-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-8-1084"
                        onClick={(event) => ui.activate("report-8-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-8-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-1086"
                        >
                          {ui.text("report-8-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-8-1088"
                        onClick={(event) => ui.activate("report-8-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-8-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-1090"
                        >
                          {ui.text("report-8-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-8-1092"
                      >
                        {ui.text("report-8-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1094"
                      >
                        {ui.text("report-8-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-1096"
                  >
                    <table data-native-key="report-8-1097">
                      <thead data-native-key="report-8-1098">
                        <tr
                          data-native-key="report-8-1099"
                          onClick={(event) => ui.activate("report-8-1099", event)}
                        >
                          <th
                            className={ui.className("report-8-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-8-1100"
                            onClick={(event) => ui.activate("report-8-1100", event)}
                          >
                            {ui.text("report-8-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-8-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-8-1102"
                            onClick={(event) => ui.activate("report-8-1102", event)}
                          >
                            {ui.text("report-8-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-8-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-8-1104"
                            onClick={(event) => ui.activate("report-8-1104", event)}
                          >
                            {ui.text("report-8-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-1106">
                        {ui.rows(
                          "report-8-1106",
                          <>
                            {ui.visible("report-8-1107") && (
                              <tr
                                data-native-key="report-8-1107"
                                onClick={(event) => ui.activate("report-8-1107", event)}
                              >
                                <td data-native-key="report-8-1108">
                                  {ui.text("report-8-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-8-1110">{ui.text("report-8-1111", "12")}</td>
                                <td data-native-key="report-8-1112">{ui.text("report-8-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1114") && (
                              <tr
                                data-native-key="report-8-1114"
                                onClick={(event) => ui.activate("report-8-1114", event)}
                              >
                                <td data-native-key="report-8-1115">
                                  {ui.text("report-8-1116", "Referral")}
                                </td>
                                <td data-native-key="report-8-1117">{ui.text("report-8-1118", "19")}</td>
                                <td data-native-key="report-8-1119">{ui.text("report-8-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1121") && (
                              <tr
                                data-native-key="report-8-1121"
                                onClick={(event) => ui.activate("report-8-1121", event)}
                              >
                                <td data-native-key="report-8-1122">
                                  {ui.text("report-8-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-8-1124">{ui.text("report-8-1125", "13")}</td>
                                <td data-native-key="report-8-1126">{ui.text("report-8-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1128") && (
                              <tr
                                data-native-key="report-8-1128"
                                onClick={(event) => ui.activate("report-8-1128", event)}
                              >
                                <td data-native-key="report-8-1129">
                                  {ui.text("report-8-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-8-1131">{ui.text("report-8-1132", "6")}</td>
                                <td data-native-key="report-8-1133">{ui.text("report-8-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1135") && (
                              <tr
                                data-native-key="report-8-1135"
                                onClick={(event) => ui.activate("report-8-1135", event)}
                              >
                                <td data-native-key="report-8-1136">{ui.text("report-8-1137", "Other")}</td>
                                <td data-native-key="report-8-1138">{ui.text("report-8-1139", "3")}</td>
                                <td data-native-key="report-8-1140">{ui.text("report-8-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1142", "\n  ")}
              </div>
              {ui.text("report-8-1143", "\n\n  ")}
              <div
                className={ui.className("report-8-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-1144"
                onClick={(event) => ui.activate("report-8-1144", event)}
              >
                <h3
                  className={ui.className("report-8-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-8-1145"
                  onClick={(event) => ui.fold("report-8-1145", event)}
                >
                  {ui.text("report-8-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-8-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-8-1147"
                    onClick={(event) => ui.activate("report-8-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-8-1148">
                  {ui.text("report-8-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-8-1150", "\n  ")}
              <div
                className={ui.className("report-8-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-1151"
                onClick={(event) => ui.activate("report-8-1151", event)}
              >
                {ui.text("report-8-1152", "\n    ")}
                <div
                  className={ui.className("report-8-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-8-1153"
                  onClick={(event) => ui.activate("report-8-1153", event)}
                >
                  {ui.text("report-8-1154", "\n  ")}
                  <div
                    className={ui.className("report-8-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1155"
                    onClick={(event) => ui.fold("report-8-1155", event)}
                  >
                    <div data-native-key="report-8-1156">
                      <h4
                        data-native-key="report-8-1157"
                        onClick={(event) => ui.fold("report-8-1157", event)}
                      >
                        {ui.text("report-8-1158", "Customer saving by stage")}
                        <span className={ui.className("report-8-1159", "mk")} data-native-key="report-8-1159">
                          {ui.text("report-8-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1161", "sub")} data-native-key="report-8-1161">
                        {ui.text(
                          "report-8-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-1163", "\n    ")}
                    <div
                      className={ui.className("report-8-1164", "rc-tools")}
                      data-native-key="report-8-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1165", "on")}
                        data-native-key="report-8-1165"
                        onClick={(event) => ui.activate("report-8-1165", event)}
                      >
                        {ui.text("report-8-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1167"
                        onClick={(event) => ui.activate("report-8-1167", event)}
                      >
                        {ui.text("report-8-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1169"
                        onClick={(event) => ui.activate("report-8-1169", event)}
                      >
                        {ui.text("report-8-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1171"
                      onClick={(event) => ui.activate("report-8-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1172", "\n  ")}
                  <div className={ui.className("report-8-1173", "rc-plot")} data-native-key="report-8-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1174"
                      onClick={(event) => ui.activate("report-8-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1176"
                      >
                        {ui.text("report-8-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1179"
                      >
                        {ui.text("report-8-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1182"
                      >
                        {ui.text("report-8-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1185"
                      >
                        {ui.text("report-8-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1188"
                      >
                        {ui.text("report-8-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-8-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-8-1190"
                        onClick={(event) => ui.activate("report-8-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-8-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1193"
                      >
                        {ui.text("report-8-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-8-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-8-1195"
                        onClick={(event) => ui.activate("report-8-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-8-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1198"
                      >
                        {ui.text("report-8-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-8-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-8-1200"
                        onClick={(event) => ui.activate("report-8-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-8-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1203"
                      >
                        {ui.text("report-8-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-8-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-8-1205"
                        onClick={(event) => ui.activate("report-8-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-8-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1208"
                      >
                        {ui.text("report-8-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-8-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-8-1210"
                        onClick={(event) => ui.activate("report-8-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-8-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-8-1213"
                      >
                        {ui.text("report-8-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1215"
                      >
                        {ui.text("report-8-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-8-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-1217"
                        onClick={(event) => ui.activate("report-8-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-8-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-8-1220"
                      >
                        {ui.text("report-8-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1222"
                      >
                        {ui.text("report-8-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-1224"
                  >
                    <table data-native-key="report-8-1225">
                      <thead data-native-key="report-8-1226">
                        <tr
                          data-native-key="report-8-1227"
                          onClick={(event) => ui.activate("report-8-1227", event)}
                        >
                          <th
                            className={ui.className("report-8-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-8-1228"
                            onClick={(event) => ui.activate("report-8-1228", event)}
                          >
                            {ui.text("report-8-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-8-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-8-1230"
                            onClick={(event) => ui.activate("report-8-1230", event)}
                          >
                            {ui.text("report-8-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-1232">
                        {ui.rows(
                          "report-8-1232",
                          <>
                            {ui.visible("report-8-1233") && (
                              <tr
                                data-native-key="report-8-1233"
                                onClick={(event) => ui.activate("report-8-1233", event)}
                              >
                                <td data-native-key="report-8-1234">{ui.text("report-8-1235", "New")}</td>
                                <td data-native-key="report-8-1236">
                                  {ui.text("report-8-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1238") && (
                              <tr
                                data-native-key="report-8-1238"
                                onClick={(event) => ui.activate("report-8-1238", event)}
                              >
                                <td data-native-key="report-8-1239">
                                  {ui.text("report-8-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-8-1241">
                                  {ui.text("report-8-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1243") && (
                              <tr
                                data-native-key="report-8-1243"
                                onClick={(event) => ui.activate("report-8-1243", event)}
                              >
                                <td data-native-key="report-8-1244">
                                  {ui.text("report-8-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-8-1246">
                                  {ui.text("report-8-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1248") && (
                              <tr
                                data-native-key="report-8-1248"
                                onClick={(event) => ui.activate("report-8-1248", event)}
                              >
                                <td data-native-key="report-8-1249">
                                  {ui.text("report-8-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-8-1251">
                                  {ui.text("report-8-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1253") && (
                              <tr
                                data-native-key="report-8-1253"
                                onClick={(event) => ui.activate("report-8-1253", event)}
                              >
                                <td data-native-key="report-8-1254">
                                  {ui.text("report-8-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-8-1256">
                                  {ui.text("report-8-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1258") && (
                              <tr
                                data-native-key="report-8-1258"
                                onClick={(event) => ui.activate("report-8-1258", event)}
                              >
                                <td data-native-key="report-8-1259">{ui.text("report-8-1260", "Won")}</td>
                                <td data-native-key="report-8-1261">
                                  {ui.text("report-8-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1263", "\n    ")}
                <div
                  className={ui.className("report-8-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-8-1264"
                  onClick={(event) => ui.activate("report-8-1264", event)}
                >
                  {ui.text("report-8-1265", "\n  ")}
                  <div
                    className={ui.className("report-8-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1266"
                    onClick={(event) => ui.fold("report-8-1266", event)}
                  >
                    <div data-native-key="report-8-1267">
                      <h4
                        data-native-key="report-8-1268"
                        onClick={(event) => ui.fold("report-8-1268", event)}
                      >
                        {ui.text("report-8-1269", "LPG volume committed by won leads")}
                        <span className={ui.className("report-8-1270", "mk")} data-native-key="report-8-1270">
                          {ui.text("report-8-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1272", "sub")} data-native-key="report-8-1272">
                        {ui.text(
                          "report-8-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-1274", "\n    ")}
                    <div
                      className={ui.className("report-8-1275", "rc-tools")}
                      data-native-key="report-8-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1276", "on")}
                        data-native-key="report-8-1276"
                        onClick={(event) => ui.activate("report-8-1276", event)}
                      >
                        {ui.text("report-8-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1278"
                        onClick={(event) => ui.activate("report-8-1278", event)}
                      >
                        {ui.text("report-8-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1280"
                        onClick={(event) => ui.activate("report-8-1280", event)}
                      >
                        {ui.text("report-8-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1282"
                      onClick={(event) => ui.activate("report-8-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1283", "\n  ")}
                  <div className={ui.className("report-8-1284", "rc-plot")} data-native-key="report-8-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1285"
                      onClick={(event) => ui.activate("report-8-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1287"
                      >
                        {ui.text("report-8-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1290"
                      >
                        {ui.text("report-8-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1293"
                      >
                        {ui.text("report-8-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1296"
                      >
                        {ui.text("report-8-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1299"
                      >
                        {ui.text("report-8-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1301"
                      >
                        {ui.text("report-8-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1303"
                      >
                        {ui.text("report-8-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1305"
                      >
                        {ui.text("report-8-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1307"
                      >
                        {ui.text("report-8-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1309"
                      >
                        {ui.text("report-8-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1311"
                      >
                        {ui.text("report-8-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-8-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-8-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-8-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-8-1316"
                      >
                        {ui.text("report-8-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-8-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-8-1318"
                      ></line>
                      <g className={ui.className("report-8-1319", "xd")} data-native-key="report-8-1319"></g>
                      <rect
                        className={ui.className("report-8-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-8-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-1321"
                  >
                    <table data-native-key="report-8-1322">
                      <thead data-native-key="report-8-1323">
                        <tr
                          data-native-key="report-8-1324"
                          onClick={(event) => ui.activate("report-8-1324", event)}
                        >
                          <th
                            className={ui.className("report-8-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-8-1325"
                            onClick={(event) => ui.activate("report-8-1325", event)}
                          >
                            {ui.text("report-8-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-8-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-8-1327"
                            onClick={(event) => ui.activate("report-8-1327", event)}
                          >
                            {ui.text("report-8-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-1329">
                        {ui.rows(
                          "report-8-1329",
                          <>
                            {ui.visible("report-8-1330") && (
                              <tr
                                data-native-key="report-8-1330"
                                onClick={(event) => ui.activate("report-8-1330", event)}
                              >
                                <td data-native-key="report-8-1331">{ui.text("report-8-1332", "Jun 26")}</td>
                                <td data-native-key="report-8-1333">{ui.text("report-8-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1335") && (
                              <tr
                                data-native-key="report-8-1335"
                                onClick={(event) => ui.activate("report-8-1335", event)}
                              >
                                <td data-native-key="report-8-1336">{ui.text("report-8-1337", "Jul 26")}</td>
                                <td data-native-key="report-8-1338">{ui.text("report-8-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1340") && (
                              <tr
                                data-native-key="report-8-1340"
                                onClick={(event) => ui.activate("report-8-1340", event)}
                              >
                                <td data-native-key="report-8-1341">{ui.text("report-8-1342", "Aug 26")}</td>
                                <td data-native-key="report-8-1343">{ui.text("report-8-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1345") && (
                              <tr
                                data-native-key="report-8-1345"
                                onClick={(event) => ui.activate("report-8-1345", event)}
                              >
                                <td data-native-key="report-8-1346">{ui.text("report-8-1347", "Sep 26")}</td>
                                <td data-native-key="report-8-1348">{ui.text("report-8-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1350") && (
                              <tr
                                data-native-key="report-8-1350"
                                onClick={(event) => ui.activate("report-8-1350", event)}
                              >
                                <td data-native-key="report-8-1351">{ui.text("report-8-1352", "Oct 26")}</td>
                                <td data-native-key="report-8-1353">{ui.text("report-8-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1355") && (
                              <tr
                                data-native-key="report-8-1355"
                                onClick={(event) => ui.activate("report-8-1355", event)}
                              >
                                <td data-native-key="report-8-1356">{ui.text("report-8-1357", "Nov 26")}</td>
                                <td data-native-key="report-8-1358">{ui.text("report-8-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-8-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-1361"
                onClick={(event) => ui.activate("report-8-1361", event)}
              >
                <div
                  className={ui.className("report-8-1362", "rc-h")}
                  data-native-key="report-8-1362"
                  onClick={(event) => ui.fold("report-8-1362", event)}
                >
                  <div data-native-key="report-8-1363">
                    <h4 data-native-key="report-8-1364" onClick={(event) => ui.fold("report-8-1364", event)}>
                      {ui.text("report-8-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-8-1366", "mk")} data-native-key="report-8-1366">
                        {ui.text("report-8-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-8-1368", "sub")} data-native-key="report-8-1368">
                      {ui.text(
                        "report-8-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div className={ui.className("report-8-1370", "rc-tools")} data-native-key="report-8-1370">
                    <button
                      type={"button"}
                      className={ui.className("report-8-1371", "v7pbgo")}
                      data-native-key="report-8-1371"
                      onClick={(event) => ui.activate("report-8-1371", event)}
                    >
                      {ui.text("report-8-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-8-1373", "tablewrap")} data-native-key="report-8-1373">
                  <table className={ui.className("report-8-1374", "v7pbt")} data-native-key="report-8-1374">
                    <thead data-native-key="report-8-1375">
                      <tr
                        data-native-key="report-8-1376"
                        onClick={(event) => ui.activate("report-8-1376", event)}
                      >
                        <th
                          className={ui.className("report-8-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-8-1377"
                          onClick={(event) => ui.activate("report-8-1377", event)}
                        >
                          {ui.text("report-8-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-8-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-8-1379"
                          onClick={(event) => ui.activate("report-8-1379", event)}
                        >
                          {ui.text("report-8-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-8-1381"
                          onClick={(event) => ui.activate("report-8-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-8-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-8-1382"
                          onClick={(event) => ui.activate("report-8-1382", event)}
                        >
                          {ui.text("report-8-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-8-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-8-1384"
                          onClick={(event) => ui.activate("report-8-1384", event)}
                        >
                          {ui.text("report-8-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-8-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-8-1386"
                          onClick={(event) => ui.activate("report-8-1386", event)}
                        >
                          {ui.text("report-8-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-8-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-8-1388"
                          onClick={(event) => ui.activate("report-8-1388", event)}
                        >
                          {ui.text("report-8-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-8-1390">
                      {ui.rows(
                        "report-8-1390",
                        <>
                          {ui.visible("report-8-1391") && (
                            <tr
                              data-native-key="report-8-1391"
                              onClick={(event) => ui.activate("report-8-1391", event)}
                            >
                              <td
                                className={ui.className("report-8-1392", "nowrap")}
                                data-native-key="report-8-1392"
                              >
                                <b data-native-key="report-8-1393">{ui.text("report-8-1394", "Jul-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-8-1395", "r mono")}
                                data-native-key="report-8-1395"
                              >
                                {ui.text("report-8-1396", "128.40")}
                              </td>
                              <td data-native-key="report-8-1397">
                                <span
                                  className={ui.className("report-8-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-8-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-8-1399", "r mono")}
                                data-native-key="report-8-1399"
                              >
                                {ui.text("report-8-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-8-1401", "r mono")}
                                data-native-key="report-8-1401"
                              >
                                {ui.text("report-8-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-8-1403", "r mono")}
                                data-native-key="report-8-1403"
                              >
                                {ui.text("report-8-1404", "94.10")}
                              </td>
                              <td data-native-key="report-8-1405">{ui.text("report-8-1406", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-8-1407") && (
                            <tr
                              data-native-key="report-8-1407"
                              onClick={(event) => ui.activate("report-8-1407", event)}
                            >
                              <td
                                className={ui.className("report-8-1408", "nowrap")}
                                data-native-key="report-8-1408"
                              >
                                <b data-native-key="report-8-1409">{ui.text("report-8-1410", "Aug-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-8-1411", "r mono")}
                                data-native-key="report-8-1411"
                              >
                                {ui.text("report-8-1412", "130.15")}
                              </td>
                              <td data-native-key="report-8-1413">
                                <span
                                  className={ui.className("report-8-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-8-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-8-1415", "r mono")}
                                data-native-key="report-8-1415"
                              >
                                {ui.text("report-8-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-8-1417", "r mono")}
                                data-native-key="report-8-1417"
                              >
                                {ui.text("report-8-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-8-1419", "r mono")}
                                data-native-key="report-8-1419"
                              >
                                {ui.text("report-8-1420", "94.60")}
                              </td>
                              <td data-native-key="report-8-1421">{ui.text("report-8-1422", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-8-1423") && (
                            <tr
                              data-native-key="report-8-1423"
                              onClick={(event) => ui.activate("report-8-1423", event)}
                            >
                              <td
                                className={ui.className("report-8-1424", "nowrap")}
                                data-native-key="report-8-1424"
                              >
                                <b data-native-key="report-8-1425">{ui.text("report-8-1426", "Sep-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-8-1427", "r mono")}
                                data-native-key="report-8-1427"
                              >
                                {ui.text("report-8-1428", "133.63")}
                              </td>
                              <td data-native-key="report-8-1429">
                                <span
                                  className={ui.className("report-8-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-8-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-8-1431", "r mono")}
                                data-native-key="report-8-1431"
                              >
                                {ui.text("report-8-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-8-1433", "r mono")}
                                data-native-key="report-8-1433"
                              >
                                {ui.text("report-8-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-8-1435", "r mono")}
                                data-native-key="report-8-1435"
                              >
                                {ui.text("report-8-1436", "95.65")}
                              </td>
                              <td data-native-key="report-8-1437">{ui.text("report-8-1438", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-8-1439") && (
                            <tr
                              data-native-key="report-8-1439"
                              onClick={(event) => ui.activate("report-8-1439", event)}
                            >
                              <td
                                className={ui.className("report-8-1440", "nowrap")}
                                data-native-key="report-8-1440"
                              >
                                <b data-native-key="report-8-1441">{ui.text("report-8-1442", "Oct-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-8-1443", "r mono")}
                                data-native-key="report-8-1443"
                              >
                                {ui.text("report-8-1444", "135.10")}
                              </td>
                              <td data-native-key="report-8-1445">
                                <span
                                  className={ui.className("report-8-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-8-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-8-1447", "r mono")}
                                data-native-key="report-8-1447"
                              >
                                {ui.text("report-8-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-8-1449", "r mono")}
                                data-native-key="report-8-1449"
                              >
                                {ui.text("report-8-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-8-1451", "r mono")}
                                data-native-key="report-8-1451"
                              >
                                {ui.text("report-8-1452", "96.10")}
                              </td>
                              <td data-native-key="report-8-1453">{ui.text("report-8-1454", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-8-1455") && (
                            <tr
                              data-native-key="report-8-1455"
                              onClick={(event) => ui.activate("report-8-1455", event)}
                            >
                              <td
                                className={ui.className("report-8-1456", "nowrap")}
                                data-native-key="report-8-1456"
                              >
                                <b data-native-key="report-8-1457">{ui.text("report-8-1458", "Nov-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-8-1459", "r mono")}
                                data-native-key="report-8-1459"
                              >
                                {ui.text("report-8-1460", "131.85")}
                              </td>
                              <td data-native-key="report-8-1461">
                                <span
                                  className={ui.className("report-8-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-8-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-8-1463", "r mono")}
                                data-native-key="report-8-1463"
                              >
                                <s
                                  className={ui.className("report-8-1464", "muted")}
                                  data-native-key="report-8-1464"
                                >
                                  {ui.text("report-8-1465", "109.00")}
                                </s>
                                {ui.text("report-8-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-8-1467", "r mono")}
                                data-native-key="report-8-1467"
                              >
                                {ui.text("report-8-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-8-1469", "r mono")}
                                data-native-key="report-8-1469"
                              >
                                {ui.text("report-8-1470", "96.40")}
                              </td>
                              <td data-native-key="report-8-1471">
                                {ui.text("report-8-1472", "2 records ")}
                                <span
                                  className={ui.className("report-8-1473", "pill warn")}
                                  data-native-key="report-8-1473"
                                >
                                  {ui.text("report-8-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-8-1475") && (
                            <tr
                              data-native-key="report-8-1475"
                              onClick={(event) => ui.activate("report-8-1475", event)}
                            >
                              <td
                                className={ui.className("report-8-1476", "nowrap")}
                                data-native-key="report-8-1476"
                              >
                                <b data-native-key="report-8-1477">{ui.text("report-8-1478", "Dec-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-8-1479", "r mono")}
                                data-native-key="report-8-1479"
                              >
                                {ui.text("report-8-1480", "129.70")}
                              </td>
                              <td data-native-key="report-8-1481">
                                <span
                                  className={ui.className("report-8-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-8-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-8-1483", "r mono")}
                                data-native-key="report-8-1483"
                              >
                                {ui.text("report-8-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-8-1485", "r mono")}
                                data-native-key="report-8-1485"
                              >
                                {ui.text("report-8-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-8-1487", "r mono")}
                                data-native-key="report-8-1487"
                              >
                                {ui.text("report-8-1488", "96.90")}
                              </td>
                              <td data-native-key="report-8-1489">{ui.text("report-8-1490", "1 record")}</td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-8-1491", "\n\n  ")}
              <div
                className={ui.className("report-8-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-1492"
                onClick={(event) => ui.activate("report-8-1492", event)}
              >
                <h3
                  className={ui.className("report-8-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-8-1493"
                  onClick={(event) => ui.fold("report-8-1493", event)}
                >
                  {ui.text("report-8-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-8-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-8-1495"
                    onClick={(event) => ui.activate("report-8-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-8-1496">
                  {ui.text("report-8-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-8-1498", "\n  ")}
              <div
                className={ui.className("report-8-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-1499"
                onClick={(event) => ui.activate("report-8-1499", event)}
              >
                {ui.text("report-8-1500", "\n    ")}
                <div
                  className={ui.className("report-8-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-8-1501"
                  onClick={(event) => ui.activate("report-8-1501", event)}
                >
                  {ui.text("report-8-1502", "\n  ")}
                  <div
                    className={ui.className("report-8-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1503"
                    onClick={(event) => ui.fold("report-8-1503", event)}
                  >
                    <div data-native-key="report-8-1504">
                      <h4
                        data-native-key="report-8-1505"
                        onClick={(event) => ui.fold("report-8-1505", event)}
                      >
                        {ui.text("report-8-1506", "Visits per month")}
                        <span className={ui.className("report-8-1507", "mk")} data-native-key="report-8-1507">
                          {ui.text("report-8-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1509", "sub")} data-native-key="report-8-1509">
                        {ui.text(
                          "report-8-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-1511", "\n    ")}
                    <div
                      className={ui.className("report-8-1512", "rc-tools")}
                      data-native-key="report-8-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1513", "on")}
                        data-native-key="report-8-1513"
                        onClick={(event) => ui.activate("report-8-1513", event)}
                      >
                        {ui.text("report-8-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1515"
                        onClick={(event) => ui.activate("report-8-1515", event)}
                      >
                        {ui.text("report-8-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1517"
                        onClick={(event) => ui.activate("report-8-1517", event)}
                      >
                        {ui.text("report-8-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1519"
                      onClick={(event) => ui.activate("report-8-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1520", "\n  ")}
                  <div className={ui.className("report-8-1521", "rc-plot")} data-native-key="report-8-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1522"
                      onClick={(event) => ui.activate("report-8-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1524"
                      >
                        {ui.text("report-8-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1527"
                      >
                        {ui.text("report-8-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1530"
                      >
                        {ui.text("report-8-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1533"
                      >
                        {ui.text("report-8-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-8-1536"
                      >
                        {ui.text("report-8-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-8-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1538"
                        onClick={(event) => ui.activate("report-8-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1541"
                      >
                        {ui.text("report-8-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-8-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1543"
                        onClick={(event) => ui.activate("report-8-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-8-1546"
                      >
                        {ui.text("report-8-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1548"
                      >
                        {ui.text("report-8-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-8-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1550"
                        onClick={(event) => ui.activate("report-8-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1553"
                      >
                        {ui.text("report-8-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-8-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1555"
                        onClick={(event) => ui.activate("report-8-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1558"
                      >
                        {ui.text("report-8-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-8-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1560"
                        onClick={(event) => ui.activate("report-8-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1563"
                      >
                        {ui.text("report-8-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-8-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1565"
                        onClick={(event) => ui.activate("report-8-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-8-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-8-1568"
                      >
                        {ui.text("report-8-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1570"
                      >
                        {ui.text("report-8-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-1572"
                  >
                    <table data-native-key="report-8-1573">
                      <thead data-native-key="report-8-1574">
                        <tr
                          data-native-key="report-8-1575"
                          onClick={(event) => ui.activate("report-8-1575", event)}
                        >
                          <th
                            className={ui.className("report-8-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-8-1576"
                            onClick={(event) => ui.activate("report-8-1576", event)}
                          >
                            {ui.text("report-8-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-8-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-8-1578"
                            onClick={(event) => ui.activate("report-8-1578", event)}
                          >
                            {ui.text("report-8-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-1580">
                        {ui.rows(
                          "report-8-1580",
                          <>
                            {ui.visible("report-8-1581") && (
                              <tr
                                data-native-key="report-8-1581"
                                onClick={(event) => ui.activate("report-8-1581", event)}
                              >
                                <td data-native-key="report-8-1582">{ui.text("report-8-1583", "Jun 26")}</td>
                                <td data-native-key="report-8-1584">{ui.text("report-8-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1586") && (
                              <tr
                                data-native-key="report-8-1586"
                                onClick={(event) => ui.activate("report-8-1586", event)}
                              >
                                <td data-native-key="report-8-1587">{ui.text("report-8-1588", "Jul 26")}</td>
                                <td data-native-key="report-8-1589">{ui.text("report-8-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1591") && (
                              <tr
                                data-native-key="report-8-1591"
                                onClick={(event) => ui.activate("report-8-1591", event)}
                              >
                                <td data-native-key="report-8-1592">{ui.text("report-8-1593", "Aug 26")}</td>
                                <td data-native-key="report-8-1594">{ui.text("report-8-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1596") && (
                              <tr
                                data-native-key="report-8-1596"
                                onClick={(event) => ui.activate("report-8-1596", event)}
                              >
                                <td data-native-key="report-8-1597">{ui.text("report-8-1598", "Sep 26")}</td>
                                <td data-native-key="report-8-1599">{ui.text("report-8-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1601") && (
                              <tr
                                data-native-key="report-8-1601"
                                onClick={(event) => ui.activate("report-8-1601", event)}
                              >
                                <td data-native-key="report-8-1602">{ui.text("report-8-1603", "Oct 26")}</td>
                                <td data-native-key="report-8-1604">{ui.text("report-8-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1606") && (
                              <tr
                                data-native-key="report-8-1606"
                                onClick={(event) => ui.activate("report-8-1606", event)}
                              >
                                <td data-native-key="report-8-1607">{ui.text("report-8-1608", "Nov 26")}</td>
                                <td data-native-key="report-8-1609">{ui.text("report-8-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1611", "\n    ")}
                <div
                  className={ui.className("report-8-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-8-1612"
                  onClick={(event) => ui.activate("report-8-1612", event)}
                >
                  {ui.text("report-8-1613", "\n  ")}
                  <div
                    className={ui.className("report-8-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1614"
                    onClick={(event) => ui.fold("report-8-1614", event)}
                  >
                    <div data-native-key="report-8-1615">
                      <h4
                        data-native-key="report-8-1616"
                        onClick={(event) => ui.fold("report-8-1616", event)}
                      >
                        {ui.text("report-8-1617", "Visit outcomes")}
                        <span className={ui.className("report-8-1618", "mk")} data-native-key="report-8-1618">
                          {ui.text("report-8-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1620", "sub")} data-native-key="report-8-1620">
                        {ui.text("report-8-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-8-1622", "\n    ")}
                    <div
                      className={ui.className("report-8-1623", "rc-tools")}
                      data-native-key="report-8-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1624", "on")}
                        data-native-key="report-8-1624"
                        onClick={(event) => ui.activate("report-8-1624", event)}
                      >
                        {ui.text("report-8-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1626"
                        onClick={(event) => ui.activate("report-8-1626", event)}
                      >
                        {ui.text("report-8-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1628"
                        onClick={(event) => ui.activate("report-8-1628", event)}
                      >
                        {ui.text("report-8-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1630"
                      onClick={(event) => ui.activate("report-8-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1631", "\n  ")}
                  <div className={ui.className("report-8-1632", "rc-plot")} data-native-key="report-8-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1633"
                      onClick={(event) => ui.activate("report-8-1633", event)}
                    >
                      <g
                        className={ui.className("report-8-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1634"
                        onClick={(event) => ui.activate("report-8-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1636"
                        >
                          {ui.text("report-8-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1639"
                        >
                          {ui.text("report-8-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1641"
                        onClick={(event) => ui.activate("report-8-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1643"
                        >
                          {ui.text("report-8-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1646"
                        >
                          {ui.text("report-8-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1648"
                        onClick={(event) => ui.activate("report-8-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1650"
                        >
                          {ui.text("report-8-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1653"
                        >
                          {ui.text("report-8-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1655"
                        onClick={(event) => ui.activate("report-8-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1657"
                        >
                          {ui.text("report-8-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1660"
                        >
                          {ui.text("report-8-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1662"
                        onClick={(event) => ui.activate("report-8-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1664"
                        >
                          {ui.text("report-8-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1667"
                        >
                          {ui.text("report-8-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1669"
                        onClick={(event) => ui.activate("report-8-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1671"
                        >
                          {ui.text("report-8-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1674"
                        >
                          {ui.text("report-8-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1676"
                        onClick={(event) => ui.activate("report-8-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1678"
                        >
                          {ui.text("report-8-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1681"
                        >
                          {ui.text("report-8-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1683"
                        onClick={(event) => ui.activate("report-8-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1685"
                        >
                          {ui.text("report-8-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1688"
                        >
                          {ui.text("report-8-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1690"
                        onClick={(event) => ui.activate("report-8-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1692"
                        >
                          {ui.text("report-8-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1695"
                        >
                          {ui.text("report-8-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1697"
                        onClick={(event) => ui.activate("report-8-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1699"
                        >
                          {ui.text("report-8-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1702"
                        >
                          {ui.text("report-8-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1704"
                        onClick={(event) => ui.activate("report-8-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1706"
                        >
                          {ui.text("report-8-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1709"
                        >
                          {ui.text("report-8-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-1711"
                  >
                    <table data-native-key="report-8-1712">
                      <thead data-native-key="report-8-1713">
                        <tr
                          data-native-key="report-8-1714"
                          onClick={(event) => ui.activate("report-8-1714", event)}
                        >
                          <th
                            className={ui.className("report-8-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-8-1715"
                            onClick={(event) => ui.activate("report-8-1715", event)}
                          >
                            {ui.text("report-8-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-8-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-8-1717"
                            onClick={(event) => ui.activate("report-8-1717", event)}
                          >
                            {ui.text("report-8-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-1719">
                        {ui.rows(
                          "report-8-1719",
                          <>
                            {ui.visible("report-8-1720") && (
                              <tr
                                data-native-key="report-8-1720"
                                onClick={(event) => ui.activate("report-8-1720", event)}
                              >
                                <td data-native-key="report-8-1721">
                                  {ui.text("report-8-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-8-1723">{ui.text("report-8-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1725") && (
                              <tr
                                data-native-key="report-8-1725"
                                onClick={(event) => ui.activate("report-8-1725", event)}
                              >
                                <td data-native-key="report-8-1726">
                                  {ui.text("report-8-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-8-1728">{ui.text("report-8-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1730") && (
                              <tr
                                data-native-key="report-8-1730"
                                onClick={(event) => ui.activate("report-8-1730", event)}
                              >
                                <td data-native-key="report-8-1731">
                                  {ui.text("report-8-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-8-1733">{ui.text("report-8-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1735") && (
                              <tr
                                data-native-key="report-8-1735"
                                onClick={(event) => ui.activate("report-8-1735", event)}
                              >
                                <td data-native-key="report-8-1736">
                                  {ui.text("report-8-1737", "Interested")}
                                </td>
                                <td data-native-key="report-8-1738">{ui.text("report-8-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1740") && (
                              <tr
                                data-native-key="report-8-1740"
                                onClick={(event) => ui.activate("report-8-1740", event)}
                              >
                                <td data-native-key="report-8-1741">
                                  {ui.text("report-8-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-8-1743">{ui.text("report-8-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1745") && (
                              <tr
                                data-native-key="report-8-1745"
                                onClick={(event) => ui.activate("report-8-1745", event)}
                              >
                                <td data-native-key="report-8-1746">
                                  {ui.text("report-8-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-8-1748">{ui.text("report-8-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1750") && (
                              <tr
                                data-native-key="report-8-1750"
                                onClick={(event) => ui.activate("report-8-1750", event)}
                              >
                                <td data-native-key="report-8-1751">
                                  {ui.text("report-8-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-8-1753">{ui.text("report-8-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1755") && (
                              <tr
                                data-native-key="report-8-1755"
                                onClick={(event) => ui.activate("report-8-1755", event)}
                              >
                                <td data-native-key="report-8-1756">
                                  {ui.text("report-8-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-8-1758">{ui.text("report-8-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1760") && (
                              <tr
                                data-native-key="report-8-1760"
                                onClick={(event) => ui.activate("report-8-1760", event)}
                              >
                                <td data-native-key="report-8-1761">
                                  {ui.text("report-8-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-8-1763">{ui.text("report-8-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1765") && (
                              <tr
                                data-native-key="report-8-1765"
                                onClick={(event) => ui.activate("report-8-1765", event)}
                              >
                                <td data-native-key="report-8-1766">
                                  {ui.text("report-8-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-8-1768">{ui.text("report-8-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-1770") && (
                              <tr
                                data-native-key="report-8-1770"
                                onClick={(event) => ui.activate("report-8-1770", event)}
                              >
                                <td data-native-key="report-8-1771">
                                  {ui.text("report-8-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-8-1773">{ui.text("report-8-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1775", "\n    ")}
                <div
                  className={ui.className("report-8-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-8-1776"
                  onClick={(event) => ui.activate("report-8-1776", event)}
                >
                  {ui.text("report-8-1777", "\n  ")}
                  <div
                    className={ui.className("report-8-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1778"
                    onClick={(event) => ui.fold("report-8-1778", event)}
                  >
                    <div data-native-key="report-8-1779">
                      <h4
                        data-native-key="report-8-1780"
                        onClick={(event) => ui.fold("report-8-1780", event)}
                      >
                        {ui.text("report-8-1781", "Visits by engineer")}
                        <span className={ui.className("report-8-1782", "mk")} data-native-key="report-8-1782">
                          {ui.text("report-8-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1784", "sub")} data-native-key="report-8-1784">
                        {ui.text(
                          "report-8-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-1786", "\n    ")}
                    <div
                      className={ui.className("report-8-1787", "rc-tools")}
                      data-native-key="report-8-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1788", "on")}
                        data-native-key="report-8-1788"
                        onClick={(event) => ui.activate("report-8-1788", event)}
                      >
                        {ui.text("report-8-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1790"
                        onClick={(event) => ui.activate("report-8-1790", event)}
                      >
                        {ui.text("report-8-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1792"
                        onClick={(event) => ui.activate("report-8-1792", event)}
                      >
                        {ui.text("report-8-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1794"
                      onClick={(event) => ui.activate("report-8-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1795", "\n  ")}
                  <div className={ui.className("report-8-1796", "rc-plot")} data-native-key="report-8-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1797"
                      onClick={(event) => ui.activate("report-8-1797", event)}
                    >
                      <g
                        className={ui.className("report-8-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1798"
                        onClick={(event) => ui.activate("report-8-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1800"
                        >
                          {ui.text("report-8-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1803"
                        >
                          {ui.text("report-8-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-1805"
                        >
                          {ui.text("report-8-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1807"
                        onClick={(event) => ui.activate("report-8-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1809"
                        >
                          {ui.text("report-8-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1812"
                        >
                          {ui.text("report-8-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-1814"
                        >
                          {ui.text("report-8-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1816"
                        onClick={(event) => ui.activate("report-8-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1818"
                        >
                          {ui.text("report-8-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1821"
                        >
                          {ui.text("report-8-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-1823"
                        >
                          {ui.text("report-8-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1825"
                        onClick={(event) => ui.activate("report-8-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1827"
                        >
                          {ui.text("report-8-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1830"
                        >
                          {ui.text("report-8-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-1832"
                        >
                          {ui.text("report-8-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1834"
                        onClick={(event) => ui.activate("report-8-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1836"
                        >
                          {ui.text("report-8-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1839"
                        >
                          {ui.text("report-8-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-1841"
                        >
                          {ui.text("report-8-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-1843"
                        onClick={(event) => ui.activate("report-8-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-1845"
                        >
                          {ui.text("report-8-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-1848"
                        >
                          {ui.text("report-8-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-8-1850"
                        >
                          {ui.text("report-8-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-1852"
                  >
                    <table data-native-key="report-8-1853">
                      <thead data-native-key="report-8-1854">
                        <tr
                          data-native-key="report-8-1855"
                          onClick={(event) => ui.activate("report-8-1855", event)}
                        >
                          <th
                            className={ui.className("report-8-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-8-1856"
                            onClick={(event) => ui.activate("report-8-1856", event)}
                          >
                            {ui.text("report-8-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-8-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-8-1858"
                            onClick={(event) => ui.activate("report-8-1858", event)}
                          >
                            {ui.text("report-8-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-8-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-8-1860"
                            onClick={(event) => ui.activate("report-8-1860", event)}
                          >
                            {ui.text("report-8-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-1862">
                        {ui.rows(
                          "report-8-1862",
                          <>
                            {ui.visible("report-8-1863") && (
                              <tr
                                data-native-key="report-8-1863"
                                onClick={(event) => ui.activate("report-8-1863", event)}
                              >
                                <td data-native-key="report-8-1864">{ui.text("report-8-1865", "Akshay")}</td>
                                <td data-native-key="report-8-1866">{ui.text("report-8-1867", "528")}</td>
                                <td data-native-key="report-8-1868">
                                  {ui.text("report-8-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1870") && (
                              <tr
                                data-native-key="report-8-1870"
                                onClick={(event) => ui.activate("report-8-1870", event)}
                              >
                                <td data-native-key="report-8-1871">
                                  {ui.text("report-8-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-1873">{ui.text("report-8-1874", "519")}</td>
                                <td data-native-key="report-8-1875">
                                  {ui.text("report-8-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1877") && (
                              <tr
                                data-native-key="report-8-1877"
                                onClick={(event) => ui.activate("report-8-1877", event)}
                              >
                                <td data-native-key="report-8-1878">
                                  {ui.text("report-8-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-8-1880">{ui.text("report-8-1881", "511")}</td>
                                <td data-native-key="report-8-1882">
                                  {ui.text("report-8-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1884") && (
                              <tr
                                data-native-key="report-8-1884"
                                onClick={(event) => ui.activate("report-8-1884", event)}
                              >
                                <td data-native-key="report-8-1885">{ui.text("report-8-1886", "Priya")}</td>
                                <td data-native-key="report-8-1887">{ui.text("report-8-1888", "507")}</td>
                                <td data-native-key="report-8-1889">
                                  {ui.text("report-8-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1891") && (
                              <tr
                                data-native-key="report-8-1891"
                                onClick={(event) => ui.activate("report-8-1891", event)}
                              >
                                <td data-native-key="report-8-1892">
                                  {ui.text("report-8-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-1894">{ui.text("report-8-1895", "487")}</td>
                                <td data-native-key="report-8-1896">
                                  {ui.text("report-8-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-1898") && (
                              <tr
                                data-native-key="report-8-1898"
                                onClick={(event) => ui.activate("report-8-1898", event)}
                              >
                                <td data-native-key="report-8-1899">{ui.text("report-8-1900", "Anil")}</td>
                                <td data-native-key="report-8-1901">{ui.text("report-8-1902", "294")}</td>
                                <td data-native-key="report-8-1903">
                                  {ui.text("report-8-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-1905", "\n    ")}
                <div
                  className={ui.className("report-8-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-8-1906"
                  onClick={(event) => ui.activate("report-8-1906", event)}
                >
                  {ui.text("report-8-1907", "\n  ")}
                  <div
                    className={ui.className("report-8-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-1908"
                    onClick={(event) => ui.fold("report-8-1908", event)}
                  >
                    <div data-native-key="report-8-1909">
                      <h4
                        data-native-key="report-8-1910"
                        onClick={(event) => ui.fold("report-8-1910", event)}
                      >
                        {ui.text("report-8-1911", "When visits happen")}
                        <span className={ui.className("report-8-1912", "mk")} data-native-key="report-8-1912">
                          {ui.text("report-8-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-1914", "sub")} data-native-key="report-8-1914">
                        {ui.text("report-8-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-8-1916", "\n    ")}
                    <div
                      className={ui.className("report-8-1917", "rc-tools")}
                      data-native-key="report-8-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-1918", "on")}
                        data-native-key="report-8-1918"
                        onClick={(event) => ui.activate("report-8-1918", event)}
                      >
                        {ui.text("report-8-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-1920"
                        onClick={(event) => ui.activate("report-8-1920", event)}
                      >
                        {ui.text("report-8-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-1922"
                        onClick={(event) => ui.activate("report-8-1922", event)}
                      >
                        {ui.text("report-8-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-1924"
                      onClick={(event) => ui.activate("report-8-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-1925", "\n  ")}
                  <div className={ui.className("report-8-1926", "rc-plot")} data-native-key="report-8-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-1927"
                      onClick={(event) => ui.activate("report-8-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1928"
                      >
                        {ui.text("report-8-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1930"
                      >
                        {ui.text("report-8-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1932"
                      >
                        {ui.text("report-8-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1934"
                      >
                        {ui.text("report-8-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-1936"
                      >
                        {ui.text("report-8-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-8-1938"
                      >
                        {ui.text("report-8-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-8-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-1940"
                        onClick={(event) => ui.activate("report-8-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1942"
                        >
                          {ui.text("report-8-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-1944"
                        onClick={(event) => ui.activate("report-8-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1946"
                        >
                          {ui.text("report-8-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-8-1948"
                        onClick={(event) => ui.activate("report-8-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-8-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1950"
                        >
                          {ui.text("report-8-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-8-1952"
                        onClick={(event) => ui.activate("report-8-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-8-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1954"
                        >
                          {ui.text("report-8-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-8-1956"
                        onClick={(event) => ui.activate("report-8-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-8-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1958"
                        >
                          {ui.text("report-8-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-8-1960"
                      >
                        {ui.text("report-8-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-8-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-1962"
                        onClick={(event) => ui.activate("report-8-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1964"
                        >
                          {ui.text("report-8-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-1966"
                        onClick={(event) => ui.activate("report-8-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1968"
                        >
                          {ui.text("report-8-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-8-1970"
                        onClick={(event) => ui.activate("report-8-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-8-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1972"
                        >
                          {ui.text("report-8-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-8-1974"
                        onClick={(event) => ui.activate("report-8-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-8-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1976"
                        >
                          {ui.text("report-8-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-1978"
                        onClick={(event) => ui.activate("report-8-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1980"
                        >
                          {ui.text("report-8-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-8-1982"
                      >
                        {ui.text("report-8-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-8-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-1984"
                        onClick={(event) => ui.activate("report-8-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1986"
                        >
                          {ui.text("report-8-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-1988"
                        onClick={(event) => ui.activate("report-8-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1990"
                        >
                          {ui.text("report-8-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-8-1992"
                        onClick={(event) => ui.activate("report-8-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-8-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1994"
                        >
                          {ui.text("report-8-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-8-1996"
                        onClick={(event) => ui.activate("report-8-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-8-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-1998"
                        >
                          {ui.text("report-8-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-8-2000"
                        onClick={(event) => ui.activate("report-8-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-8-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2002"
                        >
                          {ui.text("report-8-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-8-2004"
                      >
                        {ui.text("report-8-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-8-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-2006"
                        onClick={(event) => ui.activate("report-8-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2008"
                        >
                          {ui.text("report-8-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-2010"
                        onClick={(event) => ui.activate("report-8-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2012"
                        >
                          {ui.text("report-8-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-8-2014"
                        onClick={(event) => ui.activate("report-8-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-8-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2016"
                        >
                          {ui.text("report-8-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-8-2018"
                        onClick={(event) => ui.activate("report-8-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-8-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2020"
                        >
                          {ui.text("report-8-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-8-2022"
                        onClick={(event) => ui.activate("report-8-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-8-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2024"
                        >
                          {ui.text("report-8-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-8-2026"
                      >
                        {ui.text("report-8-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-8-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-2028"
                        onClick={(event) => ui.activate("report-8-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2030"
                        >
                          {ui.text("report-8-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-2032"
                        onClick={(event) => ui.activate("report-8-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2034"
                        >
                          {ui.text("report-8-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-8-2036"
                        onClick={(event) => ui.activate("report-8-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-8-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2038"
                        >
                          {ui.text("report-8-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-8-2040"
                        onClick={(event) => ui.activate("report-8-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-8-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2042"
                        >
                          {ui.text("report-8-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-8-2044"
                        onClick={(event) => ui.activate("report-8-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-8-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2046"
                        >
                          {ui.text("report-8-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-8-2048"
                      >
                        {ui.text("report-8-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-8-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-8-2050"
                        onClick={(event) => ui.activate("report-8-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-8-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2052"
                        >
                          {ui.text("report-8-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-8-2054"
                        onClick={(event) => ui.activate("report-8-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-8-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2056"
                        >
                          {ui.text("report-8-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-8-2058"
                        onClick={(event) => ui.activate("report-8-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-8-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2060"
                        >
                          {ui.text("report-8-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-8-2062"
                        onClick={(event) => ui.activate("report-8-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-8-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2064"
                        >
                          {ui.text("report-8-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-8-2066"
                        onClick={(event) => ui.activate("report-8-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-8-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-8-2068"
                        >
                          {ui.text("report-8-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-8-2070", "rc-scale")}
                      data-native-key="report-8-2070"
                    >
                      <span data-native-key="report-8-2071">{ui.text("report-8-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-8-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-8-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-8-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-8-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-8-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-8-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-8-2079"></i>
                      <span data-native-key="report-8-2080">{ui.text("report-8-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-2082"
                  >
                    <table data-native-key="report-8-2083">
                      <thead data-native-key="report-8-2084">
                        <tr
                          data-native-key="report-8-2085"
                          onClick={(event) => ui.activate("report-8-2085", event)}
                        >
                          <th
                            className={ui.className("report-8-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-8-2086"
                            onClick={(event) => ui.activate("report-8-2086", event)}
                          >
                            {ui.text("report-8-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-8-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-8-2088"
                            onClick={(event) => ui.activate("report-8-2088", event)}
                          >
                            {ui.text("report-8-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-8-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-8-2090"
                            onClick={(event) => ui.activate("report-8-2090", event)}
                          >
                            {ui.text("report-8-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-8-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-8-2092"
                            onClick={(event) => ui.activate("report-8-2092", event)}
                          >
                            {ui.text("report-8-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-8-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-8-2094"
                            onClick={(event) => ui.activate("report-8-2094", event)}
                          >
                            {ui.text("report-8-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-8-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-8-2096"
                            onClick={(event) => ui.activate("report-8-2096", event)}
                          >
                            {ui.text("report-8-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-2098">
                        {ui.rows(
                          "report-8-2098",
                          <>
                            {ui.visible("report-8-2099") && (
                              <tr
                                data-native-key="report-8-2099"
                                onClick={(event) => ui.activate("report-8-2099", event)}
                              >
                                <td data-native-key="report-8-2100">{ui.text("report-8-2101", "Mon")}</td>
                                <td data-native-key="report-8-2102">{ui.text("report-8-2103", "30")}</td>
                                <td data-native-key="report-8-2104">{ui.text("report-8-2105", "237")}</td>
                                <td data-native-key="report-8-2106">{ui.text("report-8-2107", "150")}</td>
                                <td data-native-key="report-8-2108">{ui.text("report-8-2109", "69")}</td>
                                <td data-native-key="report-8-2110">{ui.text("report-8-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2112") && (
                              <tr
                                data-native-key="report-8-2112"
                                onClick={(event) => ui.activate("report-8-2112", event)}
                              >
                                <td data-native-key="report-8-2113">{ui.text("report-8-2114", "Tue")}</td>
                                <td data-native-key="report-8-2115">{ui.text("report-8-2116", "25")}</td>
                                <td data-native-key="report-8-2117">{ui.text("report-8-2118", "236")}</td>
                                <td data-native-key="report-8-2119">{ui.text("report-8-2120", "148")}</td>
                                <td data-native-key="report-8-2121">{ui.text("report-8-2122", "58")}</td>
                                <td data-native-key="report-8-2123">{ui.text("report-8-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2125") && (
                              <tr
                                data-native-key="report-8-2125"
                                onClick={(event) => ui.activate("report-8-2125", event)}
                              >
                                <td data-native-key="report-8-2126">{ui.text("report-8-2127", "Wed")}</td>
                                <td data-native-key="report-8-2128">{ui.text("report-8-2129", "28")}</td>
                                <td data-native-key="report-8-2130">{ui.text("report-8-2131", "235")}</td>
                                <td data-native-key="report-8-2132">{ui.text("report-8-2133", "153")}</td>
                                <td data-native-key="report-8-2134">{ui.text("report-8-2135", "63")}</td>
                                <td data-native-key="report-8-2136">{ui.text("report-8-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2138") && (
                              <tr
                                data-native-key="report-8-2138"
                                onClick={(event) => ui.activate("report-8-2138", event)}
                              >
                                <td data-native-key="report-8-2139">{ui.text("report-8-2140", "Thu")}</td>
                                <td data-native-key="report-8-2141">{ui.text("report-8-2142", "28")}</td>
                                <td data-native-key="report-8-2143">{ui.text("report-8-2144", "232")}</td>
                                <td data-native-key="report-8-2145">{ui.text("report-8-2146", "147")}</td>
                                <td data-native-key="report-8-2147">{ui.text("report-8-2148", "68")}</td>
                                <td data-native-key="report-8-2149">{ui.text("report-8-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2151") && (
                              <tr
                                data-native-key="report-8-2151"
                                onClick={(event) => ui.activate("report-8-2151", event)}
                              >
                                <td data-native-key="report-8-2152">{ui.text("report-8-2153", "Fri")}</td>
                                <td data-native-key="report-8-2154">{ui.text("report-8-2155", "18")}</td>
                                <td data-native-key="report-8-2156">{ui.text("report-8-2157", "238")}</td>
                                <td data-native-key="report-8-2158">{ui.text("report-8-2159", "150")}</td>
                                <td data-native-key="report-8-2160">{ui.text("report-8-2161", "68")}</td>
                                <td data-native-key="report-8-2162">{ui.text("report-8-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2164") && (
                              <tr
                                data-native-key="report-8-2164"
                                onClick={(event) => ui.activate("report-8-2164", event)}
                              >
                                <td data-native-key="report-8-2165">{ui.text("report-8-2166", "Sat")}</td>
                                <td data-native-key="report-8-2167">{ui.text("report-8-2168", "19")}</td>
                                <td data-native-key="report-8-2169">{ui.text("report-8-2170", "236")}</td>
                                <td data-native-key="report-8-2171">{ui.text("report-8-2172", "149")}</td>
                                <td data-native-key="report-8-2173">{ui.text("report-8-2174", "60")}</td>
                                <td data-native-key="report-8-2175">{ui.text("report-8-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-2177", "\n  ")}
              </div>
              {ui.text("report-8-2178", "\n\n  ")}
              <div
                className={ui.className("report-8-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-2179"
                onClick={(event) => ui.activate("report-8-2179", event)}
              >
                <h3
                  className={ui.className("report-8-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-8-2180"
                  onClick={(event) => ui.fold("report-8-2180", event)}
                >
                  {ui.text("report-8-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-8-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-8-2182"
                    onClick={(event) => ui.activate("report-8-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-8-2183">{ui.text("report-8-2184", "The Vendors module")}</span>
              </div>
              {ui.text("report-8-2185", "\n  ")}
              <div
                className={ui.className("report-8-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-2186"
                onClick={(event) => ui.activate("report-8-2186", event)}
              >
                {ui.text("report-8-2187", "\n    ")}
                <div
                  className={ui.className("report-8-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-8-2188"
                  onClick={(event) => ui.activate("report-8-2188", event)}
                >
                  {ui.text("report-8-2189", "\n  ")}
                  <div
                    className={ui.className("report-8-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-2190"
                    onClick={(event) => ui.fold("report-8-2190", event)}
                  >
                    <div data-native-key="report-8-2191">
                      <h4
                        data-native-key="report-8-2192"
                        onClick={(event) => ui.fold("report-8-2192", event)}
                      >
                        {ui.text("report-8-2193", "Vendors by item category")}
                        <span className={ui.className("report-8-2194", "mk")} data-native-key="report-8-2194">
                          {ui.text("report-8-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-2196", "sub")} data-native-key="report-8-2196">
                        {ui.text("report-8-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-8-2198", "\n    ")}
                    <div
                      className={ui.className("report-8-2199", "rc-tools")}
                      data-native-key="report-8-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-2200", "on")}
                        data-native-key="report-8-2200"
                        onClick={(event) => ui.activate("report-8-2200", event)}
                      >
                        {ui.text("report-8-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-2202"
                        onClick={(event) => ui.activate("report-8-2202", event)}
                      >
                        {ui.text("report-8-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-2204"
                        onClick={(event) => ui.activate("report-8-2204", event)}
                      >
                        {ui.text("report-8-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-2206"
                      onClick={(event) => ui.activate("report-8-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-2207", "\n  ")}
                  <div className={ui.className("report-8-2208", "rc-plot")} data-native-key="report-8-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-2209"
                      onClick={(event) => ui.activate("report-8-2209", event)}
                    >
                      <g
                        className={ui.className("report-8-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2210"
                        onClick={(event) => ui.activate("report-8-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2212"
                        >
                          {ui.text("report-8-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2215"
                        >
                          {ui.text("report-8-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2217"
                        onClick={(event) => ui.activate("report-8-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2219"
                        >
                          {ui.text("report-8-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2222"
                        >
                          {ui.text("report-8-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2224"
                        onClick={(event) => ui.activate("report-8-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2226"
                        >
                          {ui.text("report-8-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2229"
                        >
                          {ui.text("report-8-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2231"
                        onClick={(event) => ui.activate("report-8-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2233"
                        >
                          {ui.text("report-8-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2236"
                        >
                          {ui.text("report-8-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2238"
                        onClick={(event) => ui.activate("report-8-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2240"
                        >
                          {ui.text("report-8-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2243"
                        >
                          {ui.text("report-8-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2245"
                        onClick={(event) => ui.activate("report-8-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2247"
                        >
                          {ui.text("report-8-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2250"
                        >
                          {ui.text("report-8-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2252"
                        onClick={(event) => ui.activate("report-8-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2254"
                        >
                          {ui.text("report-8-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2257"
                        >
                          {ui.text("report-8-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2259"
                        onClick={(event) => ui.activate("report-8-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2261"
                        >
                          {ui.text("report-8-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2264"
                        >
                          {ui.text("report-8-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2266"
                        onClick={(event) => ui.activate("report-8-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2268"
                        >
                          {ui.text("report-8-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2271"
                        >
                          {ui.text("report-8-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2273"
                        onClick={(event) => ui.activate("report-8-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-8-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2275"
                        >
                          {ui.text("report-8-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2278"
                        >
                          {ui.text("report-8-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-2280"
                  >
                    <table data-native-key="report-8-2281">
                      <thead data-native-key="report-8-2282">
                        <tr
                          data-native-key="report-8-2283"
                          onClick={(event) => ui.activate("report-8-2283", event)}
                        >
                          <th
                            className={ui.className("report-8-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-8-2284"
                            onClick={(event) => ui.activate("report-8-2284", event)}
                          >
                            {ui.text("report-8-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-8-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-8-2286"
                            onClick={(event) => ui.activate("report-8-2286", event)}
                          >
                            {ui.text("report-8-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-2288">
                        {ui.rows(
                          "report-8-2288",
                          <>
                            {ui.visible("report-8-2289") && (
                              <tr
                                data-native-key="report-8-2289"
                                onClick={(event) => ui.activate("report-8-2289", event)}
                              >
                                <td data-native-key="report-8-2290">
                                  {ui.text("report-8-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-8-2292">{ui.text("report-8-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2294") && (
                              <tr
                                data-native-key="report-8-2294"
                                onClick={(event) => ui.activate("report-8-2294", event)}
                              >
                                <td data-native-key="report-8-2295">{ui.text("report-8-2296", "Valves")}</td>
                                <td data-native-key="report-8-2297">{ui.text("report-8-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2299") && (
                              <tr
                                data-native-key="report-8-2299"
                                onClick={(event) => ui.activate("report-8-2299", event)}
                              >
                                <td data-native-key="report-8-2300">{ui.text("report-8-2301", "Burners")}</td>
                                <td data-native-key="report-8-2302">{ui.text("report-8-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2304") && (
                              <tr
                                data-native-key="report-8-2304"
                                onClick={(event) => ui.activate("report-8-2304", event)}
                              >
                                <td data-native-key="report-8-2305">
                                  {ui.text("report-8-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-8-2307">{ui.text("report-8-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2309") && (
                              <tr
                                data-native-key="report-8-2309"
                                onClick={(event) => ui.activate("report-8-2309", event)}
                              >
                                <td data-native-key="report-8-2310">
                                  {ui.text("report-8-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-8-2312">{ui.text("report-8-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2314") && (
                              <tr
                                data-native-key="report-8-2314"
                                onClick={(event) => ui.activate("report-8-2314", event)}
                              >
                                <td data-native-key="report-8-2315">
                                  {ui.text("report-8-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-8-2317">{ui.text("report-8-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2319") && (
                              <tr
                                data-native-key="report-8-2319"
                                onClick={(event) => ui.activate("report-8-2319", event)}
                              >
                                <td data-native-key="report-8-2320">
                                  {ui.text("report-8-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-8-2322">{ui.text("report-8-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2324") && (
                              <tr
                                data-native-key="report-8-2324"
                                onClick={(event) => ui.activate("report-8-2324", event)}
                              >
                                <td data-native-key="report-8-2325">
                                  {ui.text("report-8-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-8-2327">{ui.text("report-8-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2329") && (
                              <tr
                                data-native-key="report-8-2329"
                                onClick={(event) => ui.activate("report-8-2329", event)}
                              >
                                <td data-native-key="report-8-2330">
                                  {ui.text("report-8-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-8-2332">{ui.text("report-8-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2334") && (
                              <tr
                                data-native-key="report-8-2334"
                                onClick={(event) => ui.activate("report-8-2334", event)}
                              >
                                <td data-native-key="report-8-2335">
                                  {ui.text("report-8-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-8-2337">{ui.text("report-8-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-2339", "\n    ")}
                <div
                  className={ui.className("report-8-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-8-2340"
                  onClick={(event) => ui.activate("report-8-2340", event)}
                >
                  {ui.text("report-8-2341", "\n  ")}
                  <div
                    className={ui.className("report-8-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-2342"
                    onClick={(event) => ui.fold("report-8-2342", event)}
                  >
                    <div data-native-key="report-8-2343">
                      <h4
                        data-native-key="report-8-2344"
                        onClick={(event) => ui.fold("report-8-2344", event)}
                      >
                        {ui.text("report-8-2345", "BOQ coverage")}
                        <span className={ui.className("report-8-2346", "mk")} data-native-key="report-8-2346">
                          {ui.text("report-8-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-2348", "sub")} data-native-key="report-8-2348">
                        {ui.text(
                          "report-8-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-2350", "\n    ")}
                    <div
                      className={ui.className("report-8-2351", "rc-tools")}
                      data-native-key="report-8-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-2352", "on")}
                        data-native-key="report-8-2352"
                        onClick={(event) => ui.activate("report-8-2352", event)}
                      >
                        {ui.text("report-8-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-2354"
                        onClick={(event) => ui.activate("report-8-2354", event)}
                      >
                        {ui.text("report-8-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-2356"
                        onClick={(event) => ui.activate("report-8-2356", event)}
                      >
                        {ui.text("report-8-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-2358"
                      onClick={(event) => ui.activate("report-8-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-2359", "\n  ")}
                  <div className={ui.className("report-8-2360", "rc-plot")} data-native-key="report-8-2360">
                    <div
                      className={ui.className("report-8-2361", "rc-meter")}
                      data-native-key="report-8-2361"
                    >
                      <div className={ui.className("report-8-2362", "m-top")} data-native-key="report-8-2362">
                        <b data-native-key="report-8-2363">{ui.text("report-8-2364", "9 of 13")}</b>
                        {ui.text("report-8-2365", " heads have an active vendor")}
                        <span data-native-key="report-8-2366">{ui.text("report-8-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-8-2368", "m-track")}
                        data-native-key="report-8-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-8-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-8-2370", "m-note")}
                        data-native-key="report-8-2370"
                      >
                        {ui.text(
                          "report-8-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-8-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-2372"
                  >
                    <table data-native-key="report-8-2373">
                      <thead data-native-key="report-8-2374">
                        <tr
                          data-native-key="report-8-2375"
                          onClick={(event) => ui.activate("report-8-2375", event)}
                        >
                          <th
                            className={ui.className("report-8-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-8-2376"
                            onClick={(event) => ui.activate("report-8-2376", event)}
                          >
                            {ui.text("report-8-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-8-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-8-2378"
                            onClick={(event) => ui.activate("report-8-2378", event)}
                          >
                            {ui.text("report-8-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-2380">
                        {ui.rows(
                          "report-8-2380",
                          <>
                            {ui.visible("report-8-2381") && (
                              <tr
                                data-native-key="report-8-2381"
                                onClick={(event) => ui.activate("report-8-2381", event)}
                              >
                                <td data-native-key="report-8-2382">
                                  {ui.text("report-8-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-8-2384">{ui.text("report-8-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2386") && (
                              <tr
                                data-native-key="report-8-2386"
                                onClick={(event) => ui.activate("report-8-2386", event)}
                              >
                                <td data-native-key="report-8-2387">
                                  {ui.text("report-8-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-8-2389">{ui.text("report-8-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2391") && (
                              <tr
                                data-native-key="report-8-2391"
                                onClick={(event) => ui.activate("report-8-2391", event)}
                              >
                                <td data-native-key="report-8-2392">
                                  {ui.text("report-8-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-8-2394">{ui.text("report-8-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-2396", "\n  ")}
              </div>
              {ui.text("report-8-2397", "\n  ")}
              <div
                className={ui.className("report-8-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-8-2398"
                onClick={(event) => ui.activate("report-8-2398", event)}
              >
                {ui.text("report-8-2399", "\n    ")}
                <div
                  className={ui.className("report-8-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-8-2400"
                  onClick={(event) => ui.activate("report-8-2400", event)}
                >
                  {ui.text("report-8-2401", "\n  ")}
                  <div
                    className={ui.className("report-8-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-8-2402"
                    onClick={(event) => ui.fold("report-8-2402", event)}
                  >
                    <div data-native-key="report-8-2403">
                      <h4
                        data-native-key="report-8-2404"
                        onClick={(event) => ui.fold("report-8-2404", event)}
                      >
                        {ui.text("report-8-2405", "Price spread between quotes")}
                        <span className={ui.className("report-8-2406", "mk")} data-native-key="report-8-2406">
                          {ui.text("report-8-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-8-2408", "sub")} data-native-key="report-8-2408">
                        {ui.text(
                          "report-8-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-8-2410", "\n    ")}
                    <div
                      className={ui.className("report-8-2411", "rc-tools")}
                      data-native-key="report-8-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-8-2412", "on")}
                        data-native-key="report-8-2412"
                        onClick={(event) => ui.activate("report-8-2412", event)}
                      >
                        {ui.text("report-8-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-8-2414"
                        onClick={(event) => ui.activate("report-8-2414", event)}
                      >
                        {ui.text("report-8-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-8-2416"
                        onClick={(event) => ui.activate("report-8-2416", event)}
                      >
                        {ui.text("report-8-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-8-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-8-2418"
                      onClick={(event) => ui.activate("report-8-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-8-2419", "\n  ")}
                  <div className={ui.className("report-8-2420", "rc-plot")} data-native-key="report-8-2420">
                    <div
                      className={ui.className("report-8-2421", "rc-legend")}
                      data-native-key="report-8-2421"
                    >
                      <span data-native-key="report-8-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-8-2423"></i>
                        {ui.text("report-8-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-8-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-8-2426"></i>
                        {ui.text("report-8-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-8-2428"
                      onClick={(event) => ui.activate("report-8-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2430"
                      >
                        {ui.text("report-8-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2433"
                      >
                        {ui.text("report-8-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2436"
                      >
                        {ui.text("report-8-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2439"
                      >
                        {ui.text("report-8-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2442"
                      >
                        {ui.text("report-8-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-8-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2445"
                      >
                        {ui.text("report-8-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-8-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2447"
                        onClick={(event) => ui.activate("report-8-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-8-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2449"
                        >
                          {ui.text("report-8-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2454"
                        >
                          {ui.text("report-8-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2456"
                        onClick={(event) => ui.activate("report-8-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-8-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2458"
                        >
                          {ui.text("report-8-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2463"
                        >
                          {ui.text("report-8-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2465"
                        onClick={(event) => ui.activate("report-8-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-8-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2467"
                        >
                          {ui.text("report-8-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2472"
                        >
                          {ui.text("report-8-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2474"
                        onClick={(event) => ui.activate("report-8-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-8-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2476"
                        >
                          {ui.text("report-8-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2481"
                        >
                          {ui.text("report-8-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2483"
                        onClick={(event) => ui.activate("report-8-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-8-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2485"
                        >
                          {ui.text("report-8-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2490"
                        >
                          {ui.text("report-8-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-8-2492"
                        onClick={(event) => ui.activate("report-8-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-8-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2494"
                        >
                          {ui.text("report-8-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-8-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-8-2499"
                        >
                          {ui.text("report-8-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-8-2501"
                  >
                    <table data-native-key="report-8-2502">
                      <thead data-native-key="report-8-2503">
                        <tr
                          data-native-key="report-8-2504"
                          onClick={(event) => ui.activate("report-8-2504", event)}
                        >
                          <th
                            className={ui.className("report-8-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-8-2505"
                            onClick={(event) => ui.activate("report-8-2505", event)}
                          >
                            {ui.text("report-8-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-8-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-8-2507"
                            onClick={(event) => ui.activate("report-8-2507", event)}
                          >
                            {ui.text("report-8-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-8-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-8-2509"
                            onClick={(event) => ui.activate("report-8-2509", event)}
                          >
                            {ui.text("report-8-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-8-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-8-2511"
                            onClick={(event) => ui.activate("report-8-2511", event)}
                          >
                            {ui.text("report-8-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-2513">
                        {ui.rows(
                          "report-8-2513",
                          <>
                            {ui.visible("report-8-2514") && (
                              <tr
                                data-native-key="report-8-2514"
                                onClick={(event) => ui.activate("report-8-2514", event)}
                              >
                                <td data-native-key="report-8-2515">
                                  {ui.text("report-8-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-8-2517">{ui.text("report-8-2518", "18,400")}</td>
                                <td data-native-key="report-8-2519">{ui.text("report-8-2520", "24,900")}</td>
                                <td data-native-key="report-8-2521">{ui.text("report-8-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2523") && (
                              <tr
                                data-native-key="report-8-2523"
                                onClick={(event) => ui.activate("report-8-2523", event)}
                              >
                                <td data-native-key="report-8-2524">
                                  {ui.text("report-8-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-8-2526">{ui.text("report-8-2527", "3,150")}</td>
                                <td data-native-key="report-8-2528">{ui.text("report-8-2529", "4,480")}</td>
                                <td data-native-key="report-8-2530">{ui.text("report-8-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2532") && (
                              <tr
                                data-native-key="report-8-2532"
                                onClick={(event) => ui.activate("report-8-2532", event)}
                              >
                                <td data-native-key="report-8-2533">
                                  {ui.text("report-8-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-8-2535">{ui.text("report-8-2536", "9,800")}</td>
                                <td data-native-key="report-8-2537">{ui.text("report-8-2538", "12,250")}</td>
                                <td data-native-key="report-8-2539">{ui.text("report-8-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2541") && (
                              <tr
                                data-native-key="report-8-2541"
                                onClick={(event) => ui.activate("report-8-2541", event)}
                              >
                                <td data-native-key="report-8-2542">
                                  {ui.text("report-8-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-8-2544">
                                  {ui.text("report-8-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-8-2546">
                                  {ui.text("report-8-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-8-2548">{ui.text("report-8-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2550") && (
                              <tr
                                data-native-key="report-8-2550"
                                onClick={(event) => ui.activate("report-8-2550", event)}
                              >
                                <td data-native-key="report-8-2551">
                                  {ui.text("report-8-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-8-2553">{ui.text("report-8-2554", "268")}</td>
                                <td data-native-key="report-8-2555">{ui.text("report-8-2556", "331")}</td>
                                <td data-native-key="report-8-2557">{ui.text("report-8-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-8-2559") && (
                              <tr
                                data-native-key="report-8-2559"
                                onClick={(event) => ui.activate("report-8-2559", event)}
                              >
                                <td data-native-key="report-8-2560">
                                  {ui.text("report-8-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-8-2562">
                                  {ui.text("report-8-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-8-2564">
                                  {ui.text("report-8-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-8-2566">{ui.text("report-8-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-8-2568", "\n  ")}
              </div>
              {ui.text("report-8-2569", "\n")}
              <div className={ui.className("report-8-2570", "rv")} data-native-key="report-8-2570">
                <div className={ui.className("report-8-2571", "rv-hero")} data-native-key="report-8-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-8-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-8-2572"
                    onClick={(event) => ui.activate("report-8-2572", event)}
                  >
                    {ui.text("report-8-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-8-2574", "rv-hrow")} data-native-key="report-8-2574">
                    <div className={ui.className("report-8-2575", "rv-htxt")} data-native-key="report-8-2575">
                      <span
                        className={ui.className("report-8-2576", "rv-no")}
                        data-native-key="report-8-2576"
                      >
                        {ui.text("report-8-2577", "REPORT 08")}
                      </span>
                      <h2
                        data-native-key="report-8-2578"
                        onClick={(event) => ui.fold("report-8-2578", event)}
                      >
                        {ui.text("report-8-2579", "Leave & comp-off")}
                      </h2>
                      <p data-native-key="report-8-2580">
                        {ui.text(
                          "report-8-2581",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-8-2582", "rv-dl")} data-native-key="report-8-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-8-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-8-2583"
                        onClick={(event) => ui.activate("report-8-2583", event)}
                      >
                        {ui.text("report-8-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-8-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-8-2585"
                        onClick={(event) => ui.activate("report-8-2585", event)}
                      >
                        {ui.text("report-8-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div className={ui.className("report-8-2587", "card rv-ctl")} data-native-key="report-8-2587">
                  <label data-native-key="report-8-2588">
                    {ui.text("report-8-2589", "Period")}
                    <select
                      className={ui.className("report-8-2590", "select")}
                      data-rv={"p"}
                      data-native-key="report-8-2590"
                      value={ui.value("report-8-2590", "all")}
                      onChange={(event) => ui.change("report-8-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-8-2591">
                        {ui.text("report-8-2592", "Whole report")}
                      </option>
                      <option data-native-key="report-8-2593">{ui.text("report-8-2594", "Today")}</option>
                      <option data-native-key="report-8-2595">{ui.text("report-8-2596", "Yesterday")}</option>
                      <option data-native-key="report-8-2597">{ui.text("report-8-2598", "This week")}</option>
                      <option data-native-key="report-8-2599">{ui.text("report-8-2600", "Last week")}</option>
                      <option data-native-key="report-8-2601">
                        {ui.text("report-8-2602", "This month")}
                      </option>
                      <option data-native-key="report-8-2603">
                        {ui.text("report-8-2604", "Last month")}
                      </option>
                      <option data-native-key="report-8-2605">
                        {ui.text("report-8-2606", "Last 3 months")}
                      </option>
                      <option data-native-key="report-8-2607">
                        {ui.text("report-8-2608", "Custom dates…")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-8-2609">
                    {ui.text("report-8-2610", "Member")}
                    <select
                      className={ui.className("report-8-2611", "select")}
                      data-rvf={"p"}
                      data-native-key="report-8-2611"
                      value={ui.value("report-8-2611", "")}
                      onChange={(event) => ui.change("report-8-2611", event.target.value, event)}
                    >
                      <option data-native-key="report-8-2612">{ui.text("report-8-2613", "All")}</option>
                      <option data-native-key="report-8-2614">{ui.text("report-8-2615", "Akshay")}</option>
                      <option data-native-key="report-8-2616">
                        {ui.text("report-8-2617", "Amit Patil")}
                      </option>
                      <option data-native-key="report-8-2618">{ui.text("report-8-2619", "Anil")}</option>
                      <option data-native-key="report-8-2620">
                        {ui.text("report-8-2621", "Bijay Nayak")}
                      </option>
                      <option data-native-key="report-8-2622">
                        {ui.text("report-8-2623", "Ravi Kumar")}
                      </option>
                      <option data-native-key="report-8-2624">{ui.text("report-8-2625", "Ravi Teja")}</option>
                      <option data-native-key="report-8-2626">
                        {ui.text("report-8-2627", "Sneha Verma")}
                      </option>
                      <option data-native-key="report-8-2628">
                        {ui.text("report-8-2629", "Swapnil Rawal")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-8-2630">
                    {ui.text("report-8-2631", "Type")}
                    <select
                      className={ui.className("report-8-2632", "select")}
                      data-rvf={"ty"}
                      data-native-key="report-8-2632"
                      value={ui.value("report-8-2632", "")}
                      onChange={(event) => ui.change("report-8-2632", event.target.value, event)}
                    >
                      <option data-native-key="report-8-2633">{ui.text("report-8-2634", "All")}</option>
                      <option data-native-key="report-8-2635">
                        {ui.text("report-8-2636", "Casual leave")}
                      </option>
                      <option data-native-key="report-8-2637">{ui.text("report-8-2638", "Comp-off")}</option>
                      <option data-native-key="report-8-2639">
                        {ui.text("report-8-2640", "Earned leave")}
                      </option>
                      <option data-native-key="report-8-2641">
                        {ui.text("report-8-2642", "Sick leave")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-8-2643">
                    {ui.text("report-8-2644", "Status")}
                    <select
                      className={ui.className("report-8-2645", "select")}
                      data-rvf={"st"}
                      data-native-key="report-8-2645"
                      value={ui.value("report-8-2645", "")}
                      onChange={(event) => ui.change("report-8-2645", event.target.value, event)}
                    >
                      <option data-native-key="report-8-2646">{ui.text("report-8-2647", "All")}</option>
                      <option data-native-key="report-8-2648">{ui.text("report-8-2649", "Approved")}</option>
                      <option data-native-key="report-8-2650">{ui.text("report-8-2651", "Rejected")}</option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-8-2652", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-8-2652"
                    onClick={(event) => ui.activate("report-8-2652", event)}
                  >
                    {ui.text("report-8-2653", "Reset")}
                  </button>
                  <div className={ui.className("report-8-2654", "rv-scope")} data-native-key="report-8-2654">
                    <b data-native-key="report-8-2655">
                      {ui.text(
                        "report-8-2656",
                        "Leave from 01-Jul-2026 to 03-Dec-2026 · balances as on 03-Dec-2026",
                      )}
                    </b>
                    {ui.text("report-8-2657", " · No filters (everything) · 46 of 46 rows")}
                    <span
                      className={ui.className("report-8-2658", "rv-hint")}
                      data-native-key="report-8-2658"
                    >
                      {ui.text("report-8-2659", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-8-2660", "rv-tiles")} data-native-key="report-8-2660">
                  <div
                    className={ui.className("report-8-2661", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Requests"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-8-2661"
                    onClick={(event) => ui.activate("report-8-2661", event)}
                  >
                    <div className={ui.className("report-8-2662", "l")} data-native-key="report-8-2662">
                      {ui.text("report-8-2663", "Requests")}
                    </div>
                    <div className={ui.className("report-8-2664", "v")} data-native-key="report-8-2664">
                      {ui.text("report-8-2665", "46")}
                    </div>
                    <div className={ui.className("report-8-2666", "s")} data-native-key="report-8-2666"></div>
                  </div>
                  <div
                    className={ui.className("report-8-2667", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Days approved"}
                    style={{ "--a": "#C08A1E", "--t": "#FBF1DC" }}
                    data-native-key="report-8-2667"
                    onClick={(event) => ui.activate("report-8-2667", event)}
                  >
                    <div className={ui.className("report-8-2668", "l")} data-native-key="report-8-2668">
                      {ui.text("report-8-2669", "Days approved")}
                    </div>
                    <div className={ui.className("report-8-2670", "v")} data-native-key="report-8-2670">
                      {ui.text("report-8-2671", "98.0")}
                    </div>
                    <div className={ui.className("report-8-2672", "s")} data-native-key="report-8-2672"></div>
                  </div>
                  <div
                    className={ui.className("report-8-2673", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind Pending"}
                    style={{ "--a": "#B4532A", "--t": "#F3F0E8" }}
                    data-native-key="report-8-2673"
                    onClick={(event) => ui.activate("report-8-2673", event)}
                  >
                    <div className={ui.className("report-8-2674", "l")} data-native-key="report-8-2674">
                      {ui.text("report-8-2675", "Pending")}
                    </div>
                    <div className={ui.className("report-8-2676", "v")} data-native-key="report-8-2676">
                      {ui.text("report-8-2677", "0")}
                    </div>
                    <div className={ui.className("report-8-2678", "s")} data-native-key="report-8-2678"></div>
                  </div>
                  <div
                    className={ui.className("report-8-2679", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Rejected"}
                    style={{ "--a": "#C0392B", "--t": "#FBE4E0" }}
                    data-native-key="report-8-2679"
                    onClick={(event) => ui.activate("report-8-2679", event)}
                  >
                    <div className={ui.className("report-8-2680", "l")} data-native-key="report-8-2680">
                      {ui.text("report-8-2681", "Rejected")}
                    </div>
                    <div className={ui.className("report-8-2682", "v")} data-native-key="report-8-2682">
                      {ui.text("report-8-2683", "2")}
                    </div>
                    <div className={ui.className("report-8-2684", "s")} data-native-key="report-8-2684"></div>
                  </div>
                  <div
                    className={ui.className("report-8-2685", "rv-tile")}
                    data-kpi={"4"}
                    title={"Click to see the rows behind Comp-off days used"}
                    style={{ "--a": "#6B4E8C", "--t": "#EEE8F3" }}
                    data-native-key="report-8-2685"
                    onClick={(event) => ui.activate("report-8-2685", event)}
                  >
                    <div className={ui.className("report-8-2686", "l")} data-native-key="report-8-2686">
                      {ui.text("report-8-2687", "Comp-off days used")}
                    </div>
                    <div className={ui.className("report-8-2688", "v")} data-native-key="report-8-2688">
                      {ui.text("report-8-2689", "13.0")}
                    </div>
                    <div className={ui.className("report-8-2690", "s")} data-native-key="report-8-2690"></div>
                  </div>
                </div>
                <div className={ui.className("report-8-2691", "rv-bd")} data-native-key="report-8-2691">
                  <div
                    className={ui.className("report-8-2692", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-8-2692"
                  >
                    <h4 data-native-key="report-8-2693" onClick={(event) => ui.fold("report-8-2693", event)}>
                      {ui.text("report-8-2694", "Days approved by type")}
                    </h4>
                    <div className={ui.className("report-8-2695", "sub")} data-native-key="report-8-2695">
                      {ui.text("report-8-2696", "Total days")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-8-2697"
                      onClick={(event) => ui.activate("report-8-2697", event)}
                    >
                      <path
                        className={ui.className("report-8-2698", "dd")}
                        data-dd={"0"}
                        data-cat={"Casual leave"}
                        d={"M92.00 12.00 A80 80 0 0 1 147.65 34.53 L126.78 56.08 A50 50 0 0 0 92.00 42.00 Z"}
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-8-2698"
                        onClick={(event) => ui.activate("report-8-2698", event)}
                      ></path>
                      <path
                        className={ui.className("report-8-2700", "dd")}
                        data-dd={"0"}
                        data-cat={"Sick leave"}
                        d={
                          "M147.65 34.53 A80 80 0 0 1 143.86 152.92 L124.41 130.07 A50 50 0 0 0 126.78 56.08 Z"
                        }
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-8-2700"
                        onClick={(event) => ui.activate("report-8-2700", event)}
                      ></path>
                      <path
                        className={ui.className("report-8-2702", "dd")}
                        data-dd={"0"}
                        data-cat={"Earned leave"}
                        d={
                          "M143.86 152.92 A80 80 0 0 1 32.78 38.22 L54.99 58.38 A50 50 0 0 0 124.41 130.07 Z"
                        }
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-8-2702"
                        onClick={(event) => ui.activate("report-8-2702", event)}
                      ></path>
                      <path
                        className={ui.className("report-8-2704", "dd")}
                        data-dd={"0"}
                        data-cat={"Comp-off"}
                        d={"M32.78 38.22 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 54.99 58.38 Z"}
                        fill={"#D4A017"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-8-2704"
                        onClick={(event) => ui.activate("report-8-2704", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-8-2706"
                      >
                        {ui.text("report-8-2707", "98.0")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-8-2708"
                      >
                        {ui.text("report-8-2709", "total")}
                      </text>
                      <g
                        className={ui.className("report-8-2710", "dd")}
                        data-dd={"0"}
                        data-cat={"Casual leave"}
                        data-native-key="report-8-2710"
                        onClick={(event) => ui.activate("report-8-2710", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-8-2711"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-8-2712"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2713"
                        >
                          {ui.text("report-8-2714", "Casual leave")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-8-2715"
                        >
                          {ui.text("report-8-2716", "12.0  ·  12%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2717", "dd")}
                        data-dd={"0"}
                        data-cat={"Sick leave"}
                        data-native-key="report-8-2717"
                        onClick={(event) => ui.activate("report-8-2717", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-8-2718"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-8-2719"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2720"
                        >
                          {ui.text("report-8-2721", "Sick leave")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-8-2722"
                        >
                          {ui.text("report-8-2723", "26.0  ·  27%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2724", "dd")}
                        data-dd={"0"}
                        data-cat={"Earned leave"}
                        data-native-key="report-8-2724"
                        onClick={(event) => ui.activate("report-8-2724", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-8-2725"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-8-2726"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2727"
                        >
                          {ui.text("report-8-2728", "Earned leave")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-8-2729"
                        >
                          {ui.text("report-8-2730", "47.0  ·  48%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2731", "dd")}
                        data-dd={"0"}
                        data-cat={"Comp-off"}
                        data-native-key="report-8-2731"
                        onClick={(event) => ui.activate("report-8-2731", event)}
                      >
                        <rect
                          x={"204"}
                          y={"73"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-8-2732"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"78"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#D4A017"}
                          data-native-key="report-8-2733"
                        ></rect>
                        <text
                          x={"230"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2734"
                        >
                          {ui.text("report-8-2735", "Comp-off")}
                        </text>
                        <text
                          x={"520"}
                          y={"88"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-8-2736"
                        >
                          {ui.text("report-8-2737", "13.0  ·  13%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-2738", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-8-2738"
                  >
                    <h4 data-native-key="report-8-2739" onClick={(event) => ui.fold("report-8-2739", event)}>
                      {ui.text("report-8-2740", "Days by member and type")}
                    </h4>
                    <div className={ui.className("report-8-2741", "sub")} data-native-key="report-8-2741">
                      {ui.text("report-8-2742", "Total days")}
                    </div>
                    <div className={ui.className("report-8-2743", "rvc-leg")} data-native-key="report-8-2743">
                      <span data-native-key="report-8-2744">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-8-2745"></i>
                        {ui.text("report-8-2746", "Casual leave")}
                      </span>
                      <span data-native-key="report-8-2747">
                        <i style={{ background: "#C08A1E" }} data-native-key="report-8-2748"></i>
                        {ui.text("report-8-2749", "Sick leave")}
                      </span>
                      <span data-native-key="report-8-2750">
                        <i style={{ background: "#2F5D8A" }} data-native-key="report-8-2751"></i>
                        {ui.text("report-8-2752", "Earned leave")}
                      </span>
                      <span data-native-key="report-8-2753">
                        <i style={{ background: "#B5462B" }} data-native-key="report-8-2754"></i>
                        {ui.text("report-8-2755", "Comp-off")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 212"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-8-2756"
                      onClick={(event) => ui.activate("report-8-2756", event)}
                    >
                      <g
                        className={ui.className("report-8-2757", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-8-2757"
                        onClick={(event) => ui.activate("report-8-2757", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2758"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2759"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2760"
                        >
                          {ui.text("report-8-2761", "Sneha Verma")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2762"
                        >
                          {ui.text("report-8-2763", "16.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2764", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Casual leave"}
                        x={"180"}
                        y={"7"}
                        width={"42.6"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-8-2764"
                        onClick={(event) => ui.activate("report-8-2764", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2766", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Sick leave"}
                        x={"222.6"}
                        y={"7"}
                        width={"99.39999999999999"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2766"
                        onClick={(event) => ui.activate("report-8-2766", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2768", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Earned leave"}
                        x={"322"}
                        y={"7"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-8-2768"
                        onClick={(event) => ui.activate("report-8-2768", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2770", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-sv={"Comp-off"}
                        x={"378.8"}
                        y={"7"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2770"
                        onClick={(event) => ui.activate("report-8-2770", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2772", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-native-key="report-8-2772"
                        onClick={(event) => ui.activate("report-8-2772", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2773"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2774"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2775"
                        >
                          {ui.text("report-8-2776", "Akshay")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2777"
                        >
                          {ui.text("report-8-2778", "9.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2779", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-sv={"Sick leave"}
                        x={"180"}
                        y={"33"}
                        width={"99.39999999999999"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2779"
                        onClick={(event) => ui.activate("report-8-2779", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2781", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-sv={"Comp-off"}
                        x={"279.4"}
                        y={"33"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2781"
                        onClick={(event) => ui.activate("report-8-2781", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2783", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-8-2783"
                        onClick={(event) => ui.activate("report-8-2783", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2784"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2785"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2786"
                        >
                          {ui.text("report-8-2787", "Ravi Kumar")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2788"
                        >
                          {ui.text("report-8-2789", "5.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2790", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Casual leave"}
                        x={"180"}
                        y={"59"}
                        width={"14.200000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-8-2790"
                        onClick={(event) => ui.activate("report-8-2790", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2792", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Sick leave"}
                        x={"194.2"}
                        y={"59"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2792"
                        onClick={(event) => ui.activate("report-8-2792", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2794", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-sv={"Comp-off"}
                        x={"222.6"}
                        y={"59"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2794"
                        onClick={(event) => ui.activate("report-8-2794", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2796", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-native-key="report-8-2796"
                        onClick={(event) => ui.activate("report-8-2796", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2797"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2799"
                        >
                          {ui.text("report-8-2800", "Anil")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2801"
                        >
                          {ui.text("report-8-2802", "9.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2803", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-sv={"Sick leave"}
                        x={"180"}
                        y={"85"}
                        width={"42.6"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2803"
                        onClick={(event) => ui.activate("report-8-2803", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2805", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-sv={"Earned leave"}
                        x={"222.6"}
                        y={"85"}
                        width={"71"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-8-2805"
                        onClick={(event) => ui.activate("report-8-2805", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2807", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-sv={"Comp-off"}
                        x={"293.6"}
                        y={"85"}
                        width={"14.200000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2807"
                        onClick={(event) => ui.activate("report-8-2807", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2809", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-native-key="report-8-2809"
                        onClick={(event) => ui.activate("report-8-2809", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2810"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2811"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2812"
                        >
                          {ui.text("report-8-2813", "Ravi Teja")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2814"
                        >
                          {ui.text("report-8-2815", "9.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2816", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-sv={"Casual leave"}
                        x={"180"}
                        y={"111"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-8-2816"
                        onClick={(event) => ui.activate("report-8-2816", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2818", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-sv={"Sick leave"}
                        x={"208.4"}
                        y={"111"}
                        width={"14.200000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2818"
                        onClick={(event) => ui.activate("report-8-2818", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2820", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-sv={"Earned leave"}
                        x={"222.6"}
                        y={"111"}
                        width={"85.2"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-8-2820"
                        onClick={(event) => ui.activate("report-8-2820", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2822", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-native-key="report-8-2822"
                        onClick={(event) => ui.activate("report-8-2822", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2823"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2824"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2825"
                        >
                          {ui.text("report-8-2826", "Bijay Nayak")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2827"
                        >
                          {ui.text("report-8-2828", "20.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2829", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"Casual leave"}
                        x={"180"}
                        y={"137"}
                        width={"14.200000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-8-2829"
                        onClick={(event) => ui.activate("report-8-2829", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2831", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"Sick leave"}
                        x={"194.2"}
                        y={"137"}
                        width={"14.200000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2831"
                        onClick={(event) => ui.activate("report-8-2831", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2833", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-sv={"Earned leave"}
                        x={"208.39999999999998"}
                        y={"137"}
                        width={"255.6"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-8-2833"
                        onClick={(event) => ui.activate("report-8-2833", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2835", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-native-key="report-8-2835"
                        onClick={(event) => ui.activate("report-8-2835", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2836"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2837"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2838"
                        >
                          {ui.text("report-8-2839", "Amit Patil")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2840"
                        >
                          {ui.text("report-8-2841", "13.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2842", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-sv={"Casual leave"}
                        x={"180"}
                        y={"163"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-8-2842"
                        onClick={(event) => ui.activate("report-8-2842", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2844", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-sv={"Sick leave"}
                        x={"208.4"}
                        y={"163"}
                        width={"14.200000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2844"
                        onClick={(event) => ui.activate("report-8-2844", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2846", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-sv={"Earned leave"}
                        x={"222.6"}
                        y={"163"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-8-2846"
                        onClick={(event) => ui.activate("report-8-2846", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2848", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-sv={"Comp-off"}
                        x={"336.2"}
                        y={"163"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2848"
                        onClick={(event) => ui.activate("report-8-2848", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2850", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-native-key="report-8-2850"
                        onClick={(event) => ui.activate("report-8-2850", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-8-2851"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-8-2852"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-8-2853"
                        >
                          {ui.text("report-8-2854", "Swapnil Rawal")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-8-2855"
                        >
                          {ui.text("report-8-2856", "17.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2857", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-sv={"Casual leave"}
                        x={"180"}
                        y={"189"}
                        width={"42.6"}
                        height={"16"}
                        rx={"0"}
                        fill={"#1B5E3F"}
                        data-native-key="report-8-2857"
                        onClick={(event) => ui.activate("report-8-2857", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2859", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-sv={"Sick leave"}
                        x={"222.6"}
                        y={"189"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#C08A1E"}
                        data-native-key="report-8-2859"
                        onClick={(event) => ui.activate("report-8-2859", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2861", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-sv={"Earned leave"}
                        x={"279.4"}
                        y={"189"}
                        width={"85.2"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-8-2861"
                        onClick={(event) => ui.activate("report-8-2861", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-8-2863", "dd")}
                        data-dd={"1"}
                        data-cat={"Swapnil Rawal"}
                        data-sv={"Comp-off"}
                        x={"364.59999999999997"}
                        y={"189"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2863"
                        onClick={(event) => ui.activate("report-8-2863", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-2865", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-8-2865"
                  >
                    <h4 data-native-key="report-8-2866" onClick={(event) => ui.fold("report-8-2866", event)}>
                      {ui.text("report-8-2867", "Leave days per month")}
                    </h4>
                    <div className={ui.className("report-8-2868", "sub")} data-native-key="report-8-2868">
                      {ui.text("report-8-2869", "Total days")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-8-2870"
                      onClick={(event) => ui.activate("report-8-2870", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2871"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2872"
                      >
                        {ui.text("report-8-2873", "0.0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2874"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2875"
                      >
                        {ui.text("report-8-2876", "12.5")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2877"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2878"
                      >
                        {ui.text("report-8-2879", "25.0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2880"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2881"
                      >
                        {ui.text("report-8-2882", "37.5")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2883"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2884"
                      >
                        {ui.text("report-8-2885", "50.0")}
                      </text>
                      <g
                        className={ui.className("report-8-2886", "dd")}
                        data-dd={"2"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-8-2886"
                        onClick={(event) => ui.activate("report-8-2886", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2887"
                        ></rect>
                        <text
                          x={"96.6"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2888"
                        >
                          {ui.text("report-8-2889", "Jul-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2890", "dd")}
                        data-dd={"2"}
                        data-cat={"Jul-2026"}
                        x={"79.6"}
                        y={"107.44"}
                        width={"34"}
                        height={"92.56"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2890"
                        onClick={(event) => ui.activate("report-8-2890", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2892", "dd")}
                        data-dd={"2"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-8-2892"
                        onClick={(event) => ui.activate("report-8-2892", event)}
                      >
                        <text
                          x={"96.6"}
                          y={"102.44"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2893"
                        >
                          {ui.text("report-8-2894", "26.0")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2895", "dd")}
                        data-dd={"2"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-8-2895"
                        onClick={(event) => ui.activate("report-8-2895", event)}
                      >
                        <rect
                          x={"147.2"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2896"
                        ></rect>
                        <text
                          x={"197.79999999999998"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2897"
                        >
                          {ui.text("report-8-2898", "Aug-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2899", "dd")}
                        data-dd={"2"}
                        data-cat={"Aug-2026"}
                        x={"180.79999999999998"}
                        y={"135.92000000000002"}
                        width={"34"}
                        height={"64.08"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2899"
                        onClick={(event) => ui.activate("report-8-2899", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2901", "dd")}
                        data-dd={"2"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-8-2901"
                        onClick={(event) => ui.activate("report-8-2901", event)}
                      >
                        <text
                          x={"197.79999999999998"}
                          y={"130.92000000000002"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2902"
                        >
                          {ui.text("report-8-2903", "18.0")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2904", "dd")}
                        data-dd={"2"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-8-2904"
                        onClick={(event) => ui.activate("report-8-2904", event)}
                      >
                        <rect
                          x={"248.4"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2905"
                        ></rect>
                        <text
                          x={"299"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2906"
                        >
                          {ui.text("report-8-2907", "Sep-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2908", "dd")}
                        data-dd={"2"}
                        data-cat={"Sep-2026"}
                        x={"282"}
                        y={"153.72"}
                        width={"34"}
                        height={"46.28"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2908"
                        onClick={(event) => ui.activate("report-8-2908", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2910", "dd")}
                        data-dd={"2"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-8-2910"
                        onClick={(event) => ui.activate("report-8-2910", event)}
                      >
                        <text
                          x={"299"}
                          y={"148.72"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2911"
                        >
                          {ui.text("report-8-2912", "13.0")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2913", "dd")}
                        data-dd={"2"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-8-2913"
                        onClick={(event) => ui.activate("report-8-2913", event)}
                      >
                        <rect
                          x={"349.6"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2914"
                        ></rect>
                        <text
                          x={"400.20000000000005"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2915"
                        >
                          {ui.text("report-8-2916", "Oct-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2917", "dd")}
                        data-dd={"2"}
                        data-cat={"Oct-2026"}
                        x={"383.20000000000005"}
                        y={"143.04"}
                        width={"34"}
                        height={"56.96"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2917"
                        onClick={(event) => ui.activate("report-8-2917", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2919", "dd")}
                        data-dd={"2"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-8-2919"
                        onClick={(event) => ui.activate("report-8-2919", event)}
                      >
                        <text
                          x={"400.20000000000005"}
                          y={"138.04"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2920"
                        >
                          {ui.text("report-8-2921", "16.0")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2922", "dd")}
                        data-dd={"2"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-8-2922"
                        onClick={(event) => ui.activate("report-8-2922", event)}
                      >
                        <rect
                          x={"450.8"}
                          y={"22"}
                          width={"101.2"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2923"
                        ></rect>
                        <text
                          x={"501.40000000000003"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2924"
                        >
                          {ui.text("report-8-2925", "Nov-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2926", "dd")}
                        data-dd={"2"}
                        data-cat={"Nov-2026"}
                        x={"484.40000000000003"}
                        y={"111"}
                        width={"34"}
                        height={"89"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-8-2926"
                        onClick={(event) => ui.activate("report-8-2926", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2928", "dd")}
                        data-dd={"2"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-8-2928"
                        onClick={(event) => ui.activate("report-8-2928", event)}
                      >
                        <text
                          x={"501.40000000000003"}
                          y={"106"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2929"
                        >
                          {ui.text("report-8-2930", "25.0")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-8-2931", "rv-card")}
                    style={{ "--a": "#2F5D8A" }}
                    data-native-key="report-8-2931"
                  >
                    <h4 data-native-key="report-8-2932" onClick={(event) => ui.fold("report-8-2932", event)}>
                      {ui.text("report-8-2933", "Requests by status")}
                    </h4>
                    <div className={ui.className("report-8-2934", "sub")} data-native-key="report-8-2934">
                      {ui.text("report-8-2935", "Count of rows")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-8-2936"
                      onClick={(event) => ui.activate("report-8-2936", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2937"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2938"
                      >
                        {ui.text("report-8-2939", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2940"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2941"
                      >
                        {ui.text("report-8-2942", "13")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2943"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2944"
                      >
                        {ui.text("report-8-2945", "25")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2946"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2947"
                      >
                        {ui.text("report-8-2948", "38")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-8-2949"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-8-2950"
                      >
                        {ui.text("report-8-2951", "50")}
                      </text>
                      <g
                        className={ui.className("report-8-2952", "dd")}
                        data-dd={"3"}
                        data-cat={"Approved"}
                        data-native-key="report-8-2952"
                        onClick={(event) => ui.activate("report-8-2952", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"253"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2953"
                        ></rect>
                        <text
                          x={"172.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2954"
                        >
                          {ui.text("report-8-2955", "Approved")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2956", "dd")}
                        data-dd={"3"}
                        data-cat={"Approved"}
                        x={"155.5"}
                        y={"43.359999999999985"}
                        width={"34"}
                        height={"156.64000000000001"}
                        rx={"3"}
                        fill={"#2E8B57"}
                        data-native-key="report-8-2956"
                        onClick={(event) => ui.activate("report-8-2956", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2958", "dd")}
                        data-dd={"3"}
                        data-cat={"Approved"}
                        data-native-key="report-8-2958"
                        onClick={(event) => ui.activate("report-8-2958", event)}
                      >
                        <text
                          x={"172.5"}
                          y={"38.359999999999985"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2959"
                        >
                          {ui.text("report-8-2960", "44")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-8-2961", "dd")}
                        data-dd={"3"}
                        data-cat={"Rejected"}
                        data-native-key="report-8-2961"
                        onClick={(event) => ui.activate("report-8-2961", event)}
                      >
                        <rect
                          x={"299"}
                          y={"22"}
                          width={"253"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-8-2962"
                        ></rect>
                        <text
                          x={"425.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-8-2963"
                        >
                          {ui.text("report-8-2964", "Rejected")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-8-2965", "dd")}
                        data-dd={"3"}
                        data-cat={"Rejected"}
                        x={"408.5"}
                        y={"192.88"}
                        width={"34"}
                        height={"7.12"}
                        rx={"3"}
                        fill={"#C0392B"}
                        data-native-key="report-8-2965"
                        onClick={(event) => ui.activate("report-8-2965", event)}
                      ></rect>
                      <g
                        className={ui.className("report-8-2967", "dd")}
                        data-dd={"3"}
                        data-cat={"Rejected"}
                        data-native-key="report-8-2967"
                        onClick={(event) => ui.activate("report-8-2967", event)}
                      >
                        <text
                          x={"425.5"}
                          y={"187.88"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-8-2968"
                        >
                          {ui.text("report-8-2969", "2")}
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-8-2970", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-8-2970"
                >
                  <h4 data-native-key="report-8-2971" onClick={(event) => ui.fold("report-8-2971", event)}>
                    {ui.text("report-8-2972", "All rows")}
                  </h4>
                  <div className={ui.className("report-8-2973", "sub")} data-native-key="report-8-2973">
                    {ui.text(
                      "report-8-2974",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leave › Requests, Leave › Comp-off",
                    )}
                  </div>
                  <div className={ui.className("report-8-2975", "rv-tbl")} data-native-key="report-8-2975">
                    <table className={ui.className("report-8-2976", "rv-t")} data-native-key="report-8-2976">
                      <thead data-native-key="report-8-2977">
                        <tr
                          data-native-key="report-8-2978"
                          onClick={(event) => ui.activate("report-8-2978", event)}
                        >
                          <th
                            className={ui.className("report-8-2979", "gs-h stk")}
                            data-rvs={"id"}
                            tabIndex={"0"}
                            title={"Sort by Request"}
                            aria-sort={"none"}
                            data-native-key="report-8-2979"
                            onClick={(event) => ui.activate("report-8-2979", event)}
                          >
                            {ui.text("report-8-2980", "Request")}
                          </th>
                          <th
                            className={ui.className("report-8-2981", "gs-h stk stk2")}
                            data-rvs={"p"}
                            tabIndex={"0"}
                            title={"Sort by Member"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-8-2981"
                            onClick={(event) => ui.activate("report-8-2981", event)}
                          >
                            {ui.text("report-8-2982", "Member")}
                          </th>
                          <th
                            className={ui.className("report-8-2983", "gs-h")}
                            data-rvs={"ty"}
                            tabIndex={"0"}
                            title={"Sort by Type"}
                            aria-sort={"none"}
                            data-native-key="report-8-2983"
                            onClick={(event) => ui.activate("report-8-2983", event)}
                          >
                            {ui.text("report-8-2984", "Type")}
                          </th>
                          <th
                            className={ui.className("report-8-2985", "gs-h")}
                            data-rvs={"f"}
                            tabIndex={"0"}
                            title={"Sort by From"}
                            aria-sort={"none"}
                            data-native-key="report-8-2985"
                            onClick={(event) => ui.activate("report-8-2985", event)}
                          >
                            {ui.text("report-8-2986", "From")}
                          </th>
                          <th
                            className={ui.className("report-8-2987", "gs-h")}
                            data-rvs={"t"}
                            tabIndex={"0"}
                            title={"Sort by To"}
                            aria-sort={"none"}
                            data-native-key="report-8-2987"
                            onClick={(event) => ui.activate("report-8-2987", event)}
                          >
                            {ui.text("report-8-2988", "To")}
                          </th>
                          <th
                            className={ui.className("report-8-2989", "r gs-h")}
                            data-rvs={"days"}
                            tabIndex={"0"}
                            title={"Sort by Days"}
                            aria-sort={"none"}
                            data-native-key="report-8-2989"
                            onClick={(event) => ui.activate("report-8-2989", event)}
                          >
                            {ui.text("report-8-2990", "Days")}
                          </th>
                          <th
                            className={ui.className("report-8-2991", "gs-h")}
                            data-rvs={"m"}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-8-2991"
                            onClick={(event) => ui.activate("report-8-2991", event)}
                          >
                            {ui.text("report-8-2992", "Month")}
                          </th>
                          <th
                            className={ui.className("report-8-2993", "gs-h")}
                            data-rvs={"st"}
                            tabIndex={"0"}
                            title={"Sort by Status"}
                            aria-sort={"none"}
                            data-native-key="report-8-2993"
                            onClick={(event) => ui.activate("report-8-2993", event)}
                          >
                            {ui.text("report-8-2994", "Status")}
                          </th>
                          <th
                            className={ui.className("report-8-2995", "gs-h")}
                            data-rvs={"ap"}
                            tabIndex={"0"}
                            title={"Sort by Approver"}
                            aria-sort={"none"}
                            data-native-key="report-8-2995"
                            onClick={(event) => ui.activate("report-8-2995", event)}
                          >
                            {ui.text("report-8-2996", "Approver")}
                          </th>
                          <th
                            className={ui.className("report-8-2997", "gs-h")}
                            data-rvs={"ap_on"}
                            tabIndex={"0"}
                            title={"Sort by Applied on"}
                            aria-sort={"none"}
                            data-native-key="report-8-2997"
                            onClick={(event) => ui.activate("report-8-2997", event)}
                          >
                            {ui.text("report-8-2998", "Applied on")}
                          </th>
                          <th
                            className={ui.className("report-8-2999", "w gs-h")}
                            data-rvs={"why"}
                            tabIndex={"0"}
                            title={"Sort by Reason"}
                            aria-sort={"none"}
                            data-native-key="report-8-2999"
                            onClick={(event) => ui.activate("report-8-2999", event)}
                          >
                            {ui.text("report-8-3000", "Reason")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-3001">
                        {ui.rows(
                          "report-8-3001",
                          <>
                            {ui.visible("report-8-3002") && (
                              <tr
                                data-native-key="report-8-3002"
                                onClick={(event) => ui.activate("report-8-3002", event)}
                              >
                                <td
                                  className={ui.className("report-8-3003", "stk")}
                                  data-native-key="report-8-3003"
                                >
                                  {ui.text("report-8-3004", "LV-0219")}
                                </td>
                                <td
                                  className={ui.className("report-8-3005", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3005"
                                >
                                  {ui.text("report-8-3006", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3007">
                                  {ui.text("report-8-3008", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3009">
                                  {ui.text("report-8-3010", "02-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3011">
                                  {ui.text("report-8-3012", "03-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3013", "r num")}
                                  data-native-key="report-8-3013"
                                >
                                  {ui.text("report-8-3014", "2.0")}
                                </td>
                                <td data-native-key="report-8-3015">
                                  {ui.text("report-8-3016", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3017">
                                  <span
                                    className={ui.className("report-8-3018", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3018"
                                  >
                                    {ui.text("report-8-3019", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3020">{ui.text("report-8-3021", "Dhiraj")}</td>
                                <td data-native-key="report-8-3022">
                                  {ui.text("report-8-3023", "26-Jun-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3024", "w")}
                                  data-native-key="report-8-3024"
                                >
                                  {ui.text("report-8-3025", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3026") && (
                              <tr
                                data-native-key="report-8-3026"
                                onClick={(event) => ui.activate("report-8-3026", event)}
                              >
                                <td
                                  className={ui.className("report-8-3027", "stk")}
                                  data-native-key="report-8-3027"
                                >
                                  {ui.text("report-8-3028", "LV-0217")}
                                </td>
                                <td
                                  className={ui.className("report-8-3029", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3029"
                                >
                                  {ui.text("report-8-3030", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3031">
                                  {ui.text("report-8-3032", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3033">
                                  {ui.text("report-8-3034", "03-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3035">
                                  {ui.text("report-8-3036", "08-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3037", "r num")}
                                  data-native-key="report-8-3037"
                                >
                                  {ui.text("report-8-3038", "6.0")}
                                </td>
                                <td data-native-key="report-8-3039">
                                  {ui.text("report-8-3040", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3041">
                                  <span
                                    className={ui.className("report-8-3042", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3042"
                                  >
                                    {ui.text("report-8-3043", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3044">{ui.text("report-8-3045", "Priya")}</td>
                                <td data-native-key="report-8-3046">
                                  {ui.text("report-8-3047", "28-Jun-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3048", "w")}
                                  data-native-key="report-8-3048"
                                >
                                  {ui.text("report-8-3049", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3050") && (
                              <tr
                                data-native-key="report-8-3050"
                                onClick={(event) => ui.activate("report-8-3050", event)}
                              >
                                <td
                                  className={ui.className("report-8-3051", "stk")}
                                  data-native-key="report-8-3051"
                                >
                                  {ui.text("report-8-3052", "LV-0220")}
                                </td>
                                <td
                                  className={ui.className("report-8-3053", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3053"
                                >
                                  {ui.text("report-8-3054", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3055">
                                  {ui.text("report-8-3056", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3057">
                                  {ui.text("report-8-3058", "06-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3059">
                                  {ui.text("report-8-3060", "07-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3061", "r num")}
                                  data-native-key="report-8-3061"
                                >
                                  {ui.text("report-8-3062", "2.0")}
                                </td>
                                <td data-native-key="report-8-3063">
                                  {ui.text("report-8-3064", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3065">
                                  <span
                                    className={ui.className("report-8-3066", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3066"
                                  >
                                    {ui.text("report-8-3067", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3068">{ui.text("report-8-3069", "Priya")}</td>
                                <td data-native-key="report-8-3070">
                                  {ui.text("report-8-3071", "03-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3072", "w")}
                                  data-native-key="report-8-3072"
                                >
                                  {ui.text("report-8-3073", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3074") && (
                              <tr
                                data-native-key="report-8-3074"
                                onClick={(event) => ui.activate("report-8-3074", event)}
                              >
                                <td
                                  className={ui.className("report-8-3075", "stk")}
                                  data-native-key="report-8-3075"
                                >
                                  {ui.text("report-8-3076", "LV-0226")}
                                </td>
                                <td
                                  className={ui.className("report-8-3077", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3077"
                                >
                                  {ui.text("report-8-3078", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-8-3079">
                                  {ui.text("report-8-3080", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3081">
                                  {ui.text("report-8-3082", "06-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3083">
                                  {ui.text("report-8-3084", "07-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3085", "r num")}
                                  data-native-key="report-8-3085"
                                >
                                  {ui.text("report-8-3086", "2.0")}
                                </td>
                                <td data-native-key="report-8-3087">
                                  {ui.text("report-8-3088", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3089">
                                  <span
                                    className={ui.className("report-8-3090", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3090"
                                  >
                                    {ui.text("report-8-3091", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3092">{ui.text("report-8-3093", "Priya")}</td>
                                <td data-native-key="report-8-3094">
                                  {ui.text("report-8-3095", "03-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3096", "w")}
                                  data-native-key="report-8-3096"
                                >
                                  {ui.text("report-8-3097", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3098") && (
                              <tr
                                data-native-key="report-8-3098"
                                onClick={(event) => ui.activate("report-8-3098", event)}
                              >
                                <td
                                  className={ui.className("report-8-3099", "stk")}
                                  data-native-key="report-8-3099"
                                >
                                  {ui.text("report-8-3100", "LV-0232")}
                                </td>
                                <td
                                  className={ui.className("report-8-3101", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3101"
                                >
                                  {ui.text("report-8-3102", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3103">
                                  {ui.text("report-8-3104", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3105">
                                  {ui.text("report-8-3106", "06-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3107">
                                  {ui.text("report-8-3108", "06-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3109", "r num")}
                                  data-native-key="report-8-3109"
                                >
                                  {ui.text("report-8-3110", "1.0")}
                                </td>
                                <td data-native-key="report-8-3111">
                                  {ui.text("report-8-3112", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3113">
                                  <span
                                    className={ui.className("report-8-3114", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3114"
                                  >
                                    {ui.text("report-8-3115", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3116">{ui.text("report-8-3117", "Priya")}</td>
                                <td data-native-key="report-8-3118">
                                  {ui.text("report-8-3119", "05-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3120", "w")}
                                  data-native-key="report-8-3120"
                                >
                                  {ui.text("report-8-3121", "Doctor visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3122") && (
                              <tr
                                data-native-key="report-8-3122"
                                onClick={(event) => ui.activate("report-8-3122", event)}
                              >
                                <td
                                  className={ui.className("report-8-3123", "stk")}
                                  data-native-key="report-8-3123"
                                >
                                  {ui.text("report-8-3124", "LV-0253")}
                                </td>
                                <td
                                  className={ui.className("report-8-3125", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3125"
                                >
                                  {ui.text("report-8-3126", "Akshay")}
                                </td>
                                <td data-native-key="report-8-3127">
                                  {ui.text("report-8-3128", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3129">
                                  {ui.text("report-8-3130", "14-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3131">
                                  {ui.text("report-8-3132", "15-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3133", "r num")}
                                  data-native-key="report-8-3133"
                                >
                                  {ui.text("report-8-3134", "2.0")}
                                </td>
                                <td data-native-key="report-8-3135">
                                  {ui.text("report-8-3136", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3137">
                                  <span
                                    className={ui.className("report-8-3138", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3138"
                                  >
                                    {ui.text("report-8-3139", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3140">{ui.text("report-8-3141", "Priya")}</td>
                                <td data-native-key="report-8-3142">
                                  {ui.text("report-8-3143", "11-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3144", "w")}
                                  data-native-key="report-8-3144"
                                >
                                  {ui.text("report-8-3145", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3146") && (
                              <tr
                                data-native-key="report-8-3146"
                                onClick={(event) => ui.activate("report-8-3146", event)}
                              >
                                <td
                                  className={ui.className("report-8-3147", "stk")}
                                  data-native-key="report-8-3147"
                                >
                                  {ui.text("report-8-3148", "LV-0231")}
                                </td>
                                <td
                                  className={ui.className("report-8-3149", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3149"
                                >
                                  {ui.text("report-8-3150", "Akshay")}
                                </td>
                                <td data-native-key="report-8-3151">
                                  {ui.text("report-8-3152", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3153">
                                  {ui.text("report-8-3154", "15-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3155">
                                  {ui.text("report-8-3156", "15-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3157", "r num")}
                                  data-native-key="report-8-3157"
                                >
                                  {ui.text("report-8-3158", "1.0")}
                                </td>
                                <td data-native-key="report-8-3159">
                                  {ui.text("report-8-3160", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3161">
                                  <span
                                    className={ui.className("report-8-3162", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3162"
                                  >
                                    {ui.text("report-8-3163", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3164">{ui.text("report-8-3165", "Priya")}</td>
                                <td data-native-key="report-8-3166">
                                  {ui.text("report-8-3167", "14-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3168", "w")}
                                  data-native-key="report-8-3168"
                                >
                                  {ui.text("report-8-3169", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3170") && (
                              <tr
                                data-native-key="report-8-3170"
                                onClick={(event) => ui.activate("report-8-3170", event)}
                              >
                                <td
                                  className={ui.className("report-8-3171", "stk")}
                                  data-native-key="report-8-3171"
                                >
                                  {ui.text("report-8-3172", "LV-0242")}
                                </td>
                                <td
                                  className={ui.className("report-8-3173", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3173"
                                >
                                  {ui.text("report-8-3174", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-8-3175">
                                  {ui.text("report-8-3176", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3177">
                                  {ui.text("report-8-3178", "18-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3179">
                                  {ui.text("report-8-3180", "19-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3181", "r num")}
                                  data-native-key="report-8-3181"
                                >
                                  {ui.text("report-8-3182", "2.0")}
                                </td>
                                <td data-native-key="report-8-3183">
                                  {ui.text("report-8-3184", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3185">
                                  <span
                                    className={ui.className("report-8-3186", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3186"
                                  >
                                    {ui.text("report-8-3187", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3188">{ui.text("report-8-3189", "Priya")}</td>
                                <td data-native-key="report-8-3190">
                                  {ui.text("report-8-3191", "17-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3192", "w")}
                                  data-native-key="report-8-3192"
                                >
                                  {ui.text("report-8-3193", "Fever")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3194") && (
                              <tr
                                data-native-key="report-8-3194"
                                onClick={(event) => ui.activate("report-8-3194", event)}
                              >
                                <td
                                  className={ui.className("report-8-3195", "stk")}
                                  data-native-key="report-8-3195"
                                >
                                  {ui.text("report-8-3196", "LV-0251")}
                                </td>
                                <td
                                  className={ui.className("report-8-3197", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3197"
                                >
                                  {ui.text("report-8-3198", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3199">
                                  {ui.text("report-8-3200", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3201">
                                  {ui.text("report-8-3202", "20-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3203">
                                  {ui.text("report-8-3204", "21-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3205", "r num")}
                                  data-native-key="report-8-3205"
                                >
                                  {ui.text("report-8-3206", "2.0")}
                                </td>
                                <td data-native-key="report-8-3207">
                                  {ui.text("report-8-3208", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3209">
                                  <span
                                    className={ui.className("report-8-3210", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-8-3210"
                                  >
                                    {ui.text("report-8-3211", "Rejected")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3212">{ui.text("report-8-3213", "Dhiraj")}</td>
                                <td data-native-key="report-8-3214">
                                  {ui.text("report-8-3215", "15-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3216", "w")}
                                  data-native-key="report-8-3216"
                                >
                                  {ui.text("report-8-3217", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3218") && (
                              <tr
                                data-native-key="report-8-3218"
                                onClick={(event) => ui.activate("report-8-3218", event)}
                              >
                                <td
                                  className={ui.className("report-8-3219", "stk")}
                                  data-native-key="report-8-3219"
                                >
                                  {ui.text("report-8-3220", "LV-0228")}
                                </td>
                                <td
                                  className={ui.className("report-8-3221", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3221"
                                >
                                  {ui.text("report-8-3222", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3223">
                                  {ui.text("report-8-3224", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3225">
                                  {ui.text("report-8-3226", "25-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3227">
                                  {ui.text("report-8-3228", "26-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3229", "r num")}
                                  data-native-key="report-8-3229"
                                >
                                  {ui.text("report-8-3230", "2.0")}
                                </td>
                                <td data-native-key="report-8-3231">
                                  {ui.text("report-8-3232", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3233">
                                  <span
                                    className={ui.className("report-8-3234", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3234"
                                  >
                                    {ui.text("report-8-3235", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3236">{ui.text("report-8-3237", "Priya")}</td>
                                <td data-native-key="report-8-3238">
                                  {ui.text("report-8-3239", "20-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3240", "w")}
                                  data-native-key="report-8-3240"
                                >
                                  {ui.text("report-8-3241", "Fever")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3242") && (
                              <tr
                                data-native-key="report-8-3242"
                                onClick={(event) => ui.activate("report-8-3242", event)}
                              >
                                <td
                                  className={ui.className("report-8-3243", "stk")}
                                  data-native-key="report-8-3243"
                                >
                                  {ui.text("report-8-3244", "LV-0248")}
                                </td>
                                <td
                                  className={ui.className("report-8-3245", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3245"
                                >
                                  {ui.text("report-8-3246", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-3247">
                                  {ui.text("report-8-3248", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3249">
                                  {ui.text("report-8-3250", "25-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3251">
                                  {ui.text("report-8-3252", "27-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3253", "r num")}
                                  data-native-key="report-8-3253"
                                >
                                  {ui.text("report-8-3254", "3.0")}
                                </td>
                                <td data-native-key="report-8-3255">
                                  {ui.text("report-8-3256", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3257">
                                  <span
                                    className={ui.className("report-8-3258", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3258"
                                  >
                                    {ui.text("report-8-3259", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3260">{ui.text("report-8-3261", "Dhiraj")}</td>
                                <td data-native-key="report-8-3262">
                                  {ui.text("report-8-3263", "20-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3264", "w")}
                                  data-native-key="report-8-3264"
                                >
                                  {ui.text("report-8-3265", "Family trip")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3266") && (
                              <tr
                                data-native-key="report-8-3266"
                                onClick={(event) => ui.activate("report-8-3266", event)}
                              >
                                <td
                                  className={ui.className("report-8-3267", "stk")}
                                  data-native-key="report-8-3267"
                                >
                                  {ui.text("report-8-3268", "LV-0211")}
                                </td>
                                <td
                                  className={ui.className("report-8-3269", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3269"
                                >
                                  {ui.text("report-8-3270", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3271">
                                  {ui.text("report-8-3272", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3273">
                                  {ui.text("report-8-3274", "27-Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3275">
                                  {ui.text("report-8-3276", "29-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3277", "r num")}
                                  data-native-key="report-8-3277"
                                >
                                  {ui.text("report-8-3278", "3.0")}
                                </td>
                                <td data-native-key="report-8-3279">
                                  {ui.text("report-8-3280", "Jul-2026")}
                                </td>
                                <td data-native-key="report-8-3281">
                                  <span
                                    className={ui.className("report-8-3282", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3282"
                                  >
                                    {ui.text("report-8-3283", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3284">{ui.text("report-8-3285", "Dhiraj")}</td>
                                <td data-native-key="report-8-3286">
                                  {ui.text("report-8-3287", "19-Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3288", "w")}
                                  data-native-key="report-8-3288"
                                >
                                  {ui.text("report-8-3289", "Doctor visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3290") && (
                              <tr
                                data-native-key="report-8-3290"
                                onClick={(event) => ui.activate("report-8-3290", event)}
                              >
                                <td
                                  className={ui.className("report-8-3291", "stk")}
                                  data-native-key="report-8-3291"
                                >
                                  {ui.text("report-8-3292", "LV-0250")}
                                </td>
                                <td
                                  className={ui.className("report-8-3293", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3293"
                                >
                                  {ui.text("report-8-3294", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-3295">
                                  {ui.text("report-8-3296", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3297">
                                  {ui.text("report-8-3298", "06-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3299">
                                  {ui.text("report-8-3300", "11-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3301", "r num")}
                                  data-native-key="report-8-3301"
                                >
                                  {ui.text("report-8-3302", "6.0")}
                                </td>
                                <td data-native-key="report-8-3303">
                                  {ui.text("report-8-3304", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3305">
                                  <span
                                    className={ui.className("report-8-3306", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3306"
                                  >
                                    {ui.text("report-8-3307", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3308">{ui.text("report-8-3309", "Dhiraj")}</td>
                                <td data-native-key="report-8-3310">
                                  {ui.text("report-8-3311", "04-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3312", "w")}
                                  data-native-key="report-8-3312"
                                >
                                  {ui.text("report-8-3313", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3314") && (
                              <tr
                                data-native-key="report-8-3314"
                                onClick={(event) => ui.activate("report-8-3314", event)}
                              >
                                <td
                                  className={ui.className("report-8-3315", "stk")}
                                  data-native-key="report-8-3315"
                                >
                                  {ui.text("report-8-3316", "LV-0224")}
                                </td>
                                <td
                                  className={ui.className("report-8-3317", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3317"
                                >
                                  {ui.text("report-8-3318", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3319">
                                  {ui.text("report-8-3320", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3321">
                                  {ui.text("report-8-3322", "10-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3323">
                                  {ui.text("report-8-3324", "11-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3325", "r num")}
                                  data-native-key="report-8-3325"
                                >
                                  {ui.text("report-8-3326", "2.0")}
                                </td>
                                <td data-native-key="report-8-3327">
                                  {ui.text("report-8-3328", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3329">
                                  <span
                                    className={ui.className("report-8-3330", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3330"
                                  >
                                    {ui.text("report-8-3331", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3332">{ui.text("report-8-3333", "Dhiraj")}</td>
                                <td data-native-key="report-8-3334">
                                  {ui.text("report-8-3335", "08-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3336", "w")}
                                  data-native-key="report-8-3336"
                                >
                                  {ui.text("report-8-3337", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3338") && (
                              <tr
                                data-native-key="report-8-3338"
                                onClick={(event) => ui.activate("report-8-3338", event)}
                              >
                                <td
                                  className={ui.className("report-8-3339", "stk")}
                                  data-native-key="report-8-3339"
                                >
                                  {ui.text("report-8-3340", "LV-0218")}
                                </td>
                                <td
                                  className={ui.className("report-8-3341", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3341"
                                >
                                  {ui.text("report-8-3342", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3343">
                                  {ui.text("report-8-3344", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3345">
                                  {ui.text("report-8-3346", "17-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3347">
                                  {ui.text("report-8-3348", "17-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3349", "r num")}
                                  data-native-key="report-8-3349"
                                >
                                  {ui.text("report-8-3350", "1.0")}
                                </td>
                                <td data-native-key="report-8-3351">
                                  {ui.text("report-8-3352", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3353">
                                  <span
                                    className={ui.className("report-8-3354", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3354"
                                  >
                                    {ui.text("report-8-3355", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3356">{ui.text("report-8-3357", "Priya")}</td>
                                <td data-native-key="report-8-3358">
                                  {ui.text("report-8-3359", "12-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3360", "w")}
                                  data-native-key="report-8-3360"
                                >
                                  {ui.text("report-8-3361", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3362") && (
                              <tr
                                data-native-key="report-8-3362"
                                onClick={(event) => ui.activate("report-8-3362", event)}
                              >
                                <td
                                  className={ui.className("report-8-3363", "stk")}
                                  data-native-key="report-8-3363"
                                >
                                  {ui.text("report-8-3364", "LV-0240")}
                                </td>
                                <td
                                  className={ui.className("report-8-3365", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3365"
                                >
                                  {ui.text("report-8-3366", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-8-3367">
                                  {ui.text("report-8-3368", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3369">
                                  {ui.text("report-8-3370", "17-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3371">
                                  {ui.text("report-8-3372", "18-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3373", "r num")}
                                  data-native-key="report-8-3373"
                                >
                                  {ui.text("report-8-3374", "2.0")}
                                </td>
                                <td data-native-key="report-8-3375">
                                  {ui.text("report-8-3376", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3377">
                                  <span
                                    className={ui.className("report-8-3378", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3378"
                                  >
                                    {ui.text("report-8-3379", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3380">{ui.text("report-8-3381", "Priya")}</td>
                                <td data-native-key="report-8-3382">
                                  {ui.text("report-8-3383", "11-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3384", "w")}
                                  data-native-key="report-8-3384"
                                >
                                  {ui.text("report-8-3385", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3386") && (
                              <tr
                                data-native-key="report-8-3386"
                                onClick={(event) => ui.activate("report-8-3386", event)}
                              >
                                <td
                                  className={ui.className("report-8-3387", "stk")}
                                  data-native-key="report-8-3387"
                                >
                                  {ui.text("report-8-3388", "LV-0221")}
                                </td>
                                <td
                                  className={ui.className("report-8-3389", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3389"
                                >
                                  {ui.text("report-8-3390", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-8-3391">
                                  {ui.text("report-8-3392", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3393">
                                  {ui.text("report-8-3394", "24-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3395">
                                  {ui.text("report-8-3396", "24-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3397", "r num")}
                                  data-native-key="report-8-3397"
                                >
                                  {ui.text("report-8-3398", "1.0")}
                                </td>
                                <td data-native-key="report-8-3399">
                                  {ui.text("report-8-3400", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3401">
                                  <span
                                    className={ui.className("report-8-3402", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3402"
                                  >
                                    {ui.text("report-8-3403", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3404">{ui.text("report-8-3405", "Priya")}</td>
                                <td data-native-key="report-8-3406">
                                  {ui.text("report-8-3407", "16-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3408", "w")}
                                  data-native-key="report-8-3408"
                                >
                                  {ui.text("report-8-3409", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3410") && (
                              <tr
                                data-native-key="report-8-3410"
                                onClick={(event) => ui.activate("report-8-3410", event)}
                              >
                                <td
                                  className={ui.className("report-8-3411", "stk")}
                                  data-native-key="report-8-3411"
                                >
                                  {ui.text("report-8-3412", "LV-0238")}
                                </td>
                                <td
                                  className={ui.className("report-8-3413", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3413"
                                >
                                  {ui.text("report-8-3414", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-3415">
                                  {ui.text("report-8-3416", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3417">
                                  {ui.text("report-8-3418", "26-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3419">
                                  {ui.text("report-8-3420", "26-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3421", "r num")}
                                  data-native-key="report-8-3421"
                                >
                                  {ui.text("report-8-3422", "1.0")}
                                </td>
                                <td data-native-key="report-8-3423">
                                  {ui.text("report-8-3424", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3425">
                                  <span
                                    className={ui.className("report-8-3426", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3426"
                                  >
                                    {ui.text("report-8-3427", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3428">{ui.text("report-8-3429", "Dhiraj")}</td>
                                <td data-native-key="report-8-3430">
                                  {ui.text("report-8-3431", "19-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3432", "w")}
                                  data-native-key="report-8-3432"
                                >
                                  {ui.text("report-8-3433", "Doctor visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3434") && (
                              <tr
                                data-native-key="report-8-3434"
                                onClick={(event) => ui.activate("report-8-3434", event)}
                              >
                                <td
                                  className={ui.className("report-8-3435", "stk")}
                                  data-native-key="report-8-3435"
                                >
                                  {ui.text("report-8-3436", "LV-0243")}
                                </td>
                                <td
                                  className={ui.className("report-8-3437", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3437"
                                >
                                  {ui.text("report-8-3438", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-3439">
                                  {ui.text("report-8-3440", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3441">
                                  {ui.text("report-8-3442", "27-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3443">
                                  {ui.text("report-8-3444", "29-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3445", "r num")}
                                  data-native-key="report-8-3445"
                                >
                                  {ui.text("report-8-3446", "3.0")}
                                </td>
                                <td data-native-key="report-8-3447">
                                  {ui.text("report-8-3448", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3449">
                                  <span
                                    className={ui.className("report-8-3450", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3450"
                                  >
                                    {ui.text("report-8-3451", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3452">{ui.text("report-8-3453", "Dhiraj")}</td>
                                <td data-native-key="report-8-3454">
                                  {ui.text("report-8-3455", "18-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3456", "w")}
                                  data-native-key="report-8-3456"
                                >
                                  {ui.text("report-8-3457", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3458") && (
                              <tr
                                data-native-key="report-8-3458"
                                onClick={(event) => ui.activate("report-8-3458", event)}
                              >
                                <td
                                  className={ui.className("report-8-3459", "stk")}
                                  data-native-key="report-8-3459"
                                >
                                  {ui.text("report-8-3460", "LV-0244")}
                                </td>
                                <td
                                  className={ui.className("report-8-3461", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3461"
                                >
                                  {ui.text("report-8-3462", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3463">
                                  {ui.text("report-8-3464", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3465">
                                  {ui.text("report-8-3466", "27-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3467">
                                  {ui.text("report-8-3468", "28-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3469", "r num")}
                                  data-native-key="report-8-3469"
                                >
                                  {ui.text("report-8-3470", "2.0")}
                                </td>
                                <td data-native-key="report-8-3471">
                                  {ui.text("report-8-3472", "Aug-2026")}
                                </td>
                                <td data-native-key="report-8-3473">
                                  <span
                                    className={ui.className("report-8-3474", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3474"
                                  >
                                    {ui.text("report-8-3475", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3476">{ui.text("report-8-3477", "Dhiraj")}</td>
                                <td data-native-key="report-8-3478">
                                  {ui.text("report-8-3479", "20-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3480", "w")}
                                  data-native-key="report-8-3480"
                                >
                                  {ui.text("report-8-3481", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3482") && (
                              <tr
                                data-native-key="report-8-3482"
                                onClick={(event) => ui.activate("report-8-3482", event)}
                              >
                                <td
                                  className={ui.className("report-8-3483", "stk")}
                                  data-native-key="report-8-3483"
                                >
                                  {ui.text("report-8-3484", "LV-0222")}
                                </td>
                                <td
                                  className={ui.className("report-8-3485", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3485"
                                >
                                  {ui.text("report-8-3486", "Anil")}
                                </td>
                                <td data-native-key="report-8-3487">
                                  {ui.text("report-8-3488", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3489">
                                  {ui.text("report-8-3490", "04-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3491">
                                  {ui.text("report-8-3492", "04-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3493", "r num")}
                                  data-native-key="report-8-3493"
                                >
                                  {ui.text("report-8-3494", "1.0")}
                                </td>
                                <td data-native-key="report-8-3495">
                                  {ui.text("report-8-3496", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3497">
                                  <span
                                    className={ui.className("report-8-3498", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3498"
                                  >
                                    {ui.text("report-8-3499", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3500">{ui.text("report-8-3501", "Dhiraj")}</td>
                                <td data-native-key="report-8-3502">
                                  {ui.text("report-8-3503", "30-Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3504", "w")}
                                  data-native-key="report-8-3504"
                                >
                                  {ui.text("report-8-3505", "Fever")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3506") && (
                              <tr
                                data-native-key="report-8-3506"
                                onClick={(event) => ui.activate("report-8-3506", event)}
                              >
                                <td
                                  className={ui.className("report-8-3507", "stk")}
                                  data-native-key="report-8-3507"
                                >
                                  {ui.text("report-8-3508", "LV-0241")}
                                </td>
                                <td
                                  className={ui.className("report-8-3509", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3509"
                                >
                                  {ui.text("report-8-3510", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-3511">
                                  {ui.text("report-8-3512", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3513">
                                  {ui.text("report-8-3514", "11-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3515">
                                  {ui.text("report-8-3516", "11-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3517", "r num")}
                                  data-native-key="report-8-3517"
                                >
                                  {ui.text("report-8-3518", "1.0")}
                                </td>
                                <td data-native-key="report-8-3519">
                                  {ui.text("report-8-3520", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3521">
                                  <span
                                    className={ui.className("report-8-3522", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3522"
                                  >
                                    {ui.text("report-8-3523", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3524">{ui.text("report-8-3525", "Dhiraj")}</td>
                                <td data-native-key="report-8-3526">
                                  {ui.text("report-8-3527", "07-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3528", "w")}
                                  data-native-key="report-8-3528"
                                >
                                  {ui.text("report-8-3529", "Doctor visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3530") && (
                              <tr
                                data-native-key="report-8-3530"
                                onClick={(event) => ui.activate("report-8-3530", event)}
                              >
                                <td
                                  className={ui.className("report-8-3531", "stk")}
                                  data-native-key="report-8-3531"
                                >
                                  {ui.text("report-8-3532", "LV-0225")}
                                </td>
                                <td
                                  className={ui.className("report-8-3533", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3533"
                                >
                                  {ui.text("report-8-3534", "Akshay")}
                                </td>
                                <td data-native-key="report-8-3535">
                                  {ui.text("report-8-3536", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3537">
                                  {ui.text("report-8-3538", "12-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3539">
                                  {ui.text("report-8-3540", "12-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3541", "r num")}
                                  data-native-key="report-8-3541"
                                >
                                  {ui.text("report-8-3542", "1.0")}
                                </td>
                                <td data-native-key="report-8-3543">
                                  {ui.text("report-8-3544", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3545">
                                  <span
                                    className={ui.className("report-8-3546", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3546"
                                  >
                                    {ui.text("report-8-3547", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3548">{ui.text("report-8-3549", "Priya")}</td>
                                <td data-native-key="report-8-3550">
                                  {ui.text("report-8-3551", "07-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3552", "w")}
                                  data-native-key="report-8-3552"
                                >
                                  {ui.text("report-8-3553", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3554") && (
                              <tr
                                data-native-key="report-8-3554"
                                onClick={(event) => ui.activate("report-8-3554", event)}
                              >
                                <td
                                  className={ui.className("report-8-3555", "stk")}
                                  data-native-key="report-8-3555"
                                >
                                  {ui.text("report-8-3556", "LV-0233")}
                                </td>
                                <td
                                  className={ui.className("report-8-3557", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3557"
                                >
                                  {ui.text("report-8-3558", "Akshay")}
                                </td>
                                <td data-native-key="report-8-3559">
                                  {ui.text("report-8-3560", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3561">
                                  {ui.text("report-8-3562", "16-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3563">
                                  {ui.text("report-8-3564", "16-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3565", "r num")}
                                  data-native-key="report-8-3565"
                                >
                                  {ui.text("report-8-3566", "1.0")}
                                </td>
                                <td data-native-key="report-8-3567">
                                  {ui.text("report-8-3568", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3569">
                                  <span
                                    className={ui.className("report-8-3570", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3570"
                                  >
                                    {ui.text("report-8-3571", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3572">{ui.text("report-8-3573", "Priya")}</td>
                                <td data-native-key="report-8-3574">
                                  {ui.text("report-8-3575", "14-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3576", "w")}
                                  data-native-key="report-8-3576"
                                >
                                  {ui.text("report-8-3577", "Fever")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3578") && (
                              <tr
                                data-native-key="report-8-3578"
                                onClick={(event) => ui.activate("report-8-3578", event)}
                              >
                                <td
                                  className={ui.className("report-8-3579", "stk")}
                                  data-native-key="report-8-3579"
                                >
                                  {ui.text("report-8-3580", "LV-0212")}
                                </td>
                                <td
                                  className={ui.className("report-8-3581", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3581"
                                >
                                  {ui.text("report-8-3582", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3583">
                                  {ui.text("report-8-3584", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3585">
                                  {ui.text("report-8-3586", "24-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3587">
                                  {ui.text("report-8-3588", "25-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3589", "r num")}
                                  data-native-key="report-8-3589"
                                >
                                  {ui.text("report-8-3590", "2.0")}
                                </td>
                                <td data-native-key="report-8-3591">
                                  {ui.text("report-8-3592", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3593">
                                  <span
                                    className={ui.className("report-8-3594", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3594"
                                  >
                                    {ui.text("report-8-3595", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3596">{ui.text("report-8-3597", "Priya")}</td>
                                <td data-native-key="report-8-3598">
                                  {ui.text("report-8-3599", "22-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3600", "w")}
                                  data-native-key="report-8-3600"
                                >
                                  {ui.text("report-8-3601", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3602") && (
                              <tr
                                data-native-key="report-8-3602"
                                onClick={(event) => ui.activate("report-8-3602", event)}
                              >
                                <td
                                  className={ui.className("report-8-3603", "stk")}
                                  data-native-key="report-8-3603"
                                >
                                  {ui.text("report-8-3604", "LV-0249")}
                                </td>
                                <td
                                  className={ui.className("report-8-3605", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3605"
                                >
                                  {ui.text("report-8-3606", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-8-3607">
                                  {ui.text("report-8-3608", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3609">
                                  {ui.text("report-8-3610", "28-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3611">
                                  {ui.text("report-8-3612", "28-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3613", "r num")}
                                  data-native-key="report-8-3613"
                                >
                                  {ui.text("report-8-3614", "1.0")}
                                </td>
                                <td data-native-key="report-8-3615">
                                  {ui.text("report-8-3616", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3617">
                                  <span
                                    className={ui.className("report-8-3618", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3618"
                                  >
                                    {ui.text("report-8-3619", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3620">{ui.text("report-8-3621", "Priya")}</td>
                                <td data-native-key="report-8-3622">
                                  {ui.text("report-8-3623", "19-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3624", "w")}
                                  data-native-key="report-8-3624"
                                >
                                  {ui.text("report-8-3625", "Bank and property work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3626") && (
                              <tr
                                data-native-key="report-8-3626"
                                onClick={(event) => ui.activate("report-8-3626", event)}
                              >
                                <td
                                  className={ui.className("report-8-3627", "stk")}
                                  data-native-key="report-8-3627"
                                >
                                  {ui.text("report-8-3628", "LV-0210")}
                                </td>
                                <td
                                  className={ui.className("report-8-3629", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3629"
                                >
                                  {ui.text("report-8-3630", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-3631">
                                  {ui.text("report-8-3632", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3633">
                                  {ui.text("report-8-3634", "29-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3635">
                                  {ui.text("report-8-3636", "02-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3637", "r num")}
                                  data-native-key="report-8-3637"
                                >
                                  {ui.text("report-8-3638", "4.0")}
                                </td>
                                <td data-native-key="report-8-3639">
                                  {ui.text("report-8-3640", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3641">
                                  <span
                                    className={ui.className("report-8-3642", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3642"
                                  >
                                    {ui.text("report-8-3643", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3644">{ui.text("report-8-3645", "Dhiraj")}</td>
                                <td data-native-key="report-8-3646">
                                  {ui.text("report-8-3647", "23-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3648", "w")}
                                  data-native-key="report-8-3648"
                                >
                                  {ui.text("report-8-3649", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3650") && (
                              <tr
                                data-native-key="report-8-3650"
                                onClick={(event) => ui.activate("report-8-3650", event)}
                              >
                                <td
                                  className={ui.className("report-8-3651", "stk")}
                                  data-native-key="report-8-3651"
                                >
                                  {ui.text("report-8-3652", "LV-0235")}
                                </td>
                                <td
                                  className={ui.className("report-8-3653", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3653"
                                >
                                  {ui.text("report-8-3654", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3655">
                                  {ui.text("report-8-3656", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3657">
                                  {ui.text("report-8-3658", "30-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3659">
                                  {ui.text("report-8-3660", "30-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3661", "r num")}
                                  data-native-key="report-8-3661"
                                >
                                  {ui.text("report-8-3662", "1.0")}
                                </td>
                                <td data-native-key="report-8-3663">
                                  {ui.text("report-8-3664", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3665">
                                  <span
                                    className={ui.className("report-8-3666", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3666"
                                  >
                                    {ui.text("report-8-3667", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3668">{ui.text("report-8-3669", "Priya")}</td>
                                <td data-native-key="report-8-3670">
                                  {ui.text("report-8-3671", "22-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3672", "w")}
                                  data-native-key="report-8-3672"
                                >
                                  {ui.text("report-8-3673", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3674") && (
                              <tr
                                data-native-key="report-8-3674"
                                onClick={(event) => ui.activate("report-8-3674", event)}
                              >
                                <td
                                  className={ui.className("report-8-3675", "stk")}
                                  data-native-key="report-8-3675"
                                >
                                  {ui.text("report-8-3676", "LV-0237")}
                                </td>
                                <td
                                  className={ui.className("report-8-3677", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3677"
                                >
                                  {ui.text("report-8-3678", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-3679">
                                  {ui.text("report-8-3680", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3681">
                                  {ui.text("report-8-3682", "30-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3683">
                                  {ui.text("report-8-3684", "30-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3685", "r num")}
                                  data-native-key="report-8-3685"
                                >
                                  {ui.text("report-8-3686", "1.0")}
                                </td>
                                <td data-native-key="report-8-3687">
                                  {ui.text("report-8-3688", "Sep-2026")}
                                </td>
                                <td data-native-key="report-8-3689">
                                  <span
                                    className={ui.className("report-8-3690", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3690"
                                  >
                                    {ui.text("report-8-3691", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3692">{ui.text("report-8-3693", "Dhiraj")}</td>
                                <td data-native-key="report-8-3694">
                                  {ui.text("report-8-3695", "25-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3696", "w")}
                                  data-native-key="report-8-3696"
                                >
                                  {ui.text("report-8-3697", "Bank and property work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3698") && (
                              <tr
                                data-native-key="report-8-3698"
                                onClick={(event) => ui.activate("report-8-3698", event)}
                              >
                                <td
                                  className={ui.className("report-8-3699", "stk")}
                                  data-native-key="report-8-3699"
                                >
                                  {ui.text("report-8-3700", "LV-0245")}
                                </td>
                                <td
                                  className={ui.className("report-8-3701", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3701"
                                >
                                  {ui.text("report-8-3702", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3703">
                                  {ui.text("report-8-3704", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3705">
                                  {ui.text("report-8-3706", "03-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3707">
                                  {ui.text("report-8-3708", "03-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3709", "r num")}
                                  data-native-key="report-8-3709"
                                >
                                  {ui.text("report-8-3710", "1.0")}
                                </td>
                                <td data-native-key="report-8-3711">
                                  {ui.text("report-8-3712", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3713">
                                  <span
                                    className={ui.className("report-8-3714", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3714"
                                  >
                                    {ui.text("report-8-3715", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3716">{ui.text("report-8-3717", "Priya")}</td>
                                <td data-native-key="report-8-3718">
                                  {ui.text("report-8-3719", "29-Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3720", "w")}
                                  data-native-key="report-8-3720"
                                >
                                  {ui.text("report-8-3721", "Family function")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3722") && (
                              <tr
                                data-native-key="report-8-3722"
                                onClick={(event) => ui.activate("report-8-3722", event)}
                              >
                                <td
                                  className={ui.className("report-8-3723", "stk")}
                                  data-native-key="report-8-3723"
                                >
                                  {ui.text("report-8-3724", "LV-0236")}
                                </td>
                                <td
                                  className={ui.className("report-8-3725", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3725"
                                >
                                  {ui.text("report-8-3726", "Anil")}
                                </td>
                                <td data-native-key="report-8-3727">
                                  {ui.text("report-8-3728", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3729">
                                  {ui.text("report-8-3730", "09-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3731">
                                  {ui.text("report-8-3732", "09-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3733", "r num")}
                                  data-native-key="report-8-3733"
                                >
                                  {ui.text("report-8-3734", "1.0")}
                                </td>
                                <td data-native-key="report-8-3735">
                                  {ui.text("report-8-3736", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3737">
                                  <span
                                    className={ui.className("report-8-3738", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3738"
                                  >
                                    {ui.text("report-8-3739", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3740">{ui.text("report-8-3741", "Dhiraj")}</td>
                                <td data-native-key="report-8-3742">
                                  {ui.text("report-8-3743", "02-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3744", "w")}
                                  data-native-key="report-8-3744"
                                >
                                  {ui.text("report-8-3745", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3746") && (
                              <tr
                                data-native-key="report-8-3746"
                                onClick={(event) => ui.activate("report-8-3746", event)}
                              >
                                <td
                                  className={ui.className("report-8-3747", "stk")}
                                  data-native-key="report-8-3747"
                                >
                                  {ui.text("report-8-3748", "LV-0239")}
                                </td>
                                <td
                                  className={ui.className("report-8-3749", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3749"
                                >
                                  {ui.text("report-8-3750", "Akshay")}
                                </td>
                                <td data-native-key="report-8-3751">
                                  {ui.text("report-8-3752", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3753">
                                  {ui.text("report-8-3754", "10-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3755">
                                  {ui.text("report-8-3756", "11-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3757", "r num")}
                                  data-native-key="report-8-3757"
                                >
                                  {ui.text("report-8-3758", "2.0")}
                                </td>
                                <td data-native-key="report-8-3759">
                                  {ui.text("report-8-3760", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3761">
                                  <span
                                    className={ui.className("report-8-3762", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3762"
                                  >
                                    {ui.text("report-8-3763", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3764">{ui.text("report-8-3765", "Priya")}</td>
                                <td data-native-key="report-8-3766">
                                  {ui.text("report-8-3767", "06-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3768", "w")}
                                  data-native-key="report-8-3768"
                                >
                                  {ui.text("report-8-3769", "Fever")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3770") && (
                              <tr
                                data-native-key="report-8-3770"
                                onClick={(event) => ui.activate("report-8-3770", event)}
                              >
                                <td
                                  className={ui.className("report-8-3771", "stk")}
                                  data-native-key="report-8-3771"
                                >
                                  {ui.text("report-8-3772", "LV-0247")}
                                </td>
                                <td
                                  className={ui.className("report-8-3773", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3773"
                                >
                                  {ui.text("report-8-3774", "Anil")}
                                </td>
                                <td data-native-key="report-8-3775">
                                  {ui.text("report-8-3776", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3777">
                                  {ui.text("report-8-3778", "12-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3779">
                                  {ui.text("report-8-3780", "13-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3781", "r num")}
                                  data-native-key="report-8-3781"
                                >
                                  {ui.text("report-8-3782", "2.0")}
                                </td>
                                <td data-native-key="report-8-3783">
                                  {ui.text("report-8-3784", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3785">
                                  <span
                                    className={ui.className("report-8-3786", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3786"
                                  >
                                    {ui.text("report-8-3787", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3788">{ui.text("report-8-3789", "Dhiraj")}</td>
                                <td data-native-key="report-8-3790">
                                  {ui.text("report-8-3791", "03-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3792", "w")}
                                  data-native-key="report-8-3792"
                                >
                                  {ui.text("report-8-3793", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3794") && (
                              <tr
                                data-native-key="report-8-3794"
                                onClick={(event) => ui.activate("report-8-3794", event)}
                              >
                                <td
                                  className={ui.className("report-8-3795", "stk")}
                                  data-native-key="report-8-3795"
                                >
                                  {ui.text("report-8-3796", "LV-0252")}
                                </td>
                                <td
                                  className={ui.className("report-8-3797", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3797"
                                >
                                  {ui.text("report-8-3798", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-3799">
                                  {ui.text("report-8-3800", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3801">
                                  {ui.text("report-8-3802", "12-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3803">
                                  {ui.text("report-8-3804", "12-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3805", "r num")}
                                  data-native-key="report-8-3805"
                                >
                                  {ui.text("report-8-3806", "1.0")}
                                </td>
                                <td data-native-key="report-8-3807">
                                  {ui.text("report-8-3808", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3809">
                                  <span
                                    className={ui.className("report-8-3810", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3810"
                                  >
                                    {ui.text("report-8-3811", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3812">{ui.text("report-8-3813", "Priya")}</td>
                                <td data-native-key="report-8-3814">
                                  {ui.text("report-8-3815", "08-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3816", "w")}
                                  data-native-key="report-8-3816"
                                >
                                  {ui.text("report-8-3817", "Viral infection")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3818") && (
                              <tr
                                data-native-key="report-8-3818"
                                onClick={(event) => ui.activate("report-8-3818", event)}
                              >
                                <td
                                  className={ui.className("report-8-3819", "stk")}
                                  data-native-key="report-8-3819"
                                >
                                  {ui.text("report-8-3820", "LV-0246")}
                                </td>
                                <td
                                  className={ui.className("report-8-3821", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3821"
                                >
                                  {ui.text("report-8-3822", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-3823">
                                  {ui.text("report-8-3824", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3825">
                                  {ui.text("report-8-3826", "17-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3827">
                                  {ui.text("report-8-3828", "17-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3829", "r num")}
                                  data-native-key="report-8-3829"
                                >
                                  {ui.text("report-8-3830", "1.0")}
                                </td>
                                <td data-native-key="report-8-3831">
                                  {ui.text("report-8-3832", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3833">
                                  <span
                                    className={ui.className("report-8-3834", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3834"
                                  >
                                    {ui.text("report-8-3835", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3836">{ui.text("report-8-3837", "Dhiraj")}</td>
                                <td data-native-key="report-8-3838">
                                  {ui.text("report-8-3839", "11-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3840", "w")}
                                  data-native-key="report-8-3840"
                                >
                                  {ui.text("report-8-3841", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3842") && (
                              <tr
                                data-native-key="report-8-3842"
                                onClick={(event) => ui.activate("report-8-3842", event)}
                              >
                                <td
                                  className={ui.className("report-8-3843", "stk")}
                                  data-native-key="report-8-3843"
                                >
                                  {ui.text("report-8-3844", "LV-0227")}
                                </td>
                                <td
                                  className={ui.className("report-8-3845", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3845"
                                >
                                  {ui.text("report-8-3846", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-3847">
                                  {ui.text("report-8-3848", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-3849">
                                  {ui.text("report-8-3850", "19-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3851">
                                  {ui.text("report-8-3852", "19-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3853", "r num")}
                                  data-native-key="report-8-3853"
                                >
                                  {ui.text("report-8-3854", "1.0")}
                                </td>
                                <td data-native-key="report-8-3855">
                                  {ui.text("report-8-3856", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3857">
                                  <span
                                    className={ui.className("report-8-3858", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3858"
                                  >
                                    {ui.text("report-8-3859", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3860">{ui.text("report-8-3861", "Dhiraj")}</td>
                                <td data-native-key="report-8-3862">
                                  {ui.text("report-8-3863", "13-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3864", "w")}
                                  data-native-key="report-8-3864"
                                >
                                  {ui.text("report-8-3865", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3866") && (
                              <tr
                                data-native-key="report-8-3866"
                                onClick={(event) => ui.activate("report-8-3866", event)}
                              >
                                <td
                                  className={ui.className("report-8-3867", "stk")}
                                  data-native-key="report-8-3867"
                                >
                                  {ui.text("report-8-3868", "LV-0234")}
                                </td>
                                <td
                                  className={ui.className("report-8-3869", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3869"
                                >
                                  {ui.text("report-8-3870", "Anil")}
                                </td>
                                <td data-native-key="report-8-3871">
                                  {ui.text("report-8-3872", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3873">
                                  {ui.text("report-8-3874", "28-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3875">
                                  {ui.text("report-8-3876", "01-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3877", "r num")}
                                  data-native-key="report-8-3877"
                                >
                                  {ui.text("report-8-3878", "5.0")}
                                </td>
                                <td data-native-key="report-8-3879">
                                  {ui.text("report-8-3880", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3881">
                                  <span
                                    className={ui.className("report-8-3882", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3882"
                                  >
                                    {ui.text("report-8-3883", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3884">{ui.text("report-8-3885", "Dhiraj")}</td>
                                <td data-native-key="report-8-3886">
                                  {ui.text("report-8-3887", "20-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3888", "w")}
                                  data-native-key="report-8-3888"
                                >
                                  {ui.text("report-8-3889", "Family trip")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3890") && (
                              <tr
                                data-native-key="report-8-3890"
                                onClick={(event) => ui.activate("report-8-3890", event)}
                              >
                                <td
                                  className={ui.className("report-8-3891", "stk")}
                                  data-native-key="report-8-3891"
                                >
                                  {ui.text("report-8-3892", "LV-0254")}
                                </td>
                                <td
                                  className={ui.className("report-8-3893", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3893"
                                >
                                  {ui.text("report-8-3894", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3895">
                                  {ui.text("report-8-3896", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3897">
                                  {ui.text("report-8-3898", "29-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3899">
                                  {ui.text("report-8-3900", "30-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3901", "r num")}
                                  data-native-key="report-8-3901"
                                >
                                  {ui.text("report-8-3902", "2.0")}
                                </td>
                                <td data-native-key="report-8-3903">
                                  {ui.text("report-8-3904", "Oct-2026")}
                                </td>
                                <td data-native-key="report-8-3905">
                                  <span
                                    className={ui.className("report-8-3906", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3906"
                                  >
                                    {ui.text("report-8-3907", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3908">{ui.text("report-8-3909", "Dhiraj")}</td>
                                <td data-native-key="report-8-3910">
                                  {ui.text("report-8-3911", "24-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3912", "w")}
                                  data-native-key="report-8-3912"
                                >
                                  {ui.text("report-8-3913", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3914") && (
                              <tr
                                data-native-key="report-8-3914"
                                onClick={(event) => ui.activate("report-8-3914", event)}
                              >
                                <td
                                  className={ui.className("report-8-3915", "stk")}
                                  data-native-key="report-8-3915"
                                >
                                  {ui.text("report-8-3916", "LV-0255")}
                                </td>
                                <td
                                  className={ui.className("report-8-3917", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3917"
                                >
                                  {ui.text("report-8-3918", "Akshay")}
                                </td>
                                <td data-native-key="report-8-3919">
                                  {ui.text("report-8-3920", "Sick leave")}
                                </td>
                                <td data-native-key="report-8-3921">
                                  {ui.text("report-8-3922", "07-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3923">
                                  {ui.text("report-8-3924", "08-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3925", "r num")}
                                  data-native-key="report-8-3925"
                                >
                                  {ui.text("report-8-3926", "2.0")}
                                </td>
                                <td data-native-key="report-8-3927">
                                  {ui.text("report-8-3928", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3929">
                                  <span
                                    className={ui.className("report-8-3930", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3930"
                                  >
                                    {ui.text("report-8-3931", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3932">{ui.text("report-8-3933", "Priya")}</td>
                                <td data-native-key="report-8-3934">
                                  {ui.text("report-8-3935", "31-Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3936", "w")}
                                  data-native-key="report-8-3936"
                                >
                                  {ui.text("report-8-3937", "Doctor visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3938") && (
                              <tr
                                data-native-key="report-8-3938"
                                onClick={(event) => ui.activate("report-8-3938", event)}
                              >
                                <td
                                  className={ui.className("report-8-3939", "stk")}
                                  data-native-key="report-8-3939"
                                >
                                  {ui.text("report-8-3940", "LV-0230")}
                                </td>
                                <td
                                  className={ui.className("report-8-3941", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3941"
                                >
                                  {ui.text("report-8-3942", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-3943">
                                  {ui.text("report-8-3944", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3945">
                                  {ui.text("report-8-3946", "10-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3947">
                                  {ui.text("report-8-3948", "14-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3949", "r num")}
                                  data-native-key="report-8-3949"
                                >
                                  {ui.text("report-8-3950", "5.0")}
                                </td>
                                <td data-native-key="report-8-3951">
                                  {ui.text("report-8-3952", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3953">
                                  <span
                                    className={ui.className("report-8-3954", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-3954"
                                  >
                                    {ui.text("report-8-3955", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3956">{ui.text("report-8-3957", "Dhiraj")}</td>
                                <td data-native-key="report-8-3958">
                                  {ui.text("report-8-3959", "04-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3960", "w")}
                                  data-native-key="report-8-3960"
                                >
                                  {ui.text("report-8-3961", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3962") && (
                              <tr
                                data-native-key="report-8-3962"
                                onClick={(event) => ui.activate("report-8-3962", event)}
                              >
                                <td
                                  className={ui.className("report-8-3963", "stk")}
                                  data-native-key="report-8-3963"
                                >
                                  {ui.text("report-8-3964", "LV-0215")}
                                </td>
                                <td
                                  className={ui.className("report-8-3965", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3965"
                                >
                                  {ui.text("report-8-3966", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-3967">
                                  {ui.text("report-8-3968", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-3969">
                                  {ui.text("report-8-3970", "16-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3971">
                                  {ui.text("report-8-3972", "18-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3973", "r num")}
                                  data-native-key="report-8-3973"
                                >
                                  {ui.text("report-8-3974", "3.0")}
                                </td>
                                <td data-native-key="report-8-3975">
                                  {ui.text("report-8-3976", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3977">
                                  <span
                                    className={ui.className("report-8-3978", "rv-pill")}
                                    style={{ background: "#FBE4E0", color: "#A3241F" }}
                                    data-native-key="report-8-3978"
                                  >
                                    {ui.text("report-8-3979", "Rejected")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-3980">{ui.text("report-8-3981", "Dhiraj")}</td>
                                <td data-native-key="report-8-3982">
                                  {ui.text("report-8-3983", "13-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3984", "w")}
                                  data-native-key="report-8-3984"
                                >
                                  {ui.text("report-8-3985", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-3986") && (
                              <tr
                                data-native-key="report-8-3986"
                                onClick={(event) => ui.activate("report-8-3986", event)}
                              >
                                <td
                                  className={ui.className("report-8-3987", "stk")}
                                  data-native-key="report-8-3987"
                                >
                                  {ui.text("report-8-3988", "LV-0214")}
                                </td>
                                <td
                                  className={ui.className("report-8-3989", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-3989"
                                >
                                  {ui.text("report-8-3990", "Amit Patil")}
                                </td>
                                <td data-native-key="report-8-3991">
                                  {ui.text("report-8-3992", "Comp-off")}
                                </td>
                                <td data-native-key="report-8-3993">
                                  {ui.text("report-8-3994", "19-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-3995">
                                  {ui.text("report-8-3996", "20-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-3997", "r num")}
                                  data-native-key="report-8-3997"
                                >
                                  {ui.text("report-8-3998", "2.0")}
                                </td>
                                <td data-native-key="report-8-3999">
                                  {ui.text("report-8-4000", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4001">
                                  <span
                                    className={ui.className("report-8-4002", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-4002"
                                  >
                                    {ui.text("report-8-4003", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-4004">{ui.text("report-8-4005", "Dhiraj")}</td>
                                <td data-native-key="report-8-4006">
                                  {ui.text("report-8-4007", "12-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4008", "w")}
                                  data-native-key="report-8-4008"
                                >
                                  {ui.text("report-8-4009", "Using comp-off earned on a Sunday site job")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4010") && (
                              <tr
                                data-native-key="report-8-4010"
                                onClick={(event) => ui.activate("report-8-4010", event)}
                              >
                                <td
                                  className={ui.className("report-8-4011", "stk")}
                                  data-native-key="report-8-4011"
                                >
                                  {ui.text("report-8-4012", "LV-0223")}
                                </td>
                                <td
                                  className={ui.className("report-8-4013", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4013"
                                >
                                  {ui.text("report-8-4014", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-4015">
                                  {ui.text("report-8-4016", "Casual leave")}
                                </td>
                                <td data-native-key="report-8-4017">
                                  {ui.text("report-8-4018", "20-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4019">
                                  {ui.text("report-8-4020", "20-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4021", "r num")}
                                  data-native-key="report-8-4021"
                                >
                                  {ui.text("report-8-4022", "1.0")}
                                </td>
                                <td data-native-key="report-8-4023">
                                  {ui.text("report-8-4024", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4025">
                                  <span
                                    className={ui.className("report-8-4026", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-4026"
                                  >
                                    {ui.text("report-8-4027", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-4028">{ui.text("report-8-4029", "Dhiraj")}</td>
                                <td data-native-key="report-8-4030">
                                  {ui.text("report-8-4031", "12-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4032", "w")}
                                  data-native-key="report-8-4032"
                                >
                                  {ui.text("report-8-4033", "Personal work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4034") && (
                              <tr
                                data-native-key="report-8-4034"
                                onClick={(event) => ui.activate("report-8-4034", event)}
                              >
                                <td
                                  className={ui.className("report-8-4035", "stk")}
                                  data-native-key="report-8-4035"
                                >
                                  {ui.text("report-8-4036", "LV-0216")}
                                </td>
                                <td
                                  className={ui.className("report-8-4037", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4037"
                                >
                                  {ui.text("report-8-4038", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-8-4039">
                                  {ui.text("report-8-4040", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-4041">
                                  {ui.text("report-8-4042", "21-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4043">
                                  {ui.text("report-8-4044", "26-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4045", "r num")}
                                  data-native-key="report-8-4045"
                                >
                                  {ui.text("report-8-4046", "6.0")}
                                </td>
                                <td data-native-key="report-8-4047">
                                  {ui.text("report-8-4048", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4049">
                                  <span
                                    className={ui.className("report-8-4050", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-4050"
                                  >
                                    {ui.text("report-8-4051", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-4052">{ui.text("report-8-4053", "Priya")}</td>
                                <td data-native-key="report-8-4054">
                                  {ui.text("report-8-4055", "14-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4056", "w")}
                                  data-native-key="report-8-4056"
                                >
                                  {ui.text("report-8-4057", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4058") && (
                              <tr
                                data-native-key="report-8-4058"
                                onClick={(event) => ui.activate("report-8-4058", event)}
                              >
                                <td
                                  className={ui.className("report-8-4059", "stk")}
                                  data-native-key="report-8-4059"
                                >
                                  {ui.text("report-8-4060", "LV-0229")}
                                </td>
                                <td
                                  className={ui.className("report-8-4061", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4061"
                                >
                                  {ui.text("report-8-4062", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-4063">
                                  {ui.text("report-8-4064", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-4065">
                                  {ui.text("report-8-4066", "23-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4067">
                                  {ui.text("report-8-4068", "26-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4069", "r num")}
                                  data-native-key="report-8-4069"
                                >
                                  {ui.text("report-8-4070", "4.0")}
                                </td>
                                <td data-native-key="report-8-4071">
                                  {ui.text("report-8-4072", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4073">
                                  <span
                                    className={ui.className("report-8-4074", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-4074"
                                  >
                                    {ui.text("report-8-4075", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-4076">{ui.text("report-8-4077", "Dhiraj")}</td>
                                <td data-native-key="report-8-4078">
                                  {ui.text("report-8-4079", "14-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4080", "w")}
                                  data-native-key="report-8-4080"
                                >
                                  {ui.text("report-8-4081", "Native place visit")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4082") && (
                              <tr
                                data-native-key="report-8-4082"
                                onClick={(event) => ui.activate("report-8-4082", event)}
                              >
                                <td
                                  className={ui.className("report-8-4083", "stk")}
                                  data-native-key="report-8-4083"
                                >
                                  {ui.text("report-8-4084", "LV-0213")}
                                </td>
                                <td
                                  className={ui.className("report-8-4085", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4085"
                                >
                                  {ui.text("report-8-4086", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-4087">
                                  {ui.text("report-8-4088", "Earned leave")}
                                </td>
                                <td data-native-key="report-8-4089">
                                  {ui.text("report-8-4090", "27-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4091">
                                  {ui.text("report-8-4092", "01-Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4093", "r num")}
                                  data-native-key="report-8-4093"
                                >
                                  {ui.text("report-8-4094", "5.0")}
                                </td>
                                <td data-native-key="report-8-4095">
                                  {ui.text("report-8-4096", "Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4097">
                                  <span
                                    className={ui.className("report-8-4098", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-8-4098"
                                  >
                                    {ui.text("report-8-4099", "Approved")}
                                  </span>
                                </td>
                                <td data-native-key="report-8-4100">{ui.text("report-8-4101", "Dhiraj")}</td>
                                <td data-native-key="report-8-4102">
                                  {ui.text("report-8-4103", "24-Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4104", "w")}
                                  data-native-key="report-8-4104"
                                >
                                  {ui.text("report-8-4105", "Family trip")}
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
                  className={ui.className("report-8-4106", "rv-card")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-8-4106"
                >
                  <h4 data-native-key="report-8-4107" onClick={(event) => ui.fold("report-8-4107", event)}>
                    {ui.text("report-8-4108", "Comp-off ledger · earned on week-offs and holidays")}
                  </h4>
                  <div className={ui.className("report-8-4109", "sub")} data-native-key="report-8-4109">
                    {ui.text(
                      "report-8-4110",
                      "1 day for 4.5 hours or more, half a day for less. The manager approves. Comp-off never expires. · not tied to the period",
                    )}
                  </div>
                  <div className={ui.className("report-8-4111", "rv-tbl")} data-native-key="report-8-4111">
                    <table className={ui.className("report-8-4112", "rv-t")} data-native-key="report-8-4112">
                      <thead data-native-key="report-8-4113">
                        <tr
                          data-native-key="report-8-4114"
                          onClick={(event) => ui.activate("report-8-4114", event)}
                        >
                          <th
                            className={ui.className("report-8-4115", "stk")}
                            data-native-key="report-8-4115"
                            onClick={(event) => ui.activate("report-8-4115", event)}
                          >
                            {ui.text("report-8-4116", "Claim")}
                          </th>
                          <th
                            className={ui.className("report-8-4117", "stk stk2")}
                            style={{ left: "0px" }}
                            data-native-key="report-8-4117"
                            onClick={(event) => ui.activate("report-8-4117", event)}
                          >
                            {ui.text("report-8-4118", "Member")}
                          </th>
                          <th
                            data-native-key="report-8-4119"
                            onClick={(event) => ui.activate("report-8-4119", event)}
                          >
                            {ui.text("report-8-4120", "Worked on")}
                          </th>
                          <th
                            data-native-key="report-8-4121"
                            onClick={(event) => ui.activate("report-8-4121", event)}
                          >
                            {ui.text("report-8-4122", "Day type")}
                          </th>
                          <th
                            className={ui.className("report-8-4123", "r")}
                            data-native-key="report-8-4123"
                            onClick={(event) => ui.activate("report-8-4123", event)}
                          >
                            {ui.text("report-8-4124", "Hours")}
                          </th>
                          <th
                            className={ui.className("report-8-4125", "r")}
                            data-native-key="report-8-4125"
                            onClick={(event) => ui.activate("report-8-4125", event)}
                          >
                            {ui.text("report-8-4126", "Days earned")}
                          </th>
                          <th
                            data-native-key="report-8-4127"
                            onClick={(event) => ui.activate("report-8-4127", event)}
                          >
                            {ui.text("report-8-4128", "Status")}
                          </th>
                          <th
                            data-native-key="report-8-4129"
                            onClick={(event) => ui.activate("report-8-4129", event)}
                          >
                            {ui.text("report-8-4130", "Approver")}
                          </th>
                          <th
                            data-native-key="report-8-4131"
                            onClick={(event) => ui.activate("report-8-4131", event)}
                          >
                            {ui.text("report-8-4132", "What was done")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-4133">
                        {ui.rows(
                          "report-8-4133",
                          <>
                            {ui.visible("report-8-4134") && (
                              <tr
                                data-native-key="report-8-4134"
                                onClick={(event) => ui.activate("report-8-4134", event)}
                              >
                                <td
                                  className={ui.className("report-8-4135", "stk")}
                                  data-native-key="report-8-4135"
                                >
                                  {ui.text("report-8-4136", "CO-028")}
                                </td>
                                <td
                                  className={ui.className("report-8-4137", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4137"
                                >
                                  {ui.text("report-8-4138", "Bijay Nayak")}
                                </td>
                                <td data-native-key="report-8-4139">
                                  {ui.text("report-8-4140", "15-Aug-2026")}
                                </td>
                                <td data-native-key="report-8-4141">
                                  {ui.text("report-8-4142", "Independence Day")}
                                </td>
                                <td
                                  className={ui.className("report-8-4143", "r num")}
                                  data-native-key="report-8-4143"
                                >
                                  {ui.text("report-8-4144", "8.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4145", "r num")}
                                  data-native-key="report-8-4145"
                                >
                                  {ui.text("report-8-4146", "1.0")}
                                </td>
                                <td data-native-key="report-8-4147">
                                  {ui.text("report-8-4148", "Approved")}
                                </td>
                                <td data-native-key="report-8-4149">{ui.text("report-8-4150", "Dhiraj")}</td>
                                <td data-native-key="report-8-4151">
                                  {ui.text("report-8-4152", "Commissioning on Independence Day")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4153") && (
                              <tr
                                data-native-key="report-8-4153"
                                onClick={(event) => ui.activate("report-8-4153", event)}
                              >
                                <td
                                  className={ui.className("report-8-4154", "stk")}
                                  data-native-key="report-8-4154"
                                >
                                  {ui.text("report-8-4155", "CO-026")}
                                </td>
                                <td
                                  className={ui.className("report-8-4156", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4156"
                                >
                                  {ui.text("report-8-4157", "Akshay")}
                                </td>
                                <td data-native-key="report-8-4158">
                                  {ui.text("report-8-4159", "14-Sep-2026")}
                                </td>
                                <td data-native-key="report-8-4160">
                                  {ui.text("report-8-4161", "Ganesh Chaturthi")}
                                </td>
                                <td
                                  className={ui.className("report-8-4162", "r num")}
                                  data-native-key="report-8-4162"
                                >
                                  {ui.text("report-8-4163", "5.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4164", "r num")}
                                  data-native-key="report-8-4164"
                                >
                                  {ui.text("report-8-4165", "1.0")}
                                </td>
                                <td data-native-key="report-8-4166">
                                  {ui.text("report-8-4167", "Approved")}
                                </td>
                                <td data-native-key="report-8-4168">{ui.text("report-8-4169", "Priya")}</td>
                                <td data-native-key="report-8-4170">
                                  {ui.text("report-8-4171", "Holiday cylinder delivery")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4172") && (
                              <tr
                                data-native-key="report-8-4172"
                                onClick={(event) => ui.activate("report-8-4172", event)}
                              >
                                <td
                                  className={ui.className("report-8-4173", "stk")}
                                  data-native-key="report-8-4173"
                                >
                                  {ui.text("report-8-4174", "CO-024")}
                                </td>
                                <td
                                  className={ui.className("report-8-4175", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4175"
                                >
                                  {ui.text("report-8-4176", "Anil")}
                                </td>
                                <td data-native-key="report-8-4177">
                                  {ui.text("report-8-4178", "04-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-4179">
                                  {ui.text("report-8-4180", "Week-off (Sunday)")}
                                </td>
                                <td
                                  className={ui.className("report-8-4181", "r num")}
                                  data-native-key="report-8-4181"
                                >
                                  {ui.text("report-8-4182", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4183", "r num")}
                                  data-native-key="report-8-4183"
                                >
                                  {ui.text("report-8-4184", "1.0")}
                                </td>
                                <td data-native-key="report-8-4185">
                                  {ui.text("report-8-4186", "Approved")}
                                </td>
                                <td data-native-key="report-8-4187">{ui.text("report-8-4188", "Dhiraj")}</td>
                                <td data-native-key="report-8-4189">
                                  {ui.text("report-8-4190", "Burner trial at a site on Sunday")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4191") && (
                              <tr
                                data-native-key="report-8-4191"
                                onClick={(event) => ui.activate("report-8-4191", event)}
                              >
                                <td
                                  className={ui.className("report-8-4192", "stk")}
                                  data-native-key="report-8-4192"
                                >
                                  {ui.text("report-8-4193", "CO-025")}
                                </td>
                                <td
                                  className={ui.className("report-8-4194", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4194"
                                >
                                  {ui.text("report-8-4195", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-4196">
                                  {ui.text("report-8-4197", "18-Oct-2026")}
                                </td>
                                <td data-native-key="report-8-4198">
                                  {ui.text("report-8-4199", "Week-off (Sunday)")}
                                </td>
                                <td
                                  className={ui.className("report-8-4200", "r num")}
                                  data-native-key="report-8-4200"
                                >
                                  {ui.text("report-8-4201", "9.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4202", "r num")}
                                  data-native-key="report-8-4202"
                                >
                                  {ui.text("report-8-4203", "1.0")}
                                </td>
                                <td data-native-key="report-8-4204">
                                  {ui.text("report-8-4205", "Approved")}
                                </td>
                                <td data-native-key="report-8-4206">{ui.text("report-8-4207", "Dhiraj")}</td>
                                <td data-native-key="report-8-4208">
                                  {ui.text("report-8-4209", "KNR plant shutdown work")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4210") && (
                              <tr
                                data-native-key="report-8-4210"
                                onClick={(event) => ui.activate("report-8-4210", event)}
                              >
                                <td
                                  className={ui.className("report-8-4211", "stk")}
                                  data-native-key="report-8-4211"
                                >
                                  {ui.text("report-8-4212", "CO-032")}
                                </td>
                                <td
                                  className={ui.className("report-8-4213", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4213"
                                >
                                  {ui.text("report-8-4214", "Anil")}
                                </td>
                                <td data-native-key="report-8-4215">
                                  {ui.text("report-8-4216", "08-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4217">{ui.text("report-8-4218", "Diwali")}</td>
                                <td
                                  className={ui.className("report-8-4219", "r num")}
                                  data-native-key="report-8-4219"
                                >
                                  {ui.text("report-8-4220", "5.5")}
                                </td>
                                <td
                                  className={ui.className("report-8-4221", "r num")}
                                  data-native-key="report-8-4221"
                                >
                                  {ui.text("report-8-4222", "1.0")}
                                </td>
                                <td data-native-key="report-8-4223">
                                  {ui.text("report-8-4224", "Approved")}
                                </td>
                                <td data-native-key="report-8-4225">{ui.text("report-8-4226", "Dhiraj")}</td>
                                <td data-native-key="report-8-4227">
                                  {ui.text(
                                    "report-8-4228",
                                    "Emergency burner fix at Annapurna Rice Mills on Diwali",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4229") && (
                              <tr
                                data-native-key="report-8-4229"
                                onClick={(event) => ui.activate("report-8-4229", event)}
                              >
                                <td
                                  className={ui.className("report-8-4230", "stk")}
                                  data-native-key="report-8-4230"
                                >
                                  {ui.text("report-8-4231", "CO-027")}
                                </td>
                                <td
                                  className={ui.className("report-8-4232", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4232"
                                >
                                  {ui.text("report-8-4233", "Ravi Teja")}
                                </td>
                                <td data-native-key="report-8-4234">
                                  {ui.text("report-8-4235", "08-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4236">{ui.text("report-8-4237", "Diwali")}</td>
                                <td
                                  className={ui.className("report-8-4238", "r num")}
                                  data-native-key="report-8-4238"
                                >
                                  {ui.text("report-8-4239", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4240", "r num")}
                                  data-native-key="report-8-4240"
                                >
                                  {ui.text("report-8-4241", "0.5")}
                                </td>
                                <td data-native-key="report-8-4242">
                                  {ui.text("report-8-4243", "Approved")}
                                </td>
                                <td data-native-key="report-8-4244">{ui.text("report-8-4245", "Priya")}</td>
                                <td data-native-key="report-8-4246">
                                  {ui.text("report-8-4247", "Diwali-day leak call")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4248") && (
                              <tr
                                data-native-key="report-8-4248"
                                onClick={(event) => ui.activate("report-8-4248", event)}
                              >
                                <td
                                  className={ui.className("report-8-4249", "stk")}
                                  data-native-key="report-8-4249"
                                >
                                  {ui.text("report-8-4250", "CO-033")}
                                </td>
                                <td
                                  className={ui.className("report-8-4251", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4251"
                                >
                                  {ui.text("report-8-4252", "Akshay")}
                                </td>
                                <td data-native-key="report-8-4253">
                                  {ui.text("report-8-4254", "15-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4255">
                                  {ui.text("report-8-4256", "Week-off (Sunday)")}
                                </td>
                                <td
                                  className={ui.className("report-8-4257", "r num")}
                                  data-native-key="report-8-4257"
                                >
                                  {ui.text("report-8-4258", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4259", "r num")}
                                  data-native-key="report-8-4259"
                                >
                                  {ui.text("report-8-4260", "1.0")}
                                </td>
                                <td data-native-key="report-8-4261">
                                  {ui.text("report-8-4262", "Approved")}
                                </td>
                                <td data-native-key="report-8-4263">{ui.text("report-8-4264", "Priya")}</td>
                                <td data-native-key="report-8-4265">
                                  {ui.text("report-8-4266", "Hotel Minerva Grand trial set-up on a Sunday")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4267") && (
                              <tr
                                data-native-key="report-8-4267"
                                onClick={(event) => ui.activate("report-8-4267", event)}
                              >
                                <td
                                  className={ui.className("report-8-4268", "stk")}
                                  data-native-key="report-8-4268"
                                >
                                  {ui.text("report-8-4269", "CO-034")}
                                </td>
                                <td
                                  className={ui.className("report-8-4270", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4270"
                                >
                                  {ui.text("report-8-4271", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-8-4272">
                                  {ui.text("report-8-4273", "22-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4274">
                                  {ui.text("report-8-4275", "Week-off (Sunday)")}
                                </td>
                                <td
                                  className={ui.className("report-8-4276", "r num")}
                                  data-native-key="report-8-4276"
                                >
                                  {ui.text("report-8-4277", "3.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4278", "r num")}
                                  data-native-key="report-8-4278"
                                >
                                  {ui.text("report-8-4279", "0.5")}
                                </td>
                                <td data-native-key="report-8-4280">{ui.text("report-8-4281", "Pending")}</td>
                                <td data-native-key="report-8-4282">{ui.text("report-8-4283", "Priya")}</td>
                                <td data-native-key="report-8-4284">
                                  {ui.text(
                                    "report-8-4285",
                                    "Plant visit at Deccan Alloys — only day the plant head was free",
                                  )}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4286") && (
                              <tr
                                data-native-key="report-8-4286"
                                onClick={(event) => ui.activate("report-8-4286", event)}
                              >
                                <td
                                  className={ui.className("report-8-4287", "stk")}
                                  data-native-key="report-8-4287"
                                >
                                  {ui.text("report-8-4288", "CO-035")}
                                </td>
                                <td
                                  className={ui.className("report-8-4289", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4289"
                                >
                                  {ui.text("report-8-4290", "Swapnil Rawal")}
                                </td>
                                <td data-native-key="report-8-4291">
                                  {ui.text("report-8-4292", "28-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4293">
                                  {ui.text("report-8-4294", "Week-off")}
                                </td>
                                <td
                                  className={ui.className("report-8-4295", "r num")}
                                  data-native-key="report-8-4295"
                                >
                                  {ui.text("report-8-4296", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4297", "r num")}
                                  data-native-key="report-8-4297"
                                >
                                  {ui.text("report-8-4298", "0.5")}
                                </td>
                                <td data-native-key="report-8-4299">{ui.text("report-8-4300", "Pending")}</td>
                                <td data-native-key="report-8-4301">{ui.text("report-8-4302", "Priya")}</td>
                                <td data-native-key="report-8-4303">
                                  {ui.text("report-8-4304", "Month-end GST filing (Saturday is my week-off)")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4305") && (
                              <tr
                                data-native-key="report-8-4305"
                                onClick={(event) => ui.activate("report-8-4305", event)}
                              >
                                <td
                                  className={ui.className("report-8-4306", "stk")}
                                  data-native-key="report-8-4306"
                                >
                                  {ui.text("report-8-4307", "CO-031")}
                                </td>
                                <td
                                  className={ui.className("report-8-4308", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4308"
                                >
                                  {ui.text("report-8-4309", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-8-4310">
                                  {ui.text("report-8-4311", "29-Nov-2026")}
                                </td>
                                <td data-native-key="report-8-4312">
                                  {ui.text("report-8-4313", "Week-off (Sunday)")}
                                </td>
                                <td
                                  className={ui.className("report-8-4314", "r num")}
                                  data-native-key="report-8-4314"
                                >
                                  {ui.text("report-8-4315", "8.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4316", "r num")}
                                  data-native-key="report-8-4316"
                                >
                                  {ui.text("report-8-4317", "1.0")}
                                </td>
                                <td data-native-key="report-8-4318">
                                  {ui.text("report-8-4319", "Approved")}
                                </td>
                                <td data-native-key="report-8-4320">{ui.text("report-8-4321", "Priya")}</td>
                                <td data-native-key="report-8-4322">
                                  {ui.text(
                                    "report-8-4323",
                                    "Cylinder bank hook-up at Krupa Tiffin Centre before their Monday opening",
                                  )}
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
                  className={ui.className("report-8-4324", "rv-card")}
                  style={{ "--a": "#6B4E8C" }}
                  data-native-key="report-8-4324"
                >
                  <h4 data-native-key="report-8-4325" onClick={(event) => ui.fold("report-8-4325", event)}>
                    {ui.text("report-8-4326", "Leave balances as on 03-Dec-2026")}
                  </h4>
                  <div className={ui.className("report-8-4327", "sub")} data-native-key="report-8-4327">
                    {ui.text(
                      "report-8-4328",
                      "Entitlement for 2026. Comp-off balance carries forward with no expiry. · not tied to the period",
                    )}
                  </div>
                  <div className={ui.className("report-8-4329", "rv-tbl")} data-native-key="report-8-4329">
                    <table className={ui.className("report-8-4330", "rv-t")} data-native-key="report-8-4330">
                      <thead data-native-key="report-8-4331">
                        <tr
                          data-native-key="report-8-4332"
                          onClick={(event) => ui.activate("report-8-4332", event)}
                        >
                          <th
                            className={ui.className("report-8-4333", "stk")}
                            data-native-key="report-8-4333"
                            onClick={(event) => ui.activate("report-8-4333", event)}
                          >
                            {ui.text("report-8-4334", "Member")}
                          </th>
                          <th
                            className={ui.className("report-8-4335", "r stk stk2")}
                            style={{ left: "0px" }}
                            data-native-key="report-8-4335"
                            onClick={(event) => ui.activate("report-8-4335", event)}
                          >
                            {ui.text("report-8-4336", "CL")}
                          </th>
                          <th
                            className={ui.className("report-8-4337", "r")}
                            data-native-key="report-8-4337"
                            onClick={(event) => ui.activate("report-8-4337", event)}
                          >
                            {ui.text("report-8-4338", "CL used")}
                          </th>
                          <th
                            className={ui.className("report-8-4339", "r")}
                            data-native-key="report-8-4339"
                            onClick={(event) => ui.activate("report-8-4339", event)}
                          >
                            {ui.text("report-8-4340", "CL left")}
                          </th>
                          <th
                            className={ui.className("report-8-4341", "r")}
                            data-native-key="report-8-4341"
                            onClick={(event) => ui.activate("report-8-4341", event)}
                          >
                            {ui.text("report-8-4342", "SL")}
                          </th>
                          <th
                            className={ui.className("report-8-4343", "r")}
                            data-native-key="report-8-4343"
                            onClick={(event) => ui.activate("report-8-4343", event)}
                          >
                            {ui.text("report-8-4344", "SL used")}
                          </th>
                          <th
                            className={ui.className("report-8-4345", "r")}
                            data-native-key="report-8-4345"
                            onClick={(event) => ui.activate("report-8-4345", event)}
                          >
                            {ui.text("report-8-4346", "SL left")}
                          </th>
                          <th
                            className={ui.className("report-8-4347", "r")}
                            data-native-key="report-8-4347"
                            onClick={(event) => ui.activate("report-8-4347", event)}
                          >
                            {ui.text("report-8-4348", "EL")}
                          </th>
                          <th
                            className={ui.className("report-8-4349", "r")}
                            data-native-key="report-8-4349"
                            onClick={(event) => ui.activate("report-8-4349", event)}
                          >
                            {ui.text("report-8-4350", "EL used")}
                          </th>
                          <th
                            className={ui.className("report-8-4351", "r")}
                            data-native-key="report-8-4351"
                            onClick={(event) => ui.activate("report-8-4351", event)}
                          >
                            {ui.text("report-8-4352", "EL left")}
                          </th>
                          <th
                            className={ui.className("report-8-4353", "r")}
                            data-native-key="report-8-4353"
                            onClick={(event) => ui.activate("report-8-4353", event)}
                          >
                            {ui.text("report-8-4354", "Comp-off earned")}
                          </th>
                          <th
                            className={ui.className("report-8-4355", "r")}
                            data-native-key="report-8-4355"
                            onClick={(event) => ui.activate("report-8-4355", event)}
                          >
                            {ui.text("report-8-4356", "Comp-off used")}
                          </th>
                          <th
                            className={ui.className("report-8-4357", "r")}
                            data-native-key="report-8-4357"
                            onClick={(event) => ui.activate("report-8-4357", event)}
                          >
                            {ui.text("report-8-4358", "Comp-off left")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-8-4359">
                        {ui.rows(
                          "report-8-4359",
                          <>
                            {ui.visible("report-8-4360") && (
                              <tr
                                data-native-key="report-8-4360"
                                onClick={(event) => ui.activate("report-8-4360", event)}
                              >
                                <td
                                  className={ui.className("report-8-4361", "stk")}
                                  data-native-key="report-8-4361"
                                >
                                  {ui.text("report-8-4362", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-8-4363", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4363"
                                >
                                  {ui.text("report-8-4364", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4365", "r num")}
                                  data-native-key="report-8-4365"
                                >
                                  {ui.text("report-8-4366", "3.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4367", "r num")}
                                  data-native-key="report-8-4367"
                                >
                                  {ui.text("report-8-4368", "9.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4369", "r num")}
                                  data-native-key="report-8-4369"
                                >
                                  {ui.text("report-8-4370", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4371", "r num")}
                                  data-native-key="report-8-4371"
                                >
                                  {ui.text("report-8-4372", "7.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4373", "r num")}
                                  data-native-key="report-8-4373"
                                >
                                  {ui.text("report-8-4374", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4375", "r num")}
                                  data-native-key="report-8-4375"
                                >
                                  {ui.text("report-8-4376", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4377", "r num")}
                                  data-native-key="report-8-4377"
                                >
                                  {ui.text("report-8-4378", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4379", "r num")}
                                  data-native-key="report-8-4379"
                                >
                                  {ui.text("report-8-4380", "11.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4381", "r num")}
                                  data-native-key="report-8-4381"
                                >
                                  {ui.text("report-8-4382", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4383", "r num")}
                                  data-native-key="report-8-4383"
                                >
                                  {ui.text("report-8-4384", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4385", "r num")}
                                  data-native-key="report-8-4385"
                                >
                                  {ui.text("report-8-4386", "-1.0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4387") && (
                              <tr
                                data-native-key="report-8-4387"
                                onClick={(event) => ui.activate("report-8-4387", event)}
                              >
                                <td
                                  className={ui.className("report-8-4388", "stk")}
                                  data-native-key="report-8-4388"
                                >
                                  {ui.text("report-8-4389", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-8-4390", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4390"
                                >
                                  {ui.text("report-8-4391", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4392", "r num")}
                                  data-native-key="report-8-4392"
                                >
                                  {ui.text("report-8-4393", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4394", "r num")}
                                  data-native-key="report-8-4394"
                                >
                                  {ui.text("report-8-4395", "12.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4396", "r num")}
                                  data-native-key="report-8-4396"
                                >
                                  {ui.text("report-8-4397", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4398", "r num")}
                                  data-native-key="report-8-4398"
                                >
                                  {ui.text("report-8-4399", "7.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4400", "r num")}
                                  data-native-key="report-8-4400"
                                >
                                  {ui.text("report-8-4401", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4402", "r num")}
                                  data-native-key="report-8-4402"
                                >
                                  {ui.text("report-8-4403", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4404", "r num")}
                                  data-native-key="report-8-4404"
                                >
                                  {ui.text("report-8-4405", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4406", "r num")}
                                  data-native-key="report-8-4406"
                                >
                                  {ui.text("report-8-4407", "15.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4408", "r num")}
                                  data-native-key="report-8-4408"
                                >
                                  {ui.text("report-8-4409", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4410", "r num")}
                                  data-native-key="report-8-4410"
                                >
                                  {ui.text("report-8-4411", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4412", "r num")}
                                  data-native-key="report-8-4412"
                                >
                                  {ui.text("report-8-4413", "0.0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4414") && (
                              <tr
                                data-native-key="report-8-4414"
                                onClick={(event) => ui.activate("report-8-4414", event)}
                              >
                                <td
                                  className={ui.className("report-8-4415", "stk")}
                                  data-native-key="report-8-4415"
                                >
                                  {ui.text("report-8-4416", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-8-4417", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4417"
                                >
                                  {ui.text("report-8-4418", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4419", "r num")}
                                  data-native-key="report-8-4419"
                                >
                                  {ui.text("report-8-4420", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4421", "r num")}
                                  data-native-key="report-8-4421"
                                >
                                  {ui.text("report-8-4422", "11.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4423", "r num")}
                                  data-native-key="report-8-4423"
                                >
                                  {ui.text("report-8-4424", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4425", "r num")}
                                  data-native-key="report-8-4425"
                                >
                                  {ui.text("report-8-4426", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4427", "r num")}
                                  data-native-key="report-8-4427"
                                >
                                  {ui.text("report-8-4428", "5.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4429", "r num")}
                                  data-native-key="report-8-4429"
                                >
                                  {ui.text("report-8-4430", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4431", "r num")}
                                  data-native-key="report-8-4431"
                                >
                                  {ui.text("report-8-4432", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4433", "r num")}
                                  data-native-key="report-8-4433"
                                >
                                  {ui.text("report-8-4434", "15.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4435", "r num")}
                                  data-native-key="report-8-4435"
                                >
                                  {ui.text("report-8-4436", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4437", "r num")}
                                  data-native-key="report-8-4437"
                                >
                                  {ui.text("report-8-4438", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4439", "r num")}
                                  data-native-key="report-8-4439"
                                >
                                  {ui.text("report-8-4440", "-1.0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4441") && (
                              <tr
                                data-native-key="report-8-4441"
                                onClick={(event) => ui.activate("report-8-4441", event)}
                              >
                                <td
                                  className={ui.className("report-8-4442", "stk")}
                                  data-native-key="report-8-4442"
                                >
                                  {ui.text("report-8-4443", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-8-4444", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4444"
                                >
                                  {ui.text("report-8-4445", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4446", "r num")}
                                  data-native-key="report-8-4446"
                                >
                                  {ui.text("report-8-4447", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4448", "r num")}
                                  data-native-key="report-8-4448"
                                >
                                  {ui.text("report-8-4449", "12.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4450", "r num")}
                                  data-native-key="report-8-4450"
                                >
                                  {ui.text("report-8-4451", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4452", "r num")}
                                  data-native-key="report-8-4452"
                                >
                                  {ui.text("report-8-4453", "3.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4454", "r num")}
                                  data-native-key="report-8-4454"
                                >
                                  {ui.text("report-8-4455", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4456", "r num")}
                                  data-native-key="report-8-4456"
                                >
                                  {ui.text("report-8-4457", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4458", "r num")}
                                  data-native-key="report-8-4458"
                                >
                                  {ui.text("report-8-4459", "5.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4460", "r num")}
                                  data-native-key="report-8-4460"
                                >
                                  {ui.text("report-8-4461", "10.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4462", "r num")}
                                  data-native-key="report-8-4462"
                                >
                                  {ui.text("report-8-4463", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4464", "r num")}
                                  data-native-key="report-8-4464"
                                >
                                  {ui.text("report-8-4465", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4466", "r num")}
                                  data-native-key="report-8-4466"
                                >
                                  {ui.text("report-8-4467", "1.0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4468") && (
                              <tr
                                data-native-key="report-8-4468"
                                onClick={(event) => ui.activate("report-8-4468", event)}
                              >
                                <td
                                  className={ui.className("report-8-4469", "stk")}
                                  data-native-key="report-8-4469"
                                >
                                  {ui.text("report-8-4470", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-8-4471", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4471"
                                >
                                  {ui.text("report-8-4472", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4473", "r num")}
                                  data-native-key="report-8-4473"
                                >
                                  {ui.text("report-8-4474", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4475", "r num")}
                                  data-native-key="report-8-4475"
                                >
                                  {ui.text("report-8-4476", "10.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4477", "r num")}
                                  data-native-key="report-8-4477"
                                >
                                  {ui.text("report-8-4478", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4479", "r num")}
                                  data-native-key="report-8-4479"
                                >
                                  {ui.text("report-8-4480", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4481", "r num")}
                                  data-native-key="report-8-4481"
                                >
                                  {ui.text("report-8-4482", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4483", "r num")}
                                  data-native-key="report-8-4483"
                                >
                                  {ui.text("report-8-4484", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4485", "r num")}
                                  data-native-key="report-8-4485"
                                >
                                  {ui.text("report-8-4486", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4487", "r num")}
                                  data-native-key="report-8-4487"
                                >
                                  {ui.text("report-8-4488", "9.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4489", "r num")}
                                  data-native-key="report-8-4489"
                                >
                                  {ui.text("report-8-4490", "0.5")}
                                </td>
                                <td
                                  className={ui.className("report-8-4491", "r num")}
                                  data-native-key="report-8-4491"
                                >
                                  {ui.text("report-8-4492", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4493", "r num")}
                                  data-native-key="report-8-4493"
                                >
                                  {ui.text("report-8-4494", "0.5")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4495") && (
                              <tr
                                data-native-key="report-8-4495"
                                onClick={(event) => ui.activate("report-8-4495", event)}
                              >
                                <td
                                  className={ui.className("report-8-4496", "stk")}
                                  data-native-key="report-8-4496"
                                >
                                  {ui.text("report-8-4497", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-8-4498", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4498"
                                >
                                  {ui.text("report-8-4499", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4500", "r num")}
                                  data-native-key="report-8-4500"
                                >
                                  {ui.text("report-8-4501", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4502", "r num")}
                                  data-native-key="report-8-4502"
                                >
                                  {ui.text("report-8-4503", "11.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4504", "r num")}
                                  data-native-key="report-8-4504"
                                >
                                  {ui.text("report-8-4505", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4506", "r num")}
                                  data-native-key="report-8-4506"
                                >
                                  {ui.text("report-8-4507", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4508", "r num")}
                                  data-native-key="report-8-4508"
                                >
                                  {ui.text("report-8-4509", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4510", "r num")}
                                  data-native-key="report-8-4510"
                                >
                                  {ui.text("report-8-4511", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4512", "r num")}
                                  data-native-key="report-8-4512"
                                >
                                  {ui.text("report-8-4513", "18.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4514", "r num")}
                                  data-native-key="report-8-4514"
                                >
                                  {ui.text("report-8-4515", "-3.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4516", "r num")}
                                  data-native-key="report-8-4516"
                                >
                                  {ui.text("report-8-4517", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4518", "r num")}
                                  data-native-key="report-8-4518"
                                >
                                  {ui.text("report-8-4519", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4520", "r num")}
                                  data-native-key="report-8-4520"
                                >
                                  {ui.text("report-8-4521", "1.0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4522") && (
                              <tr
                                data-native-key="report-8-4522"
                                onClick={(event) => ui.activate("report-8-4522", event)}
                              >
                                <td
                                  className={ui.className("report-8-4523", "stk")}
                                  data-native-key="report-8-4523"
                                >
                                  {ui.text("report-8-4524", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-8-4525", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4525"
                                >
                                  {ui.text("report-8-4526", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4527", "r num")}
                                  data-native-key="report-8-4527"
                                >
                                  {ui.text("report-8-4528", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4529", "r num")}
                                  data-native-key="report-8-4529"
                                >
                                  {ui.text("report-8-4530", "10.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4531", "r num")}
                                  data-native-key="report-8-4531"
                                >
                                  {ui.text("report-8-4532", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4533", "r num")}
                                  data-native-key="report-8-4533"
                                >
                                  {ui.text("report-8-4534", "1.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4535", "r num")}
                                  data-native-key="report-8-4535"
                                >
                                  {ui.text("report-8-4536", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4537", "r num")}
                                  data-native-key="report-8-4537"
                                >
                                  {ui.text("report-8-4538", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4539", "r num")}
                                  data-native-key="report-8-4539"
                                >
                                  {ui.text("report-8-4540", "8.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4541", "r num")}
                                  data-native-key="report-8-4541"
                                >
                                  {ui.text("report-8-4542", "7.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4543", "r num")}
                                  data-native-key="report-8-4543"
                                >
                                  {ui.text("report-8-4544", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4545", "r num")}
                                  data-native-key="report-8-4545"
                                >
                                  {ui.text("report-8-4546", "2.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4547", "r num")}
                                  data-native-key="report-8-4547"
                                >
                                  {ui.text("report-8-4548", "-2.0")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-8-4549") && (
                              <tr
                                data-native-key="report-8-4549"
                                onClick={(event) => ui.activate("report-8-4549", event)}
                              >
                                <td
                                  className={ui.className("report-8-4550", "stk")}
                                  data-native-key="report-8-4550"
                                >
                                  {ui.text("report-8-4551", "Swapnil Rawal")}
                                </td>
                                <td
                                  className={ui.className("report-8-4552", "r num stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-8-4552"
                                >
                                  {ui.text("report-8-4553", "12")}
                                </td>
                                <td
                                  className={ui.className("report-8-4554", "r num")}
                                  data-native-key="report-8-4554"
                                >
                                  {ui.text("report-8-4555", "3.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4556", "r num")}
                                  data-native-key="report-8-4556"
                                >
                                  {ui.text("report-8-4557", "9.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4558", "r num")}
                                  data-native-key="report-8-4558"
                                >
                                  {ui.text("report-8-4559", "7")}
                                </td>
                                <td
                                  className={ui.className("report-8-4560", "r num")}
                                  data-native-key="report-8-4560"
                                >
                                  {ui.text("report-8-4561", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4562", "r num")}
                                  data-native-key="report-8-4562"
                                >
                                  {ui.text("report-8-4563", "3.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4564", "r num")}
                                  data-native-key="report-8-4564"
                                >
                                  {ui.text("report-8-4565", "15")}
                                </td>
                                <td
                                  className={ui.className("report-8-4566", "r num")}
                                  data-native-key="report-8-4566"
                                >
                                  {ui.text("report-8-4567", "6.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4568", "r num")}
                                  data-native-key="report-8-4568"
                                >
                                  {ui.text("report-8-4569", "9.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4570", "r num")}
                                  data-native-key="report-8-4570"
                                >
                                  {ui.text("report-8-4571", "0.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4572", "r num")}
                                  data-native-key="report-8-4572"
                                >
                                  {ui.text("report-8-4573", "4.0")}
                                </td>
                                <td
                                  className={ui.className("report-8-4574", "r num")}
                                  data-native-key="report-8-4574"
                                >
                                  {ui.text("report-8-4575", "-4.0")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("report-8-4577", "\n")}
        <div
          className={ui.className("report-8-4578", "rc-tip")}
          hidden={true}
          data-native-key="report-8-4578"
        ></div>
      </section>
    </div>
  );
}
