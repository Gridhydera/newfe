// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report4Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-4">
      <section
        className={ui.className("report-4-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-4-1"
      >
        <div className={ui.className("report-4-2", "app-shell")} data-native-key="report-4-2">
          <aside className={ui.className("report-4-3", "app-side")} data-native-key="report-4-3">
            {ui.text("report-4-4", "\n  ")}
            <a
              className={ui.className("report-4-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-4-5"
              onClick={(event) => ui.activate("report-4-5", event)}
            >
              <span
                className={ui.className("report-4-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-4-6"
                onClick={(event) => ui.activate("report-4-6", event)}
              ></span>
            </a>
            {ui.text("report-4-7", "\n  ")}
            <nav className={ui.className("report-4-8", "app-nav")} data-native-key="report-4-8">
              {ui.text("report-4-9", "\n    ")}
              <div className={ui.className("report-4-10", "nav-group")} data-native-key="report-4-10">
                <a
                  className={ui.className("report-4-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-4-11"
                  onClick={(event) => ui.activate("report-4-11", event)}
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
                    data-native-key="report-4-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-4-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-4-14"></path>
                  </svg>
                  {ui.text("report-4-15", "Today ")}
                  <span
                    className={ui.className("report-4-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-16"
                  >
                    {ui.text("report-4-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-4-18"
                  onClick={(event) => ui.activate("report-4-18", event)}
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
                    data-native-key="report-4-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-4-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-4-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-4-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-4-23"></rect>
                  </svg>
                  {ui.text("report-4-24", "Dashboard ")}
                  <span
                    className={ui.className("report-4-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-25"
                  >
                    {ui.text("report-4-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-4-27"
                  onClick={(event) => ui.activate("report-4-27", event)}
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
                    data-native-key="report-4-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-4-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-4-30"></path>
                  </svg>
                  {ui.text("report-4-31", "Tasks")}
                  <span
                    className={ui.className("report-4-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-4-32"
                    onClick={(event) => ui.activate("report-4-32", event)}
                  >
                    {ui.text("report-4-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-4-34"
                  onClick={(event) => ui.activate("report-4-34", event)}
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
                    data-native-key="report-4-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-4-36"></path>
                  </svg>
                  {ui.text("report-4-37", "Leads")}
                  <span
                    className={ui.className("report-4-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-4-38"
                    onClick={(event) => ui.activate("report-4-38", event)}
                  >
                    {ui.text("report-4-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-4-40"
                  onClick={(event) => ui.activate("report-4-40", event)}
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
                    data-native-key="report-4-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-4-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-4-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-4-44"></circle>
                  </svg>
                  {ui.text("report-4-45", "Vendors")}
                  <span
                    className={ui.className("report-4-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-4-46"
                    onClick={(event) => ui.activate("report-4-46", event)}
                  >
                    {ui.text("report-4-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-4-48"
                  onClick={(event) => ui.activate("report-4-48", event)}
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
                    data-native-key="report-4-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-4-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-4-51"></path>
                  </svg>
                  {ui.text("report-4-52", "Inventory ")}
                  <span
                    className={ui.className("report-4-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-53"
                  >
                    {ui.text("report-4-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-4-55"
                  onClick={(event) => ui.activate("report-4-55", event)}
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
                    data-native-key="report-4-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-4-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="report-4-58"></path>
                  </svg>
                  {ui.text("report-4-59", "People ")}
                  <span
                    className={ui.className("report-4-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-60"
                  >
                    {ui.text("report-4-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-4-62"
                  onClick={(event) => ui.activate("report-4-62", event)}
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
                    data-native-key="report-4-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-4-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-4-65"></path>
                  </svg>
                  {ui.text("report-4-66", "Leave ")}
                  <span
                    className={ui.className("report-4-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-67"
                  >
                    {ui.text("report-4-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-4-69"
                  onClick={(event) => ui.activate("report-4-69", event)}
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
                    data-native-key="report-4-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-4-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-4-72"
                    ></path>
                  </svg>
                  {ui.text("report-4-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-4-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-4-74"
                  onClick={(event) => ui.activate("report-4-74", event)}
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
                    data-native-key="report-4-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-4-76"
                    ></path>
                  </svg>
                  {ui.text("report-4-77", "Announcements ")}
                  <span
                    className={ui.className("report-4-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-78"
                  >
                    {ui.text("report-4-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-4-80"
                  onClick={(event) => ui.activate("report-4-80", event)}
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
                    data-native-key="report-4-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-4-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-4-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-4-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-4-85"></rect>
                  </svg>
                  {ui.text("report-4-86", "Reports")}
                </a>
              </div>
              {ui.text("report-4-87", "\n    ")}
              <div className={ui.className("report-4-88", "nav-group")} data-native-key="report-4-88">
                <h6 data-native-key="report-4-89">{ui.text("report-4-90", "Admin")}</h6>
                <a
                  className={ui.className("report-4-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-4-91"
                  onClick={(event) => ui.activate("report-4-91", event)}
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
                    data-native-key="report-4-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-4-93"
                    ></path>
                  </svg>
                  {ui.text("report-4-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-4-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-4-95"
                  onClick={(event) => ui.activate("report-4-95", event)}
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
                    data-native-key="report-4-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-4-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-4-98"
                    ></path>
                  </svg>
                  {ui.text("report-4-99", "Masters")}
                  <span
                    className={ui.className("report-4-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-4-100"
                  >
                    {ui.text("report-4-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-4-102"
                  onClick={(event) => ui.activate("report-4-102", event)}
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
                    data-native-key="report-4-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-4-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-4-105"></path>
                  </svg>
                  {ui.text("report-4-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-4-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-4-107"
                  onClick={(event) => ui.activate("report-4-107", event)}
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
                    data-native-key="report-4-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-4-109"
                    ></path>
                  </svg>
                  {ui.text("report-4-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-4-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-4-111"
                  onClick={(event) => ui.activate("report-4-111", event)}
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
                    data-native-key="report-4-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-4-113"></path>
                  </svg>
                  {ui.text("report-4-114", "System activity ")}
                  <span
                    className={ui.className("report-4-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-115"
                  >
                    {ui.text("report-4-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-4-117"
                  onClick={(event) => ui.activate("report-4-117", event)}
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
                    data-native-key="report-4-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-4-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-4-120"></path>
                  </svg>
                  {ui.text("report-4-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-4-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-122"
                  >
                    {ui.text("report-4-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-4-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-4-124"
                  onClick={(event) => ui.activate("report-4-124", event)}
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
                    data-native-key="report-4-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-4-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-4-127"
                    ></path>
                  </svg>
                  {ui.text("report-4-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-4-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-4-129"
                  onClick={(event) => ui.activate("report-4-129", event)}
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
                    data-native-key="report-4-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-4-131"
                    ></path>
                  </svg>
                  {ui.text("report-4-132", "Trash ")}
                  <span
                    className={ui.className("report-4-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-4-133"
                  >
                    {ui.text("report-4-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-4-135", "\n  ")}
            </nav>
            {ui.text("report-4-136", "\n  ")}
            <div
              className={ui.className("report-4-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-4-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-4-138", "avatar")} data-native-key="report-4-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-4-140">
                <div className={ui.className("report-4-141", "ws-name")} data-native-key="report-4-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-4-143", "ws-meta")} data-native-key="report-4-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-4-145", "\n")}
          </aside>
          <div className={ui.className("report-4-146", "app-main")} data-native-key="report-4-146">
            <div className={ui.className("report-4-147", "topbar")} data-native-key="report-4-147">
              <div data-native-key="report-4-148">
                <div className={ui.className("report-4-149", "crumb")} data-native-key="report-4-149">
                  <a
                    href={"#"}
                    className={ui.className("report-4-150", "rv-crumb")}
                    data-native-key="report-4-150"
                    onClick={(event) => ui.activate("report-4-150", event)}
                  >
                    {ui.text("report-4-151", "Reports")}
                  </a>
                  {ui.text("report-4-152", " › ")}
                  <b data-native-key="report-4-153">
                    {ui.text("report-4-154", "Report 04 · Team performance")}
                  </b>
                </div>
                <h1 data-native-key="report-4-155">{ui.heading("report-4-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-4-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-4-157"
              >
                {ui.text("report-4-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-4-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-4-159"
                onClick={(event) => ui.activate("report-4-159", event)}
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
                  data-native-key="report-4-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-4-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-4-162"></path>
                </svg>
                {ui.text("report-4-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-4-164">{ui.text("report-4-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-4-166", "\n")}
            <div className={ui.className("report-4-167", "content rpt")} data-native-key="report-4-167">
              {ui.text("report-4-168", "\n  ")}
              <div
                className={ui.className("report-4-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-169"
                onClick={(event) => ui.activate("report-4-169", event)}
              >
                <div className={ui.className("report-4-170", "v7libh")} data-native-key="report-4-170">
                  <div data-native-key="report-4-171">
                    <h3 data-native-key="report-4-172" onClick={(event) => ui.fold("report-4-172", event)}>
                      {ui.text("report-4-173", "Report library ")}
                      <small data-native-key="report-4-174">
                        <span
                          className={ui.className("report-4-175", "v12rn")}
                          data-native-key="report-4-175"
                        >
                          {ui.text("report-4-176", "16")}
                        </span>
                        {ui.text(
                          "report-4-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-4-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-4-178"
                    >
                      {ui.text(
                        "report-4-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-4-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-4-180"
                    value={ui.value("report-4-180", "")}
                    onChange={(event) => ui.change("report-4-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-4-181", "v7libg")} data-native-key="report-4-181">
                  <div
                    className={ui.className("report-4-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-4-182"
                    onClick={(event) => ui.activate("report-4-182", event)}
                  >
                    <div className={ui.className("report-4-183", "n")} data-native-key="report-4-183">
                      {ui.text("report-4-184", "01")}
                    </div>
                    <div className={ui.className("report-4-185", "b")} data-native-key="report-4-185">
                      <b data-native-key="report-4-186">{ui.text("report-4-187", "Lead pipeline")}</b>
                      <small data-native-key="report-4-188">
                        {ui.text(
                          "report-4-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-190", "rv-open")}
                        data-native-key="report-4-190"
                      >
                        {ui.text("report-4-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-4-192"
                    onClick={(event) => ui.activate("report-4-192", event)}
                  >
                    <div className={ui.className("report-4-193", "n")} data-native-key="report-4-193">
                      {ui.text("report-4-194", "02")}
                    </div>
                    <div className={ui.className("report-4-195", "b")} data-native-key="report-4-195">
                      <b data-native-key="report-4-196">{ui.text("report-4-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-4-198">
                        {ui.text(
                          "report-4-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-200", "rv-open")}
                        data-native-key="report-4-200"
                      >
                        {ui.text("report-4-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-4-202"
                    onClick={(event) => ui.activate("report-4-202", event)}
                  >
                    <div className={ui.className("report-4-203", "n")} data-native-key="report-4-203">
                      {ui.text("report-4-204", "03")}
                    </div>
                    <div className={ui.className("report-4-205", "b")} data-native-key="report-4-205">
                      <b data-native-key="report-4-206">{ui.text("report-4-207", "Tasks")}</b>
                      <small data-native-key="report-4-208">
                        {ui.text(
                          "report-4-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-210", "rv-open")}
                        data-native-key="report-4-210"
                      >
                        {ui.text("report-4-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-4-212"
                    onClick={(event) => ui.activate("report-4-212", event)}
                  >
                    <div className={ui.className("report-4-213", "n")} data-native-key="report-4-213">
                      {ui.text("report-4-214", "04")}
                    </div>
                    <div className={ui.className("report-4-215", "b")} data-native-key="report-4-215">
                      <b data-native-key="report-4-216">{ui.text("report-4-217", "Team performance")}</b>
                      <small data-native-key="report-4-218">
                        {ui.text(
                          "report-4-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-220", "rv-open")}
                        data-native-key="report-4-220"
                      >
                        {ui.text("report-4-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-4-222"
                    onClick={(event) => ui.activate("report-4-222", event)}
                  >
                    <div className={ui.className("report-4-223", "n")} data-native-key="report-4-223">
                      {ui.text("report-4-224", "05")}
                    </div>
                    <div className={ui.className("report-4-225", "b")} data-native-key="report-4-225">
                      <b data-native-key="report-4-226">{ui.text("report-4-227", "Field day report")}</b>
                      <small data-native-key="report-4-228">
                        {ui.text(
                          "report-4-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-230", "rv-open")}
                        data-native-key="report-4-230"
                      >
                        {ui.text("report-4-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-4-232"
                    onClick={(event) => ui.activate("report-4-232", event)}
                  >
                    <div className={ui.className("report-4-233", "n")} data-native-key="report-4-233">
                      {ui.text("report-4-234", "06")}
                    </div>
                    <div className={ui.className("report-4-235", "b")} data-native-key="report-4-235">
                      <b data-native-key="report-4-236">{ui.text("report-4-237", "Site check-ins")}</b>
                      <small data-native-key="report-4-238">
                        {ui.text(
                          "report-4-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-240", "rv-open")}
                        data-native-key="report-4-240"
                      >
                        {ui.text("report-4-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-4-242"
                    onClick={(event) => ui.activate("report-4-242", event)}
                  >
                    <div className={ui.className("report-4-243", "n")} data-native-key="report-4-243">
                      {ui.text("report-4-244", "07")}
                    </div>
                    <div className={ui.className("report-4-245", "b")} data-native-key="report-4-245">
                      <b data-native-key="report-4-246">{ui.text("report-4-247", "Attendance")}</b>
                      <small data-native-key="report-4-248">
                        {ui.text(
                          "report-4-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-250", "rv-open")}
                        data-native-key="report-4-250"
                      >
                        {ui.text("report-4-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-4-252"
                    onClick={(event) => ui.activate("report-4-252", event)}
                  >
                    <div className={ui.className("report-4-253", "n")} data-native-key="report-4-253">
                      {ui.text("report-4-254", "08")}
                    </div>
                    <div className={ui.className("report-4-255", "b")} data-native-key="report-4-255">
                      <b data-native-key="report-4-256">{ui.text("report-4-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-4-258">
                        {ui.text(
                          "report-4-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-260", "rv-open")}
                        data-native-key="report-4-260"
                      >
                        {ui.text("report-4-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-4-262"
                    onClick={(event) => ui.activate("report-4-262", event)}
                  >
                    <div className={ui.className("report-4-263", "n")} data-native-key="report-4-263">
                      {ui.text("report-4-264", "09")}
                    </div>
                    <div className={ui.className("report-4-265", "b")} data-native-key="report-4-265">
                      <b data-native-key="report-4-266">
                        {ui.text("report-4-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-4-268">
                        {ui.text(
                          "report-4-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-270", "rv-open")}
                        data-native-key="report-4-270"
                      >
                        {ui.text("report-4-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-4-272"
                    onClick={(event) => ui.activate("report-4-272", event)}
                  >
                    <div className={ui.className("report-4-273", "n")} data-native-key="report-4-273">
                      {ui.text("report-4-274", "10")}
                    </div>
                    <div className={ui.className("report-4-275", "b")} data-native-key="report-4-275">
                      <b data-native-key="report-4-276">{ui.text("report-4-277", "Purchase orders")}</b>
                      <small data-native-key="report-4-278">
                        {ui.text(
                          "report-4-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-280", "rv-open")}
                        data-native-key="report-4-280"
                      >
                        {ui.text("report-4-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-4-282"
                    onClick={(event) => ui.activate("report-4-282", event)}
                  >
                    <div className={ui.className("report-4-283", "n")} data-native-key="report-4-283">
                      {ui.text("report-4-284", "11")}
                    </div>
                    <div className={ui.className("report-4-285", "b")} data-native-key="report-4-285">
                      <b data-native-key="report-4-286">{ui.text("report-4-287", "Proposals")}</b>
                      <small data-native-key="report-4-288">
                        {ui.text(
                          "report-4-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-290", "rv-open")}
                        data-native-key="report-4-290"
                      >
                        {ui.text("report-4-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-4-292"
                    onClick={(event) => ui.activate("report-4-292", event)}
                  >
                    <div className={ui.className("report-4-293", "n")} data-native-key="report-4-293">
                      {ui.text("report-4-294", "12")}
                    </div>
                    <div className={ui.className("report-4-295", "b")} data-native-key="report-4-295">
                      <b data-native-key="report-4-296">{ui.text("report-4-297", "System activity")}</b>
                      <small data-native-key="report-4-298">
                        {ui.text(
                          "report-4-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-300", "rv-open")}
                        data-native-key="report-4-300"
                      >
                        {ui.text("report-4-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-4-302"
                    onClick={(event) => ui.activate("report-4-302", event)}
                  >
                    <div className={ui.className("report-4-303", "n")} data-native-key="report-4-303">
                      {ui.text("report-4-304", "13")}
                    </div>
                    <div className={ui.className("report-4-305", "b")} data-native-key="report-4-305">
                      <b data-native-key="report-4-306">{ui.text("report-4-307", "Price basis history")}</b>
                      <small data-native-key="report-4-308">
                        {ui.text(
                          "report-4-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-310", "rv-open")}
                        data-native-key="report-4-310"
                      >
                        {ui.text("report-4-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-4-312"
                    onClick={(event) => ui.activate("report-4-312", event)}
                  >
                    <div className={ui.className("report-4-313", "n")} data-native-key="report-4-313">
                      {ui.text("report-4-314", "14")}
                    </div>
                    <div className={ui.className("report-4-315", "b")} data-native-key="report-4-315">
                      <b data-native-key="report-4-316">
                        {ui.text("report-4-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-4-318">
                        {ui.text(
                          "report-4-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-320", "rv-open")}
                        data-native-key="report-4-320"
                      >
                        {ui.text("report-4-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-4-322"
                    onClick={(event) => ui.activate("report-4-322", event)}
                  >
                    <div className={ui.className("report-4-323", "n")} data-native-key="report-4-323">
                      {ui.text("report-4-324", "15")}
                    </div>
                    <div className={ui.className("report-4-325", "b")} data-native-key="report-4-325">
                      <b data-native-key="report-4-326">{ui.text("report-4-327", "Retail Business leads")}</b>
                      <small data-native-key="report-4-328">
                        {ui.text(
                          "report-4-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-330", "rv-open")}
                        data-native-key="report-4-330"
                      >
                        {ui.text("report-4-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-4-332"
                    onClick={(event) => ui.activate("report-4-332", event)}
                  >
                    <div className={ui.className("report-4-333", "n")} data-native-key="report-4-333">
                      {ui.text("report-4-334", "16")}
                    </div>
                    <div className={ui.className("report-4-335", "b")} data-native-key="report-4-335">
                      <b data-native-key="report-4-336">{ui.text("report-4-337", "SAAS / TEaaS pipeline")}</b>
                      <small data-native-key="report-4-338">
                        {ui.text(
                          "report-4-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-340", "rv-open")}
                        data-native-key="report-4-340"
                      >
                        {ui.text("report-4-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-4-342"
                    onClick={(event) => ui.activate("report-4-342", event)}
                  >
                    <div className={ui.className("report-4-343", "n")} data-native-key="report-4-343">
                      {ui.text("report-4-344", "17")}
                    </div>
                    <div className={ui.className("report-4-345", "b")} data-native-key="report-4-345">
                      <b data-native-key="report-4-346">
                        {ui.text("report-4-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-4-348">
                        {ui.text(
                          "report-4-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-4-350", "rv-open")}
                        data-native-key="report-4-350"
                      >
                        {ui.text("report-4-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-4-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-352"
                onClick={(event) => ui.activate("report-4-352", event)}
              >
                {ui.text("report-4-353", "\n    ")}
                <label data-native-key="report-4-354">
                  {ui.text("report-4-355", "Date range")}
                  <select
                    className={ui.className("report-4-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-4-356"
                    value={ui.value("report-4-356", "6")}
                    onChange={(event) => ui.change("report-4-356", event.target.value, event)}
                  >
                    <option data-native-key="report-4-357">{ui.text("report-4-358", "Today")}</option>
                    <option data-native-key="report-4-359">{ui.text("report-4-360", "Yesterday")}</option>
                    <option data-native-key="report-4-361">{ui.text("report-4-362", "Last week")}</option>
                    <option data-native-key="report-4-363">{ui.text("report-4-364", "Last 3 months")}</option>
                    <option data-native-key="report-4-365">{ui.text("report-4-366", "Last 6 months")}</option>
                    <option data-native-key="report-4-367">
                      {ui.text("report-4-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-4-369">{ui.text("report-4-370", "Custom dates…")}</option>
                  </select>
                </label>
                <span
                  className={ui.className("report-4-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-4-371"
                >
                  <label data-native-key="report-4-372">
                    {ui.text("report-4-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-4-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-4-374"
                      value={ui.value("report-4-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-4-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-4-375">
                    {ui.text("report-4-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-4-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-4-377"
                      value={ui.value("report-4-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-4-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-4-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-4-378"
                    onClick={(event) => ui.activate("report-4-378", event)}
                  >
                    {ui.text("report-4-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-4-380", "\n    ")}
                <label data-native-key="report-4-381">
                  {ui.text("report-4-382", "State")}
                  <select
                    className={ui.className("report-4-383", "select")}
                    id={"rptState"}
                    data-native-key="report-4-383"
                    value={ui.value("report-4-383", "all")}
                    onChange={(event) => ui.change("report-4-383", event.target.value, event)}
                  >
                    <option data-native-key="report-4-384">{ui.text("report-4-385", "All states")}</option>
                    <option data-native-key="report-4-386">{ui.text("report-4-387", "Telangana")}</option>
                    <option data-native-key="report-4-388">
                      {ui.text("report-4-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-4-390">{ui.text("report-4-391", "Karnataka")}</option>
                    <option data-native-key="report-4-392">{ui.text("report-4-393", "Odisha")}</option>
                    <option data-native-key="report-4-394">{ui.text("report-4-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-4-396", "\n    ")}
                <label data-native-key="report-4-397">
                  {ui.text("report-4-398", "Sales engineer")}
                  <select
                    className={ui.className("report-4-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-4-399"
                    value={ui.value("report-4-399", "all")}
                    onChange={(event) => ui.change("report-4-399", event.target.value, event)}
                  >
                    <option data-native-key="report-4-400">{ui.text("report-4-401", "All engineers")}</option>
                    <option data-native-key="report-4-402">
                      {ui.text("report-4-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-4-404">
                      {ui.text("report-4-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-4-406">
                      {ui.text("report-4-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-4-408">
                      {ui.text("report-4-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-4-410">
                      {ui.text("report-4-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-4-412">
                      {ui.text("report-4-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-4-414">
                      {ui.text("report-4-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-4-416">
                      {ui.text("report-4-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-4-418">
                      {ui.text("report-4-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-4-420">
                      {ui.text("report-4-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-4-422", "\n    ")}
                <span
                  className={ui.className("report-4-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-4-423"
                >
                  {ui.text("report-4-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-4-425"></span>
                {ui.text("report-4-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-4-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-4-427"
                  onClick={(event) => ui.activate("report-4-427", event)}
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
                    data-native-key="report-4-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-4-429"></path>
                  </svg>
                  {ui.text("report-4-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-4-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-4-431"
                  onClick={(event) => ui.activate("report-4-431", event)}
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
                    data-native-key="report-4-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-4-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-4-434"></path>
                  </svg>
                  {ui.text("report-4-435", " Download PDF")}
                </button>
                <span className={ui.className("report-4-436", "mk")} data-native-key="report-4-436">
                  {ui.text("report-4-437", "1")}
                </span>
                {ui.text("report-4-438", "\n  ")}
              </div>
              {ui.text("report-4-439", "\n  ")}
              <div
                className={ui.className("report-4-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-440"
                onClick={(event) => ui.activate("report-4-440", event)}
              ></div>
              {ui.text("report-4-441", "\n  ")}
              <div
                className={ui.className("report-4-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-442"
                onClick={(event) => ui.activate("report-4-442", event)}
              >
                <div className={ui.className("report-4-443", "rk")} data-native-key="report-4-443">
                  <div className={ui.className("report-4-444", "l")} data-native-key="report-4-444">
                    {ui.text("report-4-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-4-446", "v")} data-native-key="report-4-446">
                    {ui.text("report-4-447", "53")}
                  </div>
                  <div className={ui.className("report-4-448", "s")} data-native-key="report-4-448">
                    <span className={ui.className("report-4-449", "dl")} data-native-key="report-4-449">
                      {ui.text("report-4-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-451", "kpi-sp")}
                    data-native-key="report-4-451"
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
                      data-native-key="report-4-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-4-454", "rk")} data-native-key="report-4-454">
                  <div className={ui.className("report-4-455", "l")} data-native-key="report-4-455">
                    {ui.text("report-4-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-4-457", "v")} data-native-key="report-4-457">
                    {ui.text("report-4-458", "26")}
                  </div>
                  <div className={ui.className("report-4-459", "s")} data-native-key="report-4-459">
                    <span className={ui.className("report-4-460", "dl")} data-native-key="report-4-460">
                      {ui.text("report-4-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-462", "kpi-sp")}
                    data-native-key="report-4-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-4-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-4-465", "rk")} data-native-key="report-4-465">
                  <div className={ui.className("report-4-466", "l")} data-native-key="report-4-466">
                    {ui.text("report-4-467", "Won")}
                  </div>
                  <div className={ui.className("report-4-468", "v")} data-native-key="report-4-468">
                    {ui.text("report-4-469", "11")}
                  </div>
                  <div className={ui.className("report-4-470", "s")} data-native-key="report-4-470">
                    <span className={ui.className("report-4-471", "dl")} data-native-key="report-4-471">
                      {ui.text("report-4-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-473", "kpi-sp")}
                    data-native-key="report-4-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-4-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-4-476", "rk")} data-native-key="report-4-476">
                  <div className={ui.className("report-4-477", "l")} data-native-key="report-4-477">
                    {ui.text("report-4-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-4-479", "v")} data-native-key="report-4-479">
                    {ui.text("report-4-480", "42 %")}
                  </div>
                  <div className={ui.className("report-4-481", "s")} data-native-key="report-4-481">
                    <span className={ui.className("report-4-482", "dl")} data-native-key="report-4-482">
                      {ui.text("report-4-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-484", "kpi-sp")}
                    data-native-key="report-4-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-4-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-4-487", "rk")} data-native-key="report-4-487">
                  <div className={ui.className("report-4-488", "l")} data-native-key="report-4-488">
                    {ui.text("report-4-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-4-490", "v")} data-native-key="report-4-490">
                    {ui.text("report-4-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-4-492", "s")} data-native-key="report-4-492">
                    <span className={ui.className("report-4-493", "dl")} data-native-key="report-4-493">
                      {ui.text("report-4-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-495", "kpi-sp")}
                    data-native-key="report-4-495"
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
                      data-native-key="report-4-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-4-498", "rk")} data-native-key="report-4-498">
                  <div className={ui.className("report-4-499", "l")} data-native-key="report-4-499">
                    {ui.text("report-4-500", "Visits")}
                  </div>
                  <div className={ui.className("report-4-501", "v")} data-native-key="report-4-501">
                    {ui.text("report-4-502", "2,846")}
                  </div>
                  <div className={ui.className("report-4-503", "s")} data-native-key="report-4-503">
                    <span className={ui.className("report-4-504", "dl")} data-native-key="report-4-504">
                      {ui.text("report-4-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-506", "kpi-sp")}
                    data-native-key="report-4-506"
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
                      data-native-key="report-4-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-4-509", "rk")} data-native-key="report-4-509">
                  <div className={ui.className("report-4-510", "l")} data-native-key="report-4-510">
                    {ui.text("report-4-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-4-512", "v")} data-native-key="report-4-512">
                    {ui.text("report-4-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-4-514", "s")} data-native-key="report-4-514">
                    <span className={ui.className("report-4-515", "dl")} data-native-key="report-4-515">
                      {ui.text("report-4-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-4-517", "kpi-sp")}
                    data-native-key="report-4-517"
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
                      data-native-key="report-4-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-4-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-4-520", "\n\n  ")}
              <div
                className={ui.className("report-4-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-521"
                onClick={(event) => ui.activate("report-4-521", event)}
              >
                <h3
                  className={ui.className("report-4-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-4-522"
                  onClick={(event) => ui.fold("report-4-522", event)}
                >
                  {ui.text("report-4-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-4-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-4-524"
                    onClick={(event) => ui.activate("report-4-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-4-525">
                  {ui.text("report-4-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-4-527", "\n  ")}
              <div
                className={ui.className("report-4-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-528"
                onClick={(event) => ui.activate("report-4-528", event)}
              >
                {ui.text("report-4-529", "\n    ")}
                <div
                  className={ui.className("report-4-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-4-530"
                  onClick={(event) => ui.activate("report-4-530", event)}
                >
                  {ui.text("report-4-531", "\n  ")}
                  <div
                    className={ui.className("report-4-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-532"
                    onClick={(event) => ui.fold("report-4-532", event)}
                  >
                    <div data-native-key="report-4-533">
                      <h4 data-native-key="report-4-534" onClick={(event) => ui.fold("report-4-534", event)}>
                        {ui.text("report-4-535", "Leads created and won, by month")}
                        <span className={ui.className("report-4-536", "mk")} data-native-key="report-4-536">
                          {ui.text("report-4-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-538", "sub")} data-native-key="report-4-538">
                        {ui.text(
                          "report-4-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-540", "\n    ")}
                    <div className={ui.className("report-4-541", "rc-tools")} data-native-key="report-4-541">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-542", "on")}
                        data-native-key="report-4-542"
                        onClick={(event) => ui.activate("report-4-542", event)}
                      >
                        {ui.text("report-4-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-544"
                        onClick={(event) => ui.activate("report-4-544", event)}
                      >
                        {ui.text("report-4-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-546"
                        onClick={(event) => ui.activate("report-4-546", event)}
                      >
                        {ui.text("report-4-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-548"
                      onClick={(event) => ui.activate("report-4-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-549", "\n  ")}
                  <div className={ui.className("report-4-550", "rc-plot")} data-native-key="report-4-550">
                    <div className={ui.className("report-4-551", "rc-legend")} data-native-key="report-4-551">
                      <span data-native-key="report-4-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-4-553"
                        ></i>
                        {ui.text("report-4-554", "Leads created")}
                      </span>
                      <span data-native-key="report-4-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-4-556"
                        ></i>
                        {ui.text("report-4-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-558"
                      onClick={(event) => ui.activate("report-4-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-560"
                      >
                        {ui.text("report-4-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-563"
                      >
                        {ui.text("report-4-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-566"
                      >
                        {ui.text("report-4-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-569"
                      >
                        {ui.text("report-4-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-572"
                      >
                        {ui.text("report-4-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-574"
                      >
                        {ui.text("report-4-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-576"
                      >
                        {ui.text("report-4-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-578"
                      >
                        {ui.text("report-4-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-580"
                      >
                        {ui.text("report-4-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-582"
                      >
                        {ui.text("report-4-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-584"
                      >
                        {ui.text("report-4-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-4-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-4-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-4-588"
                      >
                        {ui.text("report-4-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-4-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-4-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-4-592"
                      >
                        {ui.text("report-4-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-4-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-4-594"
                      ></line>
                      <g className={ui.className("report-4-595", "xd")} data-native-key="report-4-595"></g>
                      <rect
                        className={ui.className("report-4-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-4-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-597"
                  >
                    <table data-native-key="report-4-598">
                      <thead data-native-key="report-4-599">
                        <tr
                          data-native-key="report-4-600"
                          onClick={(event) => ui.activate("report-4-600", event)}
                        >
                          <th
                            className={ui.className("report-4-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-4-601"
                            onClick={(event) => ui.activate("report-4-601", event)}
                          >
                            {ui.text("report-4-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-4-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-4-603"
                            onClick={(event) => ui.activate("report-4-603", event)}
                          >
                            {ui.text("report-4-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-4-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-4-605"
                            onClick={(event) => ui.activate("report-4-605", event)}
                          >
                            {ui.text("report-4-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-607">
                        {ui.rows(
                          "report-4-607",
                          <>
                            {ui.visible("report-4-608") && (
                              <tr
                                data-native-key="report-4-608"
                                onClick={(event) => ui.activate("report-4-608", event)}
                              >
                                <td data-native-key="report-4-609">{ui.text("report-4-610", "Jun 26")}</td>
                                <td data-native-key="report-4-611">{ui.text("report-4-612", "4")}</td>
                                <td data-native-key="report-4-613">{ui.text("report-4-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-615") && (
                              <tr
                                data-native-key="report-4-615"
                                onClick={(event) => ui.activate("report-4-615", event)}
                              >
                                <td data-native-key="report-4-616">{ui.text("report-4-617", "Jul 26")}</td>
                                <td data-native-key="report-4-618">{ui.text("report-4-619", "10")}</td>
                                <td data-native-key="report-4-620">{ui.text("report-4-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-622") && (
                              <tr
                                data-native-key="report-4-622"
                                onClick={(event) => ui.activate("report-4-622", event)}
                              >
                                <td data-native-key="report-4-623">{ui.text("report-4-624", "Aug 26")}</td>
                                <td data-native-key="report-4-625">{ui.text("report-4-626", "10")}</td>
                                <td data-native-key="report-4-627">{ui.text("report-4-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-629") && (
                              <tr
                                data-native-key="report-4-629"
                                onClick={(event) => ui.activate("report-4-629", event)}
                              >
                                <td data-native-key="report-4-630">{ui.text("report-4-631", "Sep 26")}</td>
                                <td data-native-key="report-4-632">{ui.text("report-4-633", "10")}</td>
                                <td data-native-key="report-4-634">{ui.text("report-4-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-636") && (
                              <tr
                                data-native-key="report-4-636"
                                onClick={(event) => ui.activate("report-4-636", event)}
                              >
                                <td data-native-key="report-4-637">{ui.text("report-4-638", "Oct 26")}</td>
                                <td data-native-key="report-4-639">{ui.text("report-4-640", "11")}</td>
                                <td data-native-key="report-4-641">{ui.text("report-4-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-643") && (
                              <tr
                                data-native-key="report-4-643"
                                onClick={(event) => ui.activate("report-4-643", event)}
                              >
                                <td data-native-key="report-4-644">{ui.text("report-4-645", "Nov 26")}</td>
                                <td data-native-key="report-4-646">{ui.text("report-4-647", "8")}</td>
                                <td data-native-key="report-4-648">{ui.text("report-4-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-650", "\n    ")}
                <div
                  className={ui.className("report-4-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-4-651"
                  onClick={(event) => ui.activate("report-4-651", event)}
                >
                  {ui.text("report-4-652", "\n  ")}
                  <div
                    className={ui.className("report-4-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-653"
                    onClick={(event) => ui.fold("report-4-653", event)}
                  >
                    <div data-native-key="report-4-654">
                      <h4 data-native-key="report-4-655" onClick={(event) => ui.fold("report-4-655", event)}>
                        {ui.text("report-4-656", "Pipeline funnel")}
                        <span className={ui.className("report-4-657", "mk")} data-native-key="report-4-657">
                          {ui.text("report-4-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-659", "sub")} data-native-key="report-4-659">
                        {ui.text(
                          "report-4-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-661", "\n    ")}
                    <div className={ui.className("report-4-662", "rc-tools")} data-native-key="report-4-662">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-663", "on")}
                        data-native-key="report-4-663"
                        onClick={(event) => ui.activate("report-4-663", event)}
                      >
                        {ui.text("report-4-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-665"
                        onClick={(event) => ui.activate("report-4-665", event)}
                      >
                        {ui.text("report-4-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-667"
                        onClick={(event) => ui.activate("report-4-667", event)}
                      >
                        {ui.text("report-4-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-669"
                      onClick={(event) => ui.activate("report-4-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-670", "\n  ")}
                  <div className={ui.className("report-4-671", "rc-plot")} data-native-key="report-4-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-672"
                      onClick={(event) => ui.activate("report-4-672", event)}
                    >
                      <g
                        className={ui.className("report-4-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-4-673"
                        onClick={(event) => ui.activate("report-4-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-675"
                        >
                          {ui.text("report-4-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-4-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-678"
                        >
                          {ui.text("report-4-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-4-680"
                        onClick={(event) => ui.activate("report-4-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-682"
                        >
                          {ui.text("report-4-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-4-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-685"
                        >
                          {ui.text("report-4-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-687"
                        >
                          {ui.text("report-4-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-4-689"
                        onClick={(event) => ui.activate("report-4-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-691"
                        >
                          {ui.text("report-4-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-4-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-694"
                        >
                          {ui.text("report-4-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-696"
                        >
                          {ui.text("report-4-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-4-698"
                        onClick={(event) => ui.activate("report-4-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-700"
                        >
                          {ui.text("report-4-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-4-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-703"
                        >
                          {ui.text("report-4-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-705"
                        >
                          {ui.text("report-4-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-4-707"
                        onClick={(event) => ui.activate("report-4-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-709"
                        >
                          {ui.text("report-4-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-4-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-712"
                        >
                          {ui.text("report-4-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-714"
                        >
                          {ui.text("report-4-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-716"
                        onClick={(event) => ui.activate("report-4-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-718"
                        >
                          {ui.text("report-4-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-721"
                        >
                          {ui.text("report-4-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-723"
                        >
                          {ui.text("report-4-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-725"
                  >
                    <table data-native-key="report-4-726">
                      <thead data-native-key="report-4-727">
                        <tr
                          data-native-key="report-4-728"
                          onClick={(event) => ui.activate("report-4-728", event)}
                        >
                          <th
                            className={ui.className("report-4-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-4-729"
                            onClick={(event) => ui.activate("report-4-729", event)}
                          >
                            {ui.text("report-4-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-4-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-4-731"
                            onClick={(event) => ui.activate("report-4-731", event)}
                          >
                            {ui.text("report-4-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-733">
                        {ui.rows(
                          "report-4-733",
                          <>
                            {ui.visible("report-4-734") && (
                              <tr
                                data-native-key="report-4-734"
                                onClick={(event) => ui.activate("report-4-734", event)}
                              >
                                <td data-native-key="report-4-735">{ui.text("report-4-736", "New")}</td>
                                <td data-native-key="report-4-737">{ui.text("report-4-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-739") && (
                              <tr
                                data-native-key="report-4-739"
                                onClick={(event) => ui.activate("report-4-739", event)}
                              >
                                <td data-native-key="report-4-740">{ui.text("report-4-741", "Contacted")}</td>
                                <td data-native-key="report-4-742">{ui.text("report-4-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-744") && (
                              <tr
                                data-native-key="report-4-744"
                                onClick={(event) => ui.activate("report-4-744", event)}
                              >
                                <td data-native-key="report-4-745">{ui.text("report-4-746", "Qualified")}</td>
                                <td data-native-key="report-4-747">{ui.text("report-4-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-749") && (
                              <tr
                                data-native-key="report-4-749"
                                onClick={(event) => ui.activate("report-4-749", event)}
                              >
                                <td data-native-key="report-4-750">
                                  {ui.text("report-4-751", "Site survey")}
                                </td>
                                <td data-native-key="report-4-752">{ui.text("report-4-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-754") && (
                              <tr
                                data-native-key="report-4-754"
                                onClick={(event) => ui.activate("report-4-754", event)}
                              >
                                <td data-native-key="report-4-755">
                                  {ui.text("report-4-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-4-757">{ui.text("report-4-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-759") && (
                              <tr
                                data-native-key="report-4-759"
                                onClick={(event) => ui.activate("report-4-759", event)}
                              >
                                <td data-native-key="report-4-760">{ui.text("report-4-761", "Won")}</td>
                                <td data-native-key="report-4-762">{ui.text("report-4-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-764", "\n  ")}
              </div>
              {ui.text("report-4-765", "\n\n  ")}
              <div
                className={ui.className("report-4-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-766"
                onClick={(event) => ui.activate("report-4-766", event)}
              >
                <h3
                  className={ui.className("report-4-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-4-767"
                  onClick={(event) => ui.fold("report-4-767", event)}
                >
                  {ui.text("report-4-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-4-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-4-769"
                    onClick={(event) => ui.activate("report-4-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-4-770">
                  {ui.text("report-4-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-4-772", "\n  ")}
              <div
                className={ui.className("report-4-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-773"
                onClick={(event) => ui.activate("report-4-773", event)}
              >
                {ui.text("report-4-774", "\n    ")}
                <div
                  className={ui.className("report-4-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-4-775"
                  onClick={(event) => ui.activate("report-4-775", event)}
                >
                  {ui.text("report-4-776", "\n  ")}
                  <div
                    className={ui.className("report-4-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-777"
                    onClick={(event) => ui.fold("report-4-777", event)}
                  >
                    <div data-native-key="report-4-778">
                      <h4 data-native-key="report-4-779" onClick={(event) => ui.fold("report-4-779", event)}>
                        {ui.text("report-4-780", "Leads by current fuel")}
                        <span className={ui.className("report-4-781", "mk")} data-native-key="report-4-781">
                          {ui.text("report-4-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-783", "sub")} data-native-key="report-4-783">
                        {ui.text("report-4-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-4-785", "\n    ")}
                    <div className={ui.className("report-4-786", "rc-tools")} data-native-key="report-4-786">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-787", "on")}
                        data-native-key="report-4-787"
                        onClick={(event) => ui.activate("report-4-787", event)}
                      >
                        {ui.text("report-4-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-789"
                        onClick={(event) => ui.activate("report-4-789", event)}
                      >
                        {ui.text("report-4-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-791"
                        onClick={(event) => ui.activate("report-4-791", event)}
                      >
                        {ui.text("report-4-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-793"
                      onClick={(event) => ui.activate("report-4-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-794", "\n  ")}
                  <div className={ui.className("report-4-795", "rc-plot")} data-native-key="report-4-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-796"
                      onClick={(event) => ui.activate("report-4-796", event)}
                    >
                      <g
                        className={ui.className("report-4-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-797"
                        onClick={(event) => ui.activate("report-4-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-799"
                        >
                          {ui.text("report-4-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-802"
                        >
                          {ui.text("report-4-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-804"
                        onClick={(event) => ui.activate("report-4-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-806"
                        >
                          {ui.text("report-4-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-809"
                        >
                          {ui.text("report-4-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-811"
                        onClick={(event) => ui.activate("report-4-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-813"
                        >
                          {ui.text("report-4-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-816"
                        >
                          {ui.text("report-4-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-818"
                        onClick={(event) => ui.activate("report-4-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-820"
                        >
                          {ui.text("report-4-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-823"
                        >
                          {ui.text("report-4-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-825"
                        onClick={(event) => ui.activate("report-4-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-827"
                        >
                          {ui.text("report-4-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-830"
                        >
                          {ui.text("report-4-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-832"
                        onClick={(event) => ui.activate("report-4-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-834"
                        >
                          {ui.text("report-4-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-837"
                        >
                          {ui.text("report-4-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-839"
                        onClick={(event) => ui.activate("report-4-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-841"
                        >
                          {ui.text("report-4-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-844"
                        >
                          {ui.text("report-4-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-846"
                  >
                    <table data-native-key="report-4-847">
                      <thead data-native-key="report-4-848">
                        <tr
                          data-native-key="report-4-849"
                          onClick={(event) => ui.activate("report-4-849", event)}
                        >
                          <th
                            className={ui.className("report-4-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-4-850"
                            onClick={(event) => ui.activate("report-4-850", event)}
                          >
                            {ui.text("report-4-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-4-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-4-852"
                            onClick={(event) => ui.activate("report-4-852", event)}
                          >
                            {ui.text("report-4-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-854">
                        {ui.rows(
                          "report-4-854",
                          <>
                            {ui.visible("report-4-855") && (
                              <tr
                                data-native-key="report-4-855"
                                onClick={(event) => ui.activate("report-4-855", event)}
                              >
                                <td data-native-key="report-4-856">
                                  {ui.text("report-4-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-4-858">{ui.text("report-4-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-860") && (
                              <tr
                                data-native-key="report-4-860"
                                onClick={(event) => ui.activate("report-4-860", event)}
                              >
                                <td data-native-key="report-4-861">{ui.text("report-4-862", "LDO")}</td>
                                <td data-native-key="report-4-863">{ui.text("report-4-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-865") && (
                              <tr
                                data-native-key="report-4-865"
                                onClick={(event) => ui.activate("report-4-865", event)}
                              >
                                <td data-native-key="report-4-866">
                                  {ui.text("report-4-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-4-868">{ui.text("report-4-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-870") && (
                              <tr
                                data-native-key="report-4-870"
                                onClick={(event) => ui.activate("report-4-870", event)}
                              >
                                <td data-native-key="report-4-871">
                                  {ui.text("report-4-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-4-873">{ui.text("report-4-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-875") && (
                              <tr
                                data-native-key="report-4-875"
                                onClick={(event) => ui.activate("report-4-875", event)}
                              >
                                <td data-native-key="report-4-876">
                                  {ui.text("report-4-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-4-878">{ui.text("report-4-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-880") && (
                              <tr
                                data-native-key="report-4-880"
                                onClick={(event) => ui.activate("report-4-880", event)}
                              >
                                <td data-native-key="report-4-881">{ui.text("report-4-882", "Coal")}</td>
                                <td data-native-key="report-4-883">{ui.text("report-4-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-885") && (
                              <tr
                                data-native-key="report-4-885"
                                onClick={(event) => ui.activate("report-4-885", event)}
                              >
                                <td data-native-key="report-4-886">
                                  {ui.text("report-4-887", "To confirm")}
                                </td>
                                <td data-native-key="report-4-888">{ui.text("report-4-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-890", "\n    ")}
                <div
                  className={ui.className("report-4-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-4-891"
                  onClick={(event) => ui.activate("report-4-891", event)}
                >
                  {ui.text("report-4-892", "\n  ")}
                  <div
                    className={ui.className("report-4-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-893"
                    onClick={(event) => ui.fold("report-4-893", event)}
                  >
                    <div data-native-key="report-4-894">
                      <h4 data-native-key="report-4-895" onClick={(event) => ui.fold("report-4-895", event)}>
                        {ui.text("report-4-896", "Leads by plant type")}
                        <span className={ui.className("report-4-897", "mk")} data-native-key="report-4-897">
                          {ui.text("report-4-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-899", "sub")} data-native-key="report-4-899">
                        {ui.text("report-4-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-4-901", "\n    ")}
                    <div className={ui.className("report-4-902", "rc-tools")} data-native-key="report-4-902">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-903", "on")}
                        data-native-key="report-4-903"
                        onClick={(event) => ui.activate("report-4-903", event)}
                      >
                        {ui.text("report-4-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-905"
                        onClick={(event) => ui.activate("report-4-905", event)}
                      >
                        {ui.text("report-4-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-907"
                        onClick={(event) => ui.activate("report-4-907", event)}
                      >
                        {ui.text("report-4-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-909"
                      onClick={(event) => ui.activate("report-4-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-910", "\n  ")}
                  <div className={ui.className("report-4-911", "rc-plot")} data-native-key="report-4-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-912"
                      onClick={(event) => ui.activate("report-4-912", event)}
                    >
                      <g
                        className={ui.className("report-4-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-913"
                        onClick={(event) => ui.activate("report-4-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-915"
                        >
                          {ui.text("report-4-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-918"
                        >
                          {ui.text("report-4-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-920"
                        onClick={(event) => ui.activate("report-4-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-922"
                        >
                          {ui.text("report-4-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-925"
                        >
                          {ui.text("report-4-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-927"
                        onClick={(event) => ui.activate("report-4-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-929"
                        >
                          {ui.text("report-4-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-932"
                        >
                          {ui.text("report-4-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-934"
                        onClick={(event) => ui.activate("report-4-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-936"
                        >
                          {ui.text("report-4-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-939"
                        >
                          {ui.text("report-4-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-941"
                        onClick={(event) => ui.activate("report-4-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-943"
                        >
                          {ui.text("report-4-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-946"
                        >
                          {ui.text("report-4-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-948"
                        onClick={(event) => ui.activate("report-4-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-950"
                        >
                          {ui.text("report-4-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-953"
                        >
                          {ui.text("report-4-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-955"
                        onClick={(event) => ui.activate("report-4-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-957"
                        >
                          {ui.text("report-4-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-960"
                        >
                          {ui.text("report-4-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-962"
                        onClick={(event) => ui.activate("report-4-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-964"
                        >
                          {ui.text("report-4-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-967"
                        >
                          {ui.text("report-4-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-969"
                        onClick={(event) => ui.activate("report-4-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-971"
                        >
                          {ui.text("report-4-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-974"
                        >
                          {ui.text("report-4-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-976"
                  >
                    <table data-native-key="report-4-977">
                      <thead data-native-key="report-4-978">
                        <tr
                          data-native-key="report-4-979"
                          onClick={(event) => ui.activate("report-4-979", event)}
                        >
                          <th
                            className={ui.className("report-4-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-4-980"
                            onClick={(event) => ui.activate("report-4-980", event)}
                          >
                            {ui.text("report-4-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-4-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-4-982"
                            onClick={(event) => ui.activate("report-4-982", event)}
                          >
                            {ui.text("report-4-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-984">
                        {ui.rows(
                          "report-4-984",
                          <>
                            {ui.visible("report-4-985") && (
                              <tr
                                data-native-key="report-4-985"
                                onClick={(event) => ui.activate("report-4-985", event)}
                              >
                                <td data-native-key="report-4-986">
                                  {ui.text("report-4-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-4-988">{ui.text("report-4-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-990") && (
                              <tr
                                data-native-key="report-4-990"
                                onClick={(event) => ui.activate("report-4-990", event)}
                              >
                                <td data-native-key="report-4-991">
                                  {ui.text("report-4-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-4-993">{ui.text("report-4-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-995") && (
                              <tr
                                data-native-key="report-4-995"
                                onClick={(event) => ui.activate("report-4-995", event)}
                              >
                                <td data-native-key="report-4-996">
                                  {ui.text("report-4-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-4-998">{ui.text("report-4-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1000") && (
                              <tr
                                data-native-key="report-4-1000"
                                onClick={(event) => ui.activate("report-4-1000", event)}
                              >
                                <td data-native-key="report-4-1001">
                                  {ui.text("report-4-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-4-1003">{ui.text("report-4-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1005") && (
                              <tr
                                data-native-key="report-4-1005"
                                onClick={(event) => ui.activate("report-4-1005", event)}
                              >
                                <td data-native-key="report-4-1006">
                                  {ui.text("report-4-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-4-1008">{ui.text("report-4-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1010") && (
                              <tr
                                data-native-key="report-4-1010"
                                onClick={(event) => ui.activate("report-4-1010", event)}
                              >
                                <td data-native-key="report-4-1011">
                                  {ui.text("report-4-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-4-1013">{ui.text("report-4-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1015") && (
                              <tr
                                data-native-key="report-4-1015"
                                onClick={(event) => ui.activate("report-4-1015", event)}
                              >
                                <td data-native-key="report-4-1016">
                                  {ui.text("report-4-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-4-1018">{ui.text("report-4-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1020") && (
                              <tr
                                data-native-key="report-4-1020"
                                onClick={(event) => ui.activate("report-4-1020", event)}
                              >
                                <td data-native-key="report-4-1021">
                                  {ui.text("report-4-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-4-1023">{ui.text("report-4-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1025") && (
                              <tr
                                data-native-key="report-4-1025"
                                onClick={(event) => ui.activate("report-4-1025", event)}
                              >
                                <td data-native-key="report-4-1026">
                                  {ui.text("report-4-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-4-1028">{ui.text("report-4-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1030", "\n  ")}
              </div>
              {ui.text("report-4-1031", "\n  ")}
              <div
                className={ui.className("report-4-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-1032"
                onClick={(event) => ui.activate("report-4-1032", event)}
              >
                {ui.text("report-4-1033", "\n    ")}
                <div
                  className={ui.className("report-4-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-4-1034"
                  onClick={(event) => ui.activate("report-4-1034", event)}
                >
                  {ui.text("report-4-1035", "\n  ")}
                  <div
                    className={ui.className("report-4-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1036"
                    onClick={(event) => ui.fold("report-4-1036", event)}
                  >
                    <div data-native-key="report-4-1037">
                      <h4
                        data-native-key="report-4-1038"
                        onClick={(event) => ui.fold("report-4-1038", event)}
                      >
                        {ui.text("report-4-1039", "Leads by source")}
                        <span className={ui.className("report-4-1040", "mk")} data-native-key="report-4-1040">
                          {ui.text("report-4-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1042", "sub")} data-native-key="report-4-1042">
                        {ui.text("report-4-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-4-1044", "\n    ")}
                    <div
                      className={ui.className("report-4-1045", "rc-tools")}
                      data-native-key="report-4-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1046", "on")}
                        data-native-key="report-4-1046"
                        onClick={(event) => ui.activate("report-4-1046", event)}
                      >
                        {ui.text("report-4-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1048"
                        onClick={(event) => ui.activate("report-4-1048", event)}
                      >
                        {ui.text("report-4-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1050"
                        onClick={(event) => ui.activate("report-4-1050", event)}
                      >
                        {ui.text("report-4-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1052"
                      onClick={(event) => ui.activate("report-4-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1053", "\n  ")}
                  <div className={ui.className("report-4-1054", "rc-plot")} data-native-key="report-4-1054">
                    <div
                      className={ui.className("report-4-1055", "rc-legend")}
                      data-native-key="report-4-1055"
                    >
                      <span data-native-key="report-4-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-4-1057"></i>
                        {ui.text("report-4-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-4-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-4-1060"></i>
                        {ui.text("report-4-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-4-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-4-1063"></i>
                        {ui.text("report-4-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-4-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-4-1066"></i>
                        {ui.text("report-4-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-4-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-4-1069"></i>
                        {ui.text("report-4-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1071"
                      onClick={(event) => ui.activate("report-4-1071", event)}
                    >
                      <g
                        className={ui.className("report-4-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-4-1072"
                        onClick={(event) => ui.activate("report-4-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-4-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-1074"
                        >
                          {ui.text("report-4-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-4-1076"
                        onClick={(event) => ui.activate("report-4-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-4-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-1078"
                        >
                          {ui.text("report-4-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-4-1080"
                        onClick={(event) => ui.activate("report-4-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-4-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-1082"
                        >
                          {ui.text("report-4-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-4-1084"
                        onClick={(event) => ui.activate("report-4-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-4-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-1086"
                        >
                          {ui.text("report-4-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-4-1088"
                        onClick={(event) => ui.activate("report-4-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-4-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-1090"
                        >
                          {ui.text("report-4-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-4-1092"
                      >
                        {ui.text("report-4-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1094"
                      >
                        {ui.text("report-4-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-1096"
                  >
                    <table data-native-key="report-4-1097">
                      <thead data-native-key="report-4-1098">
                        <tr
                          data-native-key="report-4-1099"
                          onClick={(event) => ui.activate("report-4-1099", event)}
                        >
                          <th
                            className={ui.className("report-4-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-4-1100"
                            onClick={(event) => ui.activate("report-4-1100", event)}
                          >
                            {ui.text("report-4-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-4-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-4-1102"
                            onClick={(event) => ui.activate("report-4-1102", event)}
                          >
                            {ui.text("report-4-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-4-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-4-1104"
                            onClick={(event) => ui.activate("report-4-1104", event)}
                          >
                            {ui.text("report-4-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-1106">
                        {ui.rows(
                          "report-4-1106",
                          <>
                            {ui.visible("report-4-1107") && (
                              <tr
                                data-native-key="report-4-1107"
                                onClick={(event) => ui.activate("report-4-1107", event)}
                              >
                                <td data-native-key="report-4-1108">
                                  {ui.text("report-4-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-4-1110">{ui.text("report-4-1111", "12")}</td>
                                <td data-native-key="report-4-1112">{ui.text("report-4-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1114") && (
                              <tr
                                data-native-key="report-4-1114"
                                onClick={(event) => ui.activate("report-4-1114", event)}
                              >
                                <td data-native-key="report-4-1115">
                                  {ui.text("report-4-1116", "Referral")}
                                </td>
                                <td data-native-key="report-4-1117">{ui.text("report-4-1118", "19")}</td>
                                <td data-native-key="report-4-1119">{ui.text("report-4-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1121") && (
                              <tr
                                data-native-key="report-4-1121"
                                onClick={(event) => ui.activate("report-4-1121", event)}
                              >
                                <td data-native-key="report-4-1122">
                                  {ui.text("report-4-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-4-1124">{ui.text("report-4-1125", "13")}</td>
                                <td data-native-key="report-4-1126">{ui.text("report-4-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1128") && (
                              <tr
                                data-native-key="report-4-1128"
                                onClick={(event) => ui.activate("report-4-1128", event)}
                              >
                                <td data-native-key="report-4-1129">
                                  {ui.text("report-4-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-4-1131">{ui.text("report-4-1132", "6")}</td>
                                <td data-native-key="report-4-1133">{ui.text("report-4-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1135") && (
                              <tr
                                data-native-key="report-4-1135"
                                onClick={(event) => ui.activate("report-4-1135", event)}
                              >
                                <td data-native-key="report-4-1136">{ui.text("report-4-1137", "Other")}</td>
                                <td data-native-key="report-4-1138">{ui.text("report-4-1139", "3")}</td>
                                <td data-native-key="report-4-1140">{ui.text("report-4-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1142", "\n  ")}
              </div>
              {ui.text("report-4-1143", "\n\n  ")}
              <div
                className={ui.className("report-4-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-1144"
                onClick={(event) => ui.activate("report-4-1144", event)}
              >
                <h3
                  className={ui.className("report-4-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-4-1145"
                  onClick={(event) => ui.fold("report-4-1145", event)}
                >
                  {ui.text("report-4-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-4-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-4-1147"
                    onClick={(event) => ui.activate("report-4-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-4-1148">
                  {ui.text("report-4-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-4-1150", "\n  ")}
              <div
                className={ui.className("report-4-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-1151"
                onClick={(event) => ui.activate("report-4-1151", event)}
              >
                {ui.text("report-4-1152", "\n    ")}
                <div
                  className={ui.className("report-4-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-4-1153"
                  onClick={(event) => ui.activate("report-4-1153", event)}
                >
                  {ui.text("report-4-1154", "\n  ")}
                  <div
                    className={ui.className("report-4-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1155"
                    onClick={(event) => ui.fold("report-4-1155", event)}
                  >
                    <div data-native-key="report-4-1156">
                      <h4
                        data-native-key="report-4-1157"
                        onClick={(event) => ui.fold("report-4-1157", event)}
                      >
                        {ui.text("report-4-1158", "Customer saving by stage")}
                        <span className={ui.className("report-4-1159", "mk")} data-native-key="report-4-1159">
                          {ui.text("report-4-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1161", "sub")} data-native-key="report-4-1161">
                        {ui.text(
                          "report-4-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-1163", "\n    ")}
                    <div
                      className={ui.className("report-4-1164", "rc-tools")}
                      data-native-key="report-4-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1165", "on")}
                        data-native-key="report-4-1165"
                        onClick={(event) => ui.activate("report-4-1165", event)}
                      >
                        {ui.text("report-4-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1167"
                        onClick={(event) => ui.activate("report-4-1167", event)}
                      >
                        {ui.text("report-4-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1169"
                        onClick={(event) => ui.activate("report-4-1169", event)}
                      >
                        {ui.text("report-4-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1171"
                      onClick={(event) => ui.activate("report-4-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1172", "\n  ")}
                  <div className={ui.className("report-4-1173", "rc-plot")} data-native-key="report-4-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1174"
                      onClick={(event) => ui.activate("report-4-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1176"
                      >
                        {ui.text("report-4-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1179"
                      >
                        {ui.text("report-4-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1182"
                      >
                        {ui.text("report-4-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1185"
                      >
                        {ui.text("report-4-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1188"
                      >
                        {ui.text("report-4-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-4-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-4-1190"
                        onClick={(event) => ui.activate("report-4-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-4-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1193"
                      >
                        {ui.text("report-4-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-4-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-4-1195"
                        onClick={(event) => ui.activate("report-4-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-4-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1198"
                      >
                        {ui.text("report-4-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-4-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-4-1200"
                        onClick={(event) => ui.activate("report-4-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-4-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1203"
                      >
                        {ui.text("report-4-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-4-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-4-1205"
                        onClick={(event) => ui.activate("report-4-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-4-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1208"
                      >
                        {ui.text("report-4-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-4-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-4-1210"
                        onClick={(event) => ui.activate("report-4-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-4-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-4-1213"
                      >
                        {ui.text("report-4-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1215"
                      >
                        {ui.text("report-4-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-4-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-1217"
                        onClick={(event) => ui.activate("report-4-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-4-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-4-1220"
                      >
                        {ui.text("report-4-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1222"
                      >
                        {ui.text("report-4-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-1224"
                  >
                    <table data-native-key="report-4-1225">
                      <thead data-native-key="report-4-1226">
                        <tr
                          data-native-key="report-4-1227"
                          onClick={(event) => ui.activate("report-4-1227", event)}
                        >
                          <th
                            className={ui.className("report-4-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-4-1228"
                            onClick={(event) => ui.activate("report-4-1228", event)}
                          >
                            {ui.text("report-4-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-4-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-4-1230"
                            onClick={(event) => ui.activate("report-4-1230", event)}
                          >
                            {ui.text("report-4-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-1232">
                        {ui.rows(
                          "report-4-1232",
                          <>
                            {ui.visible("report-4-1233") && (
                              <tr
                                data-native-key="report-4-1233"
                                onClick={(event) => ui.activate("report-4-1233", event)}
                              >
                                <td data-native-key="report-4-1234">{ui.text("report-4-1235", "New")}</td>
                                <td data-native-key="report-4-1236">
                                  {ui.text("report-4-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1238") && (
                              <tr
                                data-native-key="report-4-1238"
                                onClick={(event) => ui.activate("report-4-1238", event)}
                              >
                                <td data-native-key="report-4-1239">
                                  {ui.text("report-4-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-4-1241">
                                  {ui.text("report-4-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1243") && (
                              <tr
                                data-native-key="report-4-1243"
                                onClick={(event) => ui.activate("report-4-1243", event)}
                              >
                                <td data-native-key="report-4-1244">
                                  {ui.text("report-4-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-4-1246">
                                  {ui.text("report-4-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1248") && (
                              <tr
                                data-native-key="report-4-1248"
                                onClick={(event) => ui.activate("report-4-1248", event)}
                              >
                                <td data-native-key="report-4-1249">
                                  {ui.text("report-4-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-4-1251">
                                  {ui.text("report-4-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1253") && (
                              <tr
                                data-native-key="report-4-1253"
                                onClick={(event) => ui.activate("report-4-1253", event)}
                              >
                                <td data-native-key="report-4-1254">
                                  {ui.text("report-4-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-4-1256">
                                  {ui.text("report-4-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1258") && (
                              <tr
                                data-native-key="report-4-1258"
                                onClick={(event) => ui.activate("report-4-1258", event)}
                              >
                                <td data-native-key="report-4-1259">{ui.text("report-4-1260", "Won")}</td>
                                <td data-native-key="report-4-1261">
                                  {ui.text("report-4-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1263", "\n    ")}
                <div
                  className={ui.className("report-4-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-4-1264"
                  onClick={(event) => ui.activate("report-4-1264", event)}
                >
                  {ui.text("report-4-1265", "\n  ")}
                  <div
                    className={ui.className("report-4-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1266"
                    onClick={(event) => ui.fold("report-4-1266", event)}
                  >
                    <div data-native-key="report-4-1267">
                      <h4
                        data-native-key="report-4-1268"
                        onClick={(event) => ui.fold("report-4-1268", event)}
                      >
                        {ui.text("report-4-1269", "LPG volume committed by won leads")}
                        <span className={ui.className("report-4-1270", "mk")} data-native-key="report-4-1270">
                          {ui.text("report-4-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1272", "sub")} data-native-key="report-4-1272">
                        {ui.text(
                          "report-4-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-1274", "\n    ")}
                    <div
                      className={ui.className("report-4-1275", "rc-tools")}
                      data-native-key="report-4-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1276", "on")}
                        data-native-key="report-4-1276"
                        onClick={(event) => ui.activate("report-4-1276", event)}
                      >
                        {ui.text("report-4-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1278"
                        onClick={(event) => ui.activate("report-4-1278", event)}
                      >
                        {ui.text("report-4-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1280"
                        onClick={(event) => ui.activate("report-4-1280", event)}
                      >
                        {ui.text("report-4-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1282"
                      onClick={(event) => ui.activate("report-4-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1283", "\n  ")}
                  <div className={ui.className("report-4-1284", "rc-plot")} data-native-key="report-4-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1285"
                      onClick={(event) => ui.activate("report-4-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1287"
                      >
                        {ui.text("report-4-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1290"
                      >
                        {ui.text("report-4-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1293"
                      >
                        {ui.text("report-4-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1296"
                      >
                        {ui.text("report-4-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1299"
                      >
                        {ui.text("report-4-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1301"
                      >
                        {ui.text("report-4-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1303"
                      >
                        {ui.text("report-4-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1305"
                      >
                        {ui.text("report-4-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1307"
                      >
                        {ui.text("report-4-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1309"
                      >
                        {ui.text("report-4-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1311"
                      >
                        {ui.text("report-4-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-4-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-4-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-4-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-4-1316"
                      >
                        {ui.text("report-4-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-4-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-4-1318"
                      ></line>
                      <g className={ui.className("report-4-1319", "xd")} data-native-key="report-4-1319"></g>
                      <rect
                        className={ui.className("report-4-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-4-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-1321"
                  >
                    <table data-native-key="report-4-1322">
                      <thead data-native-key="report-4-1323">
                        <tr
                          data-native-key="report-4-1324"
                          onClick={(event) => ui.activate("report-4-1324", event)}
                        >
                          <th
                            className={ui.className("report-4-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-4-1325"
                            onClick={(event) => ui.activate("report-4-1325", event)}
                          >
                            {ui.text("report-4-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-4-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-4-1327"
                            onClick={(event) => ui.activate("report-4-1327", event)}
                          >
                            {ui.text("report-4-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-1329">
                        {ui.rows(
                          "report-4-1329",
                          <>
                            {ui.visible("report-4-1330") && (
                              <tr
                                data-native-key="report-4-1330"
                                onClick={(event) => ui.activate("report-4-1330", event)}
                              >
                                <td data-native-key="report-4-1331">{ui.text("report-4-1332", "Jun 26")}</td>
                                <td data-native-key="report-4-1333">{ui.text("report-4-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1335") && (
                              <tr
                                data-native-key="report-4-1335"
                                onClick={(event) => ui.activate("report-4-1335", event)}
                              >
                                <td data-native-key="report-4-1336">{ui.text("report-4-1337", "Jul 26")}</td>
                                <td data-native-key="report-4-1338">{ui.text("report-4-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1340") && (
                              <tr
                                data-native-key="report-4-1340"
                                onClick={(event) => ui.activate("report-4-1340", event)}
                              >
                                <td data-native-key="report-4-1341">{ui.text("report-4-1342", "Aug 26")}</td>
                                <td data-native-key="report-4-1343">{ui.text("report-4-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1345") && (
                              <tr
                                data-native-key="report-4-1345"
                                onClick={(event) => ui.activate("report-4-1345", event)}
                              >
                                <td data-native-key="report-4-1346">{ui.text("report-4-1347", "Sep 26")}</td>
                                <td data-native-key="report-4-1348">{ui.text("report-4-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1350") && (
                              <tr
                                data-native-key="report-4-1350"
                                onClick={(event) => ui.activate("report-4-1350", event)}
                              >
                                <td data-native-key="report-4-1351">{ui.text("report-4-1352", "Oct 26")}</td>
                                <td data-native-key="report-4-1353">{ui.text("report-4-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1355") && (
                              <tr
                                data-native-key="report-4-1355"
                                onClick={(event) => ui.activate("report-4-1355", event)}
                              >
                                <td data-native-key="report-4-1356">{ui.text("report-4-1357", "Nov 26")}</td>
                                <td data-native-key="report-4-1358">{ui.text("report-4-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-4-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-1361"
                onClick={(event) => ui.activate("report-4-1361", event)}
              >
                <div
                  className={ui.className("report-4-1362", "rc-h")}
                  data-native-key="report-4-1362"
                  onClick={(event) => ui.fold("report-4-1362", event)}
                >
                  <div data-native-key="report-4-1363">
                    <h4 data-native-key="report-4-1364" onClick={(event) => ui.fold("report-4-1364", event)}>
                      {ui.text("report-4-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-4-1366", "mk")} data-native-key="report-4-1366">
                        {ui.text("report-4-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-4-1368", "sub")} data-native-key="report-4-1368">
                      {ui.text(
                        "report-4-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div className={ui.className("report-4-1370", "rc-tools")} data-native-key="report-4-1370">
                    <button
                      type={"button"}
                      className={ui.className("report-4-1371", "v7pbgo")}
                      data-native-key="report-4-1371"
                      onClick={(event) => ui.activate("report-4-1371", event)}
                    >
                      {ui.text("report-4-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-4-1373", "tablewrap")} data-native-key="report-4-1373">
                  <table className={ui.className("report-4-1374", "v7pbt")} data-native-key="report-4-1374">
                    <thead data-native-key="report-4-1375">
                      <tr
                        data-native-key="report-4-1376"
                        onClick={(event) => ui.activate("report-4-1376", event)}
                      >
                        <th
                          className={ui.className("report-4-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-4-1377"
                          onClick={(event) => ui.activate("report-4-1377", event)}
                        >
                          {ui.text("report-4-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-4-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-4-1379"
                          onClick={(event) => ui.activate("report-4-1379", event)}
                        >
                          {ui.text("report-4-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-4-1381"
                          onClick={(event) => ui.activate("report-4-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-4-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-4-1382"
                          onClick={(event) => ui.activate("report-4-1382", event)}
                        >
                          {ui.text("report-4-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-4-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-4-1384"
                          onClick={(event) => ui.activate("report-4-1384", event)}
                        >
                          {ui.text("report-4-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-4-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-4-1386"
                          onClick={(event) => ui.activate("report-4-1386", event)}
                        >
                          {ui.text("report-4-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-4-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-4-1388"
                          onClick={(event) => ui.activate("report-4-1388", event)}
                        >
                          {ui.text("report-4-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-4-1390">
                      {ui.rows(
                        "report-4-1390",
                        <>
                          {ui.visible("report-4-1391") && (
                            <tr
                              data-native-key="report-4-1391"
                              onClick={(event) => ui.activate("report-4-1391", event)}
                            >
                              <td
                                className={ui.className("report-4-1392", "nowrap")}
                                data-native-key="report-4-1392"
                              >
                                <b data-native-key="report-4-1393">{ui.text("report-4-1394", "Jul-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-4-1395", "r mono")}
                                data-native-key="report-4-1395"
                              >
                                {ui.text("report-4-1396", "128.40")}
                              </td>
                              <td data-native-key="report-4-1397">
                                <span
                                  className={ui.className("report-4-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-4-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-4-1399", "r mono")}
                                data-native-key="report-4-1399"
                              >
                                {ui.text("report-4-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-4-1401", "r mono")}
                                data-native-key="report-4-1401"
                              >
                                {ui.text("report-4-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-4-1403", "r mono")}
                                data-native-key="report-4-1403"
                              >
                                {ui.text("report-4-1404", "94.10")}
                              </td>
                              <td data-native-key="report-4-1405">{ui.text("report-4-1406", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-4-1407") && (
                            <tr
                              data-native-key="report-4-1407"
                              onClick={(event) => ui.activate("report-4-1407", event)}
                            >
                              <td
                                className={ui.className("report-4-1408", "nowrap")}
                                data-native-key="report-4-1408"
                              >
                                <b data-native-key="report-4-1409">{ui.text("report-4-1410", "Aug-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-4-1411", "r mono")}
                                data-native-key="report-4-1411"
                              >
                                {ui.text("report-4-1412", "130.15")}
                              </td>
                              <td data-native-key="report-4-1413">
                                <span
                                  className={ui.className("report-4-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-4-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-4-1415", "r mono")}
                                data-native-key="report-4-1415"
                              >
                                {ui.text("report-4-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-4-1417", "r mono")}
                                data-native-key="report-4-1417"
                              >
                                {ui.text("report-4-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-4-1419", "r mono")}
                                data-native-key="report-4-1419"
                              >
                                {ui.text("report-4-1420", "94.60")}
                              </td>
                              <td data-native-key="report-4-1421">{ui.text("report-4-1422", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-4-1423") && (
                            <tr
                              data-native-key="report-4-1423"
                              onClick={(event) => ui.activate("report-4-1423", event)}
                            >
                              <td
                                className={ui.className("report-4-1424", "nowrap")}
                                data-native-key="report-4-1424"
                              >
                                <b data-native-key="report-4-1425">{ui.text("report-4-1426", "Sep-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-4-1427", "r mono")}
                                data-native-key="report-4-1427"
                              >
                                {ui.text("report-4-1428", "133.63")}
                              </td>
                              <td data-native-key="report-4-1429">
                                <span
                                  className={ui.className("report-4-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-4-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-4-1431", "r mono")}
                                data-native-key="report-4-1431"
                              >
                                {ui.text("report-4-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-4-1433", "r mono")}
                                data-native-key="report-4-1433"
                              >
                                {ui.text("report-4-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-4-1435", "r mono")}
                                data-native-key="report-4-1435"
                              >
                                {ui.text("report-4-1436", "95.65")}
                              </td>
                              <td data-native-key="report-4-1437">{ui.text("report-4-1438", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-4-1439") && (
                            <tr
                              data-native-key="report-4-1439"
                              onClick={(event) => ui.activate("report-4-1439", event)}
                            >
                              <td
                                className={ui.className("report-4-1440", "nowrap")}
                                data-native-key="report-4-1440"
                              >
                                <b data-native-key="report-4-1441">{ui.text("report-4-1442", "Oct-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-4-1443", "r mono")}
                                data-native-key="report-4-1443"
                              >
                                {ui.text("report-4-1444", "135.10")}
                              </td>
                              <td data-native-key="report-4-1445">
                                <span
                                  className={ui.className("report-4-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-4-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-4-1447", "r mono")}
                                data-native-key="report-4-1447"
                              >
                                {ui.text("report-4-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-4-1449", "r mono")}
                                data-native-key="report-4-1449"
                              >
                                {ui.text("report-4-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-4-1451", "r mono")}
                                data-native-key="report-4-1451"
                              >
                                {ui.text("report-4-1452", "96.10")}
                              </td>
                              <td data-native-key="report-4-1453">{ui.text("report-4-1454", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-4-1455") && (
                            <tr
                              data-native-key="report-4-1455"
                              onClick={(event) => ui.activate("report-4-1455", event)}
                            >
                              <td
                                className={ui.className("report-4-1456", "nowrap")}
                                data-native-key="report-4-1456"
                              >
                                <b data-native-key="report-4-1457">{ui.text("report-4-1458", "Nov-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-4-1459", "r mono")}
                                data-native-key="report-4-1459"
                              >
                                {ui.text("report-4-1460", "131.85")}
                              </td>
                              <td data-native-key="report-4-1461">
                                <span
                                  className={ui.className("report-4-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-4-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-4-1463", "r mono")}
                                data-native-key="report-4-1463"
                              >
                                <s
                                  className={ui.className("report-4-1464", "muted")}
                                  data-native-key="report-4-1464"
                                >
                                  {ui.text("report-4-1465", "109.00")}
                                </s>
                                {ui.text("report-4-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-4-1467", "r mono")}
                                data-native-key="report-4-1467"
                              >
                                {ui.text("report-4-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-4-1469", "r mono")}
                                data-native-key="report-4-1469"
                              >
                                {ui.text("report-4-1470", "96.40")}
                              </td>
                              <td data-native-key="report-4-1471">
                                {ui.text("report-4-1472", "2 records ")}
                                <span
                                  className={ui.className("report-4-1473", "pill warn")}
                                  data-native-key="report-4-1473"
                                >
                                  {ui.text("report-4-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-4-1475") && (
                            <tr
                              data-native-key="report-4-1475"
                              onClick={(event) => ui.activate("report-4-1475", event)}
                            >
                              <td
                                className={ui.className("report-4-1476", "nowrap")}
                                data-native-key="report-4-1476"
                              >
                                <b data-native-key="report-4-1477">{ui.text("report-4-1478", "Dec-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-4-1479", "r mono")}
                                data-native-key="report-4-1479"
                              >
                                {ui.text("report-4-1480", "129.70")}
                              </td>
                              <td data-native-key="report-4-1481">
                                <span
                                  className={ui.className("report-4-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-4-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-4-1483", "r mono")}
                                data-native-key="report-4-1483"
                              >
                                {ui.text("report-4-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-4-1485", "r mono")}
                                data-native-key="report-4-1485"
                              >
                                {ui.text("report-4-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-4-1487", "r mono")}
                                data-native-key="report-4-1487"
                              >
                                {ui.text("report-4-1488", "96.90")}
                              </td>
                              <td data-native-key="report-4-1489">{ui.text("report-4-1490", "1 record")}</td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-4-1491", "\n\n  ")}
              <div
                className={ui.className("report-4-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-1492"
                onClick={(event) => ui.activate("report-4-1492", event)}
              >
                <h3
                  className={ui.className("report-4-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-4-1493"
                  onClick={(event) => ui.fold("report-4-1493", event)}
                >
                  {ui.text("report-4-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-4-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-4-1495"
                    onClick={(event) => ui.activate("report-4-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-4-1496">
                  {ui.text("report-4-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-4-1498", "\n  ")}
              <div
                className={ui.className("report-4-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-1499"
                onClick={(event) => ui.activate("report-4-1499", event)}
              >
                {ui.text("report-4-1500", "\n    ")}
                <div
                  className={ui.className("report-4-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-4-1501"
                  onClick={(event) => ui.activate("report-4-1501", event)}
                >
                  {ui.text("report-4-1502", "\n  ")}
                  <div
                    className={ui.className("report-4-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1503"
                    onClick={(event) => ui.fold("report-4-1503", event)}
                  >
                    <div data-native-key="report-4-1504">
                      <h4
                        data-native-key="report-4-1505"
                        onClick={(event) => ui.fold("report-4-1505", event)}
                      >
                        {ui.text("report-4-1506", "Visits per month")}
                        <span className={ui.className("report-4-1507", "mk")} data-native-key="report-4-1507">
                          {ui.text("report-4-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1509", "sub")} data-native-key="report-4-1509">
                        {ui.text(
                          "report-4-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-1511", "\n    ")}
                    <div
                      className={ui.className("report-4-1512", "rc-tools")}
                      data-native-key="report-4-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1513", "on")}
                        data-native-key="report-4-1513"
                        onClick={(event) => ui.activate("report-4-1513", event)}
                      >
                        {ui.text("report-4-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1515"
                        onClick={(event) => ui.activate("report-4-1515", event)}
                      >
                        {ui.text("report-4-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1517"
                        onClick={(event) => ui.activate("report-4-1517", event)}
                      >
                        {ui.text("report-4-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1519"
                      onClick={(event) => ui.activate("report-4-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1520", "\n  ")}
                  <div className={ui.className("report-4-1521", "rc-plot")} data-native-key="report-4-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1522"
                      onClick={(event) => ui.activate("report-4-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1524"
                      >
                        {ui.text("report-4-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1527"
                      >
                        {ui.text("report-4-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1530"
                      >
                        {ui.text("report-4-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1533"
                      >
                        {ui.text("report-4-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-4-1536"
                      >
                        {ui.text("report-4-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-4-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1538"
                        onClick={(event) => ui.activate("report-4-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1541"
                      >
                        {ui.text("report-4-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-4-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1543"
                        onClick={(event) => ui.activate("report-4-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-4-1546"
                      >
                        {ui.text("report-4-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1548"
                      >
                        {ui.text("report-4-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-4-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1550"
                        onClick={(event) => ui.activate("report-4-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1553"
                      >
                        {ui.text("report-4-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-4-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1555"
                        onClick={(event) => ui.activate("report-4-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1558"
                      >
                        {ui.text("report-4-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-4-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1560"
                        onClick={(event) => ui.activate("report-4-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1563"
                      >
                        {ui.text("report-4-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-4-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1565"
                        onClick={(event) => ui.activate("report-4-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-4-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-4-1568"
                      >
                        {ui.text("report-4-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1570"
                      >
                        {ui.text("report-4-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-1572"
                  >
                    <table data-native-key="report-4-1573">
                      <thead data-native-key="report-4-1574">
                        <tr
                          data-native-key="report-4-1575"
                          onClick={(event) => ui.activate("report-4-1575", event)}
                        >
                          <th
                            className={ui.className("report-4-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-4-1576"
                            onClick={(event) => ui.activate("report-4-1576", event)}
                          >
                            {ui.text("report-4-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-4-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-4-1578"
                            onClick={(event) => ui.activate("report-4-1578", event)}
                          >
                            {ui.text("report-4-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-1580">
                        {ui.rows(
                          "report-4-1580",
                          <>
                            {ui.visible("report-4-1581") && (
                              <tr
                                data-native-key="report-4-1581"
                                onClick={(event) => ui.activate("report-4-1581", event)}
                              >
                                <td data-native-key="report-4-1582">{ui.text("report-4-1583", "Jun 26")}</td>
                                <td data-native-key="report-4-1584">{ui.text("report-4-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1586") && (
                              <tr
                                data-native-key="report-4-1586"
                                onClick={(event) => ui.activate("report-4-1586", event)}
                              >
                                <td data-native-key="report-4-1587">{ui.text("report-4-1588", "Jul 26")}</td>
                                <td data-native-key="report-4-1589">{ui.text("report-4-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1591") && (
                              <tr
                                data-native-key="report-4-1591"
                                onClick={(event) => ui.activate("report-4-1591", event)}
                              >
                                <td data-native-key="report-4-1592">{ui.text("report-4-1593", "Aug 26")}</td>
                                <td data-native-key="report-4-1594">{ui.text("report-4-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1596") && (
                              <tr
                                data-native-key="report-4-1596"
                                onClick={(event) => ui.activate("report-4-1596", event)}
                              >
                                <td data-native-key="report-4-1597">{ui.text("report-4-1598", "Sep 26")}</td>
                                <td data-native-key="report-4-1599">{ui.text("report-4-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1601") && (
                              <tr
                                data-native-key="report-4-1601"
                                onClick={(event) => ui.activate("report-4-1601", event)}
                              >
                                <td data-native-key="report-4-1602">{ui.text("report-4-1603", "Oct 26")}</td>
                                <td data-native-key="report-4-1604">{ui.text("report-4-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1606") && (
                              <tr
                                data-native-key="report-4-1606"
                                onClick={(event) => ui.activate("report-4-1606", event)}
                              >
                                <td data-native-key="report-4-1607">{ui.text("report-4-1608", "Nov 26")}</td>
                                <td data-native-key="report-4-1609">{ui.text("report-4-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1611", "\n    ")}
                <div
                  className={ui.className("report-4-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-4-1612"
                  onClick={(event) => ui.activate("report-4-1612", event)}
                >
                  {ui.text("report-4-1613", "\n  ")}
                  <div
                    className={ui.className("report-4-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1614"
                    onClick={(event) => ui.fold("report-4-1614", event)}
                  >
                    <div data-native-key="report-4-1615">
                      <h4
                        data-native-key="report-4-1616"
                        onClick={(event) => ui.fold("report-4-1616", event)}
                      >
                        {ui.text("report-4-1617", "Visit outcomes")}
                        <span className={ui.className("report-4-1618", "mk")} data-native-key="report-4-1618">
                          {ui.text("report-4-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1620", "sub")} data-native-key="report-4-1620">
                        {ui.text("report-4-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-4-1622", "\n    ")}
                    <div
                      className={ui.className("report-4-1623", "rc-tools")}
                      data-native-key="report-4-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1624", "on")}
                        data-native-key="report-4-1624"
                        onClick={(event) => ui.activate("report-4-1624", event)}
                      >
                        {ui.text("report-4-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1626"
                        onClick={(event) => ui.activate("report-4-1626", event)}
                      >
                        {ui.text("report-4-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1628"
                        onClick={(event) => ui.activate("report-4-1628", event)}
                      >
                        {ui.text("report-4-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1630"
                      onClick={(event) => ui.activate("report-4-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1631", "\n  ")}
                  <div className={ui.className("report-4-1632", "rc-plot")} data-native-key="report-4-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1633"
                      onClick={(event) => ui.activate("report-4-1633", event)}
                    >
                      <g
                        className={ui.className("report-4-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1634"
                        onClick={(event) => ui.activate("report-4-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1636"
                        >
                          {ui.text("report-4-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1639"
                        >
                          {ui.text("report-4-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1641"
                        onClick={(event) => ui.activate("report-4-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1643"
                        >
                          {ui.text("report-4-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1646"
                        >
                          {ui.text("report-4-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1648"
                        onClick={(event) => ui.activate("report-4-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1650"
                        >
                          {ui.text("report-4-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1653"
                        >
                          {ui.text("report-4-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1655"
                        onClick={(event) => ui.activate("report-4-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1657"
                        >
                          {ui.text("report-4-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1660"
                        >
                          {ui.text("report-4-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1662"
                        onClick={(event) => ui.activate("report-4-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1664"
                        >
                          {ui.text("report-4-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1667"
                        >
                          {ui.text("report-4-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1669"
                        onClick={(event) => ui.activate("report-4-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1671"
                        >
                          {ui.text("report-4-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1674"
                        >
                          {ui.text("report-4-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1676"
                        onClick={(event) => ui.activate("report-4-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1678"
                        >
                          {ui.text("report-4-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1681"
                        >
                          {ui.text("report-4-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1683"
                        onClick={(event) => ui.activate("report-4-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1685"
                        >
                          {ui.text("report-4-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1688"
                        >
                          {ui.text("report-4-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1690"
                        onClick={(event) => ui.activate("report-4-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1692"
                        >
                          {ui.text("report-4-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1695"
                        >
                          {ui.text("report-4-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1697"
                        onClick={(event) => ui.activate("report-4-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1699"
                        >
                          {ui.text("report-4-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1702"
                        >
                          {ui.text("report-4-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1704"
                        onClick={(event) => ui.activate("report-4-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1706"
                        >
                          {ui.text("report-4-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1709"
                        >
                          {ui.text("report-4-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-1711"
                  >
                    <table data-native-key="report-4-1712">
                      <thead data-native-key="report-4-1713">
                        <tr
                          data-native-key="report-4-1714"
                          onClick={(event) => ui.activate("report-4-1714", event)}
                        >
                          <th
                            className={ui.className("report-4-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-4-1715"
                            onClick={(event) => ui.activate("report-4-1715", event)}
                          >
                            {ui.text("report-4-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-4-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-4-1717"
                            onClick={(event) => ui.activate("report-4-1717", event)}
                          >
                            {ui.text("report-4-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-1719">
                        {ui.rows(
                          "report-4-1719",
                          <>
                            {ui.visible("report-4-1720") && (
                              <tr
                                data-native-key="report-4-1720"
                                onClick={(event) => ui.activate("report-4-1720", event)}
                              >
                                <td data-native-key="report-4-1721">
                                  {ui.text("report-4-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-4-1723">{ui.text("report-4-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1725") && (
                              <tr
                                data-native-key="report-4-1725"
                                onClick={(event) => ui.activate("report-4-1725", event)}
                              >
                                <td data-native-key="report-4-1726">
                                  {ui.text("report-4-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-4-1728">{ui.text("report-4-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1730") && (
                              <tr
                                data-native-key="report-4-1730"
                                onClick={(event) => ui.activate("report-4-1730", event)}
                              >
                                <td data-native-key="report-4-1731">
                                  {ui.text("report-4-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-4-1733">{ui.text("report-4-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1735") && (
                              <tr
                                data-native-key="report-4-1735"
                                onClick={(event) => ui.activate("report-4-1735", event)}
                              >
                                <td data-native-key="report-4-1736">
                                  {ui.text("report-4-1737", "Interested")}
                                </td>
                                <td data-native-key="report-4-1738">{ui.text("report-4-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1740") && (
                              <tr
                                data-native-key="report-4-1740"
                                onClick={(event) => ui.activate("report-4-1740", event)}
                              >
                                <td data-native-key="report-4-1741">
                                  {ui.text("report-4-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-4-1743">{ui.text("report-4-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1745") && (
                              <tr
                                data-native-key="report-4-1745"
                                onClick={(event) => ui.activate("report-4-1745", event)}
                              >
                                <td data-native-key="report-4-1746">
                                  {ui.text("report-4-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-4-1748">{ui.text("report-4-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1750") && (
                              <tr
                                data-native-key="report-4-1750"
                                onClick={(event) => ui.activate("report-4-1750", event)}
                              >
                                <td data-native-key="report-4-1751">
                                  {ui.text("report-4-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-4-1753">{ui.text("report-4-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1755") && (
                              <tr
                                data-native-key="report-4-1755"
                                onClick={(event) => ui.activate("report-4-1755", event)}
                              >
                                <td data-native-key="report-4-1756">
                                  {ui.text("report-4-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-4-1758">{ui.text("report-4-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1760") && (
                              <tr
                                data-native-key="report-4-1760"
                                onClick={(event) => ui.activate("report-4-1760", event)}
                              >
                                <td data-native-key="report-4-1761">
                                  {ui.text("report-4-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-4-1763">{ui.text("report-4-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1765") && (
                              <tr
                                data-native-key="report-4-1765"
                                onClick={(event) => ui.activate("report-4-1765", event)}
                              >
                                <td data-native-key="report-4-1766">
                                  {ui.text("report-4-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-4-1768">{ui.text("report-4-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-1770") && (
                              <tr
                                data-native-key="report-4-1770"
                                onClick={(event) => ui.activate("report-4-1770", event)}
                              >
                                <td data-native-key="report-4-1771">
                                  {ui.text("report-4-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-4-1773">{ui.text("report-4-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1775", "\n    ")}
                <div
                  className={ui.className("report-4-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-4-1776"
                  onClick={(event) => ui.activate("report-4-1776", event)}
                >
                  {ui.text("report-4-1777", "\n  ")}
                  <div
                    className={ui.className("report-4-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1778"
                    onClick={(event) => ui.fold("report-4-1778", event)}
                  >
                    <div data-native-key="report-4-1779">
                      <h4
                        data-native-key="report-4-1780"
                        onClick={(event) => ui.fold("report-4-1780", event)}
                      >
                        {ui.text("report-4-1781", "Visits by engineer")}
                        <span className={ui.className("report-4-1782", "mk")} data-native-key="report-4-1782">
                          {ui.text("report-4-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1784", "sub")} data-native-key="report-4-1784">
                        {ui.text(
                          "report-4-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-1786", "\n    ")}
                    <div
                      className={ui.className("report-4-1787", "rc-tools")}
                      data-native-key="report-4-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1788", "on")}
                        data-native-key="report-4-1788"
                        onClick={(event) => ui.activate("report-4-1788", event)}
                      >
                        {ui.text("report-4-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1790"
                        onClick={(event) => ui.activate("report-4-1790", event)}
                      >
                        {ui.text("report-4-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1792"
                        onClick={(event) => ui.activate("report-4-1792", event)}
                      >
                        {ui.text("report-4-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1794"
                      onClick={(event) => ui.activate("report-4-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1795", "\n  ")}
                  <div className={ui.className("report-4-1796", "rc-plot")} data-native-key="report-4-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1797"
                      onClick={(event) => ui.activate("report-4-1797", event)}
                    >
                      <g
                        className={ui.className("report-4-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1798"
                        onClick={(event) => ui.activate("report-4-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1800"
                        >
                          {ui.text("report-4-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1803"
                        >
                          {ui.text("report-4-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-1805"
                        >
                          {ui.text("report-4-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1807"
                        onClick={(event) => ui.activate("report-4-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1809"
                        >
                          {ui.text("report-4-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1812"
                        >
                          {ui.text("report-4-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-1814"
                        >
                          {ui.text("report-4-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1816"
                        onClick={(event) => ui.activate("report-4-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1818"
                        >
                          {ui.text("report-4-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1821"
                        >
                          {ui.text("report-4-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-1823"
                        >
                          {ui.text("report-4-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1825"
                        onClick={(event) => ui.activate("report-4-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1827"
                        >
                          {ui.text("report-4-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1830"
                        >
                          {ui.text("report-4-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-1832"
                        >
                          {ui.text("report-4-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1834"
                        onClick={(event) => ui.activate("report-4-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1836"
                        >
                          {ui.text("report-4-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1839"
                        >
                          {ui.text("report-4-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-1841"
                        >
                          {ui.text("report-4-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-1843"
                        onClick={(event) => ui.activate("report-4-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-1845"
                        >
                          {ui.text("report-4-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-1848"
                        >
                          {ui.text("report-4-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-4-1850"
                        >
                          {ui.text("report-4-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-1852"
                  >
                    <table data-native-key="report-4-1853">
                      <thead data-native-key="report-4-1854">
                        <tr
                          data-native-key="report-4-1855"
                          onClick={(event) => ui.activate("report-4-1855", event)}
                        >
                          <th
                            className={ui.className("report-4-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-4-1856"
                            onClick={(event) => ui.activate("report-4-1856", event)}
                          >
                            {ui.text("report-4-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-4-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-4-1858"
                            onClick={(event) => ui.activate("report-4-1858", event)}
                          >
                            {ui.text("report-4-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-4-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-4-1860"
                            onClick={(event) => ui.activate("report-4-1860", event)}
                          >
                            {ui.text("report-4-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-1862">
                        {ui.rows(
                          "report-4-1862",
                          <>
                            {ui.visible("report-4-1863") && (
                              <tr
                                data-native-key="report-4-1863"
                                onClick={(event) => ui.activate("report-4-1863", event)}
                              >
                                <td data-native-key="report-4-1864">{ui.text("report-4-1865", "Akshay")}</td>
                                <td data-native-key="report-4-1866">{ui.text("report-4-1867", "528")}</td>
                                <td data-native-key="report-4-1868">
                                  {ui.text("report-4-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1870") && (
                              <tr
                                data-native-key="report-4-1870"
                                onClick={(event) => ui.activate("report-4-1870", event)}
                              >
                                <td data-native-key="report-4-1871">
                                  {ui.text("report-4-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-4-1873">{ui.text("report-4-1874", "519")}</td>
                                <td data-native-key="report-4-1875">
                                  {ui.text("report-4-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1877") && (
                              <tr
                                data-native-key="report-4-1877"
                                onClick={(event) => ui.activate("report-4-1877", event)}
                              >
                                <td data-native-key="report-4-1878">
                                  {ui.text("report-4-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-4-1880">{ui.text("report-4-1881", "511")}</td>
                                <td data-native-key="report-4-1882">
                                  {ui.text("report-4-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1884") && (
                              <tr
                                data-native-key="report-4-1884"
                                onClick={(event) => ui.activate("report-4-1884", event)}
                              >
                                <td data-native-key="report-4-1885">{ui.text("report-4-1886", "Priya")}</td>
                                <td data-native-key="report-4-1887">{ui.text("report-4-1888", "507")}</td>
                                <td data-native-key="report-4-1889">
                                  {ui.text("report-4-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1891") && (
                              <tr
                                data-native-key="report-4-1891"
                                onClick={(event) => ui.activate("report-4-1891", event)}
                              >
                                <td data-native-key="report-4-1892">
                                  {ui.text("report-4-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-4-1894">{ui.text("report-4-1895", "487")}</td>
                                <td data-native-key="report-4-1896">
                                  {ui.text("report-4-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-1898") && (
                              <tr
                                data-native-key="report-4-1898"
                                onClick={(event) => ui.activate("report-4-1898", event)}
                              >
                                <td data-native-key="report-4-1899">{ui.text("report-4-1900", "Anil")}</td>
                                <td data-native-key="report-4-1901">{ui.text("report-4-1902", "294")}</td>
                                <td data-native-key="report-4-1903">
                                  {ui.text("report-4-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-1905", "\n    ")}
                <div
                  className={ui.className("report-4-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-4-1906"
                  onClick={(event) => ui.activate("report-4-1906", event)}
                >
                  {ui.text("report-4-1907", "\n  ")}
                  <div
                    className={ui.className("report-4-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-1908"
                    onClick={(event) => ui.fold("report-4-1908", event)}
                  >
                    <div data-native-key="report-4-1909">
                      <h4
                        data-native-key="report-4-1910"
                        onClick={(event) => ui.fold("report-4-1910", event)}
                      >
                        {ui.text("report-4-1911", "When visits happen")}
                        <span className={ui.className("report-4-1912", "mk")} data-native-key="report-4-1912">
                          {ui.text("report-4-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-1914", "sub")} data-native-key="report-4-1914">
                        {ui.text("report-4-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-4-1916", "\n    ")}
                    <div
                      className={ui.className("report-4-1917", "rc-tools")}
                      data-native-key="report-4-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-1918", "on")}
                        data-native-key="report-4-1918"
                        onClick={(event) => ui.activate("report-4-1918", event)}
                      >
                        {ui.text("report-4-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-1920"
                        onClick={(event) => ui.activate("report-4-1920", event)}
                      >
                        {ui.text("report-4-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-1922"
                        onClick={(event) => ui.activate("report-4-1922", event)}
                      >
                        {ui.text("report-4-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-1924"
                      onClick={(event) => ui.activate("report-4-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-1925", "\n  ")}
                  <div className={ui.className("report-4-1926", "rc-plot")} data-native-key="report-4-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-1927"
                      onClick={(event) => ui.activate("report-4-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1928"
                      >
                        {ui.text("report-4-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1930"
                      >
                        {ui.text("report-4-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1932"
                      >
                        {ui.text("report-4-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1934"
                      >
                        {ui.text("report-4-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-1936"
                      >
                        {ui.text("report-4-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-4-1938"
                      >
                        {ui.text("report-4-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-4-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-1940"
                        onClick={(event) => ui.activate("report-4-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1942"
                        >
                          {ui.text("report-4-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-1944"
                        onClick={(event) => ui.activate("report-4-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1946"
                        >
                          {ui.text("report-4-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-4-1948"
                        onClick={(event) => ui.activate("report-4-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-4-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1950"
                        >
                          {ui.text("report-4-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-4-1952"
                        onClick={(event) => ui.activate("report-4-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-4-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1954"
                        >
                          {ui.text("report-4-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-4-1956"
                        onClick={(event) => ui.activate("report-4-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-4-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1958"
                        >
                          {ui.text("report-4-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-4-1960"
                      >
                        {ui.text("report-4-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-4-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-1962"
                        onClick={(event) => ui.activate("report-4-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1964"
                        >
                          {ui.text("report-4-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-1966"
                        onClick={(event) => ui.activate("report-4-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1968"
                        >
                          {ui.text("report-4-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-4-1970"
                        onClick={(event) => ui.activate("report-4-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-4-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1972"
                        >
                          {ui.text("report-4-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-4-1974"
                        onClick={(event) => ui.activate("report-4-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-4-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1976"
                        >
                          {ui.text("report-4-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-1978"
                        onClick={(event) => ui.activate("report-4-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1980"
                        >
                          {ui.text("report-4-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-4-1982"
                      >
                        {ui.text("report-4-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-4-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-1984"
                        onClick={(event) => ui.activate("report-4-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1986"
                        >
                          {ui.text("report-4-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-1988"
                        onClick={(event) => ui.activate("report-4-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1990"
                        >
                          {ui.text("report-4-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-4-1992"
                        onClick={(event) => ui.activate("report-4-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-4-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1994"
                        >
                          {ui.text("report-4-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-4-1996"
                        onClick={(event) => ui.activate("report-4-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-4-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-1998"
                        >
                          {ui.text("report-4-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-4-2000"
                        onClick={(event) => ui.activate("report-4-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-4-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2002"
                        >
                          {ui.text("report-4-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-4-2004"
                      >
                        {ui.text("report-4-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-4-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-2006"
                        onClick={(event) => ui.activate("report-4-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2008"
                        >
                          {ui.text("report-4-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-2010"
                        onClick={(event) => ui.activate("report-4-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2012"
                        >
                          {ui.text("report-4-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-4-2014"
                        onClick={(event) => ui.activate("report-4-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-4-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2016"
                        >
                          {ui.text("report-4-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-4-2018"
                        onClick={(event) => ui.activate("report-4-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-4-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2020"
                        >
                          {ui.text("report-4-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-4-2022"
                        onClick={(event) => ui.activate("report-4-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-4-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2024"
                        >
                          {ui.text("report-4-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-4-2026"
                      >
                        {ui.text("report-4-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-4-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-2028"
                        onClick={(event) => ui.activate("report-4-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2030"
                        >
                          {ui.text("report-4-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-2032"
                        onClick={(event) => ui.activate("report-4-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2034"
                        >
                          {ui.text("report-4-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-4-2036"
                        onClick={(event) => ui.activate("report-4-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-4-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2038"
                        >
                          {ui.text("report-4-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-4-2040"
                        onClick={(event) => ui.activate("report-4-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-4-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2042"
                        >
                          {ui.text("report-4-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-4-2044"
                        onClick={(event) => ui.activate("report-4-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-4-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2046"
                        >
                          {ui.text("report-4-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-4-2048"
                      >
                        {ui.text("report-4-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-4-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-4-2050"
                        onClick={(event) => ui.activate("report-4-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-4-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2052"
                        >
                          {ui.text("report-4-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-4-2054"
                        onClick={(event) => ui.activate("report-4-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-4-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2056"
                        >
                          {ui.text("report-4-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-4-2058"
                        onClick={(event) => ui.activate("report-4-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-4-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2060"
                        >
                          {ui.text("report-4-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-4-2062"
                        onClick={(event) => ui.activate("report-4-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-4-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2064"
                        >
                          {ui.text("report-4-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-4-2066"
                        onClick={(event) => ui.activate("report-4-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-4-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-4-2068"
                        >
                          {ui.text("report-4-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-4-2070", "rc-scale")}
                      data-native-key="report-4-2070"
                    >
                      <span data-native-key="report-4-2071">{ui.text("report-4-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-4-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-4-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-4-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-4-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-4-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-4-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-4-2079"></i>
                      <span data-native-key="report-4-2080">{ui.text("report-4-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-2082"
                  >
                    <table data-native-key="report-4-2083">
                      <thead data-native-key="report-4-2084">
                        <tr
                          data-native-key="report-4-2085"
                          onClick={(event) => ui.activate("report-4-2085", event)}
                        >
                          <th
                            className={ui.className("report-4-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-4-2086"
                            onClick={(event) => ui.activate("report-4-2086", event)}
                          >
                            {ui.text("report-4-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-4-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-4-2088"
                            onClick={(event) => ui.activate("report-4-2088", event)}
                          >
                            {ui.text("report-4-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-4-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-4-2090"
                            onClick={(event) => ui.activate("report-4-2090", event)}
                          >
                            {ui.text("report-4-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-4-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-4-2092"
                            onClick={(event) => ui.activate("report-4-2092", event)}
                          >
                            {ui.text("report-4-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-4-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-4-2094"
                            onClick={(event) => ui.activate("report-4-2094", event)}
                          >
                            {ui.text("report-4-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-4-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-4-2096"
                            onClick={(event) => ui.activate("report-4-2096", event)}
                          >
                            {ui.text("report-4-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-2098">
                        {ui.rows(
                          "report-4-2098",
                          <>
                            {ui.visible("report-4-2099") && (
                              <tr
                                data-native-key="report-4-2099"
                                onClick={(event) => ui.activate("report-4-2099", event)}
                              >
                                <td data-native-key="report-4-2100">{ui.text("report-4-2101", "Mon")}</td>
                                <td data-native-key="report-4-2102">{ui.text("report-4-2103", "30")}</td>
                                <td data-native-key="report-4-2104">{ui.text("report-4-2105", "237")}</td>
                                <td data-native-key="report-4-2106">{ui.text("report-4-2107", "150")}</td>
                                <td data-native-key="report-4-2108">{ui.text("report-4-2109", "69")}</td>
                                <td data-native-key="report-4-2110">{ui.text("report-4-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2112") && (
                              <tr
                                data-native-key="report-4-2112"
                                onClick={(event) => ui.activate("report-4-2112", event)}
                              >
                                <td data-native-key="report-4-2113">{ui.text("report-4-2114", "Tue")}</td>
                                <td data-native-key="report-4-2115">{ui.text("report-4-2116", "25")}</td>
                                <td data-native-key="report-4-2117">{ui.text("report-4-2118", "236")}</td>
                                <td data-native-key="report-4-2119">{ui.text("report-4-2120", "148")}</td>
                                <td data-native-key="report-4-2121">{ui.text("report-4-2122", "58")}</td>
                                <td data-native-key="report-4-2123">{ui.text("report-4-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2125") && (
                              <tr
                                data-native-key="report-4-2125"
                                onClick={(event) => ui.activate("report-4-2125", event)}
                              >
                                <td data-native-key="report-4-2126">{ui.text("report-4-2127", "Wed")}</td>
                                <td data-native-key="report-4-2128">{ui.text("report-4-2129", "28")}</td>
                                <td data-native-key="report-4-2130">{ui.text("report-4-2131", "235")}</td>
                                <td data-native-key="report-4-2132">{ui.text("report-4-2133", "153")}</td>
                                <td data-native-key="report-4-2134">{ui.text("report-4-2135", "63")}</td>
                                <td data-native-key="report-4-2136">{ui.text("report-4-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2138") && (
                              <tr
                                data-native-key="report-4-2138"
                                onClick={(event) => ui.activate("report-4-2138", event)}
                              >
                                <td data-native-key="report-4-2139">{ui.text("report-4-2140", "Thu")}</td>
                                <td data-native-key="report-4-2141">{ui.text("report-4-2142", "28")}</td>
                                <td data-native-key="report-4-2143">{ui.text("report-4-2144", "232")}</td>
                                <td data-native-key="report-4-2145">{ui.text("report-4-2146", "147")}</td>
                                <td data-native-key="report-4-2147">{ui.text("report-4-2148", "68")}</td>
                                <td data-native-key="report-4-2149">{ui.text("report-4-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2151") && (
                              <tr
                                data-native-key="report-4-2151"
                                onClick={(event) => ui.activate("report-4-2151", event)}
                              >
                                <td data-native-key="report-4-2152">{ui.text("report-4-2153", "Fri")}</td>
                                <td data-native-key="report-4-2154">{ui.text("report-4-2155", "18")}</td>
                                <td data-native-key="report-4-2156">{ui.text("report-4-2157", "238")}</td>
                                <td data-native-key="report-4-2158">{ui.text("report-4-2159", "150")}</td>
                                <td data-native-key="report-4-2160">{ui.text("report-4-2161", "68")}</td>
                                <td data-native-key="report-4-2162">{ui.text("report-4-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2164") && (
                              <tr
                                data-native-key="report-4-2164"
                                onClick={(event) => ui.activate("report-4-2164", event)}
                              >
                                <td data-native-key="report-4-2165">{ui.text("report-4-2166", "Sat")}</td>
                                <td data-native-key="report-4-2167">{ui.text("report-4-2168", "19")}</td>
                                <td data-native-key="report-4-2169">{ui.text("report-4-2170", "236")}</td>
                                <td data-native-key="report-4-2171">{ui.text("report-4-2172", "149")}</td>
                                <td data-native-key="report-4-2173">{ui.text("report-4-2174", "60")}</td>
                                <td data-native-key="report-4-2175">{ui.text("report-4-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-2177", "\n  ")}
              </div>
              {ui.text("report-4-2178", "\n\n  ")}
              <div
                className={ui.className("report-4-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-2179"
                onClick={(event) => ui.activate("report-4-2179", event)}
              >
                <h3
                  className={ui.className("report-4-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-4-2180"
                  onClick={(event) => ui.fold("report-4-2180", event)}
                >
                  {ui.text("report-4-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-4-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-4-2182"
                    onClick={(event) => ui.activate("report-4-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-4-2183">{ui.text("report-4-2184", "The Vendors module")}</span>
              </div>
              {ui.text("report-4-2185", "\n  ")}
              <div
                className={ui.className("report-4-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-2186"
                onClick={(event) => ui.activate("report-4-2186", event)}
              >
                {ui.text("report-4-2187", "\n    ")}
                <div
                  className={ui.className("report-4-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-4-2188"
                  onClick={(event) => ui.activate("report-4-2188", event)}
                >
                  {ui.text("report-4-2189", "\n  ")}
                  <div
                    className={ui.className("report-4-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-2190"
                    onClick={(event) => ui.fold("report-4-2190", event)}
                  >
                    <div data-native-key="report-4-2191">
                      <h4
                        data-native-key="report-4-2192"
                        onClick={(event) => ui.fold("report-4-2192", event)}
                      >
                        {ui.text("report-4-2193", "Vendors by item category")}
                        <span className={ui.className("report-4-2194", "mk")} data-native-key="report-4-2194">
                          {ui.text("report-4-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-2196", "sub")} data-native-key="report-4-2196">
                        {ui.text("report-4-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-4-2198", "\n    ")}
                    <div
                      className={ui.className("report-4-2199", "rc-tools")}
                      data-native-key="report-4-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-2200", "on")}
                        data-native-key="report-4-2200"
                        onClick={(event) => ui.activate("report-4-2200", event)}
                      >
                        {ui.text("report-4-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-2202"
                        onClick={(event) => ui.activate("report-4-2202", event)}
                      >
                        {ui.text("report-4-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-2204"
                        onClick={(event) => ui.activate("report-4-2204", event)}
                      >
                        {ui.text("report-4-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-2206"
                      onClick={(event) => ui.activate("report-4-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-2207", "\n  ")}
                  <div className={ui.className("report-4-2208", "rc-plot")} data-native-key="report-4-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-2209"
                      onClick={(event) => ui.activate("report-4-2209", event)}
                    >
                      <g
                        className={ui.className("report-4-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2210"
                        onClick={(event) => ui.activate("report-4-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2212"
                        >
                          {ui.text("report-4-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2215"
                        >
                          {ui.text("report-4-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2217"
                        onClick={(event) => ui.activate("report-4-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2219"
                        >
                          {ui.text("report-4-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2222"
                        >
                          {ui.text("report-4-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2224"
                        onClick={(event) => ui.activate("report-4-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2226"
                        >
                          {ui.text("report-4-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2229"
                        >
                          {ui.text("report-4-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2231"
                        onClick={(event) => ui.activate("report-4-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2233"
                        >
                          {ui.text("report-4-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2236"
                        >
                          {ui.text("report-4-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2238"
                        onClick={(event) => ui.activate("report-4-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2240"
                        >
                          {ui.text("report-4-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2243"
                        >
                          {ui.text("report-4-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2245"
                        onClick={(event) => ui.activate("report-4-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2247"
                        >
                          {ui.text("report-4-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2250"
                        >
                          {ui.text("report-4-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2252"
                        onClick={(event) => ui.activate("report-4-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2254"
                        >
                          {ui.text("report-4-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2257"
                        >
                          {ui.text("report-4-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2259"
                        onClick={(event) => ui.activate("report-4-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2261"
                        >
                          {ui.text("report-4-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2264"
                        >
                          {ui.text("report-4-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2266"
                        onClick={(event) => ui.activate("report-4-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2268"
                        >
                          {ui.text("report-4-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2271"
                        >
                          {ui.text("report-4-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2273"
                        onClick={(event) => ui.activate("report-4-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-4-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2275"
                        >
                          {ui.text("report-4-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2278"
                        >
                          {ui.text("report-4-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-2280"
                  >
                    <table data-native-key="report-4-2281">
                      <thead data-native-key="report-4-2282">
                        <tr
                          data-native-key="report-4-2283"
                          onClick={(event) => ui.activate("report-4-2283", event)}
                        >
                          <th
                            className={ui.className("report-4-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-4-2284"
                            onClick={(event) => ui.activate("report-4-2284", event)}
                          >
                            {ui.text("report-4-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-4-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-4-2286"
                            onClick={(event) => ui.activate("report-4-2286", event)}
                          >
                            {ui.text("report-4-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-2288">
                        {ui.rows(
                          "report-4-2288",
                          <>
                            {ui.visible("report-4-2289") && (
                              <tr
                                data-native-key="report-4-2289"
                                onClick={(event) => ui.activate("report-4-2289", event)}
                              >
                                <td data-native-key="report-4-2290">
                                  {ui.text("report-4-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-4-2292">{ui.text("report-4-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2294") && (
                              <tr
                                data-native-key="report-4-2294"
                                onClick={(event) => ui.activate("report-4-2294", event)}
                              >
                                <td data-native-key="report-4-2295">{ui.text("report-4-2296", "Valves")}</td>
                                <td data-native-key="report-4-2297">{ui.text("report-4-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2299") && (
                              <tr
                                data-native-key="report-4-2299"
                                onClick={(event) => ui.activate("report-4-2299", event)}
                              >
                                <td data-native-key="report-4-2300">{ui.text("report-4-2301", "Burners")}</td>
                                <td data-native-key="report-4-2302">{ui.text("report-4-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2304") && (
                              <tr
                                data-native-key="report-4-2304"
                                onClick={(event) => ui.activate("report-4-2304", event)}
                              >
                                <td data-native-key="report-4-2305">
                                  {ui.text("report-4-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-4-2307">{ui.text("report-4-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2309") && (
                              <tr
                                data-native-key="report-4-2309"
                                onClick={(event) => ui.activate("report-4-2309", event)}
                              >
                                <td data-native-key="report-4-2310">
                                  {ui.text("report-4-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-4-2312">{ui.text("report-4-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2314") && (
                              <tr
                                data-native-key="report-4-2314"
                                onClick={(event) => ui.activate("report-4-2314", event)}
                              >
                                <td data-native-key="report-4-2315">
                                  {ui.text("report-4-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-4-2317">{ui.text("report-4-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2319") && (
                              <tr
                                data-native-key="report-4-2319"
                                onClick={(event) => ui.activate("report-4-2319", event)}
                              >
                                <td data-native-key="report-4-2320">
                                  {ui.text("report-4-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-4-2322">{ui.text("report-4-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2324") && (
                              <tr
                                data-native-key="report-4-2324"
                                onClick={(event) => ui.activate("report-4-2324", event)}
                              >
                                <td data-native-key="report-4-2325">
                                  {ui.text("report-4-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-4-2327">{ui.text("report-4-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2329") && (
                              <tr
                                data-native-key="report-4-2329"
                                onClick={(event) => ui.activate("report-4-2329", event)}
                              >
                                <td data-native-key="report-4-2330">
                                  {ui.text("report-4-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-4-2332">{ui.text("report-4-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2334") && (
                              <tr
                                data-native-key="report-4-2334"
                                onClick={(event) => ui.activate("report-4-2334", event)}
                              >
                                <td data-native-key="report-4-2335">
                                  {ui.text("report-4-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-4-2337">{ui.text("report-4-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-2339", "\n    ")}
                <div
                  className={ui.className("report-4-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-4-2340"
                  onClick={(event) => ui.activate("report-4-2340", event)}
                >
                  {ui.text("report-4-2341", "\n  ")}
                  <div
                    className={ui.className("report-4-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-2342"
                    onClick={(event) => ui.fold("report-4-2342", event)}
                  >
                    <div data-native-key="report-4-2343">
                      <h4
                        data-native-key="report-4-2344"
                        onClick={(event) => ui.fold("report-4-2344", event)}
                      >
                        {ui.text("report-4-2345", "BOQ coverage")}
                        <span className={ui.className("report-4-2346", "mk")} data-native-key="report-4-2346">
                          {ui.text("report-4-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-2348", "sub")} data-native-key="report-4-2348">
                        {ui.text(
                          "report-4-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-2350", "\n    ")}
                    <div
                      className={ui.className("report-4-2351", "rc-tools")}
                      data-native-key="report-4-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-2352", "on")}
                        data-native-key="report-4-2352"
                        onClick={(event) => ui.activate("report-4-2352", event)}
                      >
                        {ui.text("report-4-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-2354"
                        onClick={(event) => ui.activate("report-4-2354", event)}
                      >
                        {ui.text("report-4-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-2356"
                        onClick={(event) => ui.activate("report-4-2356", event)}
                      >
                        {ui.text("report-4-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-2358"
                      onClick={(event) => ui.activate("report-4-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-2359", "\n  ")}
                  <div className={ui.className("report-4-2360", "rc-plot")} data-native-key="report-4-2360">
                    <div
                      className={ui.className("report-4-2361", "rc-meter")}
                      data-native-key="report-4-2361"
                    >
                      <div className={ui.className("report-4-2362", "m-top")} data-native-key="report-4-2362">
                        <b data-native-key="report-4-2363">{ui.text("report-4-2364", "9 of 13")}</b>
                        {ui.text("report-4-2365", " heads have an active vendor")}
                        <span data-native-key="report-4-2366">{ui.text("report-4-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-4-2368", "m-track")}
                        data-native-key="report-4-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-4-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-4-2370", "m-note")}
                        data-native-key="report-4-2370"
                      >
                        {ui.text(
                          "report-4-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-2372"
                  >
                    <table data-native-key="report-4-2373">
                      <thead data-native-key="report-4-2374">
                        <tr
                          data-native-key="report-4-2375"
                          onClick={(event) => ui.activate("report-4-2375", event)}
                        >
                          <th
                            className={ui.className("report-4-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-4-2376"
                            onClick={(event) => ui.activate("report-4-2376", event)}
                          >
                            {ui.text("report-4-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-4-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-4-2378"
                            onClick={(event) => ui.activate("report-4-2378", event)}
                          >
                            {ui.text("report-4-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-2380">
                        {ui.rows(
                          "report-4-2380",
                          <>
                            {ui.visible("report-4-2381") && (
                              <tr
                                data-native-key="report-4-2381"
                                onClick={(event) => ui.activate("report-4-2381", event)}
                              >
                                <td data-native-key="report-4-2382">
                                  {ui.text("report-4-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-4-2384">{ui.text("report-4-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2386") && (
                              <tr
                                data-native-key="report-4-2386"
                                onClick={(event) => ui.activate("report-4-2386", event)}
                              >
                                <td data-native-key="report-4-2387">
                                  {ui.text("report-4-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-4-2389">{ui.text("report-4-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2391") && (
                              <tr
                                data-native-key="report-4-2391"
                                onClick={(event) => ui.activate("report-4-2391", event)}
                              >
                                <td data-native-key="report-4-2392">
                                  {ui.text("report-4-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-4-2394">{ui.text("report-4-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-2396", "\n  ")}
              </div>
              {ui.text("report-4-2397", "\n  ")}
              <div
                className={ui.className("report-4-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-4-2398"
                onClick={(event) => ui.activate("report-4-2398", event)}
              >
                {ui.text("report-4-2399", "\n    ")}
                <div
                  className={ui.className("report-4-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-4-2400"
                  onClick={(event) => ui.activate("report-4-2400", event)}
                >
                  {ui.text("report-4-2401", "\n  ")}
                  <div
                    className={ui.className("report-4-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-4-2402"
                    onClick={(event) => ui.fold("report-4-2402", event)}
                  >
                    <div data-native-key="report-4-2403">
                      <h4
                        data-native-key="report-4-2404"
                        onClick={(event) => ui.fold("report-4-2404", event)}
                      >
                        {ui.text("report-4-2405", "Price spread between quotes")}
                        <span className={ui.className("report-4-2406", "mk")} data-native-key="report-4-2406">
                          {ui.text("report-4-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-4-2408", "sub")} data-native-key="report-4-2408">
                        {ui.text(
                          "report-4-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-4-2410", "\n    ")}
                    <div
                      className={ui.className("report-4-2411", "rc-tools")}
                      data-native-key="report-4-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-4-2412", "on")}
                        data-native-key="report-4-2412"
                        onClick={(event) => ui.activate("report-4-2412", event)}
                      >
                        {ui.text("report-4-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-4-2414"
                        onClick={(event) => ui.activate("report-4-2414", event)}
                      >
                        {ui.text("report-4-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-4-2416"
                        onClick={(event) => ui.activate("report-4-2416", event)}
                      >
                        {ui.text("report-4-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-4-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-4-2418"
                      onClick={(event) => ui.activate("report-4-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-4-2419", "\n  ")}
                  <div className={ui.className("report-4-2420", "rc-plot")} data-native-key="report-4-2420">
                    <div
                      className={ui.className("report-4-2421", "rc-legend")}
                      data-native-key="report-4-2421"
                    >
                      <span data-native-key="report-4-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-4-2423"></i>
                        {ui.text("report-4-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-4-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-4-2426"></i>
                        {ui.text("report-4-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-4-2428"
                      onClick={(event) => ui.activate("report-4-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-2430"
                      >
                        {ui.text("report-4-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-2433"
                      >
                        {ui.text("report-4-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-2436"
                      >
                        {ui.text("report-4-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-2439"
                      >
                        {ui.text("report-4-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-2442"
                      >
                        {ui.text("report-4-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-4-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-4-2445"
                      >
                        {ui.text("report-4-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-4-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2447"
                        onClick={(event) => ui.activate("report-4-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-4-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2449"
                        >
                          {ui.text("report-4-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2454"
                        >
                          {ui.text("report-4-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2456"
                        onClick={(event) => ui.activate("report-4-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-4-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2458"
                        >
                          {ui.text("report-4-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2463"
                        >
                          {ui.text("report-4-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2465"
                        onClick={(event) => ui.activate("report-4-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-4-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2467"
                        >
                          {ui.text("report-4-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2472"
                        >
                          {ui.text("report-4-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2474"
                        onClick={(event) => ui.activate("report-4-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-4-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2476"
                        >
                          {ui.text("report-4-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2481"
                        >
                          {ui.text("report-4-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2483"
                        onClick={(event) => ui.activate("report-4-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-4-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2485"
                        >
                          {ui.text("report-4-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2490"
                        >
                          {ui.text("report-4-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-4-2492"
                        onClick={(event) => ui.activate("report-4-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-4-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2494"
                        >
                          {ui.text("report-4-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-4-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-4-2499"
                        >
                          {ui.text("report-4-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-4-2501"
                  >
                    <table data-native-key="report-4-2502">
                      <thead data-native-key="report-4-2503">
                        <tr
                          data-native-key="report-4-2504"
                          onClick={(event) => ui.activate("report-4-2504", event)}
                        >
                          <th
                            className={ui.className("report-4-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-4-2505"
                            onClick={(event) => ui.activate("report-4-2505", event)}
                          >
                            {ui.text("report-4-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-4-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-4-2507"
                            onClick={(event) => ui.activate("report-4-2507", event)}
                          >
                            {ui.text("report-4-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-4-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-4-2509"
                            onClick={(event) => ui.activate("report-4-2509", event)}
                          >
                            {ui.text("report-4-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-4-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-4-2511"
                            onClick={(event) => ui.activate("report-4-2511", event)}
                          >
                            {ui.text("report-4-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-2513">
                        {ui.rows(
                          "report-4-2513",
                          <>
                            {ui.visible("report-4-2514") && (
                              <tr
                                data-native-key="report-4-2514"
                                onClick={(event) => ui.activate("report-4-2514", event)}
                              >
                                <td data-native-key="report-4-2515">
                                  {ui.text("report-4-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-4-2517">{ui.text("report-4-2518", "18,400")}</td>
                                <td data-native-key="report-4-2519">{ui.text("report-4-2520", "24,900")}</td>
                                <td data-native-key="report-4-2521">{ui.text("report-4-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2523") && (
                              <tr
                                data-native-key="report-4-2523"
                                onClick={(event) => ui.activate("report-4-2523", event)}
                              >
                                <td data-native-key="report-4-2524">
                                  {ui.text("report-4-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-4-2526">{ui.text("report-4-2527", "3,150")}</td>
                                <td data-native-key="report-4-2528">{ui.text("report-4-2529", "4,480")}</td>
                                <td data-native-key="report-4-2530">{ui.text("report-4-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2532") && (
                              <tr
                                data-native-key="report-4-2532"
                                onClick={(event) => ui.activate("report-4-2532", event)}
                              >
                                <td data-native-key="report-4-2533">
                                  {ui.text("report-4-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-4-2535">{ui.text("report-4-2536", "9,800")}</td>
                                <td data-native-key="report-4-2537">{ui.text("report-4-2538", "12,250")}</td>
                                <td data-native-key="report-4-2539">{ui.text("report-4-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2541") && (
                              <tr
                                data-native-key="report-4-2541"
                                onClick={(event) => ui.activate("report-4-2541", event)}
                              >
                                <td data-native-key="report-4-2542">
                                  {ui.text("report-4-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-4-2544">
                                  {ui.text("report-4-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-4-2546">
                                  {ui.text("report-4-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-4-2548">{ui.text("report-4-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2550") && (
                              <tr
                                data-native-key="report-4-2550"
                                onClick={(event) => ui.activate("report-4-2550", event)}
                              >
                                <td data-native-key="report-4-2551">
                                  {ui.text("report-4-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-4-2553">{ui.text("report-4-2554", "268")}</td>
                                <td data-native-key="report-4-2555">{ui.text("report-4-2556", "331")}</td>
                                <td data-native-key="report-4-2557">{ui.text("report-4-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-4-2559") && (
                              <tr
                                data-native-key="report-4-2559"
                                onClick={(event) => ui.activate("report-4-2559", event)}
                              >
                                <td data-native-key="report-4-2560">
                                  {ui.text("report-4-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-4-2562">
                                  {ui.text("report-4-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-4-2564">
                                  {ui.text("report-4-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-4-2566">{ui.text("report-4-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-4-2568", "\n  ")}
              </div>
              {ui.text("report-4-2569", "\n")}
              <div className={ui.className("report-4-2570", "rv")} data-native-key="report-4-2570">
                <div className={ui.className("report-4-2571", "rv-hero")} data-native-key="report-4-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-4-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-4-2572"
                    onClick={(event) => ui.activate("report-4-2572", event)}
                  >
                    {ui.text("report-4-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-4-2574", "rv-hrow")} data-native-key="report-4-2574">
                    <div className={ui.className("report-4-2575", "rv-htxt")} data-native-key="report-4-2575">
                      <span
                        className={ui.className("report-4-2576", "rv-no")}
                        data-native-key="report-4-2576"
                      >
                        {ui.text("report-4-2577", "REPORT 04")}
                      </span>
                      <h2
                        data-native-key="report-4-2578"
                        onClick={(event) => ui.fold("report-4-2578", event)}
                      >
                        {ui.text("report-4-2579", "Team performance")}
                      </h2>
                      <p data-native-key="report-4-2580">
                        {ui.text(
                          "report-4-2581",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-4-2582", "rv-dl")} data-native-key="report-4-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-4-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-4-2583"
                        onClick={(event) => ui.activate("report-4-2583", event)}
                      >
                        {ui.text("report-4-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-4-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-4-2585"
                        onClick={(event) => ui.activate("report-4-2585", event)}
                      >
                        {ui.text("report-4-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div className={ui.className("report-4-2587", "card rv-ctl")} data-native-key="report-4-2587">
                  <label data-native-key="report-4-2588">
                    {ui.text("report-4-2589", "Period")}
                    <select
                      className={ui.className("report-4-2590", "select")}
                      data-rv={"p"}
                      data-native-key="report-4-2590"
                      value={ui.value("report-4-2590", "all")}
                      onChange={(event) => ui.change("report-4-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-4-2591">
                        {ui.text("report-4-2592", "Whole report")}
                      </option>
                      <option data-native-key="report-4-2593">{ui.text("report-4-2594", "Today")}</option>
                      <option data-native-key="report-4-2595">{ui.text("report-4-2596", "Yesterday")}</option>
                      <option data-native-key="report-4-2597">{ui.text("report-4-2598", "This week")}</option>
                      <option data-native-key="report-4-2599">{ui.text("report-4-2600", "Last week")}</option>
                      <option data-native-key="report-4-2601">
                        {ui.text("report-4-2602", "This month")}
                      </option>
                      <option data-native-key="report-4-2603">
                        {ui.text("report-4-2604", "Last month")}
                      </option>
                      <option data-native-key="report-4-2605">
                        {ui.text("report-4-2606", "Last 3 months")}
                      </option>
                      <option data-native-key="report-4-2607">
                        {ui.text("report-4-2608", "Custom dates…")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-4-2609">
                    {ui.text("report-4-2610", "Member")}
                    <select
                      className={ui.className("report-4-2611", "select")}
                      data-rvf={"p"}
                      data-native-key="report-4-2611"
                      value={ui.value("report-4-2611", "")}
                      onChange={(event) => ui.change("report-4-2611", event.target.value, event)}
                    >
                      <option data-native-key="report-4-2612">{ui.text("report-4-2613", "All")}</option>
                      <option data-native-key="report-4-2614">{ui.text("report-4-2615", "Akshay")}</option>
                      <option data-native-key="report-4-2616">
                        {ui.text("report-4-2617", "Amit Patil")}
                      </option>
                      <option data-native-key="report-4-2618">{ui.text("report-4-2619", "Anil")}</option>
                      <option data-native-key="report-4-2620">
                        {ui.text("report-4-2621", "Bijay Nayak")}
                      </option>
                      <option data-native-key="report-4-2622">
                        {ui.text("report-4-2623", "Ravi Kumar")}
                      </option>
                      <option data-native-key="report-4-2624">{ui.text("report-4-2625", "Ravi Teja")}</option>
                      <option data-native-key="report-4-2626">
                        {ui.text("report-4-2627", "Sneha Verma")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-4-2628">
                    {ui.text("report-4-2629", "Manager")}
                    <select
                      className={ui.className("report-4-2630", "select")}
                      data-rvf={"mgr"}
                      data-native-key="report-4-2630"
                      value={ui.value("report-4-2630", "")}
                      onChange={(event) => ui.change("report-4-2630", event.target.value, event)}
                    >
                      <option data-native-key="report-4-2631">{ui.text("report-4-2632", "All")}</option>
                      <option data-native-key="report-4-2633">{ui.text("report-4-2634", "Dhiraj")}</option>
                      <option data-native-key="report-4-2635">{ui.text("report-4-2636", "Priya")}</option>
                    </select>
                  </label>
                  <label data-native-key="report-4-2637">
                    {ui.text("report-4-2638", "Month")}
                    <select
                      className={ui.className("report-4-2639", "select")}
                      data-rvf={"m"}
                      data-native-key="report-4-2639"
                      value={ui.value("report-4-2639", "")}
                      onChange={(event) => ui.change("report-4-2639", event.target.value, event)}
                    >
                      <option data-native-key="report-4-2640">{ui.text("report-4-2641", "All")}</option>
                      <option data-native-key="report-4-2642">{ui.text("report-4-2643", "Jul-2026")}</option>
                      <option data-native-key="report-4-2644">{ui.text("report-4-2645", "Aug-2026")}</option>
                      <option data-native-key="report-4-2646">{ui.text("report-4-2647", "Sep-2026")}</option>
                      <option data-native-key="report-4-2648">{ui.text("report-4-2649", "Oct-2026")}</option>
                      <option data-native-key="report-4-2650">{ui.text("report-4-2651", "Nov-2026")}</option>
                      <option data-native-key="report-4-2652">{ui.text("report-4-2653", "Dec-2026")}</option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-4-2654", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-4-2654"
                    onClick={(event) => ui.activate("report-4-2654", event)}
                  >
                    {ui.text("report-4-2655", "Reset")}
                  </button>
                  <div className={ui.className("report-4-2656", "rv-scope")} data-native-key="report-4-2656">
                    <b data-native-key="report-4-2657">
                      {ui.text("report-4-2658", "Jul-2026 to Dec-2026 (December = 1–3 Dec)")}
                    </b>
                    {ui.text("report-4-2659", " · No filters (everything) · 42 of 42 rows")}
                    <span
                      className={ui.className("report-4-2660", "rv-hint")}
                      data-native-key="report-4-2660"
                    >
                      {ui.text("report-4-2661", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-4-2662", "rv-tiles")} data-native-key="report-4-2662">
                  <div
                    className={ui.className("report-4-2663", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Site visits"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-4-2663"
                    onClick={(event) => ui.activate("report-4-2663", event)}
                  >
                    <div className={ui.className("report-4-2664", "l")} data-native-key="report-4-2664">
                      {ui.text("report-4-2665", "Site visits")}
                    </div>
                    <div className={ui.className("report-4-2666", "v")} data-native-key="report-4-2666">
                      {ui.text("report-4-2667", "742")}
                    </div>
                    <div className={ui.className("report-4-2668", "s")} data-native-key="report-4-2668"></div>
                  </div>
                  <div
                    className={ui.className("report-4-2669", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Leads won"}
                    style={{ "--a": "#23875A", "--t": "#E3F1E7" }}
                    data-native-key="report-4-2669"
                    onClick={(event) => ui.activate("report-4-2669", event)}
                  >
                    <div className={ui.className("report-4-2670", "l")} data-native-key="report-4-2670">
                      {ui.text("report-4-2671", "Leads won")}
                    </div>
                    <div className={ui.className("report-4-2672", "v")} data-native-key="report-4-2672">
                      {ui.text("report-4-2673", "8")}
                    </div>
                    <div className={ui.className("report-4-2674", "s")} data-native-key="report-4-2674"></div>
                  </div>
                  <div
                    className={ui.className("report-4-2675", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind LPG won"}
                    style={{ "--a": "#B5462B", "--t": "#F8E5DF" }}
                    data-native-key="report-4-2675"
                    onClick={(event) => ui.activate("report-4-2675", event)}
                  >
                    <div className={ui.className("report-4-2676", "l")} data-native-key="report-4-2676">
                      {ui.text("report-4-2677", "LPG won")}
                    </div>
                    <div className={ui.className("report-4-2678", "v sm")} data-native-key="report-4-2678">
                      {ui.text("report-4-2679", "2,35,320 kg")}
                    </div>
                    <div className={ui.className("report-4-2680", "s")} data-native-key="report-4-2680">
                      {ui.text("report-4-2681", "kg / month")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-2682", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Distance"}
                    style={{ "--a": "#2F5D8A", "--t": "#E3EBF4" }}
                    data-native-key="report-4-2682"
                    onClick={(event) => ui.activate("report-4-2682", event)}
                  >
                    <div className={ui.className("report-4-2683", "l")} data-native-key="report-4-2683">
                      {ui.text("report-4-2684", "Distance")}
                    </div>
                    <div className={ui.className("report-4-2685", "v")} data-native-key="report-4-2685">
                      {ui.text("report-4-2686", "6337.9 km")}
                    </div>
                    <div className={ui.className("report-4-2687", "s")} data-native-key="report-4-2687"></div>
                  </div>
                  <div
                    className={ui.className("report-4-2688", "rv-tile")}
                    data-kpi={"4"}
                    title={"Click to see the rows behind Follow-ups on time"}
                    style={{ "--a": "#6B4E8C", "--t": "#EEE8F3" }}
                    data-native-key="report-4-2688"
                    onClick={(event) => ui.activate("report-4-2688", event)}
                  >
                    <div className={ui.className("report-4-2689", "l")} data-native-key="report-4-2689">
                      {ui.text("report-4-2690", "Follow-ups on time")}
                    </div>
                    <div className={ui.className("report-4-2691", "v")} data-native-key="report-4-2691">
                      {ui.text("report-4-2692", "76.4%")}
                    </div>
                    <div className={ui.className("report-4-2693", "s")} data-native-key="report-4-2693">
                      {ui.text("report-4-2694", "average of months")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-4-2695", "rv-tile")}
                    data-kpi={"5"}
                    title={"Click to see the rows behind Avg Grid score"}
                    style={{ "--a": "#2E7D74", "--t": "#E2F0EE" }}
                    data-native-key="report-4-2695"
                    onClick={(event) => ui.activate("report-4-2695", event)}
                  >
                    <div className={ui.className("report-4-2696", "l")} data-native-key="report-4-2696">
                      {ui.text("report-4-2697", "Avg Grid score")}
                    </div>
                    <div className={ui.className("report-4-2698", "v")} data-native-key="report-4-2698">
                      {ui.text("report-4-2699", "75.8")}
                    </div>
                    <div className={ui.className("report-4-2700", "s")} data-native-key="report-4-2700"></div>
                  </div>
                </div>
                <div className={ui.className("report-4-2701", "rv-bd")} data-native-key="report-4-2701">
                  <div
                    className={ui.className("report-4-2702", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-4-2702"
                  >
                    <h4 data-native-key="report-4-2703" onClick={(event) => ui.fold("report-4-2703", event)}>
                      {ui.text("report-4-2704", "Grid score by member")}
                    </h4>
                    <div className={ui.className("report-4-2705", "sub")} data-native-key="report-4-2705">
                      {ui.text("report-4-2706", "Average of the selected months")}
                    </div>
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-4-2707"
                      onClick={(event) => ui.activate("report-4-2707", event)}
                    >
                      <g
                        className={ui.className("report-4-2708", "dd")}
                        data-dd={"0"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-4-2708"
                        onClick={(event) => ui.activate("report-4-2708", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2709"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2710"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2711"
                        >
                          {ui.text("report-4-2712", "Sneha Verma")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2713"
                        >
                          {ui.text("report-4-2714", "75.8")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2715", "dd")}
                        data-dd={"0"}
                        data-cat={"Sneha Verma"}
                        x={"180"}
                        y={"7"}
                        width={"258.9579158316633"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2715"
                        onClick={(event) => ui.activate("report-4-2715", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2717", "dd")}
                        data-dd={"0"}
                        data-cat={"Akshay"}
                        data-native-key="report-4-2717"
                        onClick={(event) => ui.activate("report-4-2717", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2718"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2719"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2720"
                        >
                          {ui.text("report-4-2721", "Akshay")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2722"
                        >
                          {ui.text("report-4-2723", "83.2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2724", "dd")}
                        data-dd={"0"}
                        data-cat={"Akshay"}
                        x={"180"}
                        y={"33"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2724"
                        onClick={(event) => ui.activate("report-4-2724", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2726", "dd")}
                        data-dd={"0"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-4-2726"
                        onClick={(event) => ui.activate("report-4-2726", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2727"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2728"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2729"
                        >
                          {ui.text("report-4-2730", "Ravi Kumar")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2731"
                        >
                          {ui.text("report-4-2732", "72.7")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2733", "dd")}
                        data-dd={"0"}
                        data-cat={"Ravi Kumar"}
                        x={"180"}
                        y={"59"}
                        width={"248.1442885771543"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2733"
                        onClick={(event) => ui.activate("report-4-2733", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2735", "dd")}
                        data-dd={"0"}
                        data-cat={"Anil"}
                        data-native-key="report-4-2735"
                        onClick={(event) => ui.activate("report-4-2735", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2736"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2737"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2738"
                        >
                          {ui.text("report-4-2739", "Anil")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2740"
                        >
                          {ui.text("report-4-2741", "70.7")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2742", "dd")}
                        data-dd={"0"}
                        data-cat={"Anil"}
                        x={"180"}
                        y={"85"}
                        width={"241.31462925851702"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2742"
                        onClick={(event) => ui.activate("report-4-2742", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2744", "dd")}
                        data-dd={"0"}
                        data-cat={"Ravi Teja"}
                        data-native-key="report-4-2744"
                        onClick={(event) => ui.activate("report-4-2744", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2745"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2746"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2747"
                        >
                          {ui.text("report-4-2748", "Ravi Teja")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2749"
                        >
                          {ui.text("report-4-2750", "74.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2751", "dd")}
                        data-dd={"0"}
                        data-cat={"Ravi Teja"}
                        x={"180"}
                        y={"111"}
                        width={"252.69739478957916"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2751"
                        onClick={(event) => ui.activate("report-4-2751", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2753", "dd")}
                        data-dd={"0"}
                        data-cat={"Bijay Nayak"}
                        data-native-key="report-4-2753"
                        onClick={(event) => ui.activate("report-4-2753", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2754"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2755"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2756"
                        >
                          {ui.text("report-4-2757", "Bijay Nayak")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2758"
                        >
                          {ui.text("report-4-2759", "77.0")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2760", "dd")}
                        data-dd={"0"}
                        data-cat={"Bijay Nayak"}
                        x={"180"}
                        y={"137"}
                        width={"262.94188376753505"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2760"
                        onClick={(event) => ui.activate("report-4-2760", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2762", "dd")}
                        data-dd={"0"}
                        data-cat={"Amit Patil"}
                        data-native-key="report-4-2762"
                        onClick={(event) => ui.activate("report-4-2762", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2763"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2764"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2765"
                        >
                          {ui.text("report-4-2766", "Amit Patil")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2767"
                        >
                          {ui.text("report-4-2768", "77.2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2769", "dd")}
                        data-dd={"0"}
                        data-cat={"Amit Patil"}
                        x={"180"}
                        y={"163"}
                        width={"263.5110220440882"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-4-2769"
                        onClick={(event) => ui.activate("report-4-2769", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-2771", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-4-2771"
                  >
                    <h4 data-native-key="report-4-2772" onClick={(event) => ui.fold("report-4-2772", event)}>
                      {ui.text("report-4-2773", "Site visits by member")}
                    </h4>
                    <div className={ui.className("report-4-2774", "sub")} data-native-key="report-4-2774">
                      {ui.text("report-4-2775", "Total site visits")}
                    </div>
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-4-2776"
                      onClick={(event) => ui.activate("report-4-2776", event)}
                    >
                      <g
                        className={ui.className("report-4-2777", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-4-2777"
                        onClick={(event) => ui.activate("report-4-2777", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2778"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2779"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2780"
                        >
                          {ui.text("report-4-2781", "Sneha Verma")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2782"
                        >
                          {ui.text("report-4-2783", "117")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2784", "dd")}
                        data-dd={"1"}
                        data-cat={"Sneha Verma"}
                        x={"180"}
                        y={"7"}
                        width={"267.9677419354839"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2784"
                        onClick={(event) => ui.activate("report-4-2784", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2786", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        data-native-key="report-4-2786"
                        onClick={(event) => ui.activate("report-4-2786", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2787"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2788"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2789"
                        >
                          {ui.text("report-4-2790", "Akshay")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2791"
                        >
                          {ui.text("report-4-2792", "113")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2793", "dd")}
                        data-dd={"1"}
                        data-cat={"Akshay"}
                        x={"180"}
                        y={"33"}
                        width={"258.80645161290323"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2793"
                        onClick={(event) => ui.activate("report-4-2793", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2795", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-4-2795"
                        onClick={(event) => ui.activate("report-4-2795", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2796"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2797"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2798"
                        >
                          {ui.text("report-4-2799", "Ravi Kumar")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2800"
                        >
                          {ui.text("report-4-2801", "100")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2802", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Kumar"}
                        x={"180"}
                        y={"59"}
                        width={"229.03225806451613"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2802"
                        onClick={(event) => ui.activate("report-4-2802", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2804", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        data-native-key="report-4-2804"
                        onClick={(event) => ui.activate("report-4-2804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2805"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2806"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2807"
                        >
                          {ui.text("report-4-2808", "Anil")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2809"
                        >
                          {ui.text("report-4-2810", "99")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2811", "dd")}
                        data-dd={"1"}
                        data-cat={"Anil"}
                        x={"180"}
                        y={"85"}
                        width={"226.74193548387095"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2811"
                        onClick={(event) => ui.activate("report-4-2811", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2813", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        data-native-key="report-4-2813"
                        onClick={(event) => ui.activate("report-4-2813", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2814"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2815"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2816"
                        >
                          {ui.text("report-4-2817", "Ravi Teja")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2818"
                        >
                          {ui.text("report-4-2819", "94")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2820", "dd")}
                        data-dd={"1"}
                        data-cat={"Ravi Teja"}
                        x={"180"}
                        y={"111"}
                        width={"215.29032258064515"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2820"
                        onClick={(event) => ui.activate("report-4-2820", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2822", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        data-native-key="report-4-2822"
                        onClick={(event) => ui.activate("report-4-2822", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2823"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2824"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2825"
                        >
                          {ui.text("report-4-2826", "Bijay Nayak")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2827"
                        >
                          {ui.text("report-4-2828", "124")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2829", "dd")}
                        data-dd={"1"}
                        data-cat={"Bijay Nayak"}
                        x={"180"}
                        y={"137"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2829"
                        onClick={(event) => ui.activate("report-4-2829", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2831", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        data-native-key="report-4-2831"
                        onClick={(event) => ui.activate("report-4-2831", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-2832"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-2833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-2834"
                        >
                          {ui.text("report-4-2835", "Amit Patil")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-2836"
                        >
                          {ui.text("report-4-2837", "95")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2838", "dd")}
                        data-dd={"1"}
                        data-cat={"Amit Patil"}
                        x={"180"}
                        y={"163"}
                        width={"217.5806451612903"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-4-2838"
                        onClick={(event) => ui.activate("report-4-2838", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-2840", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-4-2840"
                  >
                    <h4 data-native-key="report-4-2841" onClick={(event) => ui.fold("report-4-2841", event)}>
                      {ui.text("report-4-2842", "Site visits per month")}
                    </h4>
                    <div className={ui.className("report-4-2843", "sub")} data-native-key="report-4-2843">
                      {ui.text("report-4-2844", "Total site visits")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-4-2845"
                      onClick={(event) => ui.activate("report-4-2845", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2846"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2847"
                      >
                        {ui.text("report-4-2848", "0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2849"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2850"
                      >
                        {ui.text("report-4-2851", "50")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2852"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2853"
                      >
                        {ui.text("report-4-2854", "100")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2855"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2856"
                      >
                        {ui.text("report-4-2857", "150")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2858"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2859"
                      >
                        {ui.text("report-4-2860", "200")}
                      </text>
                      <g
                        className={ui.className("report-4-2861", "dd")}
                        data-dd={"2"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-4-2861"
                        onClick={(event) => ui.activate("report-4-2861", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2862"
                        ></rect>
                        <text
                          x={"88.16666666666666"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2863"
                        >
                          {ui.text("report-4-2864", "Jul-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2865", "dd")}
                        data-dd={"2"}
                        data-cat={"Jul-2026"}
                        x={"71.16666666666666"}
                        y={"71.84"}
                        width={"34"}
                        height={"128.16"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-4-2865"
                        onClick={(event) => ui.activate("report-4-2865", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2867", "dd")}
                        data-dd={"2"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-4-2867"
                        onClick={(event) => ui.activate("report-4-2867", event)}
                      >
                        <text
                          x={"88.16666666666666"}
                          y={"66.84"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2868"
                        >
                          {ui.text("report-4-2869", "144")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2870", "dd")}
                        data-dd={"2"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-4-2870"
                        onClick={(event) => ui.activate("report-4-2870", event)}
                      >
                        <rect
                          x={"130.33333333333331"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2871"
                        ></rect>
                        <text
                          x={"172.49999999999997"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2872"
                        >
                          {ui.text("report-4-2873", "Aug-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2874", "dd")}
                        data-dd={"2"}
                        data-cat={"Aug-2026"}
                        x={"155.49999999999997"}
                        y={"79.85"}
                        width={"34"}
                        height={"120.15"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-4-2874"
                        onClick={(event) => ui.activate("report-4-2874", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2876", "dd")}
                        data-dd={"2"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-4-2876"
                        onClick={(event) => ui.activate("report-4-2876", event)}
                      >
                        <text
                          x={"172.49999999999997"}
                          y={"74.85"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2877"
                        >
                          {ui.text("report-4-2878", "135")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2879", "dd")}
                        data-dd={"2"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-4-2879"
                        onClick={(event) => ui.activate("report-4-2879", event)}
                      >
                        <rect
                          x={"214.66666666666666"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2880"
                        ></rect>
                        <text
                          x={"256.8333333333333"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2881"
                        >
                          {ui.text("report-4-2882", "Sep-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2883", "dd")}
                        data-dd={"2"}
                        data-cat={"Sep-2026"}
                        x={"239.83333333333331"}
                        y={"51.370000000000005"}
                        width={"34"}
                        height={"148.63"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-4-2883"
                        onClick={(event) => ui.activate("report-4-2883", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2885", "dd")}
                        data-dd={"2"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-4-2885"
                        onClick={(event) => ui.activate("report-4-2885", event)}
                      >
                        <text
                          x={"256.8333333333333"}
                          y={"46.370000000000005"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2886"
                        >
                          {ui.text("report-4-2887", "167")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2888", "dd")}
                        data-dd={"2"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-4-2888"
                        onClick={(event) => ui.activate("report-4-2888", event)}
                      >
                        <rect
                          x={"299"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2889"
                        ></rect>
                        <text
                          x={"341.1666666666667"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2890"
                        >
                          {ui.text("report-4-2891", "Oct-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2892", "dd")}
                        data-dd={"2"}
                        data-cat={"Oct-2026"}
                        x={"324.1666666666667"}
                        y={"72.73"}
                        width={"34"}
                        height={"127.27"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-4-2892"
                        onClick={(event) => ui.activate("report-4-2892", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2894", "dd")}
                        data-dd={"2"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-4-2894"
                        onClick={(event) => ui.activate("report-4-2894", event)}
                      >
                        <text
                          x={"341.1666666666667"}
                          y={"67.73"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2895"
                        >
                          {ui.text("report-4-2896", "143")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2897", "dd")}
                        data-dd={"2"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-4-2897"
                        onClick={(event) => ui.activate("report-4-2897", event)}
                      >
                        <rect
                          x={"383.3333333333333"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2898"
                        ></rect>
                        <text
                          x={"425.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2899"
                        >
                          {ui.text("report-4-2900", "Nov-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2901", "dd")}
                        data-dd={"2"}
                        data-cat={"Nov-2026"}
                        x={"408.5"}
                        y={"78.96"}
                        width={"34"}
                        height={"121.04"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-4-2901"
                        onClick={(event) => ui.activate("report-4-2901", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2903", "dd")}
                        data-dd={"2"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-4-2903"
                        onClick={(event) => ui.activate("report-4-2903", event)}
                      >
                        <text
                          x={"425.5"}
                          y={"73.96"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2904"
                        >
                          {ui.text("report-4-2905", "136")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2906", "dd")}
                        data-dd={"2"}
                        data-cat={"Dec-2026"}
                        data-native-key="report-4-2906"
                        onClick={(event) => ui.activate("report-4-2906", event)}
                      >
                        <rect
                          x={"467.66666666666663"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2907"
                        ></rect>
                        <text
                          x={"509.8333333333333"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2908"
                        >
                          {ui.text("report-4-2909", "Dec-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2910", "dd")}
                        data-dd={"2"}
                        data-cat={"Dec-2026"}
                        x={"492.8333333333333"}
                        y={"184.87"}
                        width={"34"}
                        height={"15.13"}
                        rx={"3"}
                        fill={"#B5462B"}
                        data-native-key="report-4-2910"
                        onClick={(event) => ui.activate("report-4-2910", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2912", "dd")}
                        data-dd={"2"}
                        data-cat={"Dec-2026"}
                        data-native-key="report-4-2912"
                        onClick={(event) => ui.activate("report-4-2912", event)}
                      >
                        <text
                          x={"509.8333333333333"}
                          y={"179.87"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2913"
                        >
                          {ui.text("report-4-2914", "17")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-2915", "rv-card")}
                    style={{ "--a": "#2F5D8A" }}
                    data-native-key="report-4-2915"
                  >
                    <h4 data-native-key="report-4-2916" onClick={(event) => ui.fold("report-4-2916", event)}>
                      {ui.text("report-4-2917", "Average Grid score per month")}
                    </h4>
                    <div className={ui.className("report-4-2918", "sub")} data-native-key="report-4-2918">
                      {ui.text("report-4-2919", "Average grid score")}
                    </div>
                    <svg
                      viewBox={"0 0 560 230"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-4-2920"
                      onClick={(event) => ui.activate("report-4-2920", event)}
                    >
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"200"}
                        y2={"200"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2921"
                      ></line>
                      <text
                        x={"40"}
                        y={"204"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2922"
                      >
                        {ui.text("report-4-2923", "0.0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"155.5"}
                        y2={"155.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2924"
                      ></line>
                      <text
                        x={"40"}
                        y={"159.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2925"
                      >
                        {ui.text("report-4-2926", "25.0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2927"
                      ></line>
                      <text
                        x={"40"}
                        y={"115"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2928"
                      >
                        {ui.text("report-4-2929", "50.0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"66.5"}
                        y2={"66.5"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2930"
                      ></line>
                      <text
                        x={"40"}
                        y={"70.5"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2931"
                      >
                        {ui.text("report-4-2932", "75.0")}
                      </text>
                      <line
                        x1={"46"}
                        x2={"552"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#ECE6D8"}
                        data-native-key="report-4-2933"
                      ></line>
                      <text
                        x={"40"}
                        y={"26"}
                        fontSize={"10"}
                        fill={"#5E6A63"}
                        textAnchor={"end"}
                        data-native-key="report-4-2934"
                      >
                        {ui.text("report-4-2935", "100.0")}
                      </text>
                      <g
                        className={ui.className("report-4-2936", "dd")}
                        data-dd={"3"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-4-2936"
                        onClick={(event) => ui.activate("report-4-2936", event)}
                      >
                        <rect
                          x={"46"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2937"
                        ></rect>
                        <text
                          x={"88.16666666666666"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2938"
                        >
                          {ui.text("report-4-2939", "Jul-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2940", "dd")}
                        data-dd={"3"}
                        data-cat={"Jul-2026"}
                        x={"71.16666666666666"}
                        y={"67.26285714285714"}
                        width={"34"}
                        height={"132.73714285714286"}
                        rx={"3"}
                        fill={"#2F5D8A"}
                        data-native-key="report-4-2940"
                        onClick={(event) => ui.activate("report-4-2940", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2942", "dd")}
                        data-dd={"3"}
                        data-cat={"Jul-2026"}
                        data-native-key="report-4-2942"
                        onClick={(event) => ui.activate("report-4-2942", event)}
                      >
                        <text
                          x={"88.16666666666666"}
                          y={"62.26285714285714"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2943"
                        >
                          {ui.text("report-4-2944", "74.6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2945", "dd")}
                        data-dd={"3"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-4-2945"
                        onClick={(event) => ui.activate("report-4-2945", event)}
                      >
                        <rect
                          x={"130.33333333333331"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2946"
                        ></rect>
                        <text
                          x={"172.49999999999997"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2947"
                        >
                          {ui.text("report-4-2948", "Aug-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2949", "dd")}
                        data-dd={"3"}
                        data-cat={"Aug-2026"}
                        x={"155.49999999999997"}
                        y={"64.72"}
                        width={"34"}
                        height={"135.28"}
                        rx={"3"}
                        fill={"#2F5D8A"}
                        data-native-key="report-4-2949"
                        onClick={(event) => ui.activate("report-4-2949", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2951", "dd")}
                        data-dd={"3"}
                        data-cat={"Aug-2026"}
                        data-native-key="report-4-2951"
                        onClick={(event) => ui.activate("report-4-2951", event)}
                      >
                        <text
                          x={"172.49999999999997"}
                          y={"59.72"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2952"
                        >
                          {ui.text("report-4-2953", "76.0")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2954", "dd")}
                        data-dd={"3"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-4-2954"
                        onClick={(event) => ui.activate("report-4-2954", event)}
                      >
                        <rect
                          x={"214.66666666666666"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2955"
                        ></rect>
                        <text
                          x={"256.8333333333333"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2956"
                        >
                          {ui.text("report-4-2957", "Sep-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2958", "dd")}
                        data-dd={"3"}
                        data-cat={"Sep-2026"}
                        x={"239.83333333333331"}
                        y={"64.21142857142857"}
                        width={"34"}
                        height={"135.78857142857143"}
                        rx={"3"}
                        fill={"#2F5D8A"}
                        data-native-key="report-4-2958"
                        onClick={(event) => ui.activate("report-4-2958", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2960", "dd")}
                        data-dd={"3"}
                        data-cat={"Sep-2026"}
                        data-native-key="report-4-2960"
                        onClick={(event) => ui.activate("report-4-2960", event)}
                      >
                        <text
                          x={"256.8333333333333"}
                          y={"59.21142857142857"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2961"
                        >
                          {ui.text("report-4-2962", "76.3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2963", "dd")}
                        data-dd={"3"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-4-2963"
                        onClick={(event) => ui.activate("report-4-2963", event)}
                      >
                        <rect
                          x={"299"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2964"
                        ></rect>
                        <text
                          x={"341.1666666666667"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2965"
                        >
                          {ui.text("report-4-2966", "Oct-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2967", "dd")}
                        data-dd={"3"}
                        data-cat={"Oct-2026"}
                        x={"324.1666666666667"}
                        y={"63.44857142857143"}
                        width={"34"}
                        height={"136.55142857142857"}
                        rx={"3"}
                        fill={"#2F5D8A"}
                        data-native-key="report-4-2967"
                        onClick={(event) => ui.activate("report-4-2967", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2969", "dd")}
                        data-dd={"3"}
                        data-cat={"Oct-2026"}
                        data-native-key="report-4-2969"
                        onClick={(event) => ui.activate("report-4-2969", event)}
                      >
                        <text
                          x={"341.1666666666667"}
                          y={"58.44857142857143"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2970"
                        >
                          {ui.text("report-4-2971", "76.7")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2972", "dd")}
                        data-dd={"3"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-4-2972"
                        onClick={(event) => ui.activate("report-4-2972", event)}
                      >
                        <rect
                          x={"383.3333333333333"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2973"
                        ></rect>
                        <text
                          x={"425.5"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2974"
                        >
                          {ui.text("report-4-2975", "Nov-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2976", "dd")}
                        data-dd={"3"}
                        data-cat={"Nov-2026"}
                        x={"408.5"}
                        y={"68.02571428571429"}
                        width={"34"}
                        height={"131.9742857142857"}
                        rx={"3"}
                        fill={"#2F5D8A"}
                        data-native-key="report-4-2976"
                        onClick={(event) => ui.activate("report-4-2976", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2978", "dd")}
                        data-dd={"3"}
                        data-cat={"Nov-2026"}
                        data-native-key="report-4-2978"
                        onClick={(event) => ui.activate("report-4-2978", event)}
                      >
                        <text
                          x={"425.5"}
                          y={"63.02571428571429"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2979"
                        >
                          {ui.text("report-4-2980", "74.1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-2981", "dd")}
                        data-dd={"3"}
                        data-cat={"Dec-2026"}
                        data-native-key="report-4-2981"
                        onClick={(event) => ui.activate("report-4-2981", event)}
                      >
                        <rect
                          x={"467.66666666666663"}
                          y={"22"}
                          width={"84.33333333333333"}
                          height={"208"}
                          fill={"transparent"}
                          data-native-key="report-4-2982"
                        ></rect>
                        <text
                          x={"509.8333333333333"}
                          y={"220"}
                          fontSize={"10"}
                          fill={"#5E6A63"}
                          textAnchor={"middle"}
                          data-native-key="report-4-2983"
                        >
                          {ui.text("report-4-2984", "Dec-2026")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-2985", "dd")}
                        data-dd={"3"}
                        data-cat={"Dec-2026"}
                        x={"492.8333333333333"}
                        y={"62.94"}
                        width={"34"}
                        height={"137.06"}
                        rx={"3"}
                        fill={"#2F5D8A"}
                        data-native-key="report-4-2985"
                        onClick={(event) => ui.activate("report-4-2985", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-2987", "dd")}
                        data-dd={"3"}
                        data-cat={"Dec-2026"}
                        data-native-key="report-4-2987"
                        onClick={(event) => ui.activate("report-4-2987", event)}
                      >
                        <text
                          x={"509.8333333333333"}
                          y={"57.94"}
                          fontSize={"10.5"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-4-2988"
                        >
                          {ui.text("report-4-2989", "77.0")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-2990", "rv-card")}
                    style={{ "--a": "#6B4E8C" }}
                    data-native-key="report-4-2990"
                  >
                    <h4 data-native-key="report-4-2991" onClick={(event) => ui.fold("report-4-2991", event)}>
                      {ui.text("report-4-2992", "Leads won by member")}
                    </h4>
                    <div className={ui.className("report-4-2993", "sub")} data-native-key="report-4-2993">
                      {ui.text("report-4-2994", "Total won")}
                    </div>
                    <svg
                      viewBox={"0 0 540 190"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-4-2995"
                      onClick={(event) => ui.activate("report-4-2995", event)}
                    >
                      <path
                        className={ui.className("report-4-2996", "dd")}
                        data-dd={"4"}
                        data-cat={"Sneha Verma"}
                        d={
                          "M92.00 12.00 A80 80 0 0 1 148.57 148.57 L127.36 127.36 A50 50 0 0 0 92.00 42.00 Z"
                        }
                        fill={"#1B5E3F"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-4-2996"
                        onClick={(event) => ui.activate("report-4-2996", event)}
                      ></path>
                      <path
                        className={ui.className("report-4-2998", "dd")}
                        data-dd={"4"}
                        data-cat={"Akshay"}
                        d={
                          "M148.57 148.57 A80 80 0 0 1 35.43 35.43 L56.64 56.64 A50 50 0 0 0 127.36 127.36 Z"
                        }
                        fill={"#C08A1E"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-4-2998"
                        onClick={(event) => ui.activate("report-4-2998", event)}
                      ></path>
                      <path
                        className={ui.className("report-4-3000", "dd")}
                        data-dd={"4"}
                        data-cat={"Ravi Kumar"}
                        d={"M35.43 35.43 A80 80 0 0 1 92.00 12.00 L92.00 42.00 A50 50 0 0 0 56.64 56.64 Z"}
                        fill={"#2F5D8A"}
                        stroke={"#fff"}
                        strokeWidth={"2"}
                        data-native-key="report-4-3000"
                        onClick={(event) => ui.activate("report-4-3000", event)}
                      ></path>
                      <text
                        x={"92"}
                        y={"90"}
                        fontSize={"20"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"700"}
                        data-native-key="report-4-3002"
                      >
                        {ui.text("report-4-3003", "8")}
                      </text>
                      <text
                        x={"92"}
                        y={"108"}
                        fontSize={"10.5"}
                        fill={"#5E6A63"}
                        textAnchor={"middle"}
                        data-native-key="report-4-3004"
                      >
                        {ui.text("report-4-3005", "total")}
                      </text>
                      <g
                        className={ui.className("report-4-3006", "dd")}
                        data-dd={"4"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-4-3006"
                        onClick={(event) => ui.activate("report-4-3006", event)}
                      >
                        <rect
                          x={"204"}
                          y={"7"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-4-3007"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"12"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#1B5E3F"}
                          data-native-key="report-4-3008"
                        ></rect>
                        <text
                          x={"230"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3009"
                        >
                          {ui.text("report-4-3010", "Sneha Verma")}
                        </text>
                        <text
                          x={"520"}
                          y={"22"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-4-3011"
                        >
                          {ui.text("report-4-3012", "3  ·  38%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-3013", "dd")}
                        data-dd={"4"}
                        data-cat={"Akshay"}
                        data-native-key="report-4-3013"
                        onClick={(event) => ui.activate("report-4-3013", event)}
                      >
                        <rect
                          x={"204"}
                          y={"29"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-4-3014"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"34"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#C08A1E"}
                          data-native-key="report-4-3015"
                        ></rect>
                        <text
                          x={"230"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3016"
                        >
                          {ui.text("report-4-3017", "Akshay")}
                        </text>
                        <text
                          x={"520"}
                          y={"44"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-4-3018"
                        >
                          {ui.text("report-4-3019", "4  ·  50%")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-4-3020", "dd")}
                        data-dd={"4"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-4-3020"
                        onClick={(event) => ui.activate("report-4-3020", event)}
                      >
                        <rect
                          x={"204"}
                          y={"51"}
                          width={"322"}
                          height={"21"}
                          fill={"transparent"}
                          data-native-key="report-4-3021"
                        ></rect>
                        <rect
                          x={"210"}
                          y={"56"}
                          width={"12"}
                          height={"12"}
                          rx={"3"}
                          fill={"#2F5D8A"}
                          data-native-key="report-4-3022"
                        ></rect>
                        <text
                          x={"230"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3023"
                        >
                          {ui.text("report-4-3024", "Ravi Kumar")}
                        </text>
                        <text
                          x={"520"}
                          y={"66"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"600"}
                          data-native-key="report-4-3025"
                        >
                          {ui.text("report-4-3026", "1  ·  13%")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-4-3027", "rv-card")}
                    style={{ "--a": "#2E7D74" }}
                    data-native-key="report-4-3027"
                  >
                    <h4 data-native-key="report-4-3028" onClick={(event) => ui.fold("report-4-3028", event)}>
                      {ui.text("report-4-3029", "Follow-ups on time by member")}
                    </h4>
                    <div className={ui.className("report-4-3030", "sub")} data-native-key="report-4-3030">
                      {ui.text("report-4-3031", "Average follow-ups on time")}
                    </div>
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-4-3032"
                      onClick={(event) => ui.activate("report-4-3032", event)}
                    >
                      <g
                        className={ui.className("report-4-3033", "dd")}
                        data-dd={"5"}
                        data-cat={"Sneha Verma"}
                        data-native-key="report-4-3033"
                        onClick={(event) => ui.activate("report-4-3033", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3034"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3035"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3036"
                        >
                          {ui.text("report-4-3037", "Sneha Verma")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3038"
                        >
                          {ui.text("report-4-3039", "72%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3040", "dd")}
                        data-dd={"5"}
                        data-cat={"Sneha Verma"}
                        x={"180"}
                        y={"7"}
                        width={"256.31"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3040"
                        onClick={(event) => ui.activate("report-4-3040", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-3042", "dd")}
                        data-dd={"5"}
                        data-cat={"Akshay"}
                        data-native-key="report-4-3042"
                        onClick={(event) => ui.activate("report-4-3042", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3043"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3044"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3045"
                        >
                          {ui.text("report-4-3046", "Akshay")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3047"
                        >
                          {ui.text("report-4-3048", "80%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3049", "dd")}
                        data-dd={"5"}
                        data-cat={"Akshay"}
                        x={"180"}
                        y={"33"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3049"
                        onClick={(event) => ui.activate("report-4-3049", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-3051", "dd")}
                        data-dd={"5"}
                        data-cat={"Ravi Kumar"}
                        data-native-key="report-4-3051"
                        onClick={(event) => ui.activate("report-4-3051", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3052"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3053"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3054"
                        >
                          {ui.text("report-4-3055", "Ravi Kumar")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3056"
                        >
                          {ui.text("report-4-3057", "77%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3058", "dd")}
                        data-dd={"5"}
                        data-cat={"Ravi Kumar"}
                        x={"180"}
                        y={"59"}
                        width={"272.3441666666667"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3058"
                        onClick={(event) => ui.activate("report-4-3058", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-3060", "dd")}
                        data-dd={"5"}
                        data-cat={"Anil"}
                        data-native-key="report-4-3060"
                        onClick={(event) => ui.activate("report-4-3060", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3061"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3062"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3063"
                        >
                          {ui.text("report-4-3064", "Anil")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3065"
                        >
                          {ui.text("report-4-3066", "73%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3067", "dd")}
                        data-dd={"5"}
                        data-cat={"Anil"}
                        x={"180"}
                        y={"85"}
                        width={"260.6883333333334"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3067"
                        onClick={(event) => ui.activate("report-4-3067", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-3069", "dd")}
                        data-dd={"5"}
                        data-cat={"Ravi Teja"}
                        data-native-key="report-4-3069"
                        onClick={(event) => ui.activate("report-4-3069", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3070"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3071"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3072"
                        >
                          {ui.text("report-4-3073", "Ravi Teja")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3074"
                        >
                          {ui.text("report-4-3075", "80%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3076", "dd")}
                        data-dd={"5"}
                        data-cat={"Ravi Teja"}
                        x={"180"}
                        y={"111"}
                        width={"282.8166666666667"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3076"
                        onClick={(event) => ui.activate("report-4-3076", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-3078", "dd")}
                        data-dd={"5"}
                        data-cat={"Bijay Nayak"}
                        data-native-key="report-4-3078"
                        onClick={(event) => ui.activate("report-4-3078", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3079"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3080"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3081"
                        >
                          {ui.text("report-4-3082", "Bijay Nayak")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3083"
                        >
                          {ui.text("report-4-3084", "75%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3085", "dd")}
                        data-dd={"5"}
                        data-cat={"Bijay Nayak"}
                        x={"180"}
                        y={"137"}
                        width={"267.55166666666673"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3085"
                        onClick={(event) => ui.activate("report-4-3085", event)}
                      ></rect>
                      <g
                        className={ui.className("report-4-3087", "dd")}
                        data-dd={"5"}
                        data-cat={"Amit Patil"}
                        data-native-key="report-4-3087"
                        onClick={(event) => ui.activate("report-4-3087", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-4-3088"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-4-3089"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-4-3090"
                        >
                          {ui.text("report-4-3091", "Amit Patil")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-4-3092"
                        >
                          {ui.text("report-4-3093", "78%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-4-3094", "dd")}
                        data-dd={"5"}
                        data-cat={"Amit Patil"}
                        x={"180"}
                        y={"163"}
                        width={"275.6575"}
                        height={"16"}
                        rx={"4"}
                        fill={"#2E7D74"}
                        data-native-key="report-4-3094"
                        onClick={(event) => ui.activate("report-4-3094", event)}
                      ></rect>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-4-3096", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-4-3096"
                >
                  <h4 data-native-key="report-4-3097" onClick={(event) => ui.fold("report-4-3097", event)}>
                    {ui.text("report-4-3098", "All rows")}
                  </h4>
                  <div className={ui.className("report-4-3099", "sub")} data-native-key="report-4-3099">
                    {ui.text(
                      "report-4-3100",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Leads, Field Activity, Tasks, Attendance and the Grid score from the performance model",
                    )}
                  </div>
                  <div className={ui.className("report-4-3101", "rv-tbl")} data-native-key="report-4-3101">
                    <table className={ui.className("report-4-3102", "rv-t")} data-native-key="report-4-3102">
                      <thead data-native-key="report-4-3103">
                        <tr
                          data-native-key="report-4-3104"
                          onClick={(event) => ui.activate("report-4-3104", event)}
                        >
                          <th
                            className={ui.className("report-4-3105", "gs-h stk")}
                            data-rvs={"p"}
                            tabIndex={"0"}
                            title={"Sort by Member"}
                            aria-sort={"none"}
                            data-native-key="report-4-3105"
                            onClick={(event) => ui.activate("report-4-3105", event)}
                          >
                            {ui.text("report-4-3106", "Member")}
                          </th>
                          <th
                            className={ui.className("report-4-3107", "gs-h stk stk2")}
                            data-rvs={"mgr"}
                            tabIndex={"0"}
                            title={"Sort by Manager"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-4-3107"
                            onClick={(event) => ui.activate("report-4-3107", event)}
                          >
                            {ui.text("report-4-3108", "Manager")}
                          </th>
                          <th
                            className={ui.className("report-4-3109", "gs-h")}
                            data-rvs={"off"}
                            tabIndex={"0"}
                            title={"Sort by Office"}
                            aria-sort={"none"}
                            data-native-key="report-4-3109"
                            onClick={(event) => ui.activate("report-4-3109", event)}
                          >
                            {ui.text("report-4-3110", "Office")}
                          </th>
                          <th
                            className={ui.className("report-4-3111", "gs-h")}
                            data-rvs={"m"}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-4-3111"
                            onClick={(event) => ui.activate("report-4-3111", event)}
                          >
                            {ui.text("report-4-3112", "Month")}
                          </th>
                          <th
                            className={ui.className("report-4-3113", "r gs-h")}
                            data-rvs={"own"}
                            tabIndex={"0"}
                            title={"Sort by Leads owned"}
                            aria-sort={"none"}
                            data-native-key="report-4-3113"
                            onClick={(event) => ui.activate("report-4-3113", event)}
                          >
                            {ui.text("report-4-3114", "Leads owned")}
                          </th>
                          <th
                            className={ui.className("report-4-3115", "r gs-h")}
                            data-rvs={"new"}
                            tabIndex={"0"}
                            title={"Sort by New leads"}
                            aria-sort={"none"}
                            data-native-key="report-4-3115"
                            onClick={(event) => ui.activate("report-4-3115", event)}
                          >
                            {ui.text("report-4-3116", "New leads")}
                          </th>
                          <th
                            className={ui.className("report-4-3117", "r gs-h")}
                            data-rvs={"won"}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-4-3117"
                            onClick={(event) => ui.activate("report-4-3117", event)}
                          >
                            {ui.text("report-4-3118", "Won")}
                          </th>
                          <th
                            className={ui.className("report-4-3119", "r gs-h")}
                            data-rvs={"kgw"}
                            tabIndex={"0"}
                            title={"Sort by LPG won kg/month"}
                            aria-sort={"none"}
                            data-native-key="report-4-3119"
                            onClick={(event) => ui.activate("report-4-3119", event)}
                          >
                            {ui.text("report-4-3120", "LPG won kg/month")}
                          </th>
                          <th
                            className={ui.className("report-4-3121", "r gs-h")}
                            data-rvs={"vis"}
                            tabIndex={"0"}
                            title={"Sort by Site visits"}
                            aria-sort={"none"}
                            data-native-key="report-4-3121"
                            onClick={(event) => ui.activate("report-4-3121", event)}
                          >
                            {ui.text("report-4-3122", "Site visits")}
                          </th>
                          <th
                            className={ui.className("report-4-3123", "r gs-h")}
                            data-rvs={"inside"}
                            tabIndex={"0"}
                            title={"Sort by Check-ins inside radius"}
                            aria-sort={"none"}
                            data-native-key="report-4-3123"
                            onClick={(event) => ui.activate("report-4-3123", event)}
                          >
                            {ui.text("report-4-3124", "Check-ins inside radius")}
                          </th>
                          <th
                            className={ui.className("report-4-3125", "r gs-h")}
                            data-rvs={"km"}
                            tabIndex={"0"}
                            title={"Sort by Distance travelled"}
                            aria-sort={"none"}
                            data-native-key="report-4-3125"
                            onClick={(event) => ui.activate("report-4-3125", event)}
                          >
                            {ui.text("report-4-3126", "Distance travelled")}
                          </th>
                          <th
                            className={ui.className("report-4-3127", "r gs-h")}
                            data-rvs={"td"}
                            tabIndex={"0"}
                            title={"Sort by Tasks done"}
                            aria-sort={"none"}
                            data-native-key="report-4-3127"
                            onClick={(event) => ui.activate("report-4-3127", event)}
                          >
                            {ui.text("report-4-3128", "Tasks done")}
                          </th>
                          <th
                            className={ui.className("report-4-3129", "r gs-h")}
                            data-rvs={"ont"}
                            tabIndex={"0"}
                            title={"Sort by Follow-ups on time"}
                            aria-sort={"none"}
                            data-native-key="report-4-3129"
                            onClick={(event) => ui.activate("report-4-3129", event)}
                          >
                            {ui.text("report-4-3130", "Follow-ups on time")}
                          </th>
                          <th
                            className={ui.className("report-4-3131", "r gs-h")}
                            data-rvs={"att"}
                            tabIndex={"0"}
                            title={"Sort by Days present"}
                            aria-sort={"none"}
                            data-native-key="report-4-3131"
                            onClick={(event) => ui.activate("report-4-3131", event)}
                          >
                            {ui.text("report-4-3132", "Days present")}
                          </th>
                          <th
                            className={ui.className("report-4-3133", "r gs-h")}
                            data-rvs={"wd"}
                            tabIndex={"0"}
                            title={"Sort by Working days"}
                            aria-sort={"none"}
                            data-native-key="report-4-3133"
                            onClick={(event) => ui.activate("report-4-3133", event)}
                          >
                            {ui.text("report-4-3134", "Working days")}
                          </th>
                          <th
                            className={ui.className("report-4-3135", "r gs-h")}
                            data-rvs={"score"}
                            tabIndex={"0"}
                            title={"Sort by Grid score"}
                            aria-sort={"none"}
                            data-native-key="report-4-3135"
                            onClick={(event) => ui.activate("report-4-3135", event)}
                          >
                            {ui.text("report-4-3136", "Grid score")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-4-3137">
                        {ui.rows(
                          "report-4-3137",
                          <>
                            {ui.visible("report-4-3138") && (
                              <tr
                                data-native-key="report-4-3138"
                                onClick={(event) => ui.activate("report-4-3138", event)}
                              >
                                <td
                                  className={ui.className("report-4-3139", "stk")}
                                  data-native-key="report-4-3139"
                                >
                                  {ui.text("report-4-3140", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-4-3141", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3141"
                                >
                                  {ui.text("report-4-3142", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3143">
                                  {ui.text("report-4-3144", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3145">
                                  {ui.text("report-4-3146", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3147", "r num")}
                                  data-native-key="report-4-3147"
                                >
                                  {ui.text("report-4-3148", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3149", "r num")}
                                  data-native-key="report-4-3149"
                                >
                                  {ui.text("report-4-3150", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3151", "r num")}
                                  data-native-key="report-4-3151"
                                >
                                  {ui.text("report-4-3152", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3153", "r num")}
                                  data-native-key="report-4-3153"
                                >
                                  {ui.text("report-4-3154", "80,000")}
                                </td>
                                <td
                                  className={ui.className("report-4-3155", "r num")}
                                  data-native-key="report-4-3155"
                                >
                                  {ui.text("report-4-3156", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3157", "r num")}
                                  data-native-key="report-4-3157"
                                >
                                  {ui.text("report-4-3158", "95.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3159", "r num")}
                                  data-native-key="report-4-3159"
                                >
                                  {ui.text("report-4-3160", "104.4 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3161", "r num")}
                                  data-native-key="report-4-3161"
                                >
                                  {ui.text("report-4-3162", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3163", "r num")}
                                  data-native-key="report-4-3163"
                                >
                                  {ui.text("report-4-3164", "70.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3165", "r num")}
                                  data-native-key="report-4-3165"
                                >
                                  {ui.text("report-4-3166", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3167", "r num")}
                                  data-native-key="report-4-3167"
                                >
                                  {ui.text("report-4-3168", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3169", "r num")}
                                  data-native-key="report-4-3169"
                                >
                                  {ui.text("report-4-3170", "76")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3171") && (
                              <tr
                                data-native-key="report-4-3171"
                                onClick={(event) => ui.activate("report-4-3171", event)}
                              >
                                <td
                                  className={ui.className("report-4-3172", "stk")}
                                  data-native-key="report-4-3172"
                                >
                                  {ui.text("report-4-3173", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-4-3174", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3174"
                                >
                                  {ui.text("report-4-3175", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3176">
                                  {ui.text("report-4-3177", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3178">
                                  {ui.text("report-4-3179", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3180", "r num")}
                                  data-native-key="report-4-3180"
                                >
                                  {ui.text("report-4-3181", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3182", "r num")}
                                  data-native-key="report-4-3182"
                                >
                                  {ui.text("report-4-3183", "4")}
                                </td>
                                <td
                                  className={ui.className("report-4-3184", "r num")}
                                  data-native-key="report-4-3184"
                                >
                                  {ui.text("report-4-3185", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3186", "r num")}
                                  data-native-key="report-4-3186"
                                >
                                  {ui.text("report-4-3187", "1,50,000")}
                                </td>
                                <td
                                  className={ui.className("report-4-3188", "r num")}
                                  data-native-key="report-4-3188"
                                >
                                  {ui.text("report-4-3189", "25")}
                                </td>
                                <td
                                  className={ui.className("report-4-3190", "r num")}
                                  data-native-key="report-4-3190"
                                >
                                  {ui.text("report-4-3191", "90.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3192", "r num")}
                                  data-native-key="report-4-3192"
                                >
                                  {ui.text("report-4-3193", "210.0 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3194", "r num")}
                                  data-native-key="report-4-3194"
                                >
                                  {ui.text("report-4-3195", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3196", "r num")}
                                  data-native-key="report-4-3196"
                                >
                                  {ui.text("report-4-3197", "68.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3198", "r num")}
                                  data-native-key="report-4-3198"
                                >
                                  {ui.text("report-4-3199", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3200", "r num")}
                                  data-native-key="report-4-3200"
                                >
                                  {ui.text("report-4-3201", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3202", "r num")}
                                  data-native-key="report-4-3202"
                                >
                                  {ui.text("report-4-3203", "81")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3204") && (
                              <tr
                                data-native-key="report-4-3204"
                                onClick={(event) => ui.activate("report-4-3204", event)}
                              >
                                <td
                                  className={ui.className("report-4-3205", "stk")}
                                  data-native-key="report-4-3205"
                                >
                                  {ui.text("report-4-3206", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-4-3207", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3207"
                                >
                                  {ui.text("report-4-3208", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3209">
                                  {ui.text("report-4-3210", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3211">
                                  {ui.text("report-4-3212", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3213", "r num")}
                                  data-native-key="report-4-3213"
                                >
                                  {ui.text("report-4-3214", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3215", "r num")}
                                  data-native-key="report-4-3215"
                                >
                                  {ui.text("report-4-3216", "4")}
                                </td>
                                <td
                                  className={ui.className("report-4-3217", "r num")}
                                  data-native-key="report-4-3217"
                                >
                                  {ui.text("report-4-3218", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3219", "r num")}
                                  data-native-key="report-4-3219"
                                >
                                  {ui.text("report-4-3220", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3221", "r num")}
                                  data-native-key="report-4-3221"
                                >
                                  {ui.text("report-4-3222", "26")}
                                </td>
                                <td
                                  className={ui.className("report-4-3223", "r num")}
                                  data-native-key="report-4-3223"
                                >
                                  {ui.text("report-4-3224", "95.1%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3225", "r num")}
                                  data-native-key="report-4-3225"
                                >
                                  {ui.text("report-4-3226", "201.6 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3227", "r num")}
                                  data-native-key="report-4-3227"
                                >
                                  {ui.text("report-4-3228", "10")}
                                </td>
                                <td
                                  className={ui.className("report-4-3229", "r num")}
                                  data-native-key="report-4-3229"
                                >
                                  {ui.text("report-4-3230", "64.4%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3231", "r num")}
                                  data-native-key="report-4-3231"
                                >
                                  {ui.text("report-4-3232", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3233", "r num")}
                                  data-native-key="report-4-3233"
                                >
                                  {ui.text("report-4-3234", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3235", "r num")}
                                  data-native-key="report-4-3235"
                                >
                                  {ui.text("report-4-3236", "72")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3237") && (
                              <tr
                                data-native-key="report-4-3237"
                                onClick={(event) => ui.activate("report-4-3237", event)}
                              >
                                <td
                                  className={ui.className("report-4-3238", "stk")}
                                  data-native-key="report-4-3238"
                                >
                                  {ui.text("report-4-3239", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-4-3240", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3240"
                                >
                                  {ui.text("report-4-3241", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3242">
                                  {ui.text("report-4-3243", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3244">
                                  {ui.text("report-4-3245", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3246", "r num")}
                                  data-native-key="report-4-3246"
                                >
                                  {ui.text("report-4-3247", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3248", "r num")}
                                  data-native-key="report-4-3248"
                                >
                                  {ui.text("report-4-3249", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3250", "r num")}
                                  data-native-key="report-4-3250"
                                >
                                  {ui.text("report-4-3251", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3252", "r num")}
                                  data-native-key="report-4-3252"
                                >
                                  {ui.text("report-4-3253", "1,691")}
                                </td>
                                <td
                                  className={ui.className("report-4-3254", "r num")}
                                  data-native-key="report-4-3254"
                                >
                                  {ui.text("report-4-3255", "25")}
                                </td>
                                <td
                                  className={ui.className("report-4-3256", "r num")}
                                  data-native-key="report-4-3256"
                                >
                                  {ui.text("report-4-3257", "84.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3258", "r num")}
                                  data-native-key="report-4-3258"
                                >
                                  {ui.text("report-4-3259", "249.3 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3260", "r num")}
                                  data-native-key="report-4-3260"
                                >
                                  {ui.text("report-4-3261", "23")}
                                </td>
                                <td
                                  className={ui.className("report-4-3262", "r num")}
                                  data-native-key="report-4-3262"
                                >
                                  {ui.text("report-4-3263", "76.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3264", "r num")}
                                  data-native-key="report-4-3264"
                                >
                                  {ui.text("report-4-3265", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3266", "r num")}
                                  data-native-key="report-4-3266"
                                >
                                  {ui.text("report-4-3267", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3268", "r num")}
                                  data-native-key="report-4-3268"
                                >
                                  {ui.text("report-4-3269", "78")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3270") && (
                              <tr
                                data-native-key="report-4-3270"
                                onClick={(event) => ui.activate("report-4-3270", event)}
                              >
                                <td
                                  className={ui.className("report-4-3271", "stk")}
                                  data-native-key="report-4-3271"
                                >
                                  {ui.text("report-4-3272", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-4-3273", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3273"
                                >
                                  {ui.text("report-4-3274", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3275">
                                  {ui.text("report-4-3276", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3277">
                                  {ui.text("report-4-3278", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3279", "r num")}
                                  data-native-key="report-4-3279"
                                >
                                  {ui.text("report-4-3280", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3281", "r num")}
                                  data-native-key="report-4-3281"
                                >
                                  {ui.text("report-4-3282", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3283", "r num")}
                                  data-native-key="report-4-3283"
                                >
                                  {ui.text("report-4-3284", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3285", "r num")}
                                  data-native-key="report-4-3285"
                                >
                                  {ui.text("report-4-3286", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3287", "r num")}
                                  data-native-key="report-4-3287"
                                >
                                  {ui.text("report-4-3288", "24")}
                                </td>
                                <td
                                  className={ui.className("report-4-3289", "r num")}
                                  data-native-key="report-4-3289"
                                >
                                  {ui.text("report-4-3290", "78.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3291", "r num")}
                                  data-native-key="report-4-3291"
                                >
                                  {ui.text("report-4-3292", "211.3 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3293", "r num")}
                                  data-native-key="report-4-3293"
                                >
                                  {ui.text("report-4-3294", "24")}
                                </td>
                                <td
                                  className={ui.className("report-4-3295", "r num")}
                                  data-native-key="report-4-3295"
                                >
                                  {ui.text("report-4-3296", "77.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3297", "r num")}
                                  data-native-key="report-4-3297"
                                >
                                  {ui.text("report-4-3298", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3299", "r num")}
                                  data-native-key="report-4-3299"
                                >
                                  {ui.text("report-4-3300", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3301", "r num")}
                                  data-native-key="report-4-3301"
                                >
                                  {ui.text("report-4-3302", "74")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3303") && (
                              <tr
                                data-native-key="report-4-3303"
                                onClick={(event) => ui.activate("report-4-3303", event)}
                              >
                                <td
                                  className={ui.className("report-4-3304", "stk")}
                                  data-native-key="report-4-3304"
                                >
                                  {ui.text("report-4-3305", "Sneha Verma")}
                                </td>
                                <td
                                  className={ui.className("report-4-3306", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3306"
                                >
                                  {ui.text("report-4-3307", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3308">
                                  {ui.text("report-4-3309", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3310">
                                  {ui.text("report-4-3311", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3312", "r num")}
                                  data-native-key="report-4-3312"
                                >
                                  {ui.text("report-4-3313", "14")}
                                </td>
                                <td
                                  className={ui.className("report-4-3314", "r num")}
                                  data-native-key="report-4-3314"
                                >
                                  {ui.text("report-4-3315", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3316", "r num")}
                                  data-native-key="report-4-3316"
                                >
                                  {ui.text("report-4-3317", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3318", "r num")}
                                  data-native-key="report-4-3318"
                                >
                                  {ui.text("report-4-3319", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3320", "r num")}
                                  data-native-key="report-4-3320"
                                >
                                  {ui.text("report-4-3321", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3322", "r num")}
                                  data-native-key="report-4-3322"
                                >
                                  {ui.text("report-4-3323", "93.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3324", "r num")}
                                  data-native-key="report-4-3324"
                                >
                                  {ui.text("report-4-3325", "24.5 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3326", "r num")}
                                  data-native-key="report-4-3326"
                                >
                                  {ui.text("report-4-3327", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3328", "r num")}
                                  data-native-key="report-4-3328"
                                >
                                  {ui.text("report-4-3329", "75.8%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3330", "r num")}
                                  data-native-key="report-4-3330"
                                >
                                  {ui.text("report-4-3331", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3332", "r num")}
                                  data-native-key="report-4-3332"
                                >
                                  {ui.text("report-4-3333", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3334", "r num")}
                                  data-native-key="report-4-3334"
                                >
                                  {ui.text("report-4-3335", "74")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3336") && (
                              <tr
                                data-native-key="report-4-3336"
                                onClick={(event) => ui.activate("report-4-3336", event)}
                              >
                                <td
                                  className={ui.className("report-4-3337", "stk")}
                                  data-native-key="report-4-3337"
                                >
                                  {ui.text("report-4-3338", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-4-3339", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3339"
                                >
                                  {ui.text("report-4-3340", "Priya")}
                                </td>
                                <td data-native-key="report-4-3341">
                                  {ui.text("report-4-3342", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3343">
                                  {ui.text("report-4-3344", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3345", "r num")}
                                  data-native-key="report-4-3345"
                                >
                                  {ui.text("report-4-3346", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3347", "r num")}
                                  data-native-key="report-4-3347"
                                >
                                  {ui.text("report-4-3348", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3349", "r num")}
                                  data-native-key="report-4-3349"
                                >
                                  {ui.text("report-4-3350", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3351", "r num")}
                                  data-native-key="report-4-3351"
                                >
                                  {ui.text("report-4-3352", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3353", "r num")}
                                  data-native-key="report-4-3353"
                                >
                                  {ui.text("report-4-3354", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-3355", "r num")}
                                  data-native-key="report-4-3355"
                                >
                                  {ui.text("report-4-3356", "91.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3357", "r num")}
                                  data-native-key="report-4-3357"
                                >
                                  {ui.text("report-4-3358", "178.1 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3359", "r num")}
                                  data-native-key="report-4-3359"
                                >
                                  {ui.text("report-4-3360", "13")}
                                </td>
                                <td
                                  className={ui.className("report-4-3361", "r num")}
                                  data-native-key="report-4-3361"
                                >
                                  {ui.text("report-4-3362", "88.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3363", "r num")}
                                  data-native-key="report-4-3363"
                                >
                                  {ui.text("report-4-3364", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3365", "r num")}
                                  data-native-key="report-4-3365"
                                >
                                  {ui.text("report-4-3366", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3367", "r num")}
                                  data-native-key="report-4-3367"
                                >
                                  {ui.text("report-4-3368", "81")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3369") && (
                              <tr
                                data-native-key="report-4-3369"
                                onClick={(event) => ui.activate("report-4-3369", event)}
                              >
                                <td
                                  className={ui.className("report-4-3370", "stk")}
                                  data-native-key="report-4-3370"
                                >
                                  {ui.text("report-4-3371", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-4-3372", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3372"
                                >
                                  {ui.text("report-4-3373", "Priya")}
                                </td>
                                <td data-native-key="report-4-3374">
                                  {ui.text("report-4-3375", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3376">
                                  {ui.text("report-4-3377", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3378", "r num")}
                                  data-native-key="report-4-3378"
                                >
                                  {ui.text("report-4-3379", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3380", "r num")}
                                  data-native-key="report-4-3380"
                                >
                                  {ui.text("report-4-3381", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3382", "r num")}
                                  data-native-key="report-4-3382"
                                >
                                  {ui.text("report-4-3383", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3384", "r num")}
                                  data-native-key="report-4-3384"
                                >
                                  {ui.text("report-4-3385", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3386", "r num")}
                                  data-native-key="report-4-3386"
                                >
                                  {ui.text("report-4-3387", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-3388", "r num")}
                                  data-native-key="report-4-3388"
                                >
                                  {ui.text("report-4-3389", "83.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3390", "r num")}
                                  data-native-key="report-4-3390"
                                >
                                  {ui.text("report-4-3391", "176.6 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3392", "r num")}
                                  data-native-key="report-4-3392"
                                >
                                  {ui.text("report-4-3393", "24")}
                                </td>
                                <td
                                  className={ui.className("report-4-3394", "r num")}
                                  data-native-key="report-4-3394"
                                >
                                  {ui.text("report-4-3395", "81.8%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3396", "r num")}
                                  data-native-key="report-4-3396"
                                >
                                  {ui.text("report-4-3397", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3398", "r num")}
                                  data-native-key="report-4-3398"
                                >
                                  {ui.text("report-4-3399", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3400", "r num")}
                                  data-native-key="report-4-3400"
                                >
                                  {ui.text("report-4-3401", "82")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3402") && (
                              <tr
                                data-native-key="report-4-3402"
                                onClick={(event) => ui.activate("report-4-3402", event)}
                              >
                                <td
                                  className={ui.className("report-4-3403", "stk")}
                                  data-native-key="report-4-3403"
                                >
                                  {ui.text("report-4-3404", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-4-3405", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3405"
                                >
                                  {ui.text("report-4-3406", "Priya")}
                                </td>
                                <td data-native-key="report-4-3407">
                                  {ui.text("report-4-3408", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3409">
                                  {ui.text("report-4-3410", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3411", "r num")}
                                  data-native-key="report-4-3411"
                                >
                                  {ui.text("report-4-3412", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3413", "r num")}
                                  data-native-key="report-4-3413"
                                >
                                  {ui.text("report-4-3414", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3415", "r num")}
                                  data-native-key="report-4-3415"
                                >
                                  {ui.text("report-4-3416", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3417", "r num")}
                                  data-native-key="report-4-3417"
                                >
                                  {ui.text("report-4-3418", "2,261")}
                                </td>
                                <td
                                  className={ui.className("report-4-3419", "r num")}
                                  data-native-key="report-4-3419"
                                >
                                  {ui.text("report-4-3420", "27")}
                                </td>
                                <td
                                  className={ui.className("report-4-3421", "r num")}
                                  data-native-key="report-4-3421"
                                >
                                  {ui.text("report-4-3422", "88.4%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3423", "r num")}
                                  data-native-key="report-4-3423"
                                >
                                  {ui.text("report-4-3424", "197.7 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3425", "r num")}
                                  data-native-key="report-4-3425"
                                >
                                  {ui.text("report-4-3426", "13")}
                                </td>
                                <td
                                  className={ui.className("report-4-3427", "r num")}
                                  data-native-key="report-4-3427"
                                >
                                  {ui.text("report-4-3428", "66.0%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3429", "r num")}
                                  data-native-key="report-4-3429"
                                >
                                  {ui.text("report-4-3430", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3431", "r num")}
                                  data-native-key="report-4-3431"
                                >
                                  {ui.text("report-4-3432", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3433", "r num")}
                                  data-native-key="report-4-3433"
                                >
                                  {ui.text("report-4-3434", "83")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3435") && (
                              <tr
                                data-native-key="report-4-3435"
                                onClick={(event) => ui.activate("report-4-3435", event)}
                              >
                                <td
                                  className={ui.className("report-4-3436", "stk")}
                                  data-native-key="report-4-3436"
                                >
                                  {ui.text("report-4-3437", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-4-3438", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3438"
                                >
                                  {ui.text("report-4-3439", "Priya")}
                                </td>
                                <td data-native-key="report-4-3440">
                                  {ui.text("report-4-3441", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3442">
                                  {ui.text("report-4-3443", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3444", "r num")}
                                  data-native-key="report-4-3444"
                                >
                                  {ui.text("report-4-3445", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3446", "r num")}
                                  data-native-key="report-4-3446"
                                >
                                  {ui.text("report-4-3447", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3448", "r num")}
                                  data-native-key="report-4-3448"
                                >
                                  {ui.text("report-4-3449", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3450", "r num")}
                                  data-native-key="report-4-3450"
                                >
                                  {ui.text("report-4-3451", "1,026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3452", "r num")}
                                  data-native-key="report-4-3452"
                                >
                                  {ui.text("report-4-3453", "29")}
                                </td>
                                <td
                                  className={ui.className("report-4-3454", "r num")}
                                  data-native-key="report-4-3454"
                                >
                                  {ui.text("report-4-3455", "81.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3456", "r num")}
                                  data-native-key="report-4-3456"
                                >
                                  {ui.text("report-4-3457", "220.4 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3458", "r num")}
                                  data-native-key="report-4-3458"
                                >
                                  {ui.text("report-4-3459", "18")}
                                </td>
                                <td
                                  className={ui.className("report-4-3460", "r num")}
                                  data-native-key="report-4-3460"
                                >
                                  {ui.text("report-4-3461", "80.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3462", "r num")}
                                  data-native-key="report-4-3462"
                                >
                                  {ui.text("report-4-3463", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3464", "r num")}
                                  data-native-key="report-4-3464"
                                >
                                  {ui.text("report-4-3465", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3466", "r num")}
                                  data-native-key="report-4-3466"
                                >
                                  {ui.text("report-4-3467", "88")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3468") && (
                              <tr
                                data-native-key="report-4-3468"
                                onClick={(event) => ui.activate("report-4-3468", event)}
                              >
                                <td
                                  className={ui.className("report-4-3469", "stk")}
                                  data-native-key="report-4-3469"
                                >
                                  {ui.text("report-4-3470", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-4-3471", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3471"
                                >
                                  {ui.text("report-4-3472", "Priya")}
                                </td>
                                <td data-native-key="report-4-3473">
                                  {ui.text("report-4-3474", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3475">
                                  {ui.text("report-4-3476", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3477", "r num")}
                                  data-native-key="report-4-3477"
                                >
                                  {ui.text("report-4-3478", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3479", "r num")}
                                  data-native-key="report-4-3479"
                                >
                                  {ui.text("report-4-3480", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3481", "r num")}
                                  data-native-key="report-4-3481"
                                >
                                  {ui.text("report-4-3482", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3483", "r num")}
                                  data-native-key="report-4-3483"
                                >
                                  {ui.text("report-4-3484", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3485", "r num")}
                                  data-native-key="report-4-3485"
                                >
                                  {ui.text("report-4-3486", "17")}
                                </td>
                                <td
                                  className={ui.className("report-4-3487", "r num")}
                                  data-native-key="report-4-3487"
                                >
                                  {ui.text("report-4-3488", "86.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3489", "r num")}
                                  data-native-key="report-4-3489"
                                >
                                  {ui.text("report-4-3490", "148.3 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3491", "r num")}
                                  data-native-key="report-4-3491"
                                >
                                  {ui.text("report-4-3492", "25")}
                                </td>
                                <td
                                  className={ui.className("report-4-3493", "r num")}
                                  data-native-key="report-4-3493"
                                >
                                  {ui.text("report-4-3494", "71.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3495", "r num")}
                                  data-native-key="report-4-3495"
                                >
                                  {ui.text("report-4-3496", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3497", "r num")}
                                  data-native-key="report-4-3497"
                                >
                                  {ui.text("report-4-3498", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3499", "r num")}
                                  data-native-key="report-4-3499"
                                >
                                  {ui.text("report-4-3500", "79")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3501") && (
                              <tr
                                data-native-key="report-4-3501"
                                onClick={(event) => ui.activate("report-4-3501", event)}
                              >
                                <td
                                  className={ui.className("report-4-3502", "stk")}
                                  data-native-key="report-4-3502"
                                >
                                  {ui.text("report-4-3503", "Akshay")}
                                </td>
                                <td
                                  className={ui.className("report-4-3504", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3504"
                                >
                                  {ui.text("report-4-3505", "Priya")}
                                </td>
                                <td data-native-key="report-4-3506">
                                  {ui.text("report-4-3507", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3508">
                                  {ui.text("report-4-3509", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3510", "r num")}
                                  data-native-key="report-4-3510"
                                >
                                  {ui.text("report-4-3511", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3512", "r num")}
                                  data-native-key="report-4-3512"
                                >
                                  {ui.text("report-4-3513", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3514", "r num")}
                                  data-native-key="report-4-3514"
                                >
                                  {ui.text("report-4-3515", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3516", "r num")}
                                  data-native-key="report-4-3516"
                                >
                                  {ui.text("report-4-3517", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3518", "r num")}
                                  data-native-key="report-4-3518"
                                >
                                  {ui.text("report-4-3519", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3520", "r num")}
                                  data-native-key="report-4-3520"
                                >
                                  {ui.text("report-4-3521", "86.0%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3522", "r num")}
                                  data-native-key="report-4-3522"
                                >
                                  {ui.text("report-4-3523", "21.3 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3524", "r num")}
                                  data-native-key="report-4-3524"
                                >
                                  {ui.text("report-4-3525", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3526", "r num")}
                                  data-native-key="report-4-3526"
                                >
                                  {ui.text("report-4-3527", "92.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3528", "r num")}
                                  data-native-key="report-4-3528"
                                >
                                  {ui.text("report-4-3529", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3530", "r num")}
                                  data-native-key="report-4-3530"
                                >
                                  {ui.text("report-4-3531", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3532", "r num")}
                                  data-native-key="report-4-3532"
                                >
                                  {ui.text("report-4-3533", "86")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3534") && (
                              <tr
                                data-native-key="report-4-3534"
                                onClick={(event) => ui.activate("report-4-3534", event)}
                              >
                                <td
                                  className={ui.className("report-4-3535", "stk")}
                                  data-native-key="report-4-3535"
                                >
                                  {ui.text("report-4-3536", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-4-3537", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3537"
                                >
                                  {ui.text("report-4-3538", "Priya")}
                                </td>
                                <td data-native-key="report-4-3539">
                                  {ui.text("report-4-3540", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3541">
                                  {ui.text("report-4-3542", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3543", "r num")}
                                  data-native-key="report-4-3543"
                                >
                                  {ui.text("report-4-3544", "5")}
                                </td>
                                <td
                                  className={ui.className("report-4-3545", "r num")}
                                  data-native-key="report-4-3545"
                                >
                                  {ui.text("report-4-3546", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3547", "r num")}
                                  data-native-key="report-4-3547"
                                >
                                  {ui.text("report-4-3548", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3549", "r num")}
                                  data-native-key="report-4-3549"
                                >
                                  {ui.text("report-4-3550", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3551", "r num")}
                                  data-native-key="report-4-3551"
                                >
                                  {ui.text("report-4-3552", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3553", "r num")}
                                  data-native-key="report-4-3553"
                                >
                                  {ui.text("report-4-3554", "92.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3555", "r num")}
                                  data-native-key="report-4-3555"
                                >
                                  {ui.text("report-4-3556", "204.9 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3557", "r num")}
                                  data-native-key="report-4-3557"
                                >
                                  {ui.text("report-4-3558", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3559", "r num")}
                                  data-native-key="report-4-3559"
                                >
                                  {ui.text("report-4-3560", "84.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3561", "r num")}
                                  data-native-key="report-4-3561"
                                >
                                  {ui.text("report-4-3562", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3563", "r num")}
                                  data-native-key="report-4-3563"
                                >
                                  {ui.text("report-4-3564", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3565", "r num")}
                                  data-native-key="report-4-3565"
                                >
                                  {ui.text("report-4-3566", "70")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3567") && (
                              <tr
                                data-native-key="report-4-3567"
                                onClick={(event) => ui.activate("report-4-3567", event)}
                              >
                                <td
                                  className={ui.className("report-4-3568", "stk")}
                                  data-native-key="report-4-3568"
                                >
                                  {ui.text("report-4-3569", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-4-3570", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3570"
                                >
                                  {ui.text("report-4-3571", "Priya")}
                                </td>
                                <td data-native-key="report-4-3572">
                                  {ui.text("report-4-3573", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3574">
                                  {ui.text("report-4-3575", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3576", "r num")}
                                  data-native-key="report-4-3576"
                                >
                                  {ui.text("report-4-3577", "5")}
                                </td>
                                <td
                                  className={ui.className("report-4-3578", "r num")}
                                  data-native-key="report-4-3578"
                                >
                                  {ui.text("report-4-3579", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3580", "r num")}
                                  data-native-key="report-4-3580"
                                >
                                  {ui.text("report-4-3581", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3582", "r num")}
                                  data-native-key="report-4-3582"
                                >
                                  {ui.text("report-4-3583", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3584", "r num")}
                                  data-native-key="report-4-3584"
                                >
                                  {ui.text("report-4-3585", "16")}
                                </td>
                                <td
                                  className={ui.className("report-4-3586", "r num")}
                                  data-native-key="report-4-3586"
                                >
                                  {ui.text("report-4-3587", "96.0%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3588", "r num")}
                                  data-native-key="report-4-3588"
                                >
                                  {ui.text("report-4-3589", "158.0 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3590", "r num")}
                                  data-native-key="report-4-3590"
                                >
                                  {ui.text("report-4-3591", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-3592", "r num")}
                                  data-native-key="report-4-3592"
                                >
                                  {ui.text("report-4-3593", "78.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3594", "r num")}
                                  data-native-key="report-4-3594"
                                >
                                  {ui.text("report-4-3595", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3596", "r num")}
                                  data-native-key="report-4-3596"
                                >
                                  {ui.text("report-4-3597", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3598", "r num")}
                                  data-native-key="report-4-3598"
                                >
                                  {ui.text("report-4-3599", "71")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3600") && (
                              <tr
                                data-native-key="report-4-3600"
                                onClick={(event) => ui.activate("report-4-3600", event)}
                              >
                                <td
                                  className={ui.className("report-4-3601", "stk")}
                                  data-native-key="report-4-3601"
                                >
                                  {ui.text("report-4-3602", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-4-3603", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3603"
                                >
                                  {ui.text("report-4-3604", "Priya")}
                                </td>
                                <td data-native-key="report-4-3605">
                                  {ui.text("report-4-3606", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3607">
                                  {ui.text("report-4-3608", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3609", "r num")}
                                  data-native-key="report-4-3609"
                                >
                                  {ui.text("report-4-3610", "5")}
                                </td>
                                <td
                                  className={ui.className("report-4-3611", "r num")}
                                  data-native-key="report-4-3611"
                                >
                                  {ui.text("report-4-3612", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3613", "r num")}
                                  data-native-key="report-4-3613"
                                >
                                  {ui.text("report-4-3614", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3615", "r num")}
                                  data-native-key="report-4-3615"
                                >
                                  {ui.text("report-4-3616", "342")}
                                </td>
                                <td
                                  className={ui.className("report-4-3617", "r num")}
                                  data-native-key="report-4-3617"
                                >
                                  {ui.text("report-4-3618", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3619", "r num")}
                                  data-native-key="report-4-3619"
                                >
                                  {ui.text("report-4-3620", "80.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3621", "r num")}
                                  data-native-key="report-4-3621"
                                >
                                  {ui.text("report-4-3622", "225.6 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3623", "r num")}
                                  data-native-key="report-4-3623"
                                >
                                  {ui.text("report-4-3624", "9")}
                                </td>
                                <td
                                  className={ui.className("report-4-3625", "r num")}
                                  data-native-key="report-4-3625"
                                >
                                  {ui.text("report-4-3626", "74.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3627", "r num")}
                                  data-native-key="report-4-3627"
                                >
                                  {ui.text("report-4-3628", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3629", "r num")}
                                  data-native-key="report-4-3629"
                                >
                                  {ui.text("report-4-3630", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3631", "r num")}
                                  data-native-key="report-4-3631"
                                >
                                  {ui.text("report-4-3632", "77")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3633") && (
                              <tr
                                data-native-key="report-4-3633"
                                onClick={(event) => ui.activate("report-4-3633", event)}
                              >
                                <td
                                  className={ui.className("report-4-3634", "stk")}
                                  data-native-key="report-4-3634"
                                >
                                  {ui.text("report-4-3635", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-4-3636", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3636"
                                >
                                  {ui.text("report-4-3637", "Priya")}
                                </td>
                                <td data-native-key="report-4-3638">
                                  {ui.text("report-4-3639", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3640">
                                  {ui.text("report-4-3641", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3642", "r num")}
                                  data-native-key="report-4-3642"
                                >
                                  {ui.text("report-4-3643", "5")}
                                </td>
                                <td
                                  className={ui.className("report-4-3644", "r num")}
                                  data-native-key="report-4-3644"
                                >
                                  {ui.text("report-4-3645", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3646", "r num")}
                                  data-native-key="report-4-3646"
                                >
                                  {ui.text("report-4-3647", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3648", "r num")}
                                  data-native-key="report-4-3648"
                                >
                                  {ui.text("report-4-3649", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3650", "r num")}
                                  data-native-key="report-4-3650"
                                >
                                  {ui.text("report-4-3651", "18")}
                                </td>
                                <td
                                  className={ui.className("report-4-3652", "r num")}
                                  data-native-key="report-4-3652"
                                >
                                  {ui.text("report-4-3653", "86.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3654", "r num")}
                                  data-native-key="report-4-3654"
                                >
                                  {ui.text("report-4-3655", "124.5 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3656", "r num")}
                                  data-native-key="report-4-3656"
                                >
                                  {ui.text("report-4-3657", "8")}
                                </td>
                                <td
                                  className={ui.className("report-4-3658", "r num")}
                                  data-native-key="report-4-3658"
                                >
                                  {ui.text("report-4-3659", "62.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3660", "r num")}
                                  data-native-key="report-4-3660"
                                >
                                  {ui.text("report-4-3661", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3662", "r num")}
                                  data-native-key="report-4-3662"
                                >
                                  {ui.text("report-4-3663", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3664", "r num")}
                                  data-native-key="report-4-3664"
                                >
                                  {ui.text("report-4-3665", "70")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3666") && (
                              <tr
                                data-native-key="report-4-3666"
                                onClick={(event) => ui.activate("report-4-3666", event)}
                              >
                                <td
                                  className={ui.className("report-4-3667", "stk")}
                                  data-native-key="report-4-3667"
                                >
                                  {ui.text("report-4-3668", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-4-3669", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3669"
                                >
                                  {ui.text("report-4-3670", "Priya")}
                                </td>
                                <td data-native-key="report-4-3671">
                                  {ui.text("report-4-3672", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3673">
                                  {ui.text("report-4-3674", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3675", "r num")}
                                  data-native-key="report-4-3675"
                                >
                                  {ui.text("report-4-3676", "5")}
                                </td>
                                <td
                                  className={ui.className("report-4-3677", "r num")}
                                  data-native-key="report-4-3677"
                                >
                                  {ui.text("report-4-3678", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3679", "r num")}
                                  data-native-key="report-4-3679"
                                >
                                  {ui.text("report-4-3680", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3681", "r num")}
                                  data-native-key="report-4-3681"
                                >
                                  {ui.text("report-4-3682", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3683", "r num")}
                                  data-native-key="report-4-3683"
                                >
                                  {ui.text("report-4-3684", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3685", "r num")}
                                  data-native-key="report-4-3685"
                                >
                                  {ui.text("report-4-3686", "93.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3687", "r num")}
                                  data-native-key="report-4-3687"
                                >
                                  {ui.text("report-4-3688", "170.5 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3689", "r num")}
                                  data-native-key="report-4-3689"
                                >
                                  {ui.text("report-4-3690", "8")}
                                </td>
                                <td
                                  className={ui.className("report-4-3691", "r num")}
                                  data-native-key="report-4-3691"
                                >
                                  {ui.text("report-4-3692", "85.8%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3693", "r num")}
                                  data-native-key="report-4-3693"
                                >
                                  {ui.text("report-4-3694", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3695", "r num")}
                                  data-native-key="report-4-3695"
                                >
                                  {ui.text("report-4-3696", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3697", "r num")}
                                  data-native-key="report-4-3697"
                                >
                                  {ui.text("report-4-3698", "72")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3699") && (
                              <tr
                                data-native-key="report-4-3699"
                                onClick={(event) => ui.activate("report-4-3699", event)}
                              >
                                <td
                                  className={ui.className("report-4-3700", "stk")}
                                  data-native-key="report-4-3700"
                                >
                                  {ui.text("report-4-3701", "Ravi Kumar")}
                                </td>
                                <td
                                  className={ui.className("report-4-3702", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3702"
                                >
                                  {ui.text("report-4-3703", "Priya")}
                                </td>
                                <td data-native-key="report-4-3704">
                                  {ui.text("report-4-3705", "Jeedimetla branch")}
                                </td>
                                <td data-native-key="report-4-3706">
                                  {ui.text("report-4-3707", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3708", "r num")}
                                  data-native-key="report-4-3708"
                                >
                                  {ui.text("report-4-3709", "5")}
                                </td>
                                <td
                                  className={ui.className("report-4-3710", "r num")}
                                  data-native-key="report-4-3710"
                                >
                                  {ui.text("report-4-3711", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3712", "r num")}
                                  data-native-key="report-4-3712"
                                >
                                  {ui.text("report-4-3713", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3714", "r num")}
                                  data-native-key="report-4-3714"
                                >
                                  {ui.text("report-4-3715", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3716", "r num")}
                                  data-native-key="report-4-3716"
                                >
                                  {ui.text("report-4-3717", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3718", "r num")}
                                  data-native-key="report-4-3718"
                                >
                                  {ui.text("report-4-3719", "95.8%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3720", "r num")}
                                  data-native-key="report-4-3720"
                                >
                                  {ui.text("report-4-3721", "13.4 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3722", "r num")}
                                  data-native-key="report-4-3722"
                                >
                                  {ui.text("report-4-3723", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3724", "r num")}
                                  data-native-key="report-4-3724"
                                >
                                  {ui.text("report-4-3725", "75.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3726", "r num")}
                                  data-native-key="report-4-3726"
                                >
                                  {ui.text("report-4-3727", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3728", "r num")}
                                  data-native-key="report-4-3728"
                                >
                                  {ui.text("report-4-3729", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3730", "r num")}
                                  data-native-key="report-4-3730"
                                >
                                  {ui.text("report-4-3731", "76")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3732") && (
                              <tr
                                data-native-key="report-4-3732"
                                onClick={(event) => ui.activate("report-4-3732", event)}
                              >
                                <td
                                  className={ui.className("report-4-3733", "stk")}
                                  data-native-key="report-4-3733"
                                >
                                  {ui.text("report-4-3734", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-4-3735", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3735"
                                >
                                  {ui.text("report-4-3736", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3737">
                                  {ui.text("report-4-3738", "Pashamylaram site office")}
                                </td>
                                <td data-native-key="report-4-3739">
                                  {ui.text("report-4-3740", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3741", "r num")}
                                  data-native-key="report-4-3741"
                                >
                                  {ui.text("report-4-3742", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3743", "r num")}
                                  data-native-key="report-4-3743"
                                >
                                  {ui.text("report-4-3744", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-3745", "r num")}
                                  data-native-key="report-4-3745"
                                >
                                  {ui.text("report-4-3746", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3747", "r num")}
                                  data-native-key="report-4-3747"
                                >
                                  {ui.text("report-4-3748", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3749", "r num")}
                                  data-native-key="report-4-3749"
                                >
                                  {ui.text("report-4-3750", "23")}
                                </td>
                                <td
                                  className={ui.className("report-4-3751", "r num")}
                                  data-native-key="report-4-3751"
                                >
                                  {ui.text("report-4-3752", "94.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3753", "r num")}
                                  data-native-key="report-4-3753"
                                >
                                  {ui.text("report-4-3754", "167.5 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3755", "r num")}
                                  data-native-key="report-4-3755"
                                >
                                  {ui.text("report-4-3756", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3757", "r num")}
                                  data-native-key="report-4-3757"
                                >
                                  {ui.text("report-4-3758", "66.0%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3759", "r num")}
                                  data-native-key="report-4-3759"
                                >
                                  {ui.text("report-4-3760", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3761", "r num")}
                                  data-native-key="report-4-3761"
                                >
                                  {ui.text("report-4-3762", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3763", "r num")}
                                  data-native-key="report-4-3763"
                                >
                                  {ui.text("report-4-3764", "69")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3765") && (
                              <tr
                                data-native-key="report-4-3765"
                                onClick={(event) => ui.activate("report-4-3765", event)}
                              >
                                <td
                                  className={ui.className("report-4-3766", "stk")}
                                  data-native-key="report-4-3766"
                                >
                                  {ui.text("report-4-3767", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-4-3768", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3768"
                                >
                                  {ui.text("report-4-3769", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3770">
                                  {ui.text("report-4-3771", "Pashamylaram site office")}
                                </td>
                                <td data-native-key="report-4-3772">
                                  {ui.text("report-4-3773", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3774", "r num")}
                                  data-native-key="report-4-3774"
                                >
                                  {ui.text("report-4-3775", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3776", "r num")}
                                  data-native-key="report-4-3776"
                                >
                                  {ui.text("report-4-3777", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3778", "r num")}
                                  data-native-key="report-4-3778"
                                >
                                  {ui.text("report-4-3779", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3780", "r num")}
                                  data-native-key="report-4-3780"
                                >
                                  {ui.text("report-4-3781", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3782", "r num")}
                                  data-native-key="report-4-3782"
                                >
                                  {ui.text("report-4-3783", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-3784", "r num")}
                                  data-native-key="report-4-3784"
                                >
                                  {ui.text("report-4-3785", "85.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3786", "r num")}
                                  data-native-key="report-4-3786"
                                >
                                  {ui.text("report-4-3787", "149.2 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3788", "r num")}
                                  data-native-key="report-4-3788"
                                >
                                  {ui.text("report-4-3789", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-3790", "r num")}
                                  data-native-key="report-4-3790"
                                >
                                  {ui.text("report-4-3791", "63.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3792", "r num")}
                                  data-native-key="report-4-3792"
                                >
                                  {ui.text("report-4-3793", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3794", "r num")}
                                  data-native-key="report-4-3794"
                                >
                                  {ui.text("report-4-3795", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3796", "r num")}
                                  data-native-key="report-4-3796"
                                >
                                  {ui.text("report-4-3797", "70")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3798") && (
                              <tr
                                data-native-key="report-4-3798"
                                onClick={(event) => ui.activate("report-4-3798", event)}
                              >
                                <td
                                  className={ui.className("report-4-3799", "stk")}
                                  data-native-key="report-4-3799"
                                >
                                  {ui.text("report-4-3800", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-4-3801", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3801"
                                >
                                  {ui.text("report-4-3802", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3803">
                                  {ui.text("report-4-3804", "Pashamylaram site office")}
                                </td>
                                <td data-native-key="report-4-3805">
                                  {ui.text("report-4-3806", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3807", "r num")}
                                  data-native-key="report-4-3807"
                                >
                                  {ui.text("report-4-3808", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3809", "r num")}
                                  data-native-key="report-4-3809"
                                >
                                  {ui.text("report-4-3810", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3811", "r num")}
                                  data-native-key="report-4-3811"
                                >
                                  {ui.text("report-4-3812", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3813", "r num")}
                                  data-native-key="report-4-3813"
                                >
                                  {ui.text("report-4-3814", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3815", "r num")}
                                  data-native-key="report-4-3815"
                                >
                                  {ui.text("report-4-3816", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3817", "r num")}
                                  data-native-key="report-4-3817"
                                >
                                  {ui.text("report-4-3818", "87.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3819", "r num")}
                                  data-native-key="report-4-3819"
                                >
                                  {ui.text("report-4-3820", "219.6 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3821", "r num")}
                                  data-native-key="report-4-3821"
                                >
                                  {ui.text("report-4-3822", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-3823", "r num")}
                                  data-native-key="report-4-3823"
                                >
                                  {ui.text("report-4-3824", "76.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3825", "r num")}
                                  data-native-key="report-4-3825"
                                >
                                  {ui.text("report-4-3826", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3827", "r num")}
                                  data-native-key="report-4-3827"
                                >
                                  {ui.text("report-4-3828", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3829", "r num")}
                                  data-native-key="report-4-3829"
                                >
                                  {ui.text("report-4-3830", "72")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3831") && (
                              <tr
                                data-native-key="report-4-3831"
                                onClick={(event) => ui.activate("report-4-3831", event)}
                              >
                                <td
                                  className={ui.className("report-4-3832", "stk")}
                                  data-native-key="report-4-3832"
                                >
                                  {ui.text("report-4-3833", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-4-3834", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3834"
                                >
                                  {ui.text("report-4-3835", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3836">
                                  {ui.text("report-4-3837", "Pashamylaram site office")}
                                </td>
                                <td data-native-key="report-4-3838">
                                  {ui.text("report-4-3839", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3840", "r num")}
                                  data-native-key="report-4-3840"
                                >
                                  {ui.text("report-4-3841", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3842", "r num")}
                                  data-native-key="report-4-3842"
                                >
                                  {ui.text("report-4-3843", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3844", "r num")}
                                  data-native-key="report-4-3844"
                                >
                                  {ui.text("report-4-3845", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3846", "r num")}
                                  data-native-key="report-4-3846"
                                >
                                  {ui.text("report-4-3847", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3848", "r num")}
                                  data-native-key="report-4-3848"
                                >
                                  {ui.text("report-4-3849", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-3850", "r num")}
                                  data-native-key="report-4-3850"
                                >
                                  {ui.text("report-4-3851", "95.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3852", "r num")}
                                  data-native-key="report-4-3852"
                                >
                                  {ui.text("report-4-3853", "124.9 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3854", "r num")}
                                  data-native-key="report-4-3854"
                                >
                                  {ui.text("report-4-3855", "10")}
                                </td>
                                <td
                                  className={ui.className("report-4-3856", "r num")}
                                  data-native-key="report-4-3856"
                                >
                                  {ui.text("report-4-3857", "76.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3858", "r num")}
                                  data-native-key="report-4-3858"
                                >
                                  {ui.text("report-4-3859", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3860", "r num")}
                                  data-native-key="report-4-3860"
                                >
                                  {ui.text("report-4-3861", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3862", "r num")}
                                  data-native-key="report-4-3862"
                                >
                                  {ui.text("report-4-3863", "69")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3864") && (
                              <tr
                                data-native-key="report-4-3864"
                                onClick={(event) => ui.activate("report-4-3864", event)}
                              >
                                <td
                                  className={ui.className("report-4-3865", "stk")}
                                  data-native-key="report-4-3865"
                                >
                                  {ui.text("report-4-3866", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-4-3867", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3867"
                                >
                                  {ui.text("report-4-3868", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3869">
                                  {ui.text("report-4-3870", "Pashamylaram site office")}
                                </td>
                                <td data-native-key="report-4-3871">
                                  {ui.text("report-4-3872", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3873", "r num")}
                                  data-native-key="report-4-3873"
                                >
                                  {ui.text("report-4-3874", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3875", "r num")}
                                  data-native-key="report-4-3875"
                                >
                                  {ui.text("report-4-3876", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3877", "r num")}
                                  data-native-key="report-4-3877"
                                >
                                  {ui.text("report-4-3878", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3879", "r num")}
                                  data-native-key="report-4-3879"
                                >
                                  {ui.text("report-4-3880", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3881", "r num")}
                                  data-native-key="report-4-3881"
                                >
                                  {ui.text("report-4-3882", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-3883", "r num")}
                                  data-native-key="report-4-3883"
                                >
                                  {ui.text("report-4-3884", "95.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3885", "r num")}
                                  data-native-key="report-4-3885"
                                >
                                  {ui.text("report-4-3886", "192.0 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3887", "r num")}
                                  data-native-key="report-4-3887"
                                >
                                  {ui.text("report-4-3888", "10")}
                                </td>
                                <td
                                  className={ui.className("report-4-3889", "r num")}
                                  data-native-key="report-4-3889"
                                >
                                  {ui.text("report-4-3890", "70.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3891", "r num")}
                                  data-native-key="report-4-3891"
                                >
                                  {ui.text("report-4-3892", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3893", "r num")}
                                  data-native-key="report-4-3893"
                                >
                                  {ui.text("report-4-3894", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3895", "r num")}
                                  data-native-key="report-4-3895"
                                >
                                  {ui.text("report-4-3896", "68")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3897") && (
                              <tr
                                data-native-key="report-4-3897"
                                onClick={(event) => ui.activate("report-4-3897", event)}
                              >
                                <td
                                  className={ui.className("report-4-3898", "stk")}
                                  data-native-key="report-4-3898"
                                >
                                  {ui.text("report-4-3899", "Anil")}
                                </td>
                                <td
                                  className={ui.className("report-4-3900", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3900"
                                >
                                  {ui.text("report-4-3901", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-3902">
                                  {ui.text("report-4-3903", "Pashamylaram site office")}
                                </td>
                                <td data-native-key="report-4-3904">
                                  {ui.text("report-4-3905", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3906", "r num")}
                                  data-native-key="report-4-3906"
                                >
                                  {ui.text("report-4-3907", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3908", "r num")}
                                  data-native-key="report-4-3908"
                                >
                                  {ui.text("report-4-3909", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3910", "r num")}
                                  data-native-key="report-4-3910"
                                >
                                  {ui.text("report-4-3911", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3912", "r num")}
                                  data-native-key="report-4-3912"
                                >
                                  {ui.text("report-4-3913", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3914", "r num")}
                                  data-native-key="report-4-3914"
                                >
                                  {ui.text("report-4-3915", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3916", "r num")}
                                  data-native-key="report-4-3916"
                                >
                                  {ui.text("report-4-3917", "80.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3918", "r num")}
                                  data-native-key="report-4-3918"
                                >
                                  {ui.text("report-4-3919", "21.3 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3920", "r num")}
                                  data-native-key="report-4-3920"
                                >
                                  {ui.text("report-4-3921", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3922", "r num")}
                                  data-native-key="report-4-3922"
                                >
                                  {ui.text("report-4-3923", "87.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3924", "r num")}
                                  data-native-key="report-4-3924"
                                >
                                  {ui.text("report-4-3925", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3926", "r num")}
                                  data-native-key="report-4-3926"
                                >
                                  {ui.text("report-4-3927", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-3928", "r num")}
                                  data-native-key="report-4-3928"
                                >
                                  {ui.text("report-4-3929", "76")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3930") && (
                              <tr
                                data-native-key="report-4-3930"
                                onClick={(event) => ui.activate("report-4-3930", event)}
                              >
                                <td
                                  className={ui.className("report-4-3931", "stk")}
                                  data-native-key="report-4-3931"
                                >
                                  {ui.text("report-4-3932", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-4-3933", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3933"
                                >
                                  {ui.text("report-4-3934", "Priya")}
                                </td>
                                <td data-native-key="report-4-3935">
                                  {ui.text("report-4-3936", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3937">
                                  {ui.text("report-4-3938", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3939", "r num")}
                                  data-native-key="report-4-3939"
                                >
                                  {ui.text("report-4-3940", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3941", "r num")}
                                  data-native-key="report-4-3941"
                                >
                                  {ui.text("report-4-3942", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3943", "r num")}
                                  data-native-key="report-4-3943"
                                >
                                  {ui.text("report-4-3944", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3945", "r num")}
                                  data-native-key="report-4-3945"
                                >
                                  {ui.text("report-4-3946", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3947", "r num")}
                                  data-native-key="report-4-3947"
                                >
                                  {ui.text("report-4-3948", "23")}
                                </td>
                                <td
                                  className={ui.className("report-4-3949", "r num")}
                                  data-native-key="report-4-3949"
                                >
                                  {ui.text("report-4-3950", "81.4%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3951", "r num")}
                                  data-native-key="report-4-3951"
                                >
                                  {ui.text("report-4-3952", "225.1 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3953", "r num")}
                                  data-native-key="report-4-3953"
                                >
                                  {ui.text("report-4-3954", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-3955", "r num")}
                                  data-native-key="report-4-3955"
                                >
                                  {ui.text("report-4-3956", "83.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3957", "r num")}
                                  data-native-key="report-4-3957"
                                >
                                  {ui.text("report-4-3958", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3959", "r num")}
                                  data-native-key="report-4-3959"
                                >
                                  {ui.text("report-4-3960", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3961", "r num")}
                                  data-native-key="report-4-3961"
                                >
                                  {ui.text("report-4-3962", "71")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3963") && (
                              <tr
                                data-native-key="report-4-3963"
                                onClick={(event) => ui.activate("report-4-3963", event)}
                              >
                                <td
                                  className={ui.className("report-4-3964", "stk")}
                                  data-native-key="report-4-3964"
                                >
                                  {ui.text("report-4-3965", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-4-3966", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3966"
                                >
                                  {ui.text("report-4-3967", "Priya")}
                                </td>
                                <td data-native-key="report-4-3968">
                                  {ui.text("report-4-3969", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-3970">
                                  {ui.text("report-4-3971", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-3972", "r num")}
                                  data-native-key="report-4-3972"
                                >
                                  {ui.text("report-4-3973", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-3974", "r num")}
                                  data-native-key="report-4-3974"
                                >
                                  {ui.text("report-4-3975", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3976", "r num")}
                                  data-native-key="report-4-3976"
                                >
                                  {ui.text("report-4-3977", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3978", "r num")}
                                  data-native-key="report-4-3978"
                                >
                                  {ui.text("report-4-3979", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-3980", "r num")}
                                  data-native-key="report-4-3980"
                                >
                                  {ui.text("report-4-3981", "16")}
                                </td>
                                <td
                                  className={ui.className("report-4-3982", "r num")}
                                  data-native-key="report-4-3982"
                                >
                                  {ui.text("report-4-3983", "78.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3984", "r num")}
                                  data-native-key="report-4-3984"
                                >
                                  {ui.text("report-4-3985", "142.4 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-3986", "r num")}
                                  data-native-key="report-4-3986"
                                >
                                  {ui.text("report-4-3987", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-3988", "r num")}
                                  data-native-key="report-4-3988"
                                >
                                  {ui.text("report-4-3989", "84.1%")}
                                </td>
                                <td
                                  className={ui.className("report-4-3990", "r num")}
                                  data-native-key="report-4-3990"
                                >
                                  {ui.text("report-4-3991", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-3992", "r num")}
                                  data-native-key="report-4-3992"
                                >
                                  {ui.text("report-4-3993", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-3994", "r num")}
                                  data-native-key="report-4-3994"
                                >
                                  {ui.text("report-4-3995", "71")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-3996") && (
                              <tr
                                data-native-key="report-4-3996"
                                onClick={(event) => ui.activate("report-4-3996", event)}
                              >
                                <td
                                  className={ui.className("report-4-3997", "stk")}
                                  data-native-key="report-4-3997"
                                >
                                  {ui.text("report-4-3998", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-4-3999", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-3999"
                                >
                                  {ui.text("report-4-4000", "Priya")}
                                </td>
                                <td data-native-key="report-4-4001">
                                  {ui.text("report-4-4002", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4003">
                                  {ui.text("report-4-4004", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4005", "r num")}
                                  data-native-key="report-4-4005"
                                >
                                  {ui.text("report-4-4006", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4007", "r num")}
                                  data-native-key="report-4-4007"
                                >
                                  {ui.text("report-4-4008", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4009", "r num")}
                                  data-native-key="report-4-4009"
                                >
                                  {ui.text("report-4-4010", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4011", "r num")}
                                  data-native-key="report-4-4011"
                                >
                                  {ui.text("report-4-4012", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4013", "r num")}
                                  data-native-key="report-4-4013"
                                >
                                  {ui.text("report-4-4014", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-4015", "r num")}
                                  data-native-key="report-4-4015"
                                >
                                  {ui.text("report-4-4016", "78.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4017", "r num")}
                                  data-native-key="report-4-4017"
                                >
                                  {ui.text("report-4-4018", "194.5 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4019", "r num")}
                                  data-native-key="report-4-4019"
                                >
                                  {ui.text("report-4-4020", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-4021", "r num")}
                                  data-native-key="report-4-4021"
                                >
                                  {ui.text("report-4-4022", "70.8%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4023", "r num")}
                                  data-native-key="report-4-4023"
                                >
                                  {ui.text("report-4-4024", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4025", "r num")}
                                  data-native-key="report-4-4025"
                                >
                                  {ui.text("report-4-4026", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4027", "r num")}
                                  data-native-key="report-4-4027"
                                >
                                  {ui.text("report-4-4028", "76")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4029") && (
                              <tr
                                data-native-key="report-4-4029"
                                onClick={(event) => ui.activate("report-4-4029", event)}
                              >
                                <td
                                  className={ui.className("report-4-4030", "stk")}
                                  data-native-key="report-4-4030"
                                >
                                  {ui.text("report-4-4031", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-4-4032", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4032"
                                >
                                  {ui.text("report-4-4033", "Priya")}
                                </td>
                                <td data-native-key="report-4-4034">
                                  {ui.text("report-4-4035", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4036">
                                  {ui.text("report-4-4037", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4038", "r num")}
                                  data-native-key="report-4-4038"
                                >
                                  {ui.text("report-4-4039", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4040", "r num")}
                                  data-native-key="report-4-4040"
                                >
                                  {ui.text("report-4-4041", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4042", "r num")}
                                  data-native-key="report-4-4042"
                                >
                                  {ui.text("report-4-4043", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4044", "r num")}
                                  data-native-key="report-4-4044"
                                >
                                  {ui.text("report-4-4045", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4046", "r num")}
                                  data-native-key="report-4-4046"
                                >
                                  {ui.text("report-4-4047", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-4048", "r num")}
                                  data-native-key="report-4-4048"
                                >
                                  {ui.text("report-4-4049", "90.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4050", "r num")}
                                  data-native-key="report-4-4050"
                                >
                                  {ui.text("report-4-4051", "149.7 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4052", "r num")}
                                  data-native-key="report-4-4052"
                                >
                                  {ui.text("report-4-4053", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-4054", "r num")}
                                  data-native-key="report-4-4054"
                                >
                                  {ui.text("report-4-4055", "72.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4056", "r num")}
                                  data-native-key="report-4-4056"
                                >
                                  {ui.text("report-4-4057", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-4058", "r num")}
                                  data-native-key="report-4-4058"
                                >
                                  {ui.text("report-4-4059", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4060", "r num")}
                                  data-native-key="report-4-4060"
                                >
                                  {ui.text("report-4-4061", "77")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4062") && (
                              <tr
                                data-native-key="report-4-4062"
                                onClick={(event) => ui.activate("report-4-4062", event)}
                              >
                                <td
                                  className={ui.className("report-4-4063", "stk")}
                                  data-native-key="report-4-4063"
                                >
                                  {ui.text("report-4-4064", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-4-4065", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4065"
                                >
                                  {ui.text("report-4-4066", "Priya")}
                                </td>
                                <td data-native-key="report-4-4067">
                                  {ui.text("report-4-4068", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4069">
                                  {ui.text("report-4-4070", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4071", "r num")}
                                  data-native-key="report-4-4071"
                                >
                                  {ui.text("report-4-4072", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4073", "r num")}
                                  data-native-key="report-4-4073"
                                >
                                  {ui.text("report-4-4074", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4075", "r num")}
                                  data-native-key="report-4-4075"
                                >
                                  {ui.text("report-4-4076", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4077", "r num")}
                                  data-native-key="report-4-4077"
                                >
                                  {ui.text("report-4-4078", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4079", "r num")}
                                  data-native-key="report-4-4079"
                                >
                                  {ui.text("report-4-4080", "13")}
                                </td>
                                <td
                                  className={ui.className("report-4-4081", "r num")}
                                  data-native-key="report-4-4081"
                                >
                                  {ui.text("report-4-4082", "86.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4083", "r num")}
                                  data-native-key="report-4-4083"
                                >
                                  {ui.text("report-4-4084", "103.8 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4085", "r num")}
                                  data-native-key="report-4-4085"
                                >
                                  {ui.text("report-4-4086", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-4087", "r num")}
                                  data-native-key="report-4-4087"
                                >
                                  {ui.text("report-4-4088", "88.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4089", "r num")}
                                  data-native-key="report-4-4089"
                                >
                                  {ui.text("report-4-4090", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-4091", "r num")}
                                  data-native-key="report-4-4091"
                                >
                                  {ui.text("report-4-4092", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4093", "r num")}
                                  data-native-key="report-4-4093"
                                >
                                  {ui.text("report-4-4094", "75")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4095") && (
                              <tr
                                data-native-key="report-4-4095"
                                onClick={(event) => ui.activate("report-4-4095", event)}
                              >
                                <td
                                  className={ui.className("report-4-4096", "stk")}
                                  data-native-key="report-4-4096"
                                >
                                  {ui.text("report-4-4097", "Ravi Teja")}
                                </td>
                                <td
                                  className={ui.className("report-4-4098", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4098"
                                >
                                  {ui.text("report-4-4099", "Priya")}
                                </td>
                                <td data-native-key="report-4-4100">
                                  {ui.text("report-4-4101", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4102">
                                  {ui.text("report-4-4103", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4104", "r num")}
                                  data-native-key="report-4-4104"
                                >
                                  {ui.text("report-4-4105", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4106", "r num")}
                                  data-native-key="report-4-4106"
                                >
                                  {ui.text("report-4-4107", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4108", "r num")}
                                  data-native-key="report-4-4108"
                                >
                                  {ui.text("report-4-4109", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4110", "r num")}
                                  data-native-key="report-4-4110"
                                >
                                  {ui.text("report-4-4111", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4112", "r num")}
                                  data-native-key="report-4-4112"
                                >
                                  {ui.text("report-4-4113", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4114", "r num")}
                                  data-native-key="report-4-4114"
                                >
                                  {ui.text("report-4-4115", "80.4%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4116", "r num")}
                                  data-native-key="report-4-4116"
                                >
                                  {ui.text("report-4-4117", "20.3 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4118", "r num")}
                                  data-native-key="report-4-4118"
                                >
                                  {ui.text("report-4-4119", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4120", "r num")}
                                  data-native-key="report-4-4120"
                                >
                                  {ui.text("report-4-4121", "78.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4122", "r num")}
                                  data-native-key="report-4-4122"
                                >
                                  {ui.text("report-4-4123", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4124", "r num")}
                                  data-native-key="report-4-4124"
                                >
                                  {ui.text("report-4-4125", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-4126", "r num")}
                                  data-native-key="report-4-4126"
                                >
                                  {ui.text("report-4-4127", "74")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4128") && (
                              <tr
                                data-native-key="report-4-4128"
                                onClick={(event) => ui.activate("report-4-4128", event)}
                              >
                                <td
                                  className={ui.className("report-4-4129", "stk")}
                                  data-native-key="report-4-4129"
                                >
                                  {ui.text("report-4-4130", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-4-4131", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4131"
                                >
                                  {ui.text("report-4-4132", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4133">
                                  {ui.text("report-4-4134", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4135">
                                  {ui.text("report-4-4136", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4137", "r num")}
                                  data-native-key="report-4-4137"
                                >
                                  {ui.text("report-4-4138", "6")}
                                </td>
                                <td
                                  className={ui.className("report-4-4139", "r num")}
                                  data-native-key="report-4-4139"
                                >
                                  {ui.text("report-4-4140", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4141", "r num")}
                                  data-native-key="report-4-4141"
                                >
                                  {ui.text("report-4-4142", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4143", "r num")}
                                  data-native-key="report-4-4143"
                                >
                                  {ui.text("report-4-4144", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4145", "r num")}
                                  data-native-key="report-4-4145"
                                >
                                  {ui.text("report-4-4146", "27")}
                                </td>
                                <td
                                  className={ui.className("report-4-4147", "r num")}
                                  data-native-key="report-4-4147"
                                >
                                  {ui.text("report-4-4148", "80.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4149", "r num")}
                                  data-native-key="report-4-4149"
                                >
                                  {ui.text("report-4-4150", "192.9 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4151", "r num")}
                                  data-native-key="report-4-4151"
                                >
                                  {ui.text("report-4-4152", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4153", "r num")}
                                  data-native-key="report-4-4153"
                                >
                                  {ui.text("report-4-4154", "91.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4155", "r num")}
                                  data-native-key="report-4-4155"
                                >
                                  {ui.text("report-4-4156", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-4157", "r num")}
                                  data-native-key="report-4-4157"
                                >
                                  {ui.text("report-4-4158", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4159", "r num")}
                                  data-native-key="report-4-4159"
                                >
                                  {ui.text("report-4-4160", "80")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4161") && (
                              <tr
                                data-native-key="report-4-4161"
                                onClick={(event) => ui.activate("report-4-4161", event)}
                              >
                                <td
                                  className={ui.className("report-4-4162", "stk")}
                                  data-native-key="report-4-4162"
                                >
                                  {ui.text("report-4-4163", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-4-4164", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4164"
                                >
                                  {ui.text("report-4-4165", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4166">
                                  {ui.text("report-4-4167", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4168">
                                  {ui.text("report-4-4169", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4170", "r num")}
                                  data-native-key="report-4-4170"
                                >
                                  {ui.text("report-4-4171", "6")}
                                </td>
                                <td
                                  className={ui.className("report-4-4172", "r num")}
                                  data-native-key="report-4-4172"
                                >
                                  {ui.text("report-4-4173", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4174", "r num")}
                                  data-native-key="report-4-4174"
                                >
                                  {ui.text("report-4-4175", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4176", "r num")}
                                  data-native-key="report-4-4176"
                                >
                                  {ui.text("report-4-4177", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4178", "r num")}
                                  data-native-key="report-4-4178"
                                >
                                  {ui.text("report-4-4179", "25")}
                                </td>
                                <td
                                  className={ui.className("report-4-4180", "r num")}
                                  data-native-key="report-4-4180"
                                >
                                  {ui.text("report-4-4181", "84.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4182", "r num")}
                                  data-native-key="report-4-4182"
                                >
                                  {ui.text("report-4-4183", "231.2 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4184", "r num")}
                                  data-native-key="report-4-4184"
                                >
                                  {ui.text("report-4-4185", "26")}
                                </td>
                                <td
                                  className={ui.className("report-4-4186", "r num")}
                                  data-native-key="report-4-4186"
                                >
                                  {ui.text("report-4-4187", "74.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4188", "r num")}
                                  data-native-key="report-4-4188"
                                >
                                  {ui.text("report-4-4189", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4190", "r num")}
                                  data-native-key="report-4-4190"
                                >
                                  {ui.text("report-4-4191", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4192", "r num")}
                                  data-native-key="report-4-4192"
                                >
                                  {ui.text("report-4-4193", "77")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4194") && (
                              <tr
                                data-native-key="report-4-4194"
                                onClick={(event) => ui.activate("report-4-4194", event)}
                              >
                                <td
                                  className={ui.className("report-4-4195", "stk")}
                                  data-native-key="report-4-4195"
                                >
                                  {ui.text("report-4-4196", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-4-4197", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4197"
                                >
                                  {ui.text("report-4-4198", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4199">
                                  {ui.text("report-4-4200", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4201">
                                  {ui.text("report-4-4202", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4203", "r num")}
                                  data-native-key="report-4-4203"
                                >
                                  {ui.text("report-4-4204", "6")}
                                </td>
                                <td
                                  className={ui.className("report-4-4205", "r num")}
                                  data-native-key="report-4-4205"
                                >
                                  {ui.text("report-4-4206", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4207", "r num")}
                                  data-native-key="report-4-4207"
                                >
                                  {ui.text("report-4-4208", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4209", "r num")}
                                  data-native-key="report-4-4209"
                                >
                                  {ui.text("report-4-4210", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4211", "r num")}
                                  data-native-key="report-4-4211"
                                >
                                  {ui.text("report-4-4212", "30")}
                                </td>
                                <td
                                  className={ui.className("report-4-4213", "r num")}
                                  data-native-key="report-4-4213"
                                >
                                  {ui.text("report-4-4214", "79.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4215", "r num")}
                                  data-native-key="report-4-4215"
                                >
                                  {ui.text("report-4-4216", "269.1 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4217", "r num")}
                                  data-native-key="report-4-4217"
                                >
                                  {ui.text("report-4-4218", "11")}
                                </td>
                                <td
                                  className={ui.className("report-4-4219", "r num")}
                                  data-native-key="report-4-4219"
                                >
                                  {ui.text("report-4-4220", "62.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4221", "r num")}
                                  data-native-key="report-4-4221"
                                >
                                  {ui.text("report-4-4222", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-4223", "r num")}
                                  data-native-key="report-4-4223"
                                >
                                  {ui.text("report-4-4224", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4225", "r num")}
                                  data-native-key="report-4-4225"
                                >
                                  {ui.text("report-4-4226", "75")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4227") && (
                              <tr
                                data-native-key="report-4-4227"
                                onClick={(event) => ui.activate("report-4-4227", event)}
                              >
                                <td
                                  className={ui.className("report-4-4228", "stk")}
                                  data-native-key="report-4-4228"
                                >
                                  {ui.text("report-4-4229", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-4-4230", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4230"
                                >
                                  {ui.text("report-4-4231", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4232">
                                  {ui.text("report-4-4233", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4234">
                                  {ui.text("report-4-4235", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4236", "r num")}
                                  data-native-key="report-4-4236"
                                >
                                  {ui.text("report-4-4237", "6")}
                                </td>
                                <td
                                  className={ui.className("report-4-4238", "r num")}
                                  data-native-key="report-4-4238"
                                >
                                  {ui.text("report-4-4239", "4")}
                                </td>
                                <td
                                  className={ui.className("report-4-4240", "r num")}
                                  data-native-key="report-4-4240"
                                >
                                  {ui.text("report-4-4241", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4242", "r num")}
                                  data-native-key="report-4-4242"
                                >
                                  {ui.text("report-4-4243", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4244", "r num")}
                                  data-native-key="report-4-4244"
                                >
                                  {ui.text("report-4-4245", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-4246", "r num")}
                                  data-native-key="report-4-4246"
                                >
                                  {ui.text("report-4-4247", "81.5%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4248", "r num")}
                                  data-native-key="report-4-4248"
                                >
                                  {ui.text("report-4-4249", "110.8 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4250", "r num")}
                                  data-native-key="report-4-4250"
                                >
                                  {ui.text("report-4-4251", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-4252", "r num")}
                                  data-native-key="report-4-4252"
                                >
                                  {ui.text("report-4-4253", "76.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4254", "r num")}
                                  data-native-key="report-4-4254"
                                >
                                  {ui.text("report-4-4255", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-4256", "r num")}
                                  data-native-key="report-4-4256"
                                >
                                  {ui.text("report-4-4257", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4258", "r num")}
                                  data-native-key="report-4-4258"
                                >
                                  {ui.text("report-4-4259", "78")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4260") && (
                              <tr
                                data-native-key="report-4-4260"
                                onClick={(event) => ui.activate("report-4-4260", event)}
                              >
                                <td
                                  className={ui.className("report-4-4261", "stk")}
                                  data-native-key="report-4-4261"
                                >
                                  {ui.text("report-4-4262", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-4-4263", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4263"
                                >
                                  {ui.text("report-4-4264", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4265">
                                  {ui.text("report-4-4266", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4267">
                                  {ui.text("report-4-4268", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4269", "r num")}
                                  data-native-key="report-4-4269"
                                >
                                  {ui.text("report-4-4270", "6")}
                                </td>
                                <td
                                  className={ui.className("report-4-4271", "r num")}
                                  data-native-key="report-4-4271"
                                >
                                  {ui.text("report-4-4272", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4273", "r num")}
                                  data-native-key="report-4-4273"
                                >
                                  {ui.text("report-4-4274", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4275", "r num")}
                                  data-native-key="report-4-4275"
                                >
                                  {ui.text("report-4-4276", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4277", "r num")}
                                  data-native-key="report-4-4277"
                                >
                                  {ui.text("report-4-4278", "24")}
                                </td>
                                <td
                                  className={ui.className("report-4-4279", "r num")}
                                  data-native-key="report-4-4279"
                                >
                                  {ui.text("report-4-4280", "88.7%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4281", "r num")}
                                  data-native-key="report-4-4281"
                                >
                                  {ui.text("report-4-4282", "202.0 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4283", "r num")}
                                  data-native-key="report-4-4283"
                                >
                                  {ui.text("report-4-4284", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4285", "r num")}
                                  data-native-key="report-4-4285"
                                >
                                  {ui.text("report-4-4286", "65.4%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4287", "r num")}
                                  data-native-key="report-4-4287"
                                >
                                  {ui.text("report-4-4288", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-4289", "r num")}
                                  data-native-key="report-4-4289"
                                >
                                  {ui.text("report-4-4290", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4291", "r num")}
                                  data-native-key="report-4-4291"
                                >
                                  {ui.text("report-4-4292", "74")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4293") && (
                              <tr
                                data-native-key="report-4-4293"
                                onClick={(event) => ui.activate("report-4-4293", event)}
                              >
                                <td
                                  className={ui.className("report-4-4294", "stk")}
                                  data-native-key="report-4-4294"
                                >
                                  {ui.text("report-4-4295", "Bijay Nayak")}
                                </td>
                                <td
                                  className={ui.className("report-4-4296", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4296"
                                >
                                  {ui.text("report-4-4297", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4298">
                                  {ui.text("report-4-4299", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4300">
                                  {ui.text("report-4-4301", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4302", "r num")}
                                  data-native-key="report-4-4302"
                                >
                                  {ui.text("report-4-4303", "6")}
                                </td>
                                <td
                                  className={ui.className("report-4-4304", "r num")}
                                  data-native-key="report-4-4304"
                                >
                                  {ui.text("report-4-4305", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4306", "r num")}
                                  data-native-key="report-4-4306"
                                >
                                  {ui.text("report-4-4307", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4308", "r num")}
                                  data-native-key="report-4-4308"
                                >
                                  {ui.text("report-4-4309", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4310", "r num")}
                                  data-native-key="report-4-4310"
                                >
                                  {ui.text("report-4-4311", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-4312", "r num")}
                                  data-native-key="report-4-4312"
                                >
                                  {ui.text("report-4-4313", "81.9%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4314", "r num")}
                                  data-native-key="report-4-4314"
                                >
                                  {ui.text("report-4-4315", "19.6 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4316", "r num")}
                                  data-native-key="report-4-4316"
                                >
                                  {ui.text("report-4-4317", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4318", "r num")}
                                  data-native-key="report-4-4318"
                                >
                                  {ui.text("report-4-4319", "81.1%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4320", "r num")}
                                  data-native-key="report-4-4320"
                                >
                                  {ui.text("report-4-4321", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4322", "r num")}
                                  data-native-key="report-4-4322"
                                >
                                  {ui.text("report-4-4323", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-4324", "r num")}
                                  data-native-key="report-4-4324"
                                >
                                  {ui.text("report-4-4325", "78")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4326") && (
                              <tr
                                data-native-key="report-4-4326"
                                onClick={(event) => ui.activate("report-4-4326", event)}
                              >
                                <td
                                  className={ui.className("report-4-4327", "stk")}
                                  data-native-key="report-4-4327"
                                >
                                  {ui.text("report-4-4328", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-4-4329", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4329"
                                >
                                  {ui.text("report-4-4330", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4331">
                                  {ui.text("report-4-4332", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4333">
                                  {ui.text("report-4-4334", "Jul-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4335", "r num")}
                                  data-native-key="report-4-4335"
                                >
                                  {ui.text("report-4-4336", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4337", "r num")}
                                  data-native-key="report-4-4337"
                                >
                                  {ui.text("report-4-4338", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4339", "r num")}
                                  data-native-key="report-4-4339"
                                >
                                  {ui.text("report-4-4340", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4341", "r num")}
                                  data-native-key="report-4-4341"
                                >
                                  {ui.text("report-4-4342", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4343", "r num")}
                                  data-native-key="report-4-4343"
                                >
                                  {ui.text("report-4-4344", "17")}
                                </td>
                                <td
                                  className={ui.className("report-4-4345", "r num")}
                                  data-native-key="report-4-4345"
                                >
                                  {ui.text("report-4-4346", "86.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4347", "r num")}
                                  data-native-key="report-4-4347"
                                >
                                  {ui.text("report-4-4348", "111.2 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4349", "r num")}
                                  data-native-key="report-4-4349"
                                >
                                  {ui.text("report-4-4350", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-4351", "r num")}
                                  data-native-key="report-4-4351"
                                >
                                  {ui.text("report-4-4352", "76.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4353", "r num")}
                                  data-native-key="report-4-4353"
                                >
                                  {ui.text("report-4-4354", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4355", "r num")}
                                  data-native-key="report-4-4355"
                                >
                                  {ui.text("report-4-4356", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4357", "r num")}
                                  data-native-key="report-4-4357"
                                >
                                  {ui.text("report-4-4358", "75")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4359") && (
                              <tr
                                data-native-key="report-4-4359"
                                onClick={(event) => ui.activate("report-4-4359", event)}
                              >
                                <td
                                  className={ui.className("report-4-4360", "stk")}
                                  data-native-key="report-4-4360"
                                >
                                  {ui.text("report-4-4361", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-4-4362", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4362"
                                >
                                  {ui.text("report-4-4363", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4364">
                                  {ui.text("report-4-4365", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4366">
                                  {ui.text("report-4-4367", "Aug-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4368", "r num")}
                                  data-native-key="report-4-4368"
                                >
                                  {ui.text("report-4-4369", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4370", "r num")}
                                  data-native-key="report-4-4370"
                                >
                                  {ui.text("report-4-4371", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4372", "r num")}
                                  data-native-key="report-4-4372"
                                >
                                  {ui.text("report-4-4373", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4374", "r num")}
                                  data-native-key="report-4-4374"
                                >
                                  {ui.text("report-4-4375", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4376", "r num")}
                                  data-native-key="report-4-4376"
                                >
                                  {ui.text("report-4-4377", "19")}
                                </td>
                                <td
                                  className={ui.className("report-4-4378", "r num")}
                                  data-native-key="report-4-4378"
                                >
                                  {ui.text("report-4-4379", "95.3%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4380", "r num")}
                                  data-native-key="report-4-4380"
                                >
                                  {ui.text("report-4-4381", "181.8 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4382", "r num")}
                                  data-native-key="report-4-4382"
                                >
                                  {ui.text("report-4-4383", "16")}
                                </td>
                                <td
                                  className={ui.className("report-4-4384", "r num")}
                                  data-native-key="report-4-4384"
                                >
                                  {ui.text("report-4-4385", "90.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4386", "r num")}
                                  data-native-key="report-4-4386"
                                >
                                  {ui.text("report-4-4387", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4388", "r num")}
                                  data-native-key="report-4-4388"
                                >
                                  {ui.text("report-4-4389", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4390", "r num")}
                                  data-native-key="report-4-4390"
                                >
                                  {ui.text("report-4-4391", "80")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4392") && (
                              <tr
                                data-native-key="report-4-4392"
                                onClick={(event) => ui.activate("report-4-4392", event)}
                              >
                                <td
                                  className={ui.className("report-4-4393", "stk")}
                                  data-native-key="report-4-4393"
                                >
                                  {ui.text("report-4-4394", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-4-4395", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4395"
                                >
                                  {ui.text("report-4-4396", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4397">
                                  {ui.text("report-4-4398", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4399">
                                  {ui.text("report-4-4400", "Sep-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4401", "r num")}
                                  data-native-key="report-4-4401"
                                >
                                  {ui.text("report-4-4402", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4403", "r num")}
                                  data-native-key="report-4-4403"
                                >
                                  {ui.text("report-4-4404", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4405", "r num")}
                                  data-native-key="report-4-4405"
                                >
                                  {ui.text("report-4-4406", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4407", "r num")}
                                  data-native-key="report-4-4407"
                                >
                                  {ui.text("report-4-4408", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4409", "r num")}
                                  data-native-key="report-4-4409"
                                >
                                  {ui.text("report-4-4410", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4411", "r num")}
                                  data-native-key="report-4-4411"
                                >
                                  {ui.text("report-4-4412", "80.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4413", "r num")}
                                  data-native-key="report-4-4413"
                                >
                                  {ui.text("report-4-4414", "155.1 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4415", "r num")}
                                  data-native-key="report-4-4415"
                                >
                                  {ui.text("report-4-4416", "10")}
                                </td>
                                <td
                                  className={ui.className("report-4-4417", "r num")}
                                  data-native-key="report-4-4417"
                                >
                                  {ui.text("report-4-4418", "83.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4419", "r num")}
                                  data-native-key="report-4-4419"
                                >
                                  {ui.text("report-4-4420", "21")}
                                </td>
                                <td
                                  className={ui.className("report-4-4421", "r num")}
                                  data-native-key="report-4-4421"
                                >
                                  {ui.text("report-4-4422", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4423", "r num")}
                                  data-native-key="report-4-4423"
                                >
                                  {ui.text("report-4-4424", "79")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4425") && (
                              <tr
                                data-native-key="report-4-4425"
                                onClick={(event) => ui.activate("report-4-4425", event)}
                              >
                                <td
                                  className={ui.className("report-4-4426", "stk")}
                                  data-native-key="report-4-4426"
                                >
                                  {ui.text("report-4-4427", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-4-4428", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4428"
                                >
                                  {ui.text("report-4-4429", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4430">
                                  {ui.text("report-4-4431", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4432">
                                  {ui.text("report-4-4433", "Oct-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4434", "r num")}
                                  data-native-key="report-4-4434"
                                >
                                  {ui.text("report-4-4435", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4436", "r num")}
                                  data-native-key="report-4-4436"
                                >
                                  {ui.text("report-4-4437", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4438", "r num")}
                                  data-native-key="report-4-4438"
                                >
                                  {ui.text("report-4-4439", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4440", "r num")}
                                  data-native-key="report-4-4440"
                                >
                                  {ui.text("report-4-4441", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4442", "r num")}
                                  data-native-key="report-4-4442"
                                >
                                  {ui.text("report-4-4443", "17")}
                                </td>
                                <td
                                  className={ui.className("report-4-4444", "r num")}
                                  data-native-key="report-4-4444"
                                >
                                  {ui.text("report-4-4445", "82.0%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4446", "r num")}
                                  data-native-key="report-4-4446"
                                >
                                  {ui.text("report-4-4447", "125.6 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4448", "r num")}
                                  data-native-key="report-4-4448"
                                >
                                  {ui.text("report-4-4449", "15")}
                                </td>
                                <td
                                  className={ui.className("report-4-4450", "r num")}
                                  data-native-key="report-4-4450"
                                >
                                  {ui.text("report-4-4451", "65.6%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4452", "r num")}
                                  data-native-key="report-4-4452"
                                >
                                  {ui.text("report-4-4453", "20")}
                                </td>
                                <td
                                  className={ui.className("report-4-4454", "r num")}
                                  data-native-key="report-4-4454"
                                >
                                  {ui.text("report-4-4455", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4456", "r num")}
                                  data-native-key="report-4-4456"
                                >
                                  {ui.text("report-4-4457", "77")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4458") && (
                              <tr
                                data-native-key="report-4-4458"
                                onClick={(event) => ui.activate("report-4-4458", event)}
                              >
                                <td
                                  className={ui.className("report-4-4459", "stk")}
                                  data-native-key="report-4-4459"
                                >
                                  {ui.text("report-4-4460", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-4-4461", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4461"
                                >
                                  {ui.text("report-4-4462", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4463">
                                  {ui.text("report-4-4464", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4465">
                                  {ui.text("report-4-4466", "Nov-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4467", "r num")}
                                  data-native-key="report-4-4467"
                                >
                                  {ui.text("report-4-4468", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4469", "r num")}
                                  data-native-key="report-4-4469"
                                >
                                  {ui.text("report-4-4470", "1")}
                                </td>
                                <td
                                  className={ui.className("report-4-4471", "r num")}
                                  data-native-key="report-4-4471"
                                >
                                  {ui.text("report-4-4472", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4473", "r num")}
                                  data-native-key="report-4-4473"
                                >
                                  {ui.text("report-4-4474", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4475", "r num")}
                                  data-native-key="report-4-4475"
                                >
                                  {ui.text("report-4-4476", "17")}
                                </td>
                                <td
                                  className={ui.className("report-4-4477", "r num")}
                                  data-native-key="report-4-4477"
                                >
                                  {ui.text("report-4-4478", "89.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4479", "r num")}
                                  data-native-key="report-4-4479"
                                >
                                  {ui.text("report-4-4480", "163.1 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4481", "r num")}
                                  data-native-key="report-4-4481"
                                >
                                  {ui.text("report-4-4482", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4483", "r num")}
                                  data-native-key="report-4-4483"
                                >
                                  {ui.text("report-4-4484", "68.1%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4485", "r num")}
                                  data-native-key="report-4-4485"
                                >
                                  {ui.text("report-4-4486", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4487", "r num")}
                                  data-native-key="report-4-4487"
                                >
                                  {ui.text("report-4-4488", "22")}
                                </td>
                                <td
                                  className={ui.className("report-4-4489", "r num")}
                                  data-native-key="report-4-4489"
                                >
                                  {ui.text("report-4-4490", "77")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-4-4491") && (
                              <tr
                                data-native-key="report-4-4491"
                                onClick={(event) => ui.activate("report-4-4491", event)}
                              >
                                <td
                                  className={ui.className("report-4-4492", "stk")}
                                  data-native-key="report-4-4492"
                                >
                                  {ui.text("report-4-4493", "Amit Patil")}
                                </td>
                                <td
                                  className={ui.className("report-4-4494", "stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-4-4494"
                                >
                                  {ui.text("report-4-4495", "Dhiraj")}
                                </td>
                                <td data-native-key="report-4-4496">
                                  {ui.text("report-4-4497", "Head office · LB Nagar")}
                                </td>
                                <td data-native-key="report-4-4498">
                                  {ui.text("report-4-4499", "Dec-2026")}
                                </td>
                                <td
                                  className={ui.className("report-4-4500", "r num")}
                                  data-native-key="report-4-4500"
                                >
                                  {ui.text("report-4-4501", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4502", "r num")}
                                  data-native-key="report-4-4502"
                                >
                                  {ui.text("report-4-4503", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4504", "r num")}
                                  data-native-key="report-4-4504"
                                >
                                  {ui.text("report-4-4505", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4506", "r num")}
                                  data-native-key="report-4-4506"
                                >
                                  {ui.text("report-4-4507", "0")}
                                </td>
                                <td
                                  className={ui.className("report-4-4508", "r num")}
                                  data-native-key="report-4-4508"
                                >
                                  {ui.text("report-4-4509", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-4510", "r num")}
                                  data-native-key="report-4-4510"
                                >
                                  {ui.text("report-4-4511", "80.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4512", "r num")}
                                  data-native-key="report-4-4512"
                                >
                                  {ui.text("report-4-4513", "24.8 km")}
                                </td>
                                <td
                                  className={ui.className("report-4-4514", "r num")}
                                  data-native-key="report-4-4514"
                                >
                                  {ui.text("report-4-4515", "2")}
                                </td>
                                <td
                                  className={ui.className("report-4-4516", "r num")}
                                  data-native-key="report-4-4516"
                                >
                                  {ui.text("report-4-4517", "82.2%")}
                                </td>
                                <td
                                  className={ui.className("report-4-4518", "r num")}
                                  data-native-key="report-4-4518"
                                >
                                  {ui.text("report-4-4519", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-4520", "r num")}
                                  data-native-key="report-4-4520"
                                >
                                  {ui.text("report-4-4521", "3")}
                                </td>
                                <td
                                  className={ui.className("report-4-4522", "r num")}
                                  data-native-key="report-4-4522"
                                >
                                  {ui.text("report-4-4523", "75")}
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
                  className={ui.className("report-4-4524", "rv-card")}
                  style={{ "--a": "#C9A14A" }}
                  data-native-key="report-4-4524"
                >
                  <h4 data-native-key="report-4-4525" onClick={(event) => ui.fold("report-4-4525", event)}>
                    {ui.text("report-4-4526", "Notes")}
                  </h4>
                  <ul className={ui.className("report-4-4527", "rv-note")} data-native-key="report-4-4527">
                    <li data-native-key="report-4-4528">
                      {ui.text(
                        "report-4-4529",
                        "Grid score follows the locked performance model (volume, conversion, discipline and field work). Sample values.",
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {ui.text("report-4-4531", "\n")}
        <div
          className={ui.className("report-4-4532", "rc-tip")}
          hidden={true}
          data-native-key="report-4-4532"
        ></div>
      </section>
    </div>
  );
}
