// Native JSX migrated from the supplied Grid design. No HTML parser or runtime scripts.
export default function Report9Screen({ ui }) {
  return (
    <div className="native-document native-outer" data-native-screen="report-9">
      <section
        className={ui.className("report-9-1", "mockup-section active")}
        id={"reports"}
        data-native-key="report-9-1"
      >
        <div className={ui.className("report-9-2", "app-shell")} data-native-key="report-9-2">
          <aside className={ui.className("report-9-3", "app-side")} data-native-key="report-9-3">
            {ui.text("report-9-4", "\n  ")}
            <a
              className={ui.className("report-9-5", "brand")}
              href={"#overview"}
              title={"Back to the overview"}
              data-native-key="report-9-5"
              onClick={(event) => ui.activate("report-9-5", event)}
            >
              <span
                className={ui.className("report-9-6", "brand-logo")}
                role={"img"}
                aria-label={"Clear Energy"}
                data-native-key="report-9-6"
                onClick={(event) => ui.activate("report-9-6", event)}
              ></span>
            </a>
            {ui.text("report-9-7", "\n  ")}
            <nav className={ui.className("report-9-8", "app-nav")} data-native-key="report-9-8">
              {ui.text("report-9-9", "\n    ")}
              <div className={ui.className("report-9-10", "nav-group")} data-native-key="report-9-10">
                <a
                  className={ui.className("report-9-11", "nav-item")}
                  href={"#today"}
                  data-v4tab={"today"}
                  title={"Opens web tab 21 · Today"}
                  data-native-key="report-9-11"
                  onClick={(event) => ui.activate("report-9-11", event)}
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
                    data-native-key="report-9-12"
                  >
                    <circle cx={"12"} cy={"12"} r={"10"} data-native-key="report-9-13"></circle>
                    <path d={"M12 6v6l4 2"} data-native-key="report-9-14"></path>
                  </svg>
                  {ui.text("report-9-15", "Today ")}
                  <span
                    className={ui.className("report-9-16", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-16"
                  >
                    {ui.text("report-9-17", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-18", "nav-item")}
                  href={"#dashboard"}
                  data-v4tab={"dashboard"}
                  title={"Opens web tab 22 · Dashboard"}
                  data-native-key="report-9-18"
                  onClick={(event) => ui.activate("report-9-18", event)}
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
                    data-native-key="report-9-19"
                  >
                    <rect x={"3"} y={"3"} width={"7"} height={"7"} data-native-key="report-9-20"></rect>
                    <rect x={"14"} y={"3"} width={"7"} height={"7"} data-native-key="report-9-21"></rect>
                    <rect x={"3"} y={"14"} width={"7"} height={"7"} data-native-key="report-9-22"></rect>
                    <rect x={"14"} y={"14"} width={"7"} height={"7"} data-native-key="report-9-23"></rect>
                  </svg>
                  {ui.text("report-9-24", "Dashboard ")}
                  <span
                    className={ui.className("report-9-25", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-25"
                  >
                    {ui.text("report-9-26", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-27", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters"}
                  title={"Opens web tab 15 · Task filters"}
                  data-native-key="report-9-27"
                  onClick={(event) => ui.activate("report-9-27", event)}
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
                    data-native-key="report-9-28"
                  >
                    <rect
                      x={"3"}
                      y={"3"}
                      width={"18"}
                      height={"18"}
                      rx={"2"}
                      data-native-key="report-9-29"
                    ></rect>
                    <path d={"M9 11l2 2 4-4"} data-native-key="report-9-30"></path>
                  </svg>
                  {ui.text("report-9-31", "Tasks")}
                  <span
                    className={ui.className("report-9-32", "cnt")}
                    data-v6cnt={"task-filters"}
                    data-native-key="report-9-32"
                    onClick={(event) => ui.activate("report-9-32", event)}
                  >
                    {ui.text("report-9-33", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-34", "nav-item")}
                  href={"#leads"}
                  data-v4tab={"leads"}
                  title={"Opens web tab 1 · Leads grid"}
                  data-native-key="report-9-34"
                  onClick={(event) => ui.activate("report-9-34", event)}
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
                    data-native-key="report-9-35"
                  >
                    <path d={"M3 3v18h18M7 14l4-4 4 4 5-5"} data-native-key="report-9-36"></path>
                  </svg>
                  {ui.text("report-9-37", "Leads")}
                  <span
                    className={ui.className("report-9-38", "cnt")}
                    data-v6cnt={"leads"}
                    data-native-key="report-9-38"
                    onClick={(event) => ui.activate("report-9-38", event)}
                  >
                    {ui.text("report-9-39", "26")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-40", "nav-item")}
                  href={"#vendors"}
                  data-v4tab={"vendors"}
                  title={"Opens web tab 4 · Vendors"}
                  data-native-key="report-9-40"
                  onClick={(event) => ui.activate("report-9-40", event)}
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
                    data-native-key="report-9-41"
                  >
                    <path d={"M3 7h11v8H3zM14 10h4l3 3v2h-7z"} data-native-key="report-9-42"></path>
                    <circle cx={"7"} cy={"17"} r={"2"} data-native-key="report-9-43"></circle>
                    <circle cx={"17"} cy={"17"} r={"2"} data-native-key="report-9-44"></circle>
                  </svg>
                  {ui.text("report-9-45", "Vendors")}
                  <span
                    className={ui.className("report-9-46", "cnt")}
                    data-v6cnt={"vendors"}
                    data-native-key="report-9-46"
                    onClick={(event) => ui.activate("report-9-46", event)}
                  >
                    {ui.text("report-9-47", "11")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-48", "nav-item")}
                  href={"#inventory"}
                  data-v4tab={"inventory"}
                  title={"Opens web tab 24 · Inventory"}
                  data-native-key="report-9-48"
                  onClick={(event) => ui.activate("report-9-48", event)}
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
                    data-native-key="report-9-49"
                  >
                    <path d={"M21 8l-9-5-9 5v8l9 5 9-5z"} data-native-key="report-9-50"></path>
                    <path d={"M3 8l9 5 9-5M12 13v8"} data-native-key="report-9-51"></path>
                  </svg>
                  {ui.text("report-9-52", "Inventory ")}
                  <span
                    className={ui.className("report-9-53", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-53"
                  >
                    {ui.text("report-9-54", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-55", "nav-item")}
                  href={"#people"}
                  data-v4tab={"people"}
                  title={"Opens web tab 23 · People"}
                  data-native-key="report-9-55"
                  onClick={(event) => ui.activate("report-9-55", event)}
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
                    data-native-key="report-9-56"
                  >
                    <circle cx={"9"} cy={"7"} r={"4"} data-native-key="report-9-57"></circle>
                    <path d={"M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"} data-native-key="report-9-58"></path>
                  </svg>
                  {ui.text("report-9-59", "People ")}
                  <span
                    className={ui.className("report-9-60", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-60"
                  >
                    {ui.text("report-9-61", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-62", "nav-item")}
                  href={"#leave-appeals"}
                  data-v4tab={"leave-appeals"}
                  title={"Opens web tab 18 · Leave appeals"}
                  data-native-key="report-9-62"
                  onClick={(event) => ui.activate("report-9-62", event)}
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
                    data-native-key="report-9-63"
                  >
                    <rect
                      x={"3"}
                      y={"5"}
                      width={"18"}
                      height={"16"}
                      rx={"2"}
                      data-native-key="report-9-64"
                    ></rect>
                    <path d={"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"} data-native-key="report-9-65"></path>
                  </svg>
                  {ui.text("report-9-66", "Leave ")}
                  <span
                    className={ui.className("report-9-67", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-67"
                  >
                    {ui.text("report-9-68", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-69", "nav-item")}
                  href={"#field-activity"}
                  data-v4tab={"field-activity"}
                  title={"Opens tab 13 · Field Activity"}
                  data-native-key="report-9-69"
                  onClick={(event) => ui.activate("report-9-69", event)}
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
                    data-native-key="report-9-70"
                  >
                    <circle cx={"12"} cy={"10"} r={"3"} data-native-key="report-9-71"></circle>
                    <path
                      d={"M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"}
                      data-native-key="report-9-72"
                    ></path>
                  </svg>
                  {ui.text("report-9-73", "Field Activity")}
                </a>
                <a
                  className={ui.className("report-9-74", "nav-item")}
                  href={"#announcements"}
                  data-v4tab={"announcements"}
                  title={"Opens web tab 19 · Announcements"}
                  data-native-key="report-9-74"
                  onClick={(event) => ui.activate("report-9-74", event)}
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
                    data-native-key="report-9-75"
                  >
                    <path
                      d={
                        "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"
                      }
                      data-native-key="report-9-76"
                    ></path>
                  </svg>
                  {ui.text("report-9-77", "Announcements ")}
                  <span
                    className={ui.className("report-9-78", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-78"
                  >
                    {ui.text("report-9-79", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-80", "nav-item active")}
                  href={"#reports"}
                  data-v4tab={"reports"}
                  title={"Opens web tab 10 · Reports & analytics"}
                  data-native-key="report-9-80"
                  onClick={(event) => ui.activate("report-9-80", event)}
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
                    data-native-key="report-9-81"
                  >
                    <path d={"M3 3v18h18"} data-native-key="report-9-82"></path>
                    <rect x={"7"} y={"13"} width={"3"} height={"5"} data-native-key="report-9-83"></rect>
                    <rect x={"12"} y={"9"} width={"3"} height={"9"} data-native-key="report-9-84"></rect>
                    <rect x={"17"} y={"6"} width={"3"} height={"12"} data-native-key="report-9-85"></rect>
                  </svg>
                  {ui.text("report-9-86", "Reports")}
                </a>
              </div>
              {ui.text("report-9-87", "\n    ")}
              <div className={ui.className("report-9-88", "nav-group")} data-native-key="report-9-88">
                <h6 data-native-key="report-9-89">{ui.text("report-9-90", "Admin")}</h6>
                <a
                  className={ui.className("report-9-91", "nav-item")}
                  href={"#priority"}
                  data-v4tab={"priority"}
                  title={"Opens web tab 9 · Priority parameters"}
                  data-native-key="report-9-91"
                  onClick={(event) => ui.activate("report-9-91", event)}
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
                    data-native-key="report-9-92"
                  >
                    <path
                      d={"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"}
                      data-native-key="report-9-93"
                    ></path>
                  </svg>
                  {ui.text("report-9-94", "Priority parameters")}
                </a>
                <a
                  className={ui.className("report-9-95", "nav-item")}
                  href={"#masters"}
                  data-v4tab={"masters"}
                  title={"Opens web tab 11 · Masters"}
                  data-native-key="report-9-95"
                  onClick={(event) => ui.activate("report-9-95", event)}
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
                    data-native-key="report-9-96"
                  >
                    <ellipse cx={"12"} cy={"5"} rx={"8"} ry={"3"} data-native-key="report-9-97"></ellipse>
                    <path
                      d={"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"}
                      data-native-key="report-9-98"
                    ></path>
                  </svg>
                  {ui.text("report-9-99", "Masters")}
                  <span
                    className={ui.className("report-9-100", "cnt v10cnt")}
                    title={"2 new items waiting for approval"}
                    data-native-key="report-9-100"
                  >
                    {ui.text("report-9-101", "2")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-102", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:roles"}
                  title={"Opens web tab 20 · Settings › Roles & permissions"}
                  data-native-key="report-9-102"
                  onClick={(event) => ui.activate("report-9-102", event)}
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
                    data-native-key="report-9-103"
                  >
                    <path
                      d={"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}
                      data-native-key="report-9-104"
                    ></path>
                    <path d={"M9 12l2 2 4-4"} data-native-key="report-9-105"></path>
                  </svg>
                  {ui.text("report-9-106", "Users & permissions")}
                </a>
                <a
                  className={ui.className("report-9-107", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:offices"}
                  title={"Opens web tab 20 · Settings › Offices"}
                  data-native-key="report-9-107"
                  onClick={(event) => ui.activate("report-9-107", event)}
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
                    data-native-key="report-9-108"
                  >
                    <path
                      d={"M4 21V5l8-3v19M12 8h8v13M2 21h20M8 9h.01M8 13h.01M8 17h.01M16 12h.01M16 16h.01"}
                      data-native-key="report-9-109"
                    ></path>
                  </svg>
                  {ui.text("report-9-110", "Offices")}
                </a>
                <a
                  className={ui.className("report-9-111", "nav-item")}
                  href={"#system-activity"}
                  data-v4tab={"system-activity"}
                  title={"Opens web tab 14 · System Activity"}
                  data-native-key="report-9-111"
                  onClick={(event) => ui.activate("report-9-111", event)}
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
                    data-native-key="report-9-112"
                  >
                    <path d={"M3 12h4l3-8 4 16 3-8h4"} data-native-key="report-9-113"></path>
                  </svg>
                  {ui.text("report-9-114", "System activity ")}
                  <span
                    className={ui.className("report-9-115", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-115"
                  >
                    {ui.text("report-9-116", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-117", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:timings"}
                  title={"Opens web tab 20 · Settings › Reporting timings"}
                  data-native-key="report-9-117"
                  onClick={(event) => ui.activate("report-9-117", event)}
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
                    data-native-key="report-9-118"
                  >
                    <circle cx={"12"} cy={"13"} r={"8"} data-native-key="report-9-119"></circle>
                    <path d={"M12 9v4l2 2M10 2h4"} data-native-key="report-9-120"></path>
                  </svg>
                  {ui.text("report-9-121", "Reporting timings ")}
                  <span
                    className={ui.className("report-9-122", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-122"
                  >
                    {ui.text("report-9-123", "new")}
                  </span>
                </a>
                <a
                  className={ui.className("report-9-124", "nav-item")}
                  href={"#reporting-timings"}
                  data-v4tab={"reporting-timings:general"}
                  title={"Opens web tab 20 · Settings › General"}
                  data-native-key="report-9-124"
                  onClick={(event) => ui.activate("report-9-124", event)}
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
                    data-native-key="report-9-125"
                  >
                    <circle cx={"12"} cy={"12"} r={"3"} data-native-key="report-9-126"></circle>
                    <path
                      d={
                        "M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"
                      }
                      data-native-key="report-9-127"
                    ></path>
                  </svg>
                  {ui.text("report-9-128", "Settings")}
                </a>
                <a
                  className={ui.className("report-9-129", "nav-item")}
                  href={"#task-filters"}
                  data-v4tab={"task-filters:trash"}
                  title={"Opens web tab 15 · Admin › Trash"}
                  data-native-key="report-9-129"
                  onClick={(event) => ui.activate("report-9-129", event)}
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
                    data-native-key="report-9-130"
                  >
                    <path
                      d={"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"}
                      data-native-key="report-9-131"
                    ></path>
                  </svg>
                  {ui.text("report-9-132", "Trash ")}
                  <span
                    className={ui.className("report-9-133", "badge new")}
                    style={{ marginLeft: "6px" }}
                    data-native-key="report-9-133"
                  >
                    {ui.text("report-9-134", "new")}
                  </span>
                </a>
              </div>
              {ui.text("report-9-135", "\n  ")}
            </nav>
            {ui.text("report-9-136", "\n  ")}
            <div
              className={ui.className("report-9-137", "side-foot v5me")}
              role={"button"}
              tabIndex={"0"}
              aria-haspopup={"menu"}
              title={"Account · profile, help, sign out"}
              data-native-key="report-9-137"
              onClick={(event) => ui.account(event)}
            >
              <div className={ui.className("report-9-138", "avatar")} data-native-key="report-9-138">
                {ui.identity("initials")}
              </div>
              <div data-native-key="report-9-140">
                <div className={ui.className("report-9-141", "ws-name")} data-native-key="report-9-141">
                  {ui.identity("name")}
                </div>
                <div className={ui.className("report-9-143", "ws-meta")} data-native-key="report-9-143">
                  {ui.identity("meta")}
                </div>
              </div>
            </div>
            {ui.text("report-9-145", "\n")}
          </aside>
          <div className={ui.className("report-9-146", "app-main")} data-native-key="report-9-146">
            <div className={ui.className("report-9-147", "topbar")} data-native-key="report-9-147">
              <div data-native-key="report-9-148">
                <div className={ui.className("report-9-149", "crumb")} data-native-key="report-9-149">
                  <a
                    href={"#"}
                    className={ui.className("report-9-150", "rv-crumb")}
                    data-native-key="report-9-150"
                    onClick={(event) => ui.activate("report-9-150", event)}
                  >
                    {ui.text("report-9-151", "Reports")}
                  </a>
                  {ui.text("report-9-152", " › ")}
                  <b data-native-key="report-9-153">
                    {ui.text("report-9-154", "Report 09 · Vendor price comparison")}
                  </b>
                </div>
                <h1 data-native-key="report-9-155">{ui.heading("report-9-156", "Reports & analytics")}</h1>
              </div>
              <span
                className={ui.className("report-9-157", "badge cr")}
                style={{ marginLeft: "12px" }}
                data-native-key="report-9-157"
              >
                {ui.text("report-9-158", "Sample data")}
              </span>
              <div
                className={ui.className("report-9-159", "cmdk")}
                role={"button"}
                tabIndex={"0"}
                title={"Search · ⌘K"}
                data-native-key="report-9-159"
                onClick={(event) => ui.activate("report-9-159", event)}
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
                  data-native-key="report-9-160"
                >
                  <circle cx={"11"} cy={"11"} r={"7"} data-native-key="report-9-161"></circle>
                  <path d={"M20 20l-3.5-3.5"} data-native-key="report-9-162"></path>
                </svg>
                {ui.text("report-9-163", " Search leads, tasks, vendors… ")}
                <kbd data-native-key="report-9-164">{ui.text("report-9-165", "⌘K")}</kbd>
              </div>
            </div>
            {ui.text("report-9-166", "\n")}
            <div className={ui.className("report-9-167", "content rpt")} data-native-key="report-9-167">
              {ui.text("report-9-168", "\n  ")}
              <div
                className={ui.className("report-9-169", "card v7lib")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-169"
                onClick={(event) => ui.activate("report-9-169", event)}
              >
                <div className={ui.className("report-9-170", "v7libh")} data-native-key="report-9-170">
                  <div data-native-key="report-9-171">
                    <h3 data-native-key="report-9-172" onClick={(event) => ui.fold("report-9-172", event)}>
                      {ui.text("report-9-173", "Report library ")}
                      <small data-native-key="report-9-174">
                        <span
                          className={ui.className("report-9-175", "v12rn")}
                          data-native-key="report-9-175"
                        >
                          {ui.text("report-9-176", "16")}
                        </span>
                        {ui.text(
                          "report-9-177",
                          " reports · open one, pick the period, download Excel or PDF",
                        )}
                      </small>
                    </h3>
                    <div
                      className={ui.className("report-9-178", "muted")}
                      style={{ fontSize: "12px" }}
                      data-native-key="report-9-178"
                    >
                      {ui.text(
                        "report-9-179",
                        "Open a report to pick the period and filters, see its figures, charts and every row — then download Excel or PDF of exactly that.",
                      )}
                    </div>
                  </div>
                  <input
                    type={"search"}
                    className={ui.className("report-9-180", "v7libq")}
                    placeholder={"Find a report…"}
                    data-native-key="report-9-180"
                    value={ui.value("report-9-180", "")}
                    onChange={(event) => ui.change("report-9-180", event.target.value, event)}
                  />
                </div>
                <div className={ui.className("report-9-181", "v7libg")} data-native-key="report-9-181">
                  <div
                    className={ui.className("report-9-182", "v7libi")}
                    data-q={
                      "lead pipeline every industrial, retail business and saas/teaas lead by stage, owner, fuel and state — with lpg volume and customer saving at each month’s price basis."
                    }
                    data-native-key="report-9-182"
                    onClick={(event) => ui.activate("report-9-182", event)}
                  >
                    <div className={ui.className("report-9-183", "n")} data-native-key="report-9-183">
                      {ui.text("report-9-184", "01")}
                    </div>
                    <div className={ui.className("report-9-185", "b")} data-native-key="report-9-185">
                      <b data-native-key="report-9-186">{ui.text("report-9-187", "Lead pipeline")}</b>
                      <small data-native-key="report-9-188">
                        {ui.text(
                          "report-9-189",
                          "Every Industrial, Retail Business and SAAS/TEaaS lead by stage, owner, fuel and state — with LPG volume and customer saving at each month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-190", "rv-open")}
                        data-native-key="report-9-190"
                      >
                        {ui.text("report-9-191", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-192", "v7libi")}
                    data-q={
                      "lead follow-ups every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel."
                    }
                    data-native-key="report-9-192"
                    onClick={(event) => ui.activate("report-9-192", event)}
                  >
                    <div className={ui.className("report-9-193", "n")} data-native-key="report-9-193">
                      {ui.text("report-9-194", "02")}
                    </div>
                    <div className={ui.className("report-9-195", "b")} data-native-key="report-9-195">
                      <b data-native-key="report-9-196">{ui.text("report-9-197", "Lead follow-ups")}</b>
                      <small data-native-key="report-9-198">
                        {ui.text(
                          "report-9-199",
                          "Every follow-up the cadence asked for: done on time, done late, overdue now or coming up — by owner, month and channel.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-200", "rv-open")}
                        data-native-key="report-9-200"
                      >
                        {ui.text("report-9-201", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-202", "v7libi")}
                    data-q={
                      "tasks open and finished tasks by status, priority and assignee — overdue work first. tasks shared by two or more people are listed once."
                    }
                    data-native-key="report-9-202"
                    onClick={(event) => ui.activate("report-9-202", event)}
                  >
                    <div className={ui.className("report-9-203", "n")} data-native-key="report-9-203">
                      {ui.text("report-9-204", "03")}
                    </div>
                    <div className={ui.className("report-9-205", "b")} data-native-key="report-9-205">
                      <b data-native-key="report-9-206">{ui.text("report-9-207", "Tasks")}</b>
                      <small data-native-key="report-9-208">
                        {ui.text(
                          "report-9-209",
                          "Open and finished tasks by status, priority and assignee — overdue work first. Tasks shared by two or more people are listed once.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-210", "rv-open")}
                        data-native-key="report-9-210"
                      >
                        {ui.text("report-9-211", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-212", "v7libi")}
                    data-q={
                      "team performance one row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and grid score."
                    }
                    data-native-key="report-9-212"
                    onClick={(event) => ui.activate("report-9-212", event)}
                  >
                    <div className={ui.className("report-9-213", "n")} data-native-key="report-9-213">
                      {ui.text("report-9-214", "04")}
                    </div>
                    <div className={ui.className("report-9-215", "b")} data-native-key="report-9-215">
                      <b data-native-key="report-9-216">{ui.text("report-9-217", "Team performance")}</b>
                      <small data-native-key="report-9-218">
                        {ui.text(
                          "report-9-219",
                          "One row per field member per month: leads, wins, visits, distance, tasks, follow-up discipline, attendance and Grid score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-220", "rv-open")}
                        data-native-key="report-9-220"
                      >
                        {ui.text("report-9-221", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-222", "v7libi")}
                    data-q={
                      "field day report each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance."
                    }
                    data-native-key="report-9-222"
                    onClick={(event) => ui.activate("report-9-222", event)}
                  >
                    <div className={ui.className("report-9-223", "n")} data-native-key="report-9-223">
                      {ui.text("report-9-224", "05")}
                    </div>
                    <div className={ui.className("report-9-225", "b")} data-native-key="report-9-225">
                      <b data-native-key="report-9-226">{ui.text("report-9-227", "Field day report")}</b>
                      <small data-native-key="report-9-228">
                        {ui.text(
                          "report-9-229",
                          "Each field member’s day: office check-in, travel, customer visits and unplanned stops, with time on site and distance.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-230", "rv-open")}
                        data-native-key="report-9-230"
                      >
                        {ui.text("report-9-231", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-232", "v7libi")}
                    data-q={
                      "site check-ins every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it."
                    }
                    data-native-key="report-9-232"
                    onClick={(event) => ui.activate("report-9-232", event)}
                  >
                    <div className={ui.className("report-9-233", "n")} data-native-key="report-9-233">
                      {ui.text("report-9-234", "06")}
                    </div>
                    <div className={ui.className("report-9-235", "b")} data-native-key="report-9-235">
                      <b data-native-key="report-9-236">{ui.text("report-9-237", "Site check-ins")}</b>
                      <small data-native-key="report-9-238">
                        {ui.text(
                          "report-9-239",
                          "Every check-in and check-out at a customer site: who, where, how long, how far from the site pin, and what came of it.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-240", "rv-open")}
                        data-native-key="report-9-240"
                      >
                        {ui.text("report-9-241", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-242", "v7libi")}
                    data-q={
                      "attendance daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday."
                    }
                    data-native-key="report-9-242"
                    onClick={(event) => ui.activate("report-9-242", event)}
                  >
                    <div className={ui.className("report-9-243", "n")} data-native-key="report-9-243">
                      {ui.text("report-9-244", "07")}
                    </div>
                    <div className={ui.className("report-9-245", "b")} data-native-key="report-9-245">
                      <b data-native-key="report-9-246">{ui.text("report-9-247", "Attendance")}</b>
                      <small data-native-key="report-9-248">
                        {ui.text(
                          "report-9-249",
                          "Daily status for every member — present, late, absent (marked by a manager when nobody checked in), leave, comp-off, week-off and holiday.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-250", "rv-open")}
                        data-native-key="report-9-250"
                      >
                        {ui.text("report-9-251", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-252", "v7libi")}
                    data-q={
                      "leave & comp-off leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances."
                    }
                    data-native-key="report-9-252"
                    onClick={(event) => ui.activate("report-9-252", event)}
                  >
                    <div className={ui.className("report-9-253", "n")} data-native-key="report-9-253">
                      {ui.text("report-9-254", "08")}
                    </div>
                    <div className={ui.className("report-9-255", "b")} data-native-key="report-9-255">
                      <b data-native-key="report-9-256">{ui.text("report-9-257", "Leave & comp-off")}</b>
                      <small data-native-key="report-9-258">
                        {ui.text(
                          "report-9-259",
                          "Leave requests by type, person and month, the comp-off ledger (earned on a week-off or holiday, approved by the manager, never expires) and balances.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-260", "rv-open")}
                        data-native-key="report-9-260"
                      >
                        {ui.text("report-9-261", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-262", "v7libi")}
                    data-q={
                      "vendor price comparison every item quoted by two or more vendors: l1, l2, l3, the spread above l1 and what picking l1 saves per unit."
                    }
                    data-native-key="report-9-262"
                    onClick={(event) => ui.activate("report-9-262", event)}
                  >
                    <div className={ui.className("report-9-263", "n")} data-native-key="report-9-263">
                      {ui.text("report-9-264", "09")}
                    </div>
                    <div className={ui.className("report-9-265", "b")} data-native-key="report-9-265">
                      <b data-native-key="report-9-266">
                        {ui.text("report-9-267", "Vendor price comparison")}
                      </b>
                      <small data-native-key="report-9-268">
                        {ui.text(
                          "report-9-269",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-270", "rv-open")}
                        data-native-key="report-9-270"
                      >
                        {ui.text("report-9-271", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-272", "v7libi")}
                    data-q={
                      "purchase orders every po raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery."
                    }
                    data-native-key="report-9-272"
                    onClick={(event) => ui.activate("report-9-272", event)}
                  >
                    <div className={ui.className("report-9-273", "n")} data-native-key="report-9-273">
                      {ui.text("report-9-274", "10")}
                    </div>
                    <div className={ui.className("report-9-275", "b")} data-native-key="report-9-275">
                      <b data-native-key="report-9-276">{ui.text("report-9-277", "Purchase orders")}</b>
                      <small data-native-key="report-9-278">
                        {ui.text(
                          "report-9-279",
                          "Every PO raised from a vendor quote: value by month, category and vendor, delivery status and on-time delivery.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-280", "rv-open")}
                        data-native-key="report-9-280"
                      >
                        {ui.text("report-9-281", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-282", "v7libi")}
                    data-q={
                      "proposals every proposal from the proposal builder with the price basis it used, so a september proposal shows september’s lpg and fuel prices."
                    }
                    data-native-key="report-9-282"
                    onClick={(event) => ui.activate("report-9-282", event)}
                  >
                    <div className={ui.className("report-9-283", "n")} data-native-key="report-9-283">
                      {ui.text("report-9-284", "11")}
                    </div>
                    <div className={ui.className("report-9-285", "b")} data-native-key="report-9-285">
                      <b data-native-key="report-9-286">{ui.text("report-9-287", "Proposals")}</b>
                      <small data-native-key="report-9-288">
                        {ui.text(
                          "report-9-289",
                          "Every proposal from the Proposal Builder with the price basis it used, so a September proposal shows September’s LPG and fuel prices.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-290", "rv-open")}
                        data-native-key="report-9-290"
                      >
                        {ui.text("report-9-291", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-292", "v7libi")}
                    data-q={
                      "system activity who did what in grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone."
                    }
                    data-native-key="report-9-292"
                    onClick={(event) => ui.activate("report-9-292", event)}
                  >
                    <div className={ui.className("report-9-293", "n")} data-native-key="report-9-293">
                      {ui.text("report-9-294", "12")}
                    </div>
                    <div className={ui.className("report-9-295", "b")} data-native-key="report-9-295">
                      <b data-native-key="report-9-296">{ui.text("report-9-297", "System activity")}</b>
                      <small data-native-key="report-9-298">
                        {ui.text(
                          "report-9-299",
                          "Who did what in Grid: creates, updates, deletes, restores, approvals, check-ins, settings and price-basis changes, from web and phone.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-300", "rv-open")}
                        data-native-key="report-9-300"
                      >
                        {ui.text("report-9-301", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-302", "v7libi")}
                    data-q={
                      "price basis history every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used."
                    }
                    data-native-key="report-9-302"
                    onClick={(event) => ui.activate("report-9-302", event)}
                  >
                    <div className={ui.className("report-9-303", "n")} data-native-key="report-9-303">
                      {ui.text("report-9-304", "13")}
                    </div>
                    <div className={ui.className("report-9-305", "b")} data-native-key="report-9-305">
                      <b data-native-key="report-9-306">{ui.text("report-9-307", "Price basis history")}</b>
                      <small data-native-key="report-9-308">
                        {ui.text(
                          "report-9-309",
                          "Every price-basis record with the dates it applies from and until — kept on the 1st of each month and whenever an admin changes a price — and which record each month’s reports used.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-310", "rv-open")}
                        data-native-key="report-9-310"
                      >
                        {ui.text("report-9-311", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-312", "v7libi")}
                    data-q={
                      "retail business refills cylinder refills to the supplying retail business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis."
                    }
                    data-native-key="report-9-312"
                    onClick={(event) => ui.activate("report-9-312", event)}
                  >
                    <div className={ui.className("report-9-313", "n")} data-native-key="report-9-313">
                      {ui.text("report-9-314", "14")}
                    </div>
                    <div className={ui.className("report-9-315", "b")} data-native-key="report-9-315">
                      <b data-native-key="report-9-316">
                        {ui.text("report-9-317", "Retail Business refills")}
                      </b>
                      <small data-native-key="report-9-318">
                        {ui.text(
                          "report-9-319",
                          "Cylinder refills to the supplying Retail Business customers — kg and revenue per month, customer and cylinder size, priced from the month’s price basis.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-320", "rv-open")}
                        data-native-key="report-9-320"
                      >
                        {ui.text("report-9-321", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-322", "v7libi")}
                    data-q={
                      "retail business leads every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority."
                    }
                    data-native-key="report-9-322"
                    onClick={(event) => ui.activate("report-9-322", event)}
                  >
                    <div className={ui.className("report-9-323", "n")} data-native-key="report-9-323">
                      {ui.text("report-9-324", "15")}
                    </div>
                    <div className={ui.className("report-9-325", "b")} data-native-key="report-9-325">
                      <b data-native-key="report-9-326">{ui.text("report-9-327", "Retail Business leads")}</b>
                      <small data-native-key="report-9-328">
                        {ui.text(
                          "report-9-329",
                          "Every retail lead, one row per cylinder line: existing brand and vendor, what they pay today, our offer, deal value and priority.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-330", "rv-open")}
                        data-native-key="report-9-330"
                      >
                        {ui.text("report-9-331", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-332", "v7libi")}
                    data-q={
                      "saas / teaas pipeline every saas/teaas lead: equipment by industry, heat load, today’s fuel bill, the teaas bill at the quoted tariff, the customer saving and contract value."
                    }
                    data-native-key="report-9-332"
                    onClick={(event) => ui.activate("report-9-332", event)}
                  >
                    <div className={ui.className("report-9-333", "n")} data-native-key="report-9-333">
                      {ui.text("report-9-334", "16")}
                    </div>
                    <div className={ui.className("report-9-335", "b")} data-native-key="report-9-335">
                      <b data-native-key="report-9-336">{ui.text("report-9-337", "SAAS / TEaaS pipeline")}</b>
                      <small data-native-key="report-9-338">
                        {ui.text(
                          "report-9-339",
                          "Every SAAS/TEaaS lead: equipment by industry, heat load, today’s fuel bill, the TEaaS bill at the quoted tariff, the customer saving and contract value.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-340", "rv-open")}
                        data-native-key="report-9-340"
                      >
                        {ui.text("report-9-341", "Open report ›")}
                      </span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-342", "v7libi")}
                    data-adm={"1"}
                    hidden={true}
                    data-q={
                      "retail margin (admin only) admin only — do not share with managers or members. margin per cylinder line after the discount we offer, and the margin that sets each retail score."
                    }
                    data-native-key="report-9-342"
                    onClick={(event) => ui.activate("report-9-342", event)}
                  >
                    <div className={ui.className("report-9-343", "n")} data-native-key="report-9-343">
                      {ui.text("report-9-344", "17")}
                    </div>
                    <div className={ui.className("report-9-345", "b")} data-native-key="report-9-345">
                      <b data-native-key="report-9-346">
                        {ui.text("report-9-347", "Retail margin (Admin only)")}
                      </b>
                      <small data-native-key="report-9-348">
                        {ui.text(
                          "report-9-349",
                          "ADMIN ONLY — do not share with Managers or Members. Margin per cylinder line after the discount we offer, and the margin that sets each retail score.",
                        )}
                      </small>
                      <span
                        className={ui.className("report-9-350", "rv-open")}
                        data-native-key="report-9-350"
                      >
                        {ui.text("report-9-351", "Open report ›")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={ui.className("report-9-352", "rc-filters")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-352"
                onClick={(event) => ui.activate("report-9-352", event)}
              >
                {ui.text("report-9-353", "\n    ")}
                <label data-native-key="report-9-354">
                  {ui.text("report-9-355", "Date range")}
                  <select
                    className={ui.className("report-9-356", "select")}
                    id={"rptRange"}
                    data-native-key="report-9-356"
                    value={ui.value("report-9-356", "6")}
                    onChange={(event) => ui.change("report-9-356", event.target.value, event)}
                  >
                    <option data-native-key="report-9-357">{ui.text("report-9-358", "Today")}</option>
                    <option data-native-key="report-9-359">{ui.text("report-9-360", "Yesterday")}</option>
                    <option data-native-key="report-9-361">{ui.text("report-9-362", "Last week")}</option>
                    <option data-native-key="report-9-363">{ui.text("report-9-364", "Last 3 months")}</option>
                    <option data-native-key="report-9-365">{ui.text("report-9-366", "Last 6 months")}</option>
                    <option data-native-key="report-9-367">
                      {ui.text("report-9-368", "Last 12 months")}
                    </option>
                    <option data-native-key="report-9-369">{ui.text("report-9-370", "Custom dates…")}</option>
                  </select>
                </label>
                <span
                  className={ui.className("report-9-371", "rc-custom")}
                  id={"rptCustom"}
                  hidden={true}
                  data-native-key="report-9-371"
                >
                  <label data-native-key="report-9-372">
                    {ui.text("report-9-373", "From")}
                    <input
                      type={"date"}
                      className={ui.className("report-9-374", "select")}
                      id={"rptFrom"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-9-374"
                      value={ui.value("report-9-374", "2026-11-01")}
                      onChange={(event) => ui.change("report-9-374", event.target.value, event)}
                    />
                  </label>
                  <label data-native-key="report-9-375">
                    {ui.text("report-9-376", "To")}
                    <input
                      type={"date"}
                      className={ui.className("report-9-377", "select")}
                      id={"rptTo"}
                      min={"2026-06-01"}
                      max={"2026-12-03"}
                      data-native-key="report-9-377"
                      value={ui.value("report-9-377", "2026-12-03")}
                      onChange={(event) => ui.change("report-9-377", event.target.value, event)}
                    />
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-9-378", "btn")}
                    id={"rptApply"}
                    data-native-key="report-9-378"
                    onClick={(event) => ui.activate("report-9-378", event)}
                  >
                    {ui.text("report-9-379", "Apply")}
                  </button>
                </span>
                {ui.text("report-9-380", "\n    ")}
                <label data-native-key="report-9-381">
                  {ui.text("report-9-382", "State")}
                  <select
                    className={ui.className("report-9-383", "select")}
                    id={"rptState"}
                    data-native-key="report-9-383"
                    value={ui.value("report-9-383", "all")}
                    onChange={(event) => ui.change("report-9-383", event.target.value, event)}
                  >
                    <option data-native-key="report-9-384">{ui.text("report-9-385", "All states")}</option>
                    <option data-native-key="report-9-386">{ui.text("report-9-387", "Telangana")}</option>
                    <option data-native-key="report-9-388">
                      {ui.text("report-9-389", "Andhra Pradesh")}
                    </option>
                    <option data-native-key="report-9-390">{ui.text("report-9-391", "Karnataka")}</option>
                    <option data-native-key="report-9-392">{ui.text("report-9-393", "Odisha")}</option>
                    <option data-native-key="report-9-394">{ui.text("report-9-395", "Maharashtra")}</option>
                  </select>
                </label>
                {ui.text("report-9-396", "\n    ")}
                <label data-native-key="report-9-397">
                  {ui.text("report-9-398", "Sales engineer")}
                  <select
                    className={ui.className("report-9-399", "select")}
                    id={"rptOwner"}
                    style={{ minWidth: "210px" }}
                    data-native-key="report-9-399"
                    value={ui.value("report-9-399", "all")}
                    onChange={(event) => ui.change("report-9-399", event.target.value, event)}
                  >
                    <option data-native-key="report-9-400">{ui.text("report-9-401", "All engineers")}</option>
                    <option data-native-key="report-9-402">
                      {ui.text("report-9-403", "Akshay · Telangana")}
                    </option>
                    <option data-native-key="report-9-404">
                      {ui.text("report-9-405", "Amit Patil · Maharashtra")}
                    </option>
                    <option data-native-key="report-9-406">
                      {ui.text("report-9-407", "Anil · Telangana")}
                    </option>
                    <option data-native-key="report-9-408">
                      {ui.text("report-9-409", "Bijay Nayak · Odisha")}
                    </option>
                    <option data-native-key="report-9-410">
                      {ui.text("report-9-411", "Dhiraj · Telangana")}
                    </option>
                    <option data-native-key="report-9-412">
                      {ui.text("report-9-413", "Naveen Kumar S · Telangana")}
                    </option>
                    <option data-native-key="report-9-414">
                      {ui.text("report-9-415", "Priya · Telangana")}
                    </option>
                    <option data-native-key="report-9-416">
                      {ui.text("report-9-417", "Ravi Kumar · Telangana")}
                    </option>
                    <option data-native-key="report-9-418">
                      {ui.text("report-9-419", "Ravi Teja · Karnataka")}
                    </option>
                    <option data-native-key="report-9-420">
                      {ui.text("report-9-421", "Sneha Verma · Telangana")}
                    </option>
                  </select>
                </label>
                {ui.text("report-9-422", "\n    ")}
                <span
                  className={ui.className("report-9-423", "rc-scope")}
                  id={"rptScope"}
                  data-native-key="report-9-423"
                >
                  {ui.text("report-9-424", "All engineers · Jun 26 – Nov 26 (last 6 full months)")}
                </span>
                <span style={{ flex: "1" }} data-native-key="report-9-425"></span>
                {ui.text("report-9-426", "\n    ")}
                <button
                  type={"button"}
                  className={ui.className("report-9-427", "btn")}
                  data-export={"xlsx"}
                  data-native-key="report-9-427"
                  onClick={(event) => ui.activate("report-9-427", event)}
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
                    data-native-key="report-9-428"
                  >
                    <path d={"M12 3v12M6 11l6 6 6-6M4 21h16"} data-native-key="report-9-429"></path>
                  </svg>
                  {ui.text("report-9-430", " Download Excel")}
                </button>
                <button
                  type={"button"}
                  className={ui.className("report-9-431", "btn")}
                  data-export={"pdf"}
                  data-native-key="report-9-431"
                  onClick={(event) => ui.activate("report-9-431", event)}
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
                    data-native-key="report-9-432"
                  >
                    <path d={"M6 2h8l6 6v14H6z"} data-native-key="report-9-433"></path>
                    <path d={"M14 2v6h6M9 13h6M9 17h6"} data-native-key="report-9-434"></path>
                  </svg>
                  {ui.text("report-9-435", " Download PDF")}
                </button>
                <span className={ui.className("report-9-436", "mk")} data-native-key="report-9-436">
                  {ui.text("report-9-437", "1")}
                </span>
                {ui.text("report-9-438", "\n  ")}
              </div>
              {ui.text("report-9-439", "\n  ")}
              <div
                className={ui.className("report-9-440", "rc-toast")}
                id={"rptToast"}
                hidden={true}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-440"
                onClick={(event) => ui.activate("report-9-440", event)}
              ></div>
              {ui.text("report-9-441", "\n  ")}
              <div
                className={ui.className("report-9-442", "rc-kpis")}
                id={"rkRow"}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-442"
                onClick={(event) => ui.activate("report-9-442", event)}
              >
                <div className={ui.className("report-9-443", "rk")} data-native-key="report-9-443">
                  <div className={ui.className("report-9-444", "l")} data-native-key="report-9-444">
                    {ui.text("report-9-445", "Leads created")}
                  </div>
                  <div className={ui.className("report-9-446", "v")} data-native-key="report-9-446">
                    {ui.text("report-9-447", "53")}
                  </div>
                  <div className={ui.className("report-9-448", "s")} data-native-key="report-9-448">
                    <span className={ui.className("report-9-449", "dl")} data-native-key="report-9-449">
                      {ui.text("report-9-450", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-451", "kpi-sp")}
                    data-native-key="report-9-451"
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
                      data-native-key="report-9-452"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"10.454545454545453"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-453"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-9-454", "rk")} data-native-key="report-9-454">
                  <div className={ui.className("report-9-455", "l")} data-native-key="report-9-455">
                    {ui.text("report-9-456", "Proposals sent")}
                  </div>
                  <div className={ui.className("report-9-457", "v")} data-native-key="report-9-457">
                    {ui.text("report-9-458", "26")}
                  </div>
                  <div className={ui.className("report-9-459", "s")} data-native-key="report-9-459">
                    <span className={ui.className("report-9-460", "dl")} data-native-key="report-9-460">
                      {ui.text("report-9-461", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-462", "kpi-sp")}
                    data-native-key="report-9-462"
                  >
                    <polyline
                      points={"2,25 18,22.5 34,15 50,10 66,7.5 82,5"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-9-463"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-464"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-9-465", "rk")} data-native-key="report-9-465">
                  <div className={ui.className("report-9-466", "l")} data-native-key="report-9-466">
                    {ui.text("report-9-467", "Won")}
                  </div>
                  <div className={ui.className("report-9-468", "v")} data-native-key="report-9-468">
                    {ui.text("report-9-469", "11")}
                  </div>
                  <div className={ui.className("report-9-470", "s")} data-native-key="report-9-470">
                    <span className={ui.className("report-9-471", "dl")} data-native-key="report-9-471">
                      {ui.text("report-9-472", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-473", "kpi-sp")}
                    data-native-key="report-9-473"
                  >
                    <polyline
                      points={"2,25 18,20 34,15 50,5 66,5 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-9-474"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-475"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-9-476", "rk")} data-native-key="report-9-476">
                  <div className={ui.className("report-9-477", "l")} data-native-key="report-9-477">
                    {ui.text("report-9-478", "Win rate")}
                  </div>
                  <div className={ui.className("report-9-479", "v")} data-native-key="report-9-479">
                    {ui.text("report-9-480", "42 %")}
                  </div>
                  <div className={ui.className("report-9-481", "s")} data-native-key="report-9-481">
                    <span className={ui.className("report-9-482", "dl")} data-native-key="report-9-482">
                      {ui.text("report-9-483", "of proposals sent in the range")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-484", "kpi-sp")}
                    data-native-key="report-9-484"
                  >
                    <polyline
                      points={"2,25 18,5 34,5 50,8.333333333333329 66,22.142857142857142 82,25"}
                      fill={"none"}
                      stroke={"#9A958A"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      data-native-key="report-9-485"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"25"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-486"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-9-487", "rk")} data-native-key="report-9-487">
                  <div className={ui.className("report-9-488", "l")} data-native-key="report-9-488">
                    {ui.text("report-9-489", "Saving pipeline / yr")}
                  </div>
                  <div className={ui.className("report-9-490", "v")} data-native-key="report-9-490">
                    {ui.text("report-9-491", "₹63.0 Cr")}
                  </div>
                  <div className={ui.className("report-9-492", "s")} data-native-key="report-9-492">
                    <span className={ui.className("report-9-493", "dl")} data-native-key="report-9-493">
                      {ui.text("report-9-494", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-495", "kpi-sp")}
                    data-native-key="report-9-495"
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
                      data-native-key="report-9-496"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"5"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-497"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-9-498", "rk")} data-native-key="report-9-498">
                  <div className={ui.className("report-9-499", "l")} data-native-key="report-9-499">
                    {ui.text("report-9-500", "Visits")}
                  </div>
                  <div className={ui.className("report-9-501", "v")} data-native-key="report-9-501">
                    {ui.text("report-9-502", "2,846")}
                  </div>
                  <div className={ui.className("report-9-503", "s")} data-native-key="report-9-503">
                    <span className={ui.className("report-9-504", "dl")} data-native-key="report-9-504">
                      {ui.text("report-9-505", "no earlier period")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-506", "kpi-sp")}
                    data-native-key="report-9-506"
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
                      data-native-key="report-9-507"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"6.535353535353536"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-508"
                    ></circle>
                  </svg>
                </div>
                <div className={ui.className("report-9-509", "rk")} data-native-key="report-9-509">
                  <div className={ui.className("report-9-510", "l")} data-native-key="report-9-510">
                    {ui.text("report-9-511", "Days to proposal")}
                  </div>
                  <div className={ui.className("report-9-512", "v")} data-native-key="report-9-512">
                    {ui.text("report-9-513", "46.8 d")}
                  </div>
                  <div className={ui.className("report-9-514", "s")} data-native-key="report-9-514">
                    <span className={ui.className("report-9-515", "dl")} data-native-key="report-9-515">
                      {ui.text("report-9-516", "average, created → proposal sent")}
                    </span>
                  </div>
                  <svg
                    viewBox={"0 0 84 28"}
                    width={"84"}
                    height={"28"}
                    className={ui.className("report-9-517", "kpi-sp")}
                    data-native-key="report-9-517"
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
                      data-native-key="report-9-518"
                    ></polyline>
                    <circle
                      cx={"82"}
                      cy={"12.406355594284813"}
                      r={"3.5"}
                      fill={"#1B5E3F"}
                      stroke={"#fff"}
                      strokeWidth={"2"}
                      data-native-key="report-9-519"
                    ></circle>
                  </svg>
                </div>
              </div>
              {ui.text("report-9-520", "\n\n  ")}
              <div
                className={ui.className("report-9-521", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-521"
                onClick={(event) => ui.activate("report-9-521", event)}
              >
                <h3
                  className={ui.className("report-9-522", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-9-522"
                  onClick={(event) => ui.fold("report-9-522", event)}
                >
                  {ui.text("report-9-523", "Sales pipeline")}
                  <button
                    type={"button"}
                    className={ui.className("report-9-524", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-9-524"
                    onClick={(event) => ui.activate("report-9-524", event)}
                  ></button>
                </h3>
                <span data-native-key="report-9-525">
                  {ui.text("report-9-526", "From new lead to won — the Leads module")}
                </span>
              </div>
              {ui.text("report-9-527", "\n  ")}
              <div
                className={ui.className("report-9-528", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-528"
                onClick={(event) => ui.activate("report-9-528", event)}
              >
                {ui.text("report-9-529", "\n    ")}
                <div
                  className={ui.className("report-9-530", "rc-card v11box")}
                  data-chart={"trend"}
                  style={{}}
                  data-native-key="report-9-530"
                  onClick={(event) => ui.activate("report-9-530", event)}
                >
                  {ui.text("report-9-531", "\n  ")}
                  <div
                    className={ui.className("report-9-532", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-532"
                    onClick={(event) => ui.fold("report-9-532", event)}
                  >
                    <div data-native-key="report-9-533">
                      <h4 data-native-key="report-9-534" onClick={(event) => ui.fold("report-9-534", event)}>
                        {ui.text("report-9-535", "Leads created and won, by month")}
                        <span className={ui.className("report-9-536", "mk")} data-native-key="report-9-536">
                          {ui.text("report-9-537", "2")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-538", "sub")} data-native-key="report-9-538">
                        {ui.text(
                          "report-9-539",
                          "Won leads are the accent; leads created is the context line",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-540", "\n    ")}
                    <div className={ui.className("report-9-541", "rc-tools")} data-native-key="report-9-541">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-542", "on")}
                        data-native-key="report-9-542"
                        onClick={(event) => ui.activate("report-9-542", event)}
                      >
                        {ui.text("report-9-543", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-544"
                        onClick={(event) => ui.activate("report-9-544", event)}
                      >
                        {ui.text("report-9-545", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-546"
                        onClick={(event) => ui.activate("report-9-546", event)}
                      >
                        {ui.text("report-9-547", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-548", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-548"
                      onClick={(event) => ui.activate("report-9-548", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-549", "\n  ")}
                  <div className={ui.className("report-9-550", "rc-plot")} data-native-key="report-9-550">
                    <div className={ui.className("report-9-551", "rc-legend")} data-native-key="report-9-551">
                      <span data-native-key="report-9-552">
                        <i
                          style={{ background: "#9A958A", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-9-553"
                        ></i>
                        {ui.text("report-9-554", "Leads created")}
                      </span>
                      <span data-native-key="report-9-555">
                        <i
                          style={{ background: "#1B5E3F", height: "2px", width: "14px", borderRadius: "1px" }}
                          data-native-key="report-9-556"
                        ></i>
                        {ui.text("report-9-557", "Won")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-558"
                      onClick={(event) => ui.activate("report-9-558", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-559"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-560"
                      >
                        {ui.text("report-9-561", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-562"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-563"
                      >
                        {ui.text("report-9-564", "5")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-565"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-566"
                      >
                        {ui.text("report-9-567", "10")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-568"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-569"
                      >
                        {ui.text("report-9-570", "15")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-571"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-572"
                      >
                        {ui.text("report-9-573", "20")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-574"
                      >
                        {ui.text("report-9-575", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-576"
                      >
                        {ui.text("report-9-577", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-578"
                      >
                        {ui.text("report-9-579", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-580"
                      >
                        {ui.text("report-9-581", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-582"
                      >
                        {ui.text("report-9-583", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-584"
                      >
                        {ui.text("report-9-585", "Nov 26")}
                      </text>
                      <polyline
                        points={"38,169.2 130.8,111 223.6,111 316.4,111 409.2,101.3 502,130.39999999999998"}
                        fill={"none"}
                        stroke={"#9A958A"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-9-586"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"130.39999999999998"}
                        r={"4"}
                        fill={"#9A958A"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-9-587"
                      ></circle>
                      <text
                        x={"511"}
                        y={"134.39999999999998"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-9-588"
                      >
                        {ui.text("report-9-589", "8")}
                      </text>
                      <polyline
                        points={"38,208 130.8,198.3 223.6,188.6 316.4,169.2 409.2,169.2 502,208"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-9-590"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"208"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-9-591"
                      ></circle>
                      <text
                        x={"511"}
                        y={"212"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-9-592"
                      >
                        {ui.text("report-9-593", "0")}
                      </text>
                      <line
                        className={ui.className("report-9-594", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-9-594"
                      ></line>
                      <g className={ui.className("report-9-595", "xd")} data-native-key="report-9-595"></g>
                      <rect
                        className={ui.className("report-9-596", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-9-596"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-597", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-597"
                  >
                    <table data-native-key="report-9-598">
                      <thead data-native-key="report-9-599">
                        <tr
                          data-native-key="report-9-600"
                          onClick={(event) => ui.activate("report-9-600", event)}
                        >
                          <th
                            className={ui.className("report-9-601", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-9-601"
                            onClick={(event) => ui.activate("report-9-601", event)}
                          >
                            {ui.text("report-9-602", "Month")}
                          </th>
                          <th
                            className={ui.className("report-9-603", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads created"}
                            aria-sort={"none"}
                            data-native-key="report-9-603"
                            onClick={(event) => ui.activate("report-9-603", event)}
                          >
                            {ui.text("report-9-604", "Leads created")}
                          </th>
                          <th
                            className={ui.className("report-9-605", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Won"}
                            aria-sort={"none"}
                            data-native-key="report-9-605"
                            onClick={(event) => ui.activate("report-9-605", event)}
                          >
                            {ui.text("report-9-606", "Won")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-607">
                        {ui.rows(
                          "report-9-607",
                          <>
                            {ui.visible("report-9-608") && (
                              <tr
                                data-native-key="report-9-608"
                                onClick={(event) => ui.activate("report-9-608", event)}
                              >
                                <td data-native-key="report-9-609">{ui.text("report-9-610", "Jun 26")}</td>
                                <td data-native-key="report-9-611">{ui.text("report-9-612", "4")}</td>
                                <td data-native-key="report-9-613">{ui.text("report-9-614", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-615") && (
                              <tr
                                data-native-key="report-9-615"
                                onClick={(event) => ui.activate("report-9-615", event)}
                              >
                                <td data-native-key="report-9-616">{ui.text("report-9-617", "Jul 26")}</td>
                                <td data-native-key="report-9-618">{ui.text("report-9-619", "10")}</td>
                                <td data-native-key="report-9-620">{ui.text("report-9-621", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-622") && (
                              <tr
                                data-native-key="report-9-622"
                                onClick={(event) => ui.activate("report-9-622", event)}
                              >
                                <td data-native-key="report-9-623">{ui.text("report-9-624", "Aug 26")}</td>
                                <td data-native-key="report-9-625">{ui.text("report-9-626", "10")}</td>
                                <td data-native-key="report-9-627">{ui.text("report-9-628", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-629") && (
                              <tr
                                data-native-key="report-9-629"
                                onClick={(event) => ui.activate("report-9-629", event)}
                              >
                                <td data-native-key="report-9-630">{ui.text("report-9-631", "Sep 26")}</td>
                                <td data-native-key="report-9-632">{ui.text("report-9-633", "10")}</td>
                                <td data-native-key="report-9-634">{ui.text("report-9-635", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-636") && (
                              <tr
                                data-native-key="report-9-636"
                                onClick={(event) => ui.activate("report-9-636", event)}
                              >
                                <td data-native-key="report-9-637">{ui.text("report-9-638", "Oct 26")}</td>
                                <td data-native-key="report-9-639">{ui.text("report-9-640", "11")}</td>
                                <td data-native-key="report-9-641">{ui.text("report-9-642", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-643") && (
                              <tr
                                data-native-key="report-9-643"
                                onClick={(event) => ui.activate("report-9-643", event)}
                              >
                                <td data-native-key="report-9-644">{ui.text("report-9-645", "Nov 26")}</td>
                                <td data-native-key="report-9-646">{ui.text("report-9-647", "8")}</td>
                                <td data-native-key="report-9-648">{ui.text("report-9-649", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-650", "\n    ")}
                <div
                  className={ui.className("report-9-651", "rc-card v11box")}
                  data-chart={"funnel"}
                  style={{}}
                  data-native-key="report-9-651"
                  onClick={(event) => ui.activate("report-9-651", event)}
                >
                  {ui.text("report-9-652", "\n  ")}
                  <div
                    className={ui.className("report-9-653", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-653"
                    onClick={(event) => ui.fold("report-9-653", event)}
                  >
                    <div data-native-key="report-9-654">
                      <h4 data-native-key="report-9-655" onClick={(event) => ui.fold("report-9-655", event)}>
                        {ui.text("report-9-656", "Pipeline funnel")}
                        <span className={ui.className("report-9-657", "mk")} data-native-key="report-9-657">
                          {ui.text("report-9-658", "3")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-659", "sub")} data-native-key="report-9-659">
                        {ui.text(
                          "report-9-660",
                          "Leads that reached each stage, and the drop from the stage before",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-661", "\n    ")}
                    <div className={ui.className("report-9-662", "rc-tools")} data-native-key="report-9-662">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-663", "on")}
                        data-native-key="report-9-663"
                        onClick={(event) => ui.activate("report-9-663", event)}
                      >
                        {ui.text("report-9-664", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-665"
                        onClick={(event) => ui.activate("report-9-665", event)}
                      >
                        {ui.text("report-9-666", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-667"
                        onClick={(event) => ui.activate("report-9-667", event)}
                      >
                        {ui.text("report-9-668", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-669", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-669"
                      onClick={(event) => ui.activate("report-9-669", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-670", "\n  ")}
                  <div className={ui.className("report-9-671", "rc-plot")} data-native-key="report-9-671">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-672"
                      onClick={(event) => ui.activate("report-9-672", event)}
                    >
                      <g
                        className={ui.className("report-9-673", "mk")}
                        tabIndex={"0"}
                        data-tv={"53"}
                        data-tn={"all leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-9-673"
                        onClick={(event) => ui.activate("report-9-673", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-674"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-675"
                        >
                          {ui.text("report-9-676", "New")}
                        </text>
                        <path
                          d={"M158 6h129.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-129.56z"}
                          fill={"#86b59c"}
                          data-native-key="report-9-677"
                        ></path>
                        <text
                          x={"299.56"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-678"
                        >
                          {ui.text("report-9-679", "53")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-680", "mk")}
                        tabIndex={"0"}
                        data-tv={"47"}
                        data-tn={"89 % of previous stage · 89 % of new leads"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-9-680"
                        onClick={(event) => ui.activate("report-9-680", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-681"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-682"
                        >
                          {ui.text("report-9-683", "Contacted")}
                        </text>
                        <path
                          d={"M158 36h114.44a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-114.44z"}
                          fill={"#68a083"}
                          data-native-key="report-9-684"
                        ></path>
                        <text
                          x={"284.44"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-685"
                        >
                          {ui.text("report-9-686", "47")}
                        </text>
                        <text
                          x={"304.44"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-687"
                        >
                          {ui.text("report-9-688", "· 89 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-689", "mk")}
                        tabIndex={"0"}
                        data-tv={"39"}
                        data-tn={"83 % of previous stage · 74 % of new leads"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-9-689"
                        onClick={(event) => ui.activate("report-9-689", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-690"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-691"
                        >
                          {ui.text("report-9-692", "Qualified")}
                        </text>
                        <path
                          d={"M158 66h94.28a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-94.28z"}
                          fill={"#4a8a69"}
                          data-native-key="report-9-693"
                        ></path>
                        <text
                          x={"264.28"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-694"
                        >
                          {ui.text("report-9-695", "39")}
                        </text>
                        <text
                          x={"284.28"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-696"
                        >
                          {ui.text("report-9-697", "· 83 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-698", "mk")}
                        tabIndex={"0"}
                        data-tv={"34"}
                        data-tn={"87 % of previous stage · 64 % of new leads"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-9-698"
                        onClick={(event) => ui.activate("report-9-698", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-699"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-700"
                        >
                          {ui.text("report-9-701", "Site survey")}
                        </text>
                        <path
                          d={"M158 96h81.68a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-81.68z"}
                          fill={"#2f7051"}
                          data-native-key="report-9-702"
                        ></path>
                        <text
                          x={"251.68"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-703"
                        >
                          {ui.text("report-9-704", "34")}
                        </text>
                        <text
                          x={"271.68"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-705"
                        >
                          {ui.text("report-9-706", "· 87 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-707", "mk")}
                        tabIndex={"0"}
                        data-tv={"28"}
                        data-tn={"82 % of previous stage · 53 % of new leads"}
                        data-tt={"Proposal & negotiation"}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-9-707"
                        onClick={(event) => ui.activate("report-9-707", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-708"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-709"
                        >
                          {ui.text("report-9-710", "Proposal & negotiation")}
                        </text>
                        <path
                          d={"M158 126h66.56a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-66.56z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-9-711"
                        ></path>
                        <text
                          x={"236.56"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-712"
                        >
                          {ui.text("report-9-713", "28")}
                        </text>
                        <text
                          x={"256.56"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-714"
                        >
                          {ui.text("report-9-715", "· 82 % of previous")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-716", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"39 % of previous stage · 21 % of new leads"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-716"
                        onClick={(event) => ui.activate("report-9-716", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-717"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-718"
                        >
                          {ui.text("report-9-719", "Won")}
                        </text>
                        <path
                          d={"M158 156h23.72a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-23.72z"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-720"
                        ></path>
                        <text
                          x={"193.72"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-721"
                        >
                          {ui.text("report-9-722", "11")}
                        </text>
                        <text
                          x={"213.72"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-723"
                        >
                          {ui.text("report-9-724", "· 39 % of previous")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-725", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-725"
                  >
                    <table data-native-key="report-9-726">
                      <thead data-native-key="report-9-727">
                        <tr
                          data-native-key="report-9-728"
                          onClick={(event) => ui.activate("report-9-728", event)}
                        >
                          <th
                            className={ui.className("report-9-729", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage reached"}
                            aria-sort={"none"}
                            data-native-key="report-9-729"
                            onClick={(event) => ui.activate("report-9-729", event)}
                          >
                            {ui.text("report-9-730", "Stage reached")}
                          </th>
                          <th
                            className={ui.className("report-9-731", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-9-731"
                            onClick={(event) => ui.activate("report-9-731", event)}
                          >
                            {ui.text("report-9-732", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-733">
                        {ui.rows(
                          "report-9-733",
                          <>
                            {ui.visible("report-9-734") && (
                              <tr
                                data-native-key="report-9-734"
                                onClick={(event) => ui.activate("report-9-734", event)}
                              >
                                <td data-native-key="report-9-735">{ui.text("report-9-736", "New")}</td>
                                <td data-native-key="report-9-737">{ui.text("report-9-738", "53")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-739") && (
                              <tr
                                data-native-key="report-9-739"
                                onClick={(event) => ui.activate("report-9-739", event)}
                              >
                                <td data-native-key="report-9-740">{ui.text("report-9-741", "Contacted")}</td>
                                <td data-native-key="report-9-742">{ui.text("report-9-743", "47")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-744") && (
                              <tr
                                data-native-key="report-9-744"
                                onClick={(event) => ui.activate("report-9-744", event)}
                              >
                                <td data-native-key="report-9-745">{ui.text("report-9-746", "Qualified")}</td>
                                <td data-native-key="report-9-747">{ui.text("report-9-748", "39")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-749") && (
                              <tr
                                data-native-key="report-9-749"
                                onClick={(event) => ui.activate("report-9-749", event)}
                              >
                                <td data-native-key="report-9-750">
                                  {ui.text("report-9-751", "Site survey")}
                                </td>
                                <td data-native-key="report-9-752">{ui.text("report-9-753", "34")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-754") && (
                              <tr
                                data-native-key="report-9-754"
                                onClick={(event) => ui.activate("report-9-754", event)}
                              >
                                <td data-native-key="report-9-755">
                                  {ui.text("report-9-756", "Proposal & negotiation")}
                                </td>
                                <td data-native-key="report-9-757">{ui.text("report-9-758", "28")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-759") && (
                              <tr
                                data-native-key="report-9-759"
                                onClick={(event) => ui.activate("report-9-759", event)}
                              >
                                <td data-native-key="report-9-760">{ui.text("report-9-761", "Won")}</td>
                                <td data-native-key="report-9-762">{ui.text("report-9-763", "11")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-764", "\n  ")}
              </div>
              {ui.text("report-9-765", "\n\n  ")}
              <div
                className={ui.className("report-9-766", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-766"
                onClick={(event) => ui.activate("report-9-766", event)}
              >
                <h3
                  className={ui.className("report-9-767", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-9-767"
                  onClick={(event) => ui.fold("report-9-767", event)}
                >
                  {ui.text("report-9-768", "Where the leads come from")}
                  <button
                    type={"button"}
                    className={ui.className("report-9-769", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-9-769"
                    onClick={(event) => ui.activate("report-9-769", event)}
                  ></button>
                </h3>
                <span data-native-key="report-9-770">
                  {ui.text("report-9-771", "Fuel, plant type and source")}
                </span>
              </div>
              {ui.text("report-9-772", "\n  ")}
              <div
                className={ui.className("report-9-773", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-773"
                onClick={(event) => ui.activate("report-9-773", event)}
              >
                {ui.text("report-9-774", "\n    ")}
                <div
                  className={ui.className("report-9-775", "rc-card v11box")}
                  data-chart={"fuel"}
                  style={{}}
                  data-native-key="report-9-775"
                  onClick={(event) => ui.activate("report-9-775", event)}
                >
                  {ui.text("report-9-776", "\n  ")}
                  <div
                    className={ui.className("report-9-777", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-777"
                    onClick={(event) => ui.fold("report-9-777", event)}
                  >
                    <div data-native-key="report-9-778">
                      <h4 data-native-key="report-9-779" onClick={(event) => ui.fold("report-9-779", event)}>
                        {ui.text("report-9-780", "Leads by current fuel")}
                        <span className={ui.className("report-9-781", "mk")} data-native-key="report-9-781">
                          {ui.text("report-9-782", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-783", "sub")} data-native-key="report-9-783">
                        {ui.text("report-9-784", "Tells sales which fuel switch is most common")}
                      </div>
                    </div>
                    {ui.text("report-9-785", "\n    ")}
                    <div className={ui.className("report-9-786", "rc-tools")} data-native-key="report-9-786">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-787", "on")}
                        data-native-key="report-9-787"
                        onClick={(event) => ui.activate("report-9-787", event)}
                      >
                        {ui.text("report-9-788", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-789"
                        onClick={(event) => ui.activate("report-9-789", event)}
                      >
                        {ui.text("report-9-790", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-791"
                        onClick={(event) => ui.activate("report-9-791", event)}
                      >
                        {ui.text("report-9-792", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-793", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-793"
                      onClick={(event) => ui.activate("report-9-793", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-794", "\n  ")}
                  <div className={ui.className("report-9-795", "rc-plot")} data-native-key="report-9-795">
                    <svg
                      viewBox={"0 0 560 216"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-796"
                      onClick={(event) => ui.activate("report-9-796", event)}
                    >
                      <g
                        className={ui.className("report-9-797", "mk")}
                        tabIndex={"0"}
                        data-tv={"11"}
                        data-tn={"leads created in the range"}
                        data-tt={"Already on LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-797"
                        onClick={(event) => ui.activate("report-9-797", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-798"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-799"
                        >
                          {ui.text("report-9-800", "Already on LPG")}
                        </text>
                        <path
                          d={"M130 6h186.3a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-186.3z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-801"
                        ></path>
                        <text
                          x={"328.3"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-802"
                        >
                          {ui.text("report-9-803", "11")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-804", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LDO"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-804"
                        onClick={(event) => ui.activate("report-9-804", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-805"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-806"
                        >
                          {ui.text("report-9-807", "LDO")}
                        </text>
                        <path
                          d={"M130 36h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-808"
                        ></path>
                        <text
                          x={"311"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-809"
                        >
                          {ui.text("report-9-810", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-811", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"Furnace oil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-811"
                        onClick={(event) => ui.activate("report-9-811", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-813"
                        >
                          {ui.text("report-9-814", "Furnace oil")}
                        </text>
                        <path
                          d={"M130 66h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-815"
                        ></path>
                        <text
                          x={"311"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-816"
                        >
                          {ui.text("report-9-817", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-818", "mk")}
                        tabIndex={"0"}
                        data-tv={"10"}
                        data-tn={"leads created in the range"}
                        data-tt={"LPG cylinders"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-818"
                        onClick={(event) => ui.activate("report-9-818", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-819"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-820"
                        >
                          {ui.text("report-9-821", "LPG cylinders")}
                        </text>
                        <path
                          d={"M130 96h169a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-169z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-822"
                        ></path>
                        <text
                          x={"311"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-823"
                        >
                          {ui.text("report-9-824", "10")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-825", "mk")}
                        tabIndex={"0"}
                        data-tv={"6"}
                        data-tn={"leads created in the range"}
                        data-tt={"HSD / diesel"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-825"
                        onClick={(event) => ui.activate("report-9-825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-827"
                        >
                          {ui.text("report-9-828", "HSD / diesel")}
                        </text>
                        <path
                          d={"M130 126h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-829"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-830"
                        >
                          {ui.text("report-9-831", "6")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-832", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Coal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-832"
                        onClick={(event) => ui.activate("report-9-832", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-833"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-834"
                        >
                          {ui.text("report-9-835", "Coal")}
                        </text>
                        <path
                          d={"M130 156h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-836"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-837"
                        >
                          {ui.text("report-9-838", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-839", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"To confirm"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-839"
                        onClick={(event) => ui.activate("report-9-839", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-840"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-841"
                        >
                          {ui.text("report-9-842", "To confirm")}
                        </text>
                        <path
                          d={"M130 186h47.9a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-47.9z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-843"
                        ></path>
                        <text
                          x={"189.9"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-844"
                        >
                          {ui.text("report-9-845", "3")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-846", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-846"
                  >
                    <table data-native-key="report-9-847">
                      <thead data-native-key="report-9-848">
                        <tr
                          data-native-key="report-9-849"
                          onClick={(event) => ui.activate("report-9-849", event)}
                        >
                          <th
                            className={ui.className("report-9-850", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Current fuel"}
                            aria-sort={"none"}
                            data-native-key="report-9-850"
                            onClick={(event) => ui.activate("report-9-850", event)}
                          >
                            {ui.text("report-9-851", "Current fuel")}
                          </th>
                          <th
                            className={ui.className("report-9-852", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-9-852"
                            onClick={(event) => ui.activate("report-9-852", event)}
                          >
                            {ui.text("report-9-853", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-854">
                        {ui.rows(
                          "report-9-854",
                          <>
                            {ui.visible("report-9-855") && (
                              <tr
                                data-native-key="report-9-855"
                                onClick={(event) => ui.activate("report-9-855", event)}
                              >
                                <td data-native-key="report-9-856">
                                  {ui.text("report-9-857", "Already on LPG")}
                                </td>
                                <td data-native-key="report-9-858">{ui.text("report-9-859", "11")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-860") && (
                              <tr
                                data-native-key="report-9-860"
                                onClick={(event) => ui.activate("report-9-860", event)}
                              >
                                <td data-native-key="report-9-861">{ui.text("report-9-862", "LDO")}</td>
                                <td data-native-key="report-9-863">{ui.text("report-9-864", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-865") && (
                              <tr
                                data-native-key="report-9-865"
                                onClick={(event) => ui.activate("report-9-865", event)}
                              >
                                <td data-native-key="report-9-866">
                                  {ui.text("report-9-867", "Furnace oil")}
                                </td>
                                <td data-native-key="report-9-868">{ui.text("report-9-869", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-870") && (
                              <tr
                                data-native-key="report-9-870"
                                onClick={(event) => ui.activate("report-9-870", event)}
                              >
                                <td data-native-key="report-9-871">
                                  {ui.text("report-9-872", "LPG cylinders")}
                                </td>
                                <td data-native-key="report-9-873">{ui.text("report-9-874", "10")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-875") && (
                              <tr
                                data-native-key="report-9-875"
                                onClick={(event) => ui.activate("report-9-875", event)}
                              >
                                <td data-native-key="report-9-876">
                                  {ui.text("report-9-877", "HSD / diesel")}
                                </td>
                                <td data-native-key="report-9-878">{ui.text("report-9-879", "6")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-880") && (
                              <tr
                                data-native-key="report-9-880"
                                onClick={(event) => ui.activate("report-9-880", event)}
                              >
                                <td data-native-key="report-9-881">{ui.text("report-9-882", "Coal")}</td>
                                <td data-native-key="report-9-883">{ui.text("report-9-884", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-885") && (
                              <tr
                                data-native-key="report-9-885"
                                onClick={(event) => ui.activate("report-9-885", event)}
                              >
                                <td data-native-key="report-9-886">
                                  {ui.text("report-9-887", "To confirm")}
                                </td>
                                <td data-native-key="report-9-888">{ui.text("report-9-889", "3")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-890", "\n    ")}
                <div
                  className={ui.className("report-9-891", "rc-card v11box")}
                  data-chart={"plant"}
                  style={{}}
                  data-native-key="report-9-891"
                  onClick={(event) => ui.activate("report-9-891", event)}
                >
                  {ui.text("report-9-892", "\n  ")}
                  <div
                    className={ui.className("report-9-893", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-893"
                    onClick={(event) => ui.fold("report-9-893", event)}
                  >
                    <div data-native-key="report-9-894">
                      <h4 data-native-key="report-9-895" onClick={(event) => ui.fold("report-9-895", event)}>
                        {ui.text("report-9-896", "Leads by plant type")}
                        <span className={ui.className("report-9-897", "mk")} data-native-key="report-9-897">
                          {ui.text("report-9-898", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-899", "sub")} data-native-key="report-9-899">
                        {ui.text("report-9-900", "From the plant-type master")}
                      </div>
                    </div>
                    {ui.text("report-9-901", "\n    ")}
                    <div className={ui.className("report-9-902", "rc-tools")} data-native-key="report-9-902">
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-903", "on")}
                        data-native-key="report-9-903"
                        onClick={(event) => ui.activate("report-9-903", event)}
                      >
                        {ui.text("report-9-904", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-905"
                        onClick={(event) => ui.activate("report-9-905", event)}
                      >
                        {ui.text("report-9-906", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-907"
                        onClick={(event) => ui.activate("report-9-907", event)}
                      >
                        {ui.text("report-9-908", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-909", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-909"
                      onClick={(event) => ui.activate("report-9-909", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-910", "\n  ")}
                  <div className={ui.className("report-9-911", "rc-plot")} data-native-key="report-9-911">
                    <svg
                      viewBox={"0 0 560 276"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-912"
                      onClick={(event) => ui.activate("report-9-912", event)}
                    >
                      <g
                        className={ui.className("report-9-913", "mk")}
                        tabIndex={"0"}
                        data-tv={"18"}
                        data-tn={"leads created in the range"}
                        data-tt={"Hotels, hospitals & laundries"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-913"
                        onClick={(event) => ui.activate("report-9-913", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-914"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-915"
                        >
                          {ui.text("report-9-916", "Hotels, hospitals & laundr…")}
                        </text>
                        <path
                          d={"M168 6h273.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-273.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-917"
                        ></path>
                        <text
                          x={"453.2"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-918"
                        >
                          {ui.text("report-9-919", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-920", "mk")}
                        tabIndex={"0"}
                        data-tv={"5"}
                        data-tn={"leads created in the range"}
                        data-tt={"Asphalt / hot mix plants"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-920"
                        onClick={(event) => ui.activate("report-9-920", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-921"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-922"
                        >
                          {ui.text("report-9-923", "Asphalt / hot mix plants")}
                        </text>
                        <path
                          d={"M168 36h73a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-73z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-924"
                        ></path>
                        <text
                          x={"253"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-925"
                        >
                          {ui.text("report-9-926", "5")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-927", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"leads created in the range"}
                        data-tt={"Agro processing (rice, spices, tea, seeds)"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-927"
                        onClick={(event) => ui.activate("report-9-927", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-928"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-929"
                        >
                          {ui.text("report-9-930", "Agro processing (rice, spi…")}
                        </text>
                        <path
                          d={"M168 66h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-931"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-932"
                        >
                          {ui.text("report-9-933", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-934", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Chemicals, dyes & paints"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-934"
                        onClick={(event) => ui.activate("report-9-934", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-936"
                        >
                          {ui.text("report-9-937", "Chemicals, dyes & paints")}
                        </text>
                        <path
                          d={
                            "M168 96h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-938"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-939"
                        >
                          {ui.text("report-9-940", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-941", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Pharma & bulk drugs"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-941"
                        onClick={(event) => ui.activate("report-9-941", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-942"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-943"
                        >
                          {ui.text("report-9-944", "Pharma & bulk drugs")}
                        </text>
                        <path
                          d={
                            "M168 126h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-945"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-946"
                        >
                          {ui.text("report-9-947", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-948", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"leads created in the range"}
                        data-tt={"Food processing"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-948"
                        onClick={(event) => ui.activate("report-9-948", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-949"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-950"
                        >
                          {ui.text("report-9-951", "Food processing")}
                        </text>
                        <path
                          d={
                            "M168 156h42.199999999999996a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-42.199999999999996z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-952"
                        ></path>
                        <text
                          x={"222.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-953"
                        >
                          {ui.text("report-9-954", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-955", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Aluminium & non-ferrous"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-955"
                        onClick={(event) => ui.activate("report-9-955", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-956"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-957"
                        >
                          {ui.text("report-9-958", "Aluminium & non-ferrous")}
                        </text>
                        <path
                          d={"M168 186h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-959"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-960"
                        >
                          {ui.text("report-9-961", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-962", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"leads created in the range"}
                        data-tt={"Forging & heat treatment"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-962"
                        onClick={(event) => ui.activate("report-9-962", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-963"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-964"
                        >
                          {ui.text("report-9-965", "Forging & heat treatment")}
                        </text>
                        <path
                          d={"M168 216h26.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-966"
                        ></path>
                        <text
                          x={"206.8"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-967"
                        >
                          {ui.text("report-9-968", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-969", "mk")}
                        tabIndex={"0"}
                        data-tv={"13"}
                        data-tn={"leads created in the range"}
                        data-tt={"Other plant types"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-969"
                        onClick={(event) => ui.activate("report-9-969", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-970"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-971"
                        >
                          {ui.text("report-9-972", "Other plant types")}
                        </text>
                        <path
                          d={
                            "M168 246h196.20000000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-196.20000000000002z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-973"
                        ></path>
                        <text
                          x={"376.20000000000005"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-974"
                        >
                          {ui.text("report-9-975", "13")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-976", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-976"
                  >
                    <table data-native-key="report-9-977">
                      <thead data-native-key="report-9-978">
                        <tr
                          data-native-key="report-9-979"
                          onClick={(event) => ui.activate("report-9-979", event)}
                        >
                          <th
                            className={ui.className("report-9-980", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Plant type"}
                            aria-sort={"none"}
                            data-native-key="report-9-980"
                            onClick={(event) => ui.activate("report-9-980", event)}
                          >
                            {ui.text("report-9-981", "Plant type")}
                          </th>
                          <th
                            className={ui.className("report-9-982", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-9-982"
                            onClick={(event) => ui.activate("report-9-982", event)}
                          >
                            {ui.text("report-9-983", "Leads")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-984">
                        {ui.rows(
                          "report-9-984",
                          <>
                            {ui.visible("report-9-985") && (
                              <tr
                                data-native-key="report-9-985"
                                onClick={(event) => ui.activate("report-9-985", event)}
                              >
                                <td data-native-key="report-9-986">
                                  {ui.text("report-9-987", "Hotels, hospitals & laundries")}
                                </td>
                                <td data-native-key="report-9-988">{ui.text("report-9-989", "18")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-990") && (
                              <tr
                                data-native-key="report-9-990"
                                onClick={(event) => ui.activate("report-9-990", event)}
                              >
                                <td data-native-key="report-9-991">
                                  {ui.text("report-9-992", "Asphalt / hot mix plants")}
                                </td>
                                <td data-native-key="report-9-993">{ui.text("report-9-994", "5")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-995") && (
                              <tr
                                data-native-key="report-9-995"
                                onClick={(event) => ui.activate("report-9-995", event)}
                              >
                                <td data-native-key="report-9-996">
                                  {ui.text("report-9-997", "Agro processing (rice, spices, tea, seeds)")}
                                </td>
                                <td data-native-key="report-9-998">{ui.text("report-9-999", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1000") && (
                              <tr
                                data-native-key="report-9-1000"
                                onClick={(event) => ui.activate("report-9-1000", event)}
                              >
                                <td data-native-key="report-9-1001">
                                  {ui.text("report-9-1002", "Chemicals, dyes & paints")}
                                </td>
                                <td data-native-key="report-9-1003">{ui.text("report-9-1004", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1005") && (
                              <tr
                                data-native-key="report-9-1005"
                                onClick={(event) => ui.activate("report-9-1005", event)}
                              >
                                <td data-native-key="report-9-1006">
                                  {ui.text("report-9-1007", "Pharma & bulk drugs")}
                                </td>
                                <td data-native-key="report-9-1008">{ui.text("report-9-1009", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1010") && (
                              <tr
                                data-native-key="report-9-1010"
                                onClick={(event) => ui.activate("report-9-1010", event)}
                              >
                                <td data-native-key="report-9-1011">
                                  {ui.text("report-9-1012", "Food processing")}
                                </td>
                                <td data-native-key="report-9-1013">{ui.text("report-9-1014", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1015") && (
                              <tr
                                data-native-key="report-9-1015"
                                onClick={(event) => ui.activate("report-9-1015", event)}
                              >
                                <td data-native-key="report-9-1016">
                                  {ui.text("report-9-1017", "Aluminium & non-ferrous")}
                                </td>
                                <td data-native-key="report-9-1018">{ui.text("report-9-1019", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1020") && (
                              <tr
                                data-native-key="report-9-1020"
                                onClick={(event) => ui.activate("report-9-1020", event)}
                              >
                                <td data-native-key="report-9-1021">
                                  {ui.text("report-9-1022", "Forging & heat treatment")}
                                </td>
                                <td data-native-key="report-9-1023">{ui.text("report-9-1024", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1025") && (
                              <tr
                                data-native-key="report-9-1025"
                                onClick={(event) => ui.activate("report-9-1025", event)}
                              >
                                <td data-native-key="report-9-1026">
                                  {ui.text("report-9-1027", "Other plant types")}
                                </td>
                                <td data-native-key="report-9-1028">{ui.text("report-9-1029", "13")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1030", "\n  ")}
              </div>
              {ui.text("report-9-1031", "\n  ")}
              <div
                className={ui.className("report-9-1032", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-1032"
                onClick={(event) => ui.activate("report-9-1032", event)}
              >
                {ui.text("report-9-1033", "\n    ")}
                <div
                  className={ui.className("report-9-1034", "rc-card v11box")}
                  data-chart={"source"}
                  style={{}}
                  data-native-key="report-9-1034"
                  onClick={(event) => ui.activate("report-9-1034", event)}
                >
                  {ui.text("report-9-1035", "\n  ")}
                  <div
                    className={ui.className("report-9-1036", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1036"
                    onClick={(event) => ui.fold("report-9-1036", event)}
                  >
                    <div data-native-key="report-9-1037">
                      <h4
                        data-native-key="report-9-1038"
                        onClick={(event) => ui.fold("report-9-1038", event)}
                      >
                        {ui.text("report-9-1039", "Leads by source")}
                        <span className={ui.className("report-9-1040", "mk")} data-native-key="report-9-1040">
                          {ui.text("report-9-1041", "4")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1042", "sub")} data-native-key="report-9-1042">
                        {ui.text("report-9-1043", "Share of all leads created in the range")}
                      </div>
                    </div>
                    {ui.text("report-9-1044", "\n    ")}
                    <div
                      className={ui.className("report-9-1045", "rc-tools")}
                      data-native-key="report-9-1045"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1046", "on")}
                        data-native-key="report-9-1046"
                        onClick={(event) => ui.activate("report-9-1046", event)}
                      >
                        {ui.text("report-9-1047", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1048"
                        onClick={(event) => ui.activate("report-9-1048", event)}
                      >
                        {ui.text("report-9-1049", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1050"
                        onClick={(event) => ui.activate("report-9-1050", event)}
                      >
                        {ui.text("report-9-1051", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1052", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1052"
                      onClick={(event) => ui.activate("report-9-1052", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1053", "\n  ")}
                  <div className={ui.className("report-9-1054", "rc-plot")} data-native-key="report-9-1054">
                    <div
                      className={ui.className("report-9-1055", "rc-legend")}
                      data-native-key="report-9-1055"
                    >
                      <span data-native-key="report-9-1056">
                        <i style={{ background: "#2a78d6" }} data-native-key="report-9-1057"></i>
                        {ui.text("report-9-1058", "Tender / award list · 12")}
                      </span>
                      <span data-native-key="report-9-1059">
                        <i style={{ background: "#eb6834" }} data-native-key="report-9-1060"></i>
                        {ui.text("report-9-1061", "Referral · 19")}
                      </span>
                      <span data-native-key="report-9-1062">
                        <i style={{ background: "#1baf7a" }} data-native-key="report-9-1063"></i>
                        {ui.text("report-9-1064", "Cold outreach · 13")}
                      </span>
                      <span data-native-key="report-9-1065">
                        <i style={{ background: "#eda100" }} data-native-key="report-9-1066"></i>
                        {ui.text("report-9-1067", "Website / inbound · 6")}
                      </span>
                      <span data-native-key="report-9-1068">
                        <i style={{ background: "#8a847c" }} data-native-key="report-9-1069"></i>
                        {ui.text("report-9-1070", "Other · 3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 62"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1071"
                      onClick={(event) => ui.activate("report-9-1071", event)}
                    >
                      <g
                        className={ui.className("report-9-1072", "mk")}
                        tabIndex={"0"}
                        data-tv={"12 leads · 23 %"}
                        data-tn={"of leads created"}
                        data-tt={"Tender / award list"}
                        data-tc={"#2a78d6"}
                        data-native-key="report-9-1072"
                        onClick={(event) => ui.activate("report-9-1072", event)}
                      >
                        <rect
                          x={"0"}
                          y={"10"}
                          width={"224.41509433962264"}
                          height={"30"}
                          rx={"3"}
                          fill={"#2a78d6"}
                          data-native-key="report-9-1073"
                        ></rect>
                        <text
                          x={"112.20754716981132"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-9-1074"
                        >
                          {ui.text("report-9-1075", "23 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1076", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 leads · 36 %"}
                        data-tn={"of leads created"}
                        data-tt={"Referral"}
                        data-tc={"#eb6834"}
                        data-native-key="report-9-1076"
                        onClick={(event) => ui.activate("report-9-1076", event)}
                      >
                        <rect
                          x={"226.41509433962264"}
                          y={"10"}
                          width={"356.49056603773585"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eb6834"}
                          data-native-key="report-9-1077"
                        ></rect>
                        <text
                          x={"404.66037735849056"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-9-1078"
                        >
                          {ui.text("report-9-1079", "36 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1080", "mk")}
                        tabIndex={"0"}
                        data-tv={"13 leads · 25 %"}
                        data-tn={"of leads created"}
                        data-tt={"Cold outreach"}
                        data-tc={"#1baf7a"}
                        data-native-key="report-9-1080"
                        onClick={(event) => ui.activate("report-9-1080", event)}
                      >
                        <rect
                          x={"584.9056603773585"}
                          y={"10"}
                          width={"243.28301886792454"}
                          height={"30"}
                          rx={"3"}
                          fill={"#1baf7a"}
                          data-native-key="report-9-1081"
                        ></rect>
                        <text
                          x={"706.5471698113207"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-9-1082"
                        >
                          {ui.text("report-9-1083", "25 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1084", "mk")}
                        tabIndex={"0"}
                        data-tv={"6 leads · 11 %"}
                        data-tn={"of leads created"}
                        data-tt={"Website / inbound"}
                        data-tc={"#eda100"}
                        data-native-key="report-9-1084"
                        onClick={(event) => ui.activate("report-9-1084", event)}
                      >
                        <rect
                          x={"830.188679245283"}
                          y={"10"}
                          width={"111.20754716981132"}
                          height={"30"}
                          rx={"3"}
                          fill={"#eda100"}
                          data-native-key="report-9-1085"
                        ></rect>
                        <text
                          x={"885.7924528301886"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-9-1086"
                        >
                          {ui.text("report-9-1087", "11 %")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1088", "mk")}
                        tabIndex={"0"}
                        data-tv={"3 leads · 6 %"}
                        data-tn={"of leads created"}
                        data-tt={"Other"}
                        data-tc={"#8a847c"}
                        data-native-key="report-9-1088"
                        onClick={(event) => ui.activate("report-9-1088", event)}
                      >
                        <rect
                          x={"943.3962264150942"}
                          y={"10"}
                          width={"56.60377358490566"}
                          height={"30"}
                          rx={"3"}
                          fill={"#8a847c"}
                          data-native-key="report-9-1089"
                        ></rect>
                        <text
                          x={"971.6981132075471"}
                          y={"30"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"700"}
                          data-native-key="report-9-1090"
                        >
                          {ui.text("report-9-1091", "6 %")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"start"}
                        data-native-key="report-9-1092"
                      >
                        {ui.text("report-9-1093", "0 %")}
                      </text>
                      <text
                        x={"1000"}
                        y={"56"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1094"
                      >
                        {ui.text("report-9-1095", "100 %")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-1096", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-1096"
                  >
                    <table data-native-key="report-9-1097">
                      <thead data-native-key="report-9-1098">
                        <tr
                          data-native-key="report-9-1099"
                          onClick={(event) => ui.activate("report-9-1099", event)}
                        >
                          <th
                            className={ui.className("report-9-1100", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Lead source"}
                            aria-sort={"none"}
                            data-native-key="report-9-1100"
                            onClick={(event) => ui.activate("report-9-1100", event)}
                          >
                            {ui.text("report-9-1101", "Lead source")}
                          </th>
                          <th
                            className={ui.className("report-9-1102", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Leads"}
                            aria-sort={"none"}
                            data-native-key="report-9-1102"
                            onClick={(event) => ui.activate("report-9-1102", event)}
                          >
                            {ui.text("report-9-1103", "Leads")}
                          </th>
                          <th
                            className={ui.className("report-9-1104", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Share"}
                            aria-sort={"none"}
                            data-native-key="report-9-1104"
                            onClick={(event) => ui.activate("report-9-1104", event)}
                          >
                            {ui.text("report-9-1105", "Share")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-1106">
                        {ui.rows(
                          "report-9-1106",
                          <>
                            {ui.visible("report-9-1107") && (
                              <tr
                                data-native-key="report-9-1107"
                                onClick={(event) => ui.activate("report-9-1107", event)}
                              >
                                <td data-native-key="report-9-1108">
                                  {ui.text("report-9-1109", "Tender / award list")}
                                </td>
                                <td data-native-key="report-9-1110">{ui.text("report-9-1111", "12")}</td>
                                <td data-native-key="report-9-1112">{ui.text("report-9-1113", "23 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1114") && (
                              <tr
                                data-native-key="report-9-1114"
                                onClick={(event) => ui.activate("report-9-1114", event)}
                              >
                                <td data-native-key="report-9-1115">
                                  {ui.text("report-9-1116", "Referral")}
                                </td>
                                <td data-native-key="report-9-1117">{ui.text("report-9-1118", "19")}</td>
                                <td data-native-key="report-9-1119">{ui.text("report-9-1120", "36 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1121") && (
                              <tr
                                data-native-key="report-9-1121"
                                onClick={(event) => ui.activate("report-9-1121", event)}
                              >
                                <td data-native-key="report-9-1122">
                                  {ui.text("report-9-1123", "Cold outreach")}
                                </td>
                                <td data-native-key="report-9-1124">{ui.text("report-9-1125", "13")}</td>
                                <td data-native-key="report-9-1126">{ui.text("report-9-1127", "25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1128") && (
                              <tr
                                data-native-key="report-9-1128"
                                onClick={(event) => ui.activate("report-9-1128", event)}
                              >
                                <td data-native-key="report-9-1129">
                                  {ui.text("report-9-1130", "Website / inbound")}
                                </td>
                                <td data-native-key="report-9-1131">{ui.text("report-9-1132", "6")}</td>
                                <td data-native-key="report-9-1133">{ui.text("report-9-1134", "11 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1135") && (
                              <tr
                                data-native-key="report-9-1135"
                                onClick={(event) => ui.activate("report-9-1135", event)}
                              >
                                <td data-native-key="report-9-1136">{ui.text("report-9-1137", "Other")}</td>
                                <td data-native-key="report-9-1138">{ui.text("report-9-1139", "3")}</td>
                                <td data-native-key="report-9-1140">{ui.text("report-9-1141", "6 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1142", "\n  ")}
              </div>
              {ui.text("report-9-1143", "\n\n  ")}
              <div
                className={ui.className("report-9-1144", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-1144"
                onClick={(event) => ui.activate("report-9-1144", event)}
              >
                <h3
                  className={ui.className("report-9-1145", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-9-1145"
                  onClick={(event) => ui.fold("report-9-1145", event)}
                >
                  {ui.text("report-9-1146", "Savings & impact")}
                  <button
                    type={"button"}
                    className={ui.className("report-9-1147", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-9-1147"
                    onClick={(event) => ui.activate("report-9-1147", event)}
                  ></button>
                </h3>
                <span data-native-key="report-9-1148">
                  {ui.text("report-9-1149", "What the pipeline is worth to the customer")}
                </span>
              </div>
              {ui.text("report-9-1150", "\n  ")}
              <div
                className={ui.className("report-9-1151", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-1151"
                onClick={(event) => ui.activate("report-9-1151", event)}
              >
                {ui.text("report-9-1152", "\n    ")}
                <div
                  className={ui.className("report-9-1153", "rc-card v11box")}
                  data-chart={"saveStage"}
                  style={{}}
                  data-native-key="report-9-1153"
                  onClick={(event) => ui.activate("report-9-1153", event)}
                >
                  {ui.text("report-9-1154", "\n  ")}
                  <div
                    className={ui.className("report-9-1155", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1155"
                    onClick={(event) => ui.fold("report-9-1155", event)}
                  >
                    <div data-native-key="report-9-1156">
                      <h4
                        data-native-key="report-9-1157"
                        onClick={(event) => ui.fold("report-9-1157", event)}
                      >
                        {ui.text("report-9-1158", "Customer saving by stage")}
                        <span className={ui.className("report-9-1159", "mk")} data-native-key="report-9-1159">
                          {ui.text("report-9-1160", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1161", "sub")} data-native-key="report-9-1161">
                        {ui.text(
                          "report-9-1162",
                          "Estimated saving on today's fuel bill, ₹ Cr per year — from the same estimate engine as the lead page",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-1163", "\n    ")}
                    <div
                      className={ui.className("report-9-1164", "rc-tools")}
                      data-native-key="report-9-1164"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1165", "on")}
                        data-native-key="report-9-1165"
                        onClick={(event) => ui.activate("report-9-1165", event)}
                      >
                        {ui.text("report-9-1166", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1167"
                        onClick={(event) => ui.activate("report-9-1167", event)}
                      >
                        {ui.text("report-9-1168", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1169"
                        onClick={(event) => ui.activate("report-9-1169", event)}
                      >
                        {ui.text("report-9-1170", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1171", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1171"
                      onClick={(event) => ui.activate("report-9-1171", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1172", "\n  ")}
                  <div className={ui.className("report-9-1173", "rc-plot")} data-native-key="report-9-1173">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1174"
                      onClick={(event) => ui.activate("report-9-1174", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1175"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1176"
                      >
                        {ui.text("report-9-1177", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1178"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1179"
                      >
                        {ui.text("report-9-1180", "12.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1181"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1182"
                      >
                        {ui.text("report-9-1183", "25")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1184"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1185"
                      >
                        {ui.text("report-9-1186", "37.5")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1187"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1188"
                      >
                        {ui.text("report-9-1189", "50")}
                      </text>
                      <g
                        className={ui.className("report-9-1190", "mk")}
                        tabIndex={"0"}
                        data-tv={"2.79 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"New"}
                        data-tc={"#86b59c"}
                        data-native-key="report-9-1190"
                        onClick={(event) => ui.activate("report-9-1190", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1191"
                        ></rect>
                        <path
                          d={"M70.5 198v-5.8208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v5.8208z"}
                          fill={"#86b59c"}
                          data-native-key="report-9-1192"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1193"
                      >
                        {ui.text("report-9-1194", "New")}
                      </text>
                      <g
                        className={ui.className("report-9-1195", "mk")}
                        tabIndex={"0"}
                        data-tv={"3.97 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Contacted"}
                        data-tc={"#68a083"}
                        data-native-key="report-9-1195"
                        onClick={(event) => ui.activate("report-9-1195", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1196"
                        ></rect>
                        <path
                          d={"M155.5 198v-9.9744a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v9.9744z"}
                          fill={"#68a083"}
                          data-native-key="report-9-1197"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1198"
                      >
                        {ui.text("report-9-1199", "Contacted")}
                      </text>
                      <g
                        className={ui.className("report-9-1200", "mk")}
                        tabIndex={"0"}
                        data-tv={"1.27 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Qualified"}
                        data-tc={"#4a8a69"}
                        data-native-key="report-9-1200"
                        onClick={(event) => ui.activate("report-9-1200", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1201"
                        ></rect>
                        <path
                          d={
                            "M240.5 198v-2.2352a2.2352 2.2352 0 0 1 2.2352 -2.2352h19.529600000000002a2.2352 2.2352 0 0 1 2.2352 2.2352v2.2352z"
                          }
                          fill={"#4a8a69"}
                          data-native-key="report-9-1202"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1203"
                      >
                        {ui.text("report-9-1204", "Qualified")}
                      </text>
                      <g
                        className={ui.className("report-9-1205", "mk")}
                        tabIndex={"0"}
                        data-tv={"10.29 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Site survey"}
                        data-tc={"#2f7051"}
                        data-native-key="report-9-1205"
                        onClick={(event) => ui.activate("report-9-1205", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1206"
                        ></rect>
                        <path
                          d={"M325.5 198v-32.2208a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v32.2208z"}
                          fill={"#2f7051"}
                          data-native-key="report-9-1207"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1208"
                      >
                        {ui.text("report-9-1209", "Site survey")}
                      </text>
                      <g
                        className={ui.className("report-9-1210", "mk")}
                        tabIndex={"0"}
                        data-tv={"40.56 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Proposal & neg."}
                        data-tc={"#1b5e3f"}
                        data-native-key="report-9-1210"
                        onClick={(event) => ui.activate("report-9-1210", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1211"
                        ></rect>
                        <path
                          d={"M410.5 198v-138.7712a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v138.7712z"}
                          fill={"#1b5e3f"}
                          data-native-key="report-9-1212"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"49.22880000000001"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-9-1213"
                      >
                        {ui.text("report-9-1214", "40.56")}
                      </text>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1215"
                      >
                        {ui.text("report-9-1216", "Proposal & neg.")}
                      </text>
                      <g
                        className={ui.className("report-9-1217", "mk")}
                        tabIndex={"0"}
                        data-tv={"4.14 Cr / yr"}
                        data-tn={"customer saving / year, leads created in the range"}
                        data-tt={"Won"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-1217"
                        onClick={(event) => ui.activate("report-9-1217", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1218"
                        ></rect>
                        <path
                          d={
                            "M495.5 198v-10.572799999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v10.572799999999999z"
                          }
                          fill={"#0f3d27"}
                          data-native-key="report-9-1219"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"177.4272"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-9-1220"
                      >
                        {ui.text("report-9-1221", "4.14")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1222"
                      >
                        {ui.text("report-9-1223", "Won")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-1224", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-1224"
                  >
                    <table data-native-key="report-9-1225">
                      <thead data-native-key="report-9-1226">
                        <tr
                          data-native-key="report-9-1227"
                          onClick={(event) => ui.activate("report-9-1227", event)}
                        >
                          <th
                            className={ui.className("report-9-1228", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Stage today"}
                            aria-sort={"none"}
                            data-native-key="report-9-1228"
                            onClick={(event) => ui.activate("report-9-1228", event)}
                          >
                            {ui.text("report-9-1229", "Stage today")}
                          </th>
                          <th
                            className={ui.className("report-9-1230", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Saving ₹ Cr / year"}
                            aria-sort={"none"}
                            data-native-key="report-9-1230"
                            onClick={(event) => ui.activate("report-9-1230", event)}
                          >
                            {ui.text("report-9-1231", "Saving ₹ Cr / year")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-1232">
                        {ui.rows(
                          "report-9-1232",
                          <>
                            {ui.visible("report-9-1233") && (
                              <tr
                                data-native-key="report-9-1233"
                                onClick={(event) => ui.activate("report-9-1233", event)}
                              >
                                <td data-native-key="report-9-1234">{ui.text("report-9-1235", "New")}</td>
                                <td data-native-key="report-9-1236">
                                  {ui.text("report-9-1237", "2.79 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1238") && (
                              <tr
                                data-native-key="report-9-1238"
                                onClick={(event) => ui.activate("report-9-1238", event)}
                              >
                                <td data-native-key="report-9-1239">
                                  {ui.text("report-9-1240", "Contacted")}
                                </td>
                                <td data-native-key="report-9-1241">
                                  {ui.text("report-9-1242", "3.97 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1243") && (
                              <tr
                                data-native-key="report-9-1243"
                                onClick={(event) => ui.activate("report-9-1243", event)}
                              >
                                <td data-native-key="report-9-1244">
                                  {ui.text("report-9-1245", "Qualified")}
                                </td>
                                <td data-native-key="report-9-1246">
                                  {ui.text("report-9-1247", "1.27 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1248") && (
                              <tr
                                data-native-key="report-9-1248"
                                onClick={(event) => ui.activate("report-9-1248", event)}
                              >
                                <td data-native-key="report-9-1249">
                                  {ui.text("report-9-1250", "Site survey")}
                                </td>
                                <td data-native-key="report-9-1251">
                                  {ui.text("report-9-1252", "10.29 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1253") && (
                              <tr
                                data-native-key="report-9-1253"
                                onClick={(event) => ui.activate("report-9-1253", event)}
                              >
                                <td data-native-key="report-9-1254">
                                  {ui.text("report-9-1255", "Proposal & neg.")}
                                </td>
                                <td data-native-key="report-9-1256">
                                  {ui.text("report-9-1257", "40.56 Cr / yr")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1258") && (
                              <tr
                                data-native-key="report-9-1258"
                                onClick={(event) => ui.activate("report-9-1258", event)}
                              >
                                <td data-native-key="report-9-1259">{ui.text("report-9-1260", "Won")}</td>
                                <td data-native-key="report-9-1261">
                                  {ui.text("report-9-1262", "4.14 Cr / yr")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1263", "\n    ")}
                <div
                  className={ui.className("report-9-1264", "rc-card v11box")}
                  data-chart={"lpg"}
                  style={{}}
                  data-native-key="report-9-1264"
                  onClick={(event) => ui.activate("report-9-1264", event)}
                >
                  {ui.text("report-9-1265", "\n  ")}
                  <div
                    className={ui.className("report-9-1266", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1266"
                    onClick={(event) => ui.fold("report-9-1266", event)}
                  >
                    <div data-native-key="report-9-1267">
                      <h4
                        data-native-key="report-9-1268"
                        onClick={(event) => ui.fold("report-9-1268", event)}
                      >
                        {ui.text("report-9-1269", "LPG volume committed by won leads")}
                        <span className={ui.className("report-9-1270", "mk")} data-native-key="report-9-1270">
                          {ui.text("report-9-1271", "5")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1272", "sub")} data-native-key="report-9-1272">
                        {ui.text(
                          "report-9-1273",
                          "Cumulative, tonnes per month · industrial bulk and retail cylinders",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-1274", "\n    ")}
                    <div
                      className={ui.className("report-9-1275", "rc-tools")}
                      data-native-key="report-9-1275"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1276", "on")}
                        data-native-key="report-9-1276"
                        onClick={(event) => ui.activate("report-9-1276", event)}
                      >
                        {ui.text("report-9-1277", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1278"
                        onClick={(event) => ui.activate("report-9-1278", event)}
                      >
                        {ui.text("report-9-1279", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1280"
                        onClick={(event) => ui.activate("report-9-1280", event)}
                      >
                        {ui.text("report-9-1281", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1282", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1282"
                      onClick={(event) => ui.activate("report-9-1282", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1283", "\n  ")}
                  <div className={ui.className("report-9-1284", "rc-plot")} data-native-key="report-9-1284">
                    <svg
                      viewBox={"0 0 560 236"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1285"
                      onClick={(event) => ui.activate("report-9-1285", event)}
                    >
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"208"}
                        y2={"208"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1286"
                      ></line>
                      <text
                        x={"30"}
                        y={"212"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1287"
                      >
                        {ui.text("report-9-1288", "0")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"159.5"}
                        y2={"159.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1289"
                      ></line>
                      <text
                        x={"30"}
                        y={"163.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1290"
                      >
                        {ui.text("report-9-1291", "125")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"111"}
                        y2={"111"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1292"
                      ></line>
                      <text
                        x={"30"}
                        y={"115"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1293"
                      >
                        {ui.text("report-9-1294", "250")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"62.5"}
                        y2={"62.5"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1295"
                      ></line>
                      <text
                        x={"30"}
                        y={"66.5"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1296"
                      >
                        {ui.text("report-9-1297", "375")}
                      </text>
                      <line
                        x1={"38"}
                        x2={"502"}
                        y1={"14"}
                        y2={"14"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1298"
                      ></line>
                      <text
                        x={"30"}
                        y={"18"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1299"
                      >
                        {ui.text("report-9-1300", "500")}
                      </text>
                      <text
                        x={"38"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1301"
                      >
                        {ui.text("report-9-1302", "Jun 26")}
                      </text>
                      <text
                        x={"130.8"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1303"
                      >
                        {ui.text("report-9-1304", "Jul 26")}
                      </text>
                      <text
                        x={"223.6"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1305"
                      >
                        {ui.text("report-9-1306", "Aug 26")}
                      </text>
                      <text
                        x={"316.4"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1307"
                      >
                        {ui.text("report-9-1308", "Sep 26")}
                      </text>
                      <text
                        x={"409.2"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1309"
                      >
                        {ui.text("report-9-1310", "Oct 26")}
                      </text>
                      <text
                        x={"502"}
                        y={"228"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1311"
                      >
                        {ui.text("report-9-1312", "Nov 26")}
                      </text>
                      <polygon
                        points={
                          "38,208 38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152 502,208"
                        }
                        fill={"#1B5E3F"}
                        opacity={".1"}
                        data-native-key="report-9-1313"
                      ></polygon>
                      <polyline
                        points={"38,208 130.8,176.96 223.6,95.48 316.4,94.3548 409.2,93.152 502,93.152"}
                        fill={"none"}
                        stroke={"#1B5E3F"}
                        strokeWidth={"2"}
                        strokeLinejoin={"round"}
                        strokeLinecap={"round"}
                        data-native-key="report-9-1314"
                      ></polyline>
                      <circle
                        cx={"502"}
                        cy={"93.152"}
                        r={"4"}
                        fill={"#1B5E3F"}
                        stroke={"#FFFFFF"}
                        strokeWidth={"2"}
                        data-native-key="report-9-1315"
                      ></circle>
                      <text
                        x={"511"}
                        y={"97.152"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        fontWeight={"600"}
                        data-native-key="report-9-1316"
                      >
                        {ui.text("report-9-1317", "296")}
                      </text>
                      <line
                        className={ui.className("report-9-1318", "xh")}
                        x1={"0"}
                        x2={"0"}
                        y1={"14"}
                        y2={"208"}
                        stroke={"#8A847C"}
                        strokeWidth={"1"}
                        style={{ display: "none" }}
                        data-native-key="report-9-1318"
                      ></line>
                      <g className={ui.className("report-9-1319", "xd")} data-native-key="report-9-1319"></g>
                      <rect
                        className={ui.className("report-9-1320", "xhit")}
                        x={"38"}
                        y={"14"}
                        width={"464"}
                        height={"194"}
                        fill={"transparent"}
                        data-native-key="report-9-1320"
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-1321", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-1321"
                  >
                    <table data-native-key="report-9-1322">
                      <thead data-native-key="report-9-1323">
                        <tr
                          data-native-key="report-9-1324"
                          onClick={(event) => ui.activate("report-9-1324", event)}
                        >
                          <th
                            className={ui.className("report-9-1325", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-9-1325"
                            onClick={(event) => ui.activate("report-9-1325", event)}
                          >
                            {ui.text("report-9-1326", "Month")}
                          </th>
                          <th
                            className={ui.className("report-9-1327", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Committed LPG, tonnes / month (cumulative)"}
                            aria-sort={"none"}
                            data-native-key="report-9-1327"
                            onClick={(event) => ui.activate("report-9-1327", event)}
                          >
                            {ui.text("report-9-1328", "Committed LPG, tonnes / month (cumulative)")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-1329">
                        {ui.rows(
                          "report-9-1329",
                          <>
                            {ui.visible("report-9-1330") && (
                              <tr
                                data-native-key="report-9-1330"
                                onClick={(event) => ui.activate("report-9-1330", event)}
                              >
                                <td data-native-key="report-9-1331">{ui.text("report-9-1332", "Jun 26")}</td>
                                <td data-native-key="report-9-1333">{ui.text("report-9-1334", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1335") && (
                              <tr
                                data-native-key="report-9-1335"
                                onClick={(event) => ui.activate("report-9-1335", event)}
                              >
                                <td data-native-key="report-9-1336">{ui.text("report-9-1337", "Jul 26")}</td>
                                <td data-native-key="report-9-1338">{ui.text("report-9-1339", "80")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1340") && (
                              <tr
                                data-native-key="report-9-1340"
                                onClick={(event) => ui.activate("report-9-1340", event)}
                              >
                                <td data-native-key="report-9-1341">{ui.text("report-9-1342", "Aug 26")}</td>
                                <td data-native-key="report-9-1343">{ui.text("report-9-1344", "290")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1345") && (
                              <tr
                                data-native-key="report-9-1345"
                                onClick={(event) => ui.activate("report-9-1345", event)}
                              >
                                <td data-native-key="report-9-1346">{ui.text("report-9-1347", "Sep 26")}</td>
                                <td data-native-key="report-9-1348">{ui.text("report-9-1349", "292.9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1350") && (
                              <tr
                                data-native-key="report-9-1350"
                                onClick={(event) => ui.activate("report-9-1350", event)}
                              >
                                <td data-native-key="report-9-1351">{ui.text("report-9-1352", "Oct 26")}</td>
                                <td data-native-key="report-9-1353">{ui.text("report-9-1354", "296")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1355") && (
                              <tr
                                data-native-key="report-9-1355"
                                onClick={(event) => ui.activate("report-9-1355", event)}
                              >
                                <td data-native-key="report-9-1356">{ui.text("report-9-1357", "Nov 26")}</td>
                                <td data-native-key="report-9-1358">{ui.text("report-9-1359", "296")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1360", "\n  ")}
              </div>
              <div
                className={ui.className("report-9-1361", "card v7pbr")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-1361"
                onClick={(event) => ui.activate("report-9-1361", event)}
              >
                <div
                  className={ui.className("report-9-1362", "rc-h")}
                  data-native-key="report-9-1362"
                  onClick={(event) => ui.fold("report-9-1362", event)}
                >
                  <div data-native-key="report-9-1363">
                    <h4 data-native-key="report-9-1364" onClick={(event) => ui.fold("report-9-1364", event)}>
                      {ui.text("report-9-1365", "Price basis used by these reports")}
                      <span className={ui.className("report-9-1366", "mk")} data-native-key="report-9-1366">
                        {ui.text("report-9-1367", "5")}
                      </span>
                    </h4>
                    <div className={ui.className("report-9-1368", "sub")} data-native-key="report-9-1368">
                      {ui.text(
                        "report-9-1369",
                        "Savings, scores and estimates for each month use the prices recorded in Priority parameters for that month — never today’s price applied backwards. A change in the middle of a month applies from its date.",
                      )}
                    </div>
                  </div>
                  <div className={ui.className("report-9-1370", "rc-tools")} data-native-key="report-9-1370">
                    <button
                      type={"button"}
                      className={ui.className("report-9-1371", "v7pbgo")}
                      data-native-key="report-9-1371"
                      onClick={(event) => ui.activate("report-9-1371", event)}
                    >
                      {ui.text("report-9-1372", "Open price history")}
                    </button>
                  </div>
                </div>
                <div className={ui.className("report-9-1373", "tablewrap")} data-native-key="report-9-1373">
                  <table className={ui.className("report-9-1374", "v7pbt")} data-native-key="report-9-1374">
                    <thead data-native-key="report-9-1375">
                      <tr
                        data-native-key="report-9-1376"
                        onClick={(event) => ui.activate("report-9-1376", event)}
                      >
                        <th
                          className={ui.className("report-9-1377", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Month"}
                          aria-sort={"none"}
                          data-native-key="report-9-1377"
                          onClick={(event) => ui.activate("report-9-1377", event)}
                        >
                          {ui.text("report-9-1378", "Month")}
                        </th>
                        <th
                          className={ui.className("report-9-1379", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LPG ₹/kg"}
                          aria-sort={"none"}
                          data-native-key="report-9-1379"
                          onClick={(event) => ui.activate("report-9-1379", event)}
                        >
                          {ui.text("report-9-1380", "LPG ₹/kg")}
                        </th>
                        <th
                          style={{ width: "28%" }}
                          data-native-key="report-9-1381"
                          onClick={(event) => ui.activate("report-9-1381", event)}
                        ></th>
                        <th
                          className={ui.className("report-9-1382", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by LDO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-9-1382"
                          onClick={(event) => ui.activate("report-9-1382", event)}
                        >
                          {ui.text("report-9-1383", "LDO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-9-1384", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by FO ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-9-1384"
                          onClick={(event) => ui.activate("report-9-1384", event)}
                        >
                          {ui.text("report-9-1385", "FO ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-9-1386", "r gs-h")}
                          tabIndex={"0"}
                          title={"Sort by HSD ₹/L"}
                          aria-sort={"none"}
                          data-native-key="report-9-1386"
                          onClick={(event) => ui.activate("report-9-1386", event)}
                        >
                          {ui.text("report-9-1387", "HSD ₹/L")}
                        </th>
                        <th
                          className={ui.className("report-9-1388", "gs-h")}
                          tabIndex={"0"}
                          title={"Sort by Records"}
                          aria-sort={"none"}
                          data-native-key="report-9-1388"
                          onClick={(event) => ui.activate("report-9-1388", event)}
                        >
                          {ui.text("report-9-1389", "Records")}
                        </th>
                      </tr>
                    </thead>
                    <tbody data-native-key="report-9-1390">
                      {ui.rows(
                        "report-9-1390",
                        <>
                          {ui.visible("report-9-1391") && (
                            <tr
                              data-native-key="report-9-1391"
                              onClick={(event) => ui.activate("report-9-1391", event)}
                            >
                              <td
                                className={ui.className("report-9-1392", "nowrap")}
                                data-native-key="report-9-1392"
                              >
                                <b data-native-key="report-9-1393">{ui.text("report-9-1394", "Jul-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-9-1395", "r mono")}
                                data-native-key="report-9-1395"
                              >
                                {ui.text("report-9-1396", "128.40")}
                              </td>
                              <td data-native-key="report-9-1397">
                                <span
                                  className={ui.className("report-9-1398", "v7bar")}
                                  style={{ width: "23%" }}
                                  data-native-key="report-9-1398"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-9-1399", "r mono")}
                                data-native-key="report-9-1399"
                              >
                                {ui.text("report-9-1400", "104.50")}
                              </td>
                              <td
                                className={ui.className("report-9-1401", "r mono")}
                                data-native-key="report-9-1401"
                              >
                                {ui.text("report-9-1402", "71.20")}
                              </td>
                              <td
                                className={ui.className("report-9-1403", "r mono")}
                                data-native-key="report-9-1403"
                              >
                                {ui.text("report-9-1404", "94.10")}
                              </td>
                              <td data-native-key="report-9-1405">{ui.text("report-9-1406", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-9-1407") && (
                            <tr
                              data-native-key="report-9-1407"
                              onClick={(event) => ui.activate("report-9-1407", event)}
                            >
                              <td
                                className={ui.className("report-9-1408", "nowrap")}
                                data-native-key="report-9-1408"
                              >
                                <b data-native-key="report-9-1409">{ui.text("report-9-1410", "Aug-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-9-1411", "r mono")}
                                data-native-key="report-9-1411"
                              >
                                {ui.text("report-9-1412", "130.15")}
                              </td>
                              <td data-native-key="report-9-1413">
                                <span
                                  className={ui.className("report-9-1414", "v7bar")}
                                  style={{ width: "43%" }}
                                  data-native-key="report-9-1414"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-9-1415", "r mono")}
                                data-native-key="report-9-1415"
                              >
                                {ui.text("report-9-1416", "105.80")}
                              </td>
                              <td
                                className={ui.className("report-9-1417", "r mono")}
                                data-native-key="report-9-1417"
                              >
                                {ui.text("report-9-1418", "72.00")}
                              </td>
                              <td
                                className={ui.className("report-9-1419", "r mono")}
                                data-native-key="report-9-1419"
                              >
                                {ui.text("report-9-1420", "94.60")}
                              </td>
                              <td data-native-key="report-9-1421">{ui.text("report-9-1422", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-9-1423") && (
                            <tr
                              data-native-key="report-9-1423"
                              onClick={(event) => ui.activate("report-9-1423", event)}
                            >
                              <td
                                className={ui.className("report-9-1424", "nowrap")}
                                data-native-key="report-9-1424"
                              >
                                <b data-native-key="report-9-1425">{ui.text("report-9-1426", "Sep-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-9-1427", "r mono")}
                                data-native-key="report-9-1427"
                              >
                                {ui.text("report-9-1428", "133.63")}
                              </td>
                              <td data-native-key="report-9-1429">
                                <span
                                  className={ui.className("report-9-1430", "v7bar")}
                                  style={{ width: "83%" }}
                                  data-native-key="report-9-1430"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-9-1431", "r mono")}
                                data-native-key="report-9-1431"
                              >
                                {ui.text("report-9-1432", "107.00")}
                              </td>
                              <td
                                className={ui.className("report-9-1433", "r mono")}
                                data-native-key="report-9-1433"
                              >
                                {ui.text("report-9-1434", "73.30")}
                              </td>
                              <td
                                className={ui.className("report-9-1435", "r mono")}
                                data-native-key="report-9-1435"
                              >
                                {ui.text("report-9-1436", "95.65")}
                              </td>
                              <td data-native-key="report-9-1437">{ui.text("report-9-1438", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-9-1439") && (
                            <tr
                              data-native-key="report-9-1439"
                              onClick={(event) => ui.activate("report-9-1439", event)}
                            >
                              <td
                                className={ui.className("report-9-1440", "nowrap")}
                                data-native-key="report-9-1440"
                              >
                                <b data-native-key="report-9-1441">{ui.text("report-9-1442", "Oct-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-9-1443", "r mono")}
                                data-native-key="report-9-1443"
                              >
                                {ui.text("report-9-1444", "135.10")}
                              </td>
                              <td data-native-key="report-9-1445">
                                <span
                                  className={ui.className("report-9-1446", "v7bar")}
                                  style={{ width: "100%" }}
                                  data-native-key="report-9-1446"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-9-1447", "r mono")}
                                data-native-key="report-9-1447"
                              >
                                {ui.text("report-9-1448", "108.20")}
                              </td>
                              <td
                                className={ui.className("report-9-1449", "r mono")}
                                data-native-key="report-9-1449"
                              >
                                {ui.text("report-9-1450", "73.90")}
                              </td>
                              <td
                                className={ui.className("report-9-1451", "r mono")}
                                data-native-key="report-9-1451"
                              >
                                {ui.text("report-9-1452", "96.10")}
                              </td>
                              <td data-native-key="report-9-1453">{ui.text("report-9-1454", "1 record")}</td>
                            </tr>
                          )}
                          {ui.visible("report-9-1455") && (
                            <tr
                              data-native-key="report-9-1455"
                              onClick={(event) => ui.activate("report-9-1455", event)}
                            >
                              <td
                                className={ui.className("report-9-1456", "nowrap")}
                                data-native-key="report-9-1456"
                              >
                                <b data-native-key="report-9-1457">{ui.text("report-9-1458", "Nov-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-9-1459", "r mono")}
                                data-native-key="report-9-1459"
                              >
                                {ui.text("report-9-1460", "131.85")}
                              </td>
                              <td data-native-key="report-9-1461">
                                <span
                                  className={ui.className("report-9-1462", "v7bar")}
                                  style={{ width: "63%" }}
                                  data-native-key="report-9-1462"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-9-1463", "r mono")}
                                data-native-key="report-9-1463"
                              >
                                <s
                                  className={ui.className("report-9-1464", "muted")}
                                  data-native-key="report-9-1464"
                                >
                                  {ui.text("report-9-1465", "109.00")}
                                </s>
                                {ui.text("report-9-1466", " 111.50")}
                              </td>
                              <td
                                className={ui.className("report-9-1467", "r mono")}
                                data-native-key="report-9-1467"
                              >
                                {ui.text("report-9-1468", "74.40")}
                              </td>
                              <td
                                className={ui.className("report-9-1469", "r mono")}
                                data-native-key="report-9-1469"
                              >
                                {ui.text("report-9-1470", "96.40")}
                              </td>
                              <td data-native-key="report-9-1471">
                                {ui.text("report-9-1472", "2 records ")}
                                <span
                                  className={ui.className("report-9-1473", "pill warn")}
                                  data-native-key="report-9-1473"
                                >
                                  {ui.text("report-9-1474", "changed 16-Nov")}
                                </span>
                              </td>
                            </tr>
                          )}
                          {ui.visible("report-9-1475") && (
                            <tr
                              data-native-key="report-9-1475"
                              onClick={(event) => ui.activate("report-9-1475", event)}
                            >
                              <td
                                className={ui.className("report-9-1476", "nowrap")}
                                data-native-key="report-9-1476"
                              >
                                <b data-native-key="report-9-1477">{ui.text("report-9-1478", "Dec-2026")}</b>
                              </td>
                              <td
                                className={ui.className("report-9-1479", "r mono")}
                                data-native-key="report-9-1479"
                              >
                                {ui.text("report-9-1480", "129.70")}
                              </td>
                              <td data-native-key="report-9-1481">
                                <span
                                  className={ui.className("report-9-1482", "v7bar")}
                                  style={{ width: "38%" }}
                                  data-native-key="report-9-1482"
                                ></span>
                              </td>
                              <td
                                className={ui.className("report-9-1483", "r mono")}
                                data-native-key="report-9-1483"
                              >
                                {ui.text("report-9-1484", "111.50")}
                              </td>
                              <td
                                className={ui.className("report-9-1485", "r mono")}
                                data-native-key="report-9-1485"
                              >
                                {ui.text("report-9-1486", "74.80")}
                              </td>
                              <td
                                className={ui.className("report-9-1487", "r mono")}
                                data-native-key="report-9-1487"
                              >
                                {ui.text("report-9-1488", "96.90")}
                              </td>
                              <td data-native-key="report-9-1489">{ui.text("report-9-1490", "1 record")}</td>
                            </tr>
                          )}
                        </>,
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              {ui.text("report-9-1491", "\n\n  ")}
              <div
                className={ui.className("report-9-1492", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-1492"
                onClick={(event) => ui.activate("report-9-1492", event)}
              >
                <h3
                  className={ui.className("report-9-1493", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-9-1493"
                  onClick={(event) => ui.fold("report-9-1493", event)}
                >
                  {ui.text("report-9-1494", "Field activity")}
                  <button
                    type={"button"}
                    className={ui.className("report-9-1495", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-9-1495"
                    onClick={(event) => ui.activate("report-9-1495", event)}
                  ></button>
                </h3>
                <span data-native-key="report-9-1496">
                  {ui.text("report-9-1497", "Site visits from check-in / check-out")}
                </span>
              </div>
              {ui.text("report-9-1498", "\n  ")}
              <div
                className={ui.className("report-9-1499", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-1499"
                onClick={(event) => ui.activate("report-9-1499", event)}
              >
                {ui.text("report-9-1500", "\n    ")}
                <div
                  className={ui.className("report-9-1501", "rc-card v11box")}
                  data-chart={"visits"}
                  style={{}}
                  data-native-key="report-9-1501"
                  onClick={(event) => ui.activate("report-9-1501", event)}
                >
                  {ui.text("report-9-1502", "\n  ")}
                  <div
                    className={ui.className("report-9-1503", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1503"
                    onClick={(event) => ui.fold("report-9-1503", event)}
                  >
                    <div data-native-key="report-9-1504">
                      <h4
                        data-native-key="report-9-1505"
                        onClick={(event) => ui.fold("report-9-1505", event)}
                      >
                        {ui.text("report-9-1506", "Visits per month")}
                        <span className={ui.className("report-9-1507", "mk")} data-native-key="report-9-1507">
                          {ui.text("report-9-1508", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1509", "sub")} data-native-key="report-9-1509">
                        {ui.text(
                          "report-9-1510",
                          "Site visits and online meetings recorded in Field Activity",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-1511", "\n    ")}
                    <div
                      className={ui.className("report-9-1512", "rc-tools")}
                      data-native-key="report-9-1512"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1513", "on")}
                        data-native-key="report-9-1513"
                        onClick={(event) => ui.activate("report-9-1513", event)}
                      >
                        {ui.text("report-9-1514", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1515"
                        onClick={(event) => ui.activate("report-9-1515", event)}
                      >
                        {ui.text("report-9-1516", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1517"
                        onClick={(event) => ui.activate("report-9-1517", event)}
                      >
                        {ui.text("report-9-1518", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1519", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1519"
                      onClick={(event) => ui.activate("report-9-1519", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1520", "\n  ")}
                  <div className={ui.className("report-9-1521", "rc-plot")} data-native-key="report-9-1521">
                    <svg
                      viewBox={"0 0 560 224"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1522"
                      onClick={(event) => ui.activate("report-9-1522", event)}
                    >
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"198"}
                        y2={"198"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1523"
                      ></line>
                      <text
                        x={"32"}
                        y={"202"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1524"
                      >
                        {ui.text("report-9-1525", "0")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"154"}
                        y2={"154"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1526"
                      ></line>
                      <text
                        x={"32"}
                        y={"158"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1527"
                      >
                        {ui.text("report-9-1528", "250")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"110"}
                        y2={"110"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1529"
                      ></line>
                      <text
                        x={"32"}
                        y={"114"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1530"
                      >
                        {ui.text("report-9-1531", "500")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"66"}
                        y2={"66"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1532"
                      ></line>
                      <text
                        x={"32"}
                        y={"70"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1533"
                      >
                        {ui.text("report-9-1534", "750")}
                      </text>
                      <line
                        x1={"40"}
                        x2={"550"}
                        y1={"22"}
                        y2={"22"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-1535"
                      ></line>
                      <text
                        x={"32"}
                        y={"26"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"end"}
                        data-native-key="report-9-1536"
                      >
                        {ui.text("report-9-1537", "1,000")}
                      </text>
                      <g
                        className={ui.className("report-9-1538", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jun 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1538"
                        onClick={(event) => ui.activate("report-9-1538", event)}
                      >
                        <rect
                          x={"40"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1539"
                        ></rect>
                        <path
                          d={"M70.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1540"
                        ></path>
                      </g>
                      <text
                        x={"82.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1541"
                      >
                        {ui.text("report-9-1542", "Jun 26")}
                      </text>
                      <g
                        className={ui.className("report-9-1543", "mk")}
                        tabIndex={"0"}
                        data-tv={"495"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Jul 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1543"
                        onClick={(event) => ui.activate("report-9-1543", event)}
                      >
                        <rect
                          x={"125"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1544"
                        ></rect>
                        <path
                          d={"M155.5 198v-83.12a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v83.12z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1545"
                        ></path>
                      </g>
                      <text
                        x={"167.5"}
                        y={"104.88"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-9-1546"
                      >
                        {ui.text("report-9-1547", "495")}
                      </text>
                      <text
                        x={"167.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1548"
                      >
                        {ui.text("report-9-1549", "Jul 26")}
                      </text>
                      <g
                        className={ui.className("report-9-1550", "mk")}
                        tabIndex={"0"}
                        data-tv={"478"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Aug 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1550"
                        onClick={(event) => ui.activate("report-9-1550", event)}
                      >
                        <rect
                          x={"210"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1551"
                        ></rect>
                        <path
                          d={"M240.5 198v-80.128a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v80.128z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1552"
                        ></path>
                      </g>
                      <text
                        x={"252.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1553"
                      >
                        {ui.text("report-9-1554", "Aug 26")}
                      </text>
                      <g
                        className={ui.className("report-9-1555", "mk")}
                        tabIndex={"0"}
                        data-tv={"471"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Sep 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1555"
                        onClick={(event) => ui.activate("report-9-1555", event)}
                      >
                        <rect
                          x={"295"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1556"
                        ></rect>
                        <path
                          d={"M325.5 198v-78.896a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v78.896z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1557"
                        ></path>
                      </g>
                      <text
                        x={"337.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1558"
                      >
                        {ui.text("report-9-1559", "Sep 26")}
                      </text>
                      <g
                        className={ui.className("report-9-1560", "mk")}
                        tabIndex={"0"}
                        data-tv={"474"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Oct 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1560"
                        onClick={(event) => ui.activate("report-9-1560", event)}
                      >
                        <rect
                          x={"380"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1561"
                        ></rect>
                        <path
                          d={
                            "M410.5 198v-79.42399999999999a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v79.42399999999999z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1562"
                        ></path>
                      </g>
                      <text
                        x={"422.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1563"
                      >
                        {ui.text("report-9-1564", "Oct 26")}
                      </text>
                      <g
                        className={ui.className("report-9-1565", "mk")}
                        tabIndex={"0"}
                        data-tv={"457"}
                        data-tn={"visits recorded in Field Activity"}
                        data-tt={"Nov 26"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1565"
                        onClick={(event) => ui.activate("report-9-1565", event)}
                      >
                        <rect
                          x={"465"}
                          y={"22"}
                          width={"85"}
                          height={"202"}
                          fill={"transparent"}
                          data-native-key="report-9-1566"
                        ></rect>
                        <path
                          d={"M495.5 198v-76.432a4 4 0 0 1 4 -4h16a4 4 0 0 1 4 4v76.432z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1567"
                        ></path>
                      </g>
                      <text
                        x={"507.5"}
                        y={"111.568"}
                        fontSize={"11"}
                        fill={"#1F2421"}
                        textAnchor={"middle"}
                        fontWeight={"600"}
                        data-native-key="report-9-1568"
                      >
                        {ui.text("report-9-1569", "457")}
                      </text>
                      <text
                        x={"507.5"}
                        y={"216"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1570"
                      >
                        {ui.text("report-9-1571", "Nov 26")}
                      </text>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-1572", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-1572"
                  >
                    <table data-native-key="report-9-1573">
                      <thead data-native-key="report-9-1574">
                        <tr
                          data-native-key="report-9-1575"
                          onClick={(event) => ui.activate("report-9-1575", event)}
                        >
                          <th
                            className={ui.className("report-9-1576", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Month"}
                            aria-sort={"none"}
                            data-native-key="report-9-1576"
                            onClick={(event) => ui.activate("report-9-1576", event)}
                          >
                            {ui.text("report-9-1577", "Month")}
                          </th>
                          <th
                            className={ui.className("report-9-1578", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-9-1578"
                            onClick={(event) => ui.activate("report-9-1578", event)}
                          >
                            {ui.text("report-9-1579", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-1580">
                        {ui.rows(
                          "report-9-1580",
                          <>
                            {ui.visible("report-9-1581") && (
                              <tr
                                data-native-key="report-9-1581"
                                onClick={(event) => ui.activate("report-9-1581", event)}
                              >
                                <td data-native-key="report-9-1582">{ui.text("report-9-1583", "Jun 26")}</td>
                                <td data-native-key="report-9-1584">{ui.text("report-9-1585", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1586") && (
                              <tr
                                data-native-key="report-9-1586"
                                onClick={(event) => ui.activate("report-9-1586", event)}
                              >
                                <td data-native-key="report-9-1587">{ui.text("report-9-1588", "Jul 26")}</td>
                                <td data-native-key="report-9-1589">{ui.text("report-9-1590", "495")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1591") && (
                              <tr
                                data-native-key="report-9-1591"
                                onClick={(event) => ui.activate("report-9-1591", event)}
                              >
                                <td data-native-key="report-9-1592">{ui.text("report-9-1593", "Aug 26")}</td>
                                <td data-native-key="report-9-1594">{ui.text("report-9-1595", "478")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1596") && (
                              <tr
                                data-native-key="report-9-1596"
                                onClick={(event) => ui.activate("report-9-1596", event)}
                              >
                                <td data-native-key="report-9-1597">{ui.text("report-9-1598", "Sep 26")}</td>
                                <td data-native-key="report-9-1599">{ui.text("report-9-1600", "471")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1601") && (
                              <tr
                                data-native-key="report-9-1601"
                                onClick={(event) => ui.activate("report-9-1601", event)}
                              >
                                <td data-native-key="report-9-1602">{ui.text("report-9-1603", "Oct 26")}</td>
                                <td data-native-key="report-9-1604">{ui.text("report-9-1605", "474")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1606") && (
                              <tr
                                data-native-key="report-9-1606"
                                onClick={(event) => ui.activate("report-9-1606", event)}
                              >
                                <td data-native-key="report-9-1607">{ui.text("report-9-1608", "Nov 26")}</td>
                                <td data-native-key="report-9-1609">{ui.text("report-9-1610", "457")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1611", "\n    ")}
                <div
                  className={ui.className("report-9-1612", "rc-card v11box")}
                  data-chart={"outcome"}
                  style={{}}
                  data-native-key="report-9-1612"
                  onClick={(event) => ui.activate("report-9-1612", event)}
                >
                  {ui.text("report-9-1613", "\n  ")}
                  <div
                    className={ui.className("report-9-1614", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1614"
                    onClick={(event) => ui.fold("report-9-1614", event)}
                  >
                    <div data-native-key="report-9-1615">
                      <h4
                        data-native-key="report-9-1616"
                        onClick={(event) => ui.fold("report-9-1616", event)}
                      >
                        {ui.text("report-9-1617", "Visit outcomes")}
                        <span className={ui.className("report-9-1618", "mk")} data-native-key="report-9-1618">
                          {ui.text("report-9-1619", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1620", "sub")} data-native-key="report-9-1620">
                        {ui.text("report-9-1621", "What engineers recorded at check-out")}
                      </div>
                    </div>
                    {ui.text("report-9-1622", "\n    ")}
                    <div
                      className={ui.className("report-9-1623", "rc-tools")}
                      data-native-key="report-9-1623"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1624", "on")}
                        data-native-key="report-9-1624"
                        onClick={(event) => ui.activate("report-9-1624", event)}
                      >
                        {ui.text("report-9-1625", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1626"
                        onClick={(event) => ui.activate("report-9-1626", event)}
                      >
                        {ui.text("report-9-1627", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1628"
                        onClick={(event) => ui.activate("report-9-1628", event)}
                      >
                        {ui.text("report-9-1629", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1630", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1630"
                      onClick={(event) => ui.activate("report-9-1630", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1631", "\n  ")}
                  <div className={ui.className("report-9-1632", "rc-plot")} data-native-key="report-9-1632">
                    <svg
                      viewBox={"0 0 560 336"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1633"
                      onClick={(event) => ui.activate("report-9-1633", event)}
                    >
                      <g
                        className={ui.className("report-9-1634", "mk")}
                        tabIndex={"0"}
                        data-tv={"667"}
                        data-tn={"visits in the range"}
                        data-tt={"Refill / order booked"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1634"
                        onClick={(event) => ui.activate("report-9-1634", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1635"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1636"
                        >
                          {ui.text("report-9-1637", "Refill / order booked")}
                        </text>
                        <path
                          d={"M160 6h206.77200000000002a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-206.77200000000002z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1638"
                        ></path>
                        <text
                          x={"378.77200000000005"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1639"
                        >
                          {ui.text("report-9-1640", "667")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1641", "mk")}
                        tabIndex={"0"}
                        data-tv={"569"}
                        data-tn={"visits in the range"}
                        data-tt={"Follow-up fixed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1641"
                        onClick={(event) => ui.activate("report-9-1641", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1642"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1643"
                        >
                          {ui.text("report-9-1644", "Follow-up fixed")}
                        </text>
                        <path
                          d={
                            "M160 36h175.80399999999997a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-175.80399999999997z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1645"
                        ></path>
                        <text
                          x={"347.804"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1646"
                        >
                          {ui.text("report-9-1647", "569")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1648", "mk")}
                        tabIndex={"0"}
                        data-tv={"430"}
                        data-tn={"visits in the range"}
                        data-tt={"Service check done"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1648"
                        onClick={(event) => ui.activate("report-9-1648", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1649"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1650"
                        >
                          {ui.text("report-9-1651", "Service check done")}
                        </text>
                        <path
                          d={"M160 66h131.88a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-131.88z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1652"
                        ></path>
                        <text
                          x={"303.88"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1653"
                        >
                          {ui.text("report-9-1654", "430")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1655", "mk")}
                        tabIndex={"0"}
                        data-tv={"249"}
                        data-tn={"visits in the range"}
                        data-tt={"Interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1655"
                        onClick={(event) => ui.activate("report-9-1655", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1656"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1657"
                        >
                          {ui.text("report-9-1658", "Interested")}
                        </text>
                        <path
                          d={"M160 96h74.684a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-74.684z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1659"
                        ></path>
                        <text
                          x={"246.684"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1660"
                        >
                          {ui.text("report-9-1661", "249")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1662", "mk")}
                        tabIndex={"0"}
                        data-tv={"243"}
                        data-tn={"visits in the range"}
                        data-tt={"Decision maker away"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1662"
                        onClick={(event) => ui.activate("report-9-1662", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1663"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1664"
                        >
                          {ui.text("report-9-1665", "Decision maker away")}
                        </text>
                        <path
                          d={"M160 126h72.788a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-72.788z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1666"
                        ></path>
                        <text
                          x={"244.788"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1667"
                        >
                          {ui.text("report-9-1668", "243")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1669", "mk")}
                        tabIndex={"0"}
                        data-tv={"190"}
                        data-tn={"visits in the range"}
                        data-tt={"Complaint noted"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1669"
                        onClick={(event) => ui.activate("report-9-1669", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1670"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1671"
                        >
                          {ui.text("report-9-1672", "Complaint noted")}
                        </text>
                        <path
                          d={"M160 156h56.04a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-56.04z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1673"
                        ></path>
                        <text
                          x={"228.04"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1674"
                        >
                          {ui.text("report-9-1675", "190")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1676", "mk")}
                        tabIndex={"0"}
                        data-tv={"159"}
                        data-tn={"visits in the range"}
                        data-tt={"Not interested"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1676"
                        onClick={(event) => ui.activate("report-9-1676", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1677"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1678"
                        >
                          {ui.text("report-9-1679", "Not interested")}
                        </text>
                        <path
                          d={"M160 186h46.244a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-46.244z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1680"
                        ></path>
                        <text
                          x={"218.244"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1681"
                        >
                          {ui.text("report-9-1682", "159")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1683", "mk")}
                        tabIndex={"0"}
                        data-tv={"131"}
                        data-tn={"visits in the range"}
                        data-tt={"Asked for proposal"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1683"
                        onClick={(event) => ui.activate("report-9-1683", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1684"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1685"
                        >
                          {ui.text("report-9-1686", "Asked for proposal")}
                        </text>
                        <path
                          d={"M160 216h37.396a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-37.396z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1687"
                        ></path>
                        <text
                          x={"209.39600000000002"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1688"
                        >
                          {ui.text("report-9-1689", "131")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1690", "mk")}
                        tabIndex={"0"}
                        data-tv={"95"}
                        data-tn={"visits in the range"}
                        data-tt={"Quote shared"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1690"
                        onClick={(event) => ui.activate("report-9-1690", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1691"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1692"
                        >
                          {ui.text("report-9-1693", "Quote shared")}
                        </text>
                        <path
                          d={"M160 246h26.02a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-26.02z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1694"
                        ></path>
                        <text
                          x={"198.02"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1695"
                        >
                          {ui.text("report-9-1696", "95")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1697", "mk")}
                        tabIndex={"0"}
                        data-tv={"90"}
                        data-tn={"visits in the range"}
                        data-tt={"Trial agreed"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1697"
                        onClick={(event) => ui.activate("report-9-1697", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1698"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1699"
                        >
                          {ui.text("report-9-1700", "Trial agreed")}
                        </text>
                        <path
                          d={
                            "M160 276h24.439999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-24.439999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1701"
                        ></path>
                        <text
                          x={"196.44"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1702"
                        >
                          {ui.text("report-9-1703", "90")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1704", "mk")}
                        tabIndex={"0"}
                        data-tv={"23"}
                        data-tn={"visits in the range"}
                        data-tt={"Price negotiated"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1704"
                        onClick={(event) => ui.activate("report-9-1704", event)}
                      >
                        <rect
                          x={"0"}
                          y={"303"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1705"
                        ></rect>
                        <text
                          x={"0"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1706"
                        >
                          {ui.text("report-9-1707", "Price negotiated")}
                        </text>
                        <path
                          d={
                            "M160 306h3.634a3.634 3.634 0 0 1 3.634 3.634v10.732a3.634 3.634 0 0 1 -3.634 3.634h-3.634z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1708"
                        ></path>
                        <text
                          x={"175.268"}
                          y={"320"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1709"
                        >
                          {ui.text("report-9-1710", "23")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-1711", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-1711"
                  >
                    <table data-native-key="report-9-1712">
                      <thead data-native-key="report-9-1713">
                        <tr
                          data-native-key="report-9-1714"
                          onClick={(event) => ui.activate("report-9-1714", event)}
                        >
                          <th
                            className={ui.className("report-9-1715", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visit outcome"}
                            aria-sort={"none"}
                            data-native-key="report-9-1715"
                            onClick={(event) => ui.activate("report-9-1715", event)}
                          >
                            {ui.text("report-9-1716", "Visit outcome")}
                          </th>
                          <th
                            className={ui.className("report-9-1717", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-9-1717"
                            onClick={(event) => ui.activate("report-9-1717", event)}
                          >
                            {ui.text("report-9-1718", "Visits")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-1719">
                        {ui.rows(
                          "report-9-1719",
                          <>
                            {ui.visible("report-9-1720") && (
                              <tr
                                data-native-key="report-9-1720"
                                onClick={(event) => ui.activate("report-9-1720", event)}
                              >
                                <td data-native-key="report-9-1721">
                                  {ui.text("report-9-1722", "Refill / order booked")}
                                </td>
                                <td data-native-key="report-9-1723">{ui.text("report-9-1724", "667")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1725") && (
                              <tr
                                data-native-key="report-9-1725"
                                onClick={(event) => ui.activate("report-9-1725", event)}
                              >
                                <td data-native-key="report-9-1726">
                                  {ui.text("report-9-1727", "Follow-up fixed")}
                                </td>
                                <td data-native-key="report-9-1728">{ui.text("report-9-1729", "569")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1730") && (
                              <tr
                                data-native-key="report-9-1730"
                                onClick={(event) => ui.activate("report-9-1730", event)}
                              >
                                <td data-native-key="report-9-1731">
                                  {ui.text("report-9-1732", "Service check done")}
                                </td>
                                <td data-native-key="report-9-1733">{ui.text("report-9-1734", "430")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1735") && (
                              <tr
                                data-native-key="report-9-1735"
                                onClick={(event) => ui.activate("report-9-1735", event)}
                              >
                                <td data-native-key="report-9-1736">
                                  {ui.text("report-9-1737", "Interested")}
                                </td>
                                <td data-native-key="report-9-1738">{ui.text("report-9-1739", "249")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1740") && (
                              <tr
                                data-native-key="report-9-1740"
                                onClick={(event) => ui.activate("report-9-1740", event)}
                              >
                                <td data-native-key="report-9-1741">
                                  {ui.text("report-9-1742", "Decision maker away")}
                                </td>
                                <td data-native-key="report-9-1743">{ui.text("report-9-1744", "243")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1745") && (
                              <tr
                                data-native-key="report-9-1745"
                                onClick={(event) => ui.activate("report-9-1745", event)}
                              >
                                <td data-native-key="report-9-1746">
                                  {ui.text("report-9-1747", "Complaint noted")}
                                </td>
                                <td data-native-key="report-9-1748">{ui.text("report-9-1749", "190")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1750") && (
                              <tr
                                data-native-key="report-9-1750"
                                onClick={(event) => ui.activate("report-9-1750", event)}
                              >
                                <td data-native-key="report-9-1751">
                                  {ui.text("report-9-1752", "Not interested")}
                                </td>
                                <td data-native-key="report-9-1753">{ui.text("report-9-1754", "159")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1755") && (
                              <tr
                                data-native-key="report-9-1755"
                                onClick={(event) => ui.activate("report-9-1755", event)}
                              >
                                <td data-native-key="report-9-1756">
                                  {ui.text("report-9-1757", "Asked for proposal")}
                                </td>
                                <td data-native-key="report-9-1758">{ui.text("report-9-1759", "131")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1760") && (
                              <tr
                                data-native-key="report-9-1760"
                                onClick={(event) => ui.activate("report-9-1760", event)}
                              >
                                <td data-native-key="report-9-1761">
                                  {ui.text("report-9-1762", "Quote shared")}
                                </td>
                                <td data-native-key="report-9-1763">{ui.text("report-9-1764", "95")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1765") && (
                              <tr
                                data-native-key="report-9-1765"
                                onClick={(event) => ui.activate("report-9-1765", event)}
                              >
                                <td data-native-key="report-9-1766">
                                  {ui.text("report-9-1767", "Trial agreed")}
                                </td>
                                <td data-native-key="report-9-1768">{ui.text("report-9-1769", "90")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-1770") && (
                              <tr
                                data-native-key="report-9-1770"
                                onClick={(event) => ui.activate("report-9-1770", event)}
                              >
                                <td data-native-key="report-9-1771">
                                  {ui.text("report-9-1772", "Price negotiated")}
                                </td>
                                <td data-native-key="report-9-1773">{ui.text("report-9-1774", "23")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1775", "\n    ")}
                <div
                  className={ui.className("report-9-1776", "rc-card v11box")}
                  data-chart={"engineer"}
                  style={{}}
                  data-native-key="report-9-1776"
                  onClick={(event) => ui.activate("report-9-1776", event)}
                >
                  {ui.text("report-9-1777", "\n  ")}
                  <div
                    className={ui.className("report-9-1778", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1778"
                    onClick={(event) => ui.fold("report-9-1778", event)}
                  >
                    <div data-native-key="report-9-1779">
                      <h4
                        data-native-key="report-9-1780"
                        onClick={(event) => ui.fold("report-9-1780", event)}
                      >
                        {ui.text("report-9-1781", "Visits by engineer")}
                        <span className={ui.className("report-9-1782", "mk")} data-native-key="report-9-1782">
                          {ui.text("report-9-1783", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1784", "sub")} data-native-key="report-9-1784">
                        {ui.text(
                          "report-9-1785",
                          "With the share of check-ins made inside the 200 m site radius",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-1786", "\n    ")}
                    <div
                      className={ui.className("report-9-1787", "rc-tools")}
                      data-native-key="report-9-1787"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1788", "on")}
                        data-native-key="report-9-1788"
                        onClick={(event) => ui.activate("report-9-1788", event)}
                      >
                        {ui.text("report-9-1789", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1790"
                        onClick={(event) => ui.activate("report-9-1790", event)}
                      >
                        {ui.text("report-9-1791", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1792"
                        onClick={(event) => ui.activate("report-9-1792", event)}
                      >
                        {ui.text("report-9-1793", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1794", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1794"
                      onClick={(event) => ui.activate("report-9-1794", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1795", "\n  ")}
                  <div className={ui.className("report-9-1796", "rc-plot")} data-native-key="report-9-1796">
                    <svg
                      viewBox={"0 0 560 186"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1797"
                      onClick={(event) => ui.activate("report-9-1797", event)}
                    >
                      <g
                        className={ui.className("report-9-1798", "mk")}
                        tabIndex={"0"}
                        data-tv={"528"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (432 of 495)"}
                        data-tt={"Akshay"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1798"
                        onClick={(event) => ui.activate("report-9-1798", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1799"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1800"
                        >
                          {ui.text("report-9-1801", "Akshay")}
                        </text>
                        <path
                          d={"M130 6h101.60000000000001a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-101.60000000000001z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1802"
                        ></path>
                        <text
                          x={"243.60000000000002"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1803"
                        >
                          {ui.text("report-9-1804", "528 visits")}
                        </text>
                        <text
                          x={"319.6"}
                          y={"20"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-1805"
                        >
                          {ui.text("report-9-1806", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1807", "mk")}
                        tabIndex={"0"}
                        data-tv={"519"}
                        data-tn={"90 % of site check-ins inside the 200 m radius (433 of 479)"}
                        data-tt={"Sneha Verma"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1807"
                        onClick={(event) => ui.activate("report-9-1807", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1808"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1809"
                        >
                          {ui.text("report-9-1810", "Sneha Verma")}
                        </text>
                        <path
                          d={"M130 36h99.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-99.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1811"
                        ></path>
                        <text
                          x={"241.8"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1812"
                        >
                          {ui.text("report-9-1813", "519 visits")}
                        </text>
                        <text
                          x={"317.8"}
                          y={"50"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-1814"
                        >
                          {ui.text("report-9-1815", "· 90 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1816", "mk")}
                        tabIndex={"0"}
                        data-tv={"511"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (401 of 462)"}
                        data-tt={"Ravi Kumar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1816"
                        onClick={(event) => ui.activate("report-9-1816", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1817"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1818"
                        >
                          {ui.text("report-9-1819", "Ravi Kumar")}
                        </text>
                        <path
                          d={"M130 66h98.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-98.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1820"
                        ></path>
                        <text
                          x={"240.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1821"
                        >
                          {ui.text("report-9-1822", "511 visits")}
                        </text>
                        <text
                          x={"316.2"}
                          y={"80"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-1823"
                        >
                          {ui.text("report-9-1824", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1825", "mk")}
                        tabIndex={"0"}
                        data-tv={"507"}
                        data-tn={"85 % of site check-ins inside the 200 m radius (401 of 474)"}
                        data-tt={"Priya"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1825"
                        onClick={(event) => ui.activate("report-9-1825", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1826"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1827"
                        >
                          {ui.text("report-9-1828", "Priya")}
                        </text>
                        <path
                          d={"M130 96h97.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-97.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1829"
                        ></path>
                        <text
                          x={"239.4"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1830"
                        >
                          {ui.text("report-9-1831", "507 visits")}
                        </text>
                        <text
                          x={"315.4"}
                          y={"110"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-1832"
                        >
                          {ui.text("report-9-1833", "· 85 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1834", "mk")}
                        tabIndex={"0"}
                        data-tv={"487"}
                        data-tn={"87 % of site check-ins inside the 200 m radius (398 of 456)"}
                        data-tt={"Amit Patil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1834"
                        onClick={(event) => ui.activate("report-9-1834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1835"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1836"
                        >
                          {ui.text("report-9-1837", "Amit Patil")}
                        </text>
                        <path
                          d={"M130 126h93.39999999999999a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-93.39999999999999z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1838"
                        ></path>
                        <text
                          x={"235.39999999999998"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1839"
                        >
                          {ui.text("report-9-1840", "487 visits")}
                        </text>
                        <text
                          x={"311.4"}
                          y={"140"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-1841"
                        >
                          {ui.text("report-9-1842", "· 87 % of check-ins inside radius")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1843", "mk")}
                        tabIndex={"0"}
                        data-tv={"294"}
                        data-tn={"86 % of site check-ins inside the 200 m radius (227 of 264)"}
                        data-tt={"Anil"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-1843"
                        onClick={(event) => ui.activate("report-9-1843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-1844"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-1845"
                        >
                          {ui.text("report-9-1846", "Anil")}
                        </text>
                        <path
                          d={"M130 156h54.8a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-54.8z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-1847"
                        ></path>
                        <text
                          x={"196.8"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-1848"
                        >
                          {ui.text("report-9-1849", "294 visits")}
                        </text>
                        <text
                          x={"272.8"}
                          y={"170"}
                          fontSize={"10.5"}
                          fill={"#8A847C"}
                          textAnchor={"start"}
                          data-native-key="report-9-1850"
                        >
                          {ui.text("report-9-1851", "· 86 % of check-ins inside radius")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-1852", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-1852"
                  >
                    <table data-native-key="report-9-1853">
                      <thead data-native-key="report-9-1854">
                        <tr
                          data-native-key="report-9-1855"
                          onClick={(event) => ui.activate("report-9-1855", event)}
                        >
                          <th
                            className={ui.className("report-9-1856", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Engineer"}
                            aria-sort={"none"}
                            data-native-key="report-9-1856"
                            onClick={(event) => ui.activate("report-9-1856", event)}
                          >
                            {ui.text("report-9-1857", "Engineer")}
                          </th>
                          <th
                            className={ui.className("report-9-1858", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Visits"}
                            aria-sort={"none"}
                            data-native-key="report-9-1858"
                            onClick={(event) => ui.activate("report-9-1858", event)}
                          >
                            {ui.text("report-9-1859", "Visits")}
                          </th>
                          <th
                            className={ui.className("report-9-1860", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Site check-ins inside 200 m"}
                            aria-sort={"none"}
                            data-native-key="report-9-1860"
                            onClick={(event) => ui.activate("report-9-1860", event)}
                          >
                            {ui.text("report-9-1861", "Site check-ins inside 200 m")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-1862">
                        {ui.rows(
                          "report-9-1862",
                          <>
                            {ui.visible("report-9-1863") && (
                              <tr
                                data-native-key="report-9-1863"
                                onClick={(event) => ui.activate("report-9-1863", event)}
                              >
                                <td data-native-key="report-9-1864">{ui.text("report-9-1865", "Akshay")}</td>
                                <td data-native-key="report-9-1866">{ui.text("report-9-1867", "528")}</td>
                                <td data-native-key="report-9-1868">
                                  {ui.text("report-9-1869", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1870") && (
                              <tr
                                data-native-key="report-9-1870"
                                onClick={(event) => ui.activate("report-9-1870", event)}
                              >
                                <td data-native-key="report-9-1871">
                                  {ui.text("report-9-1872", "Sneha Verma")}
                                </td>
                                <td data-native-key="report-9-1873">{ui.text("report-9-1874", "519")}</td>
                                <td data-native-key="report-9-1875">
                                  {ui.text("report-9-1876", "90 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1877") && (
                              <tr
                                data-native-key="report-9-1877"
                                onClick={(event) => ui.activate("report-9-1877", event)}
                              >
                                <td data-native-key="report-9-1878">
                                  {ui.text("report-9-1879", "Ravi Kumar")}
                                </td>
                                <td data-native-key="report-9-1880">{ui.text("report-9-1881", "511")}</td>
                                <td data-native-key="report-9-1882">
                                  {ui.text("report-9-1883", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1884") && (
                              <tr
                                data-native-key="report-9-1884"
                                onClick={(event) => ui.activate("report-9-1884", event)}
                              >
                                <td data-native-key="report-9-1885">{ui.text("report-9-1886", "Priya")}</td>
                                <td data-native-key="report-9-1887">{ui.text("report-9-1888", "507")}</td>
                                <td data-native-key="report-9-1889">
                                  {ui.text("report-9-1890", "85 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1891") && (
                              <tr
                                data-native-key="report-9-1891"
                                onClick={(event) => ui.activate("report-9-1891", event)}
                              >
                                <td data-native-key="report-9-1892">
                                  {ui.text("report-9-1893", "Amit Patil")}
                                </td>
                                <td data-native-key="report-9-1894">{ui.text("report-9-1895", "487")}</td>
                                <td data-native-key="report-9-1896">
                                  {ui.text("report-9-1897", "87 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-1898") && (
                              <tr
                                data-native-key="report-9-1898"
                                onClick={(event) => ui.activate("report-9-1898", event)}
                              >
                                <td data-native-key="report-9-1899">{ui.text("report-9-1900", "Anil")}</td>
                                <td data-native-key="report-9-1901">{ui.text("report-9-1902", "294")}</td>
                                <td data-native-key="report-9-1903">
                                  {ui.text("report-9-1904", "86 % of check-ins inside radius")}
                                </td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-1905", "\n    ")}
                <div
                  className={ui.className("report-9-1906", "rc-card v11box")}
                  data-chart={"heat"}
                  style={{}}
                  data-native-key="report-9-1906"
                  onClick={(event) => ui.activate("report-9-1906", event)}
                >
                  {ui.text("report-9-1907", "\n  ")}
                  <div
                    className={ui.className("report-9-1908", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-1908"
                    onClick={(event) => ui.fold("report-9-1908", event)}
                  >
                    <div data-native-key="report-9-1909">
                      <h4
                        data-native-key="report-9-1910"
                        onClick={(event) => ui.fold("report-9-1910", event)}
                      >
                        {ui.text("report-9-1911", "When visits happen")}
                        <span className={ui.className("report-9-1912", "mk")} data-native-key="report-9-1912">
                          {ui.text("report-9-1913", "6")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-1914", "sub")} data-native-key="report-9-1914">
                        {ui.text("report-9-1915", "Visits by weekday and time of day")}
                      </div>
                    </div>
                    {ui.text("report-9-1916", "\n    ")}
                    <div
                      className={ui.className("report-9-1917", "rc-tools")}
                      data-native-key="report-9-1917"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-1918", "on")}
                        data-native-key="report-9-1918"
                        onClick={(event) => ui.activate("report-9-1918", event)}
                      >
                        {ui.text("report-9-1919", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-1920"
                        onClick={(event) => ui.activate("report-9-1920", event)}
                      >
                        {ui.text("report-9-1921", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-1922"
                        onClick={(event) => ui.activate("report-9-1922", event)}
                      >
                        {ui.text("report-9-1923", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-1924", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-1924"
                      onClick={(event) => ui.activate("report-9-1924", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-1925", "\n  ")}
                  <div className={ui.className("report-9-1926", "rc-plot")} data-native-key="report-9-1926">
                    <svg
                      viewBox={"0 0 560 220"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-1927"
                      onClick={(event) => ui.activate("report-9-1927", event)}
                    >
                      <text
                        x={"95.6"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1928"
                      >
                        {ui.text("report-9-1929", "8–10")}
                      </text>
                      <text
                        x={"198.79999999999998"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1930"
                      >
                        {ui.text("report-9-1931", "10–12")}
                      </text>
                      <text
                        x={"302"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1932"
                      >
                        {ui.text("report-9-1933", "12–2")}
                      </text>
                      <text
                        x={"405.20000000000005"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1934"
                      >
                        {ui.text("report-9-1935", "2–4")}
                      </text>
                      <text
                        x={"508.40000000000003"}
                        y={"12"}
                        fontSize={"10.5"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-1936"
                      >
                        {ui.text("report-9-1937", "4–6")}
                      </text>
                      <text
                        x={"0"}
                        y={"42"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-9-1938"
                      >
                        {ui.text("report-9-1939", "Mon")}
                      </text>
                      <g
                        className={ui.className("report-9-1940", "mk")}
                        tabIndex={"0"}
                        data-tv={"30 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Mon"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-1940"
                        onClick={(event) => ui.activate("report-9-1940", event)}
                      >
                        <rect
                          x={"45"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-1941"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1942"
                        >
                          {ui.text("report-9-1943", "30")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1944", "mk")}
                        tabIndex={"0"}
                        data-tv={"237 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Mon"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-1944"
                        onClick={(event) => ui.activate("report-9-1944", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-1945"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1946"
                        >
                          {ui.text("report-9-1947", "237")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1948", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Mon"}
                        data-tc={"#3f8663"}
                        data-native-key="report-9-1948"
                        onClick={(event) => ui.activate("report-9-1948", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-9-1949"
                        ></rect>
                        <text
                          x={"302"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1950"
                        >
                          {ui.text("report-9-1951", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1952", "mk")}
                        tabIndex={"0"}
                        data-tv={"69 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Mon"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-9-1952"
                        onClick={(event) => ui.activate("report-9-1952", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-9-1953"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1954"
                        >
                          {ui.text("report-9-1955", "69")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1956", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Mon"}
                        data-tc={"#e6efea"}
                        data-native-key="report-9-1956"
                        onClick={(event) => ui.activate("report-9-1956", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"23"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-9-1957"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"42"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1958"
                        >
                          {ui.text("report-9-1959", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"74"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-9-1960"
                      >
                        {ui.text("report-9-1961", "Tue")}
                      </text>
                      <g
                        className={ui.className("report-9-1962", "mk")}
                        tabIndex={"0"}
                        data-tv={"25 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-1962"
                        onClick={(event) => ui.activate("report-9-1962", event)}
                      >
                        <rect
                          x={"45"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-1963"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1964"
                        >
                          {ui.text("report-9-1965", "25")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1966", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Tue"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-1966"
                        onClick={(event) => ui.activate("report-9-1966", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-1967"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1968"
                        >
                          {ui.text("report-9-1969", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1970", "mk")}
                        tabIndex={"0"}
                        data-tv={"148 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Tue"}
                        data-tc={"#3f8663"}
                        data-native-key="report-9-1970"
                        onClick={(event) => ui.activate("report-9-1970", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-9-1971"
                        ></rect>
                        <text
                          x={"302"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1972"
                        >
                          {ui.text("report-9-1973", "148")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1974", "mk")}
                        tabIndex={"0"}
                        data-tv={"58 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Tue"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-9-1974"
                        onClick={(event) => ui.activate("report-9-1974", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-9-1975"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1976"
                        >
                          {ui.text("report-9-1977", "58")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1978", "mk")}
                        tabIndex={"0"}
                        data-tv={"1 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Tue"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-1978"
                        onClick={(event) => ui.activate("report-9-1978", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"55"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-1979"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"74"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1980"
                        >
                          {ui.text("report-9-1981", "1")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"106"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-9-1982"
                      >
                        {ui.text("report-9-1983", "Wed")}
                      </text>
                      <g
                        className={ui.className("report-9-1984", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Wed"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-1984"
                        onClick={(event) => ui.activate("report-9-1984", event)}
                      >
                        <rect
                          x={"45"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-1985"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1986"
                        >
                          {ui.text("report-9-1987", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1988", "mk")}
                        tabIndex={"0"}
                        data-tv={"235 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Wed"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-1988"
                        onClick={(event) => ui.activate("report-9-1988", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-1989"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1990"
                        >
                          {ui.text("report-9-1991", "235")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1992", "mk")}
                        tabIndex={"0"}
                        data-tv={"153 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Wed"}
                        data-tc={"#3f8663"}
                        data-native-key="report-9-1992"
                        onClick={(event) => ui.activate("report-9-1992", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-9-1993"
                        ></rect>
                        <text
                          x={"302"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1994"
                        >
                          {ui.text("report-9-1995", "153")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-1996", "mk")}
                        tabIndex={"0"}
                        data-tv={"63 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Wed"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-9-1996"
                        onClick={(event) => ui.activate("report-9-1996", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-9-1997"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-1998"
                        >
                          {ui.text("report-9-1999", "63")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2000", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Wed"}
                        data-tc={"#e6efea"}
                        data-native-key="report-9-2000"
                        onClick={(event) => ui.activate("report-9-2000", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"87"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-9-2001"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2002"
                        >
                          {ui.text("report-9-2003", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"138"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-9-2004"
                      >
                        {ui.text("report-9-2005", "Thu")}
                      </text>
                      <g
                        className={ui.className("report-9-2006", "mk")}
                        tabIndex={"0"}
                        data-tv={"28 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Thu"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-2006"
                        onClick={(event) => ui.activate("report-9-2006", event)}
                      >
                        <rect
                          x={"45"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-2007"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2008"
                        >
                          {ui.text("report-9-2009", "28")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2010", "mk")}
                        tabIndex={"0"}
                        data-tv={"232 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Thu"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-2010"
                        onClick={(event) => ui.activate("report-9-2010", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-2011"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2012"
                        >
                          {ui.text("report-9-2013", "232")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2014", "mk")}
                        tabIndex={"0"}
                        data-tv={"147 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Thu"}
                        data-tc={"#3f8663"}
                        data-native-key="report-9-2014"
                        onClick={(event) => ui.activate("report-9-2014", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-9-2015"
                        ></rect>
                        <text
                          x={"302"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2016"
                        >
                          {ui.text("report-9-2017", "147")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2018", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Thu"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-9-2018"
                        onClick={(event) => ui.activate("report-9-2018", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-9-2019"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2020"
                        >
                          {ui.text("report-9-2021", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2022", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Thu"}
                        data-tc={"#e6efea"}
                        data-native-key="report-9-2022"
                        onClick={(event) => ui.activate("report-9-2022", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"119"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-9-2023"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"138"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2024"
                        >
                          {ui.text("report-9-2025", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"170"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-9-2026"
                      >
                        {ui.text("report-9-2027", "Fri")}
                      </text>
                      <g
                        className={ui.className("report-9-2028", "mk")}
                        tabIndex={"0"}
                        data-tv={"18 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Fri"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-2028"
                        onClick={(event) => ui.activate("report-9-2028", event)}
                      >
                        <rect
                          x={"45"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-2029"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2030"
                        >
                          {ui.text("report-9-2031", "18")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2032", "mk")}
                        tabIndex={"0"}
                        data-tv={"238 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Fri"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-2032"
                        onClick={(event) => ui.activate("report-9-2032", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-2033"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2034"
                        >
                          {ui.text("report-9-2035", "238")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2036", "mk")}
                        tabIndex={"0"}
                        data-tv={"150 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Fri"}
                        data-tc={"#3f8663"}
                        data-native-key="report-9-2036"
                        onClick={(event) => ui.activate("report-9-2036", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-9-2037"
                        ></rect>
                        <text
                          x={"302"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2038"
                        >
                          {ui.text("report-9-2039", "150")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2040", "mk")}
                        tabIndex={"0"}
                        data-tv={"68 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Fri"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-9-2040"
                        onClick={(event) => ui.activate("report-9-2040", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-9-2041"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2042"
                        >
                          {ui.text("report-9-2043", "68")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2044", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Fri"}
                        data-tc={"#e6efea"}
                        data-native-key="report-9-2044"
                        onClick={(event) => ui.activate("report-9-2044", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"151"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-9-2045"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"170"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2046"
                        >
                          {ui.text("report-9-2047", "0")}
                        </text>
                      </g>
                      <text
                        x={"0"}
                        y={"202"}
                        fontSize={"11.5"}
                        fill={"#1F2421"}
                        textAnchor={"start"}
                        data-native-key="report-9-2048"
                      >
                        {ui.text("report-9-2049", "Sat")}
                      </text>
                      <g
                        className={ui.className("report-9-2050", "mk")}
                        tabIndex={"0"}
                        data-tv={"19 visits"}
                        data-tn={"8–10 h"}
                        data-tt={"Sat"}
                        data-tc={"#c3dccf"}
                        data-native-key="report-9-2050"
                        onClick={(event) => ui.activate("report-9-2050", event)}
                      >
                        <rect
                          x={"45"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#c3dccf"}
                          data-native-key="report-9-2051"
                        ></rect>
                        <text
                          x={"95.6"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2052"
                        >
                          {ui.text("report-9-2053", "19")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2054", "mk")}
                        tabIndex={"0"}
                        data-tv={"236 visits"}
                        data-tn={"10–12 h"}
                        data-tt={"Sat"}
                        data-tc={"#0f3d27"}
                        data-native-key="report-9-2054"
                        onClick={(event) => ui.activate("report-9-2054", event)}
                      >
                        <rect
                          x={"148.2"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#0f3d27"}
                          data-native-key="report-9-2055"
                        ></rect>
                        <text
                          x={"198.79999999999998"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2056"
                        >
                          {ui.text("report-9-2057", "236")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2058", "mk")}
                        tabIndex={"0"}
                        data-tv={"149 visits"}
                        data-tn={"12–2 h"}
                        data-tt={"Sat"}
                        data-tc={"#3f8663"}
                        data-native-key="report-9-2058"
                        onClick={(event) => ui.activate("report-9-2058", event)}
                      >
                        <rect
                          x={"251.4"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#3f8663"}
                          data-native-key="report-9-2059"
                        ></rect>
                        <text
                          x={"302"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#fff"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2060"
                        >
                          {ui.text("report-9-2061", "149")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2062", "mk")}
                        tabIndex={"0"}
                        data-tv={"60 visits"}
                        data-tn={"2–4 h"}
                        data-tt={"Sat"}
                        data-tc={"#98c2ab"}
                        data-native-key="report-9-2062"
                        onClick={(event) => ui.activate("report-9-2062", event)}
                      >
                        <rect
                          x={"354.6"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#98c2ab"}
                          data-native-key="report-9-2063"
                        ></rect>
                        <text
                          x={"405.20000000000005"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2064"
                        >
                          {ui.text("report-9-2065", "60")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2066", "mk")}
                        tabIndex={"0"}
                        data-tv={"0 visits"}
                        data-tn={"4–6 h"}
                        data-tt={"Sat"}
                        data-tc={"#e6efea"}
                        data-native-key="report-9-2066"
                        onClick={(event) => ui.activate("report-9-2066", event)}
                      >
                        <rect
                          x={"457.8"}
                          y={"183"}
                          width={"101.2"}
                          height={"30"}
                          rx={"4"}
                          fill={"#e6efea"}
                          data-native-key="report-9-2067"
                        ></rect>
                        <text
                          x={"508.40000000000003"}
                          y={"202"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"middle"}
                          fontWeight={"600"}
                          data-native-key="report-9-2068"
                        >
                          {ui.text("report-9-2069", "0")}
                        </text>
                      </g>
                    </svg>
                    <div
                      className={ui.className("report-9-2070", "rc-scale")}
                      data-native-key="report-9-2070"
                    >
                      <span data-native-key="report-9-2071">{ui.text("report-9-2072", "fewer")}</span>
                      <i style={{ background: "#e6efea" }} data-native-key="report-9-2073"></i>
                      <i style={{ background: "#c3dccf" }} data-native-key="report-9-2074"></i>
                      <i style={{ background: "#98c2ab" }} data-native-key="report-9-2075"></i>
                      <i style={{ background: "#6ba587" }} data-native-key="report-9-2076"></i>
                      <i style={{ background: "#3f8663" }} data-native-key="report-9-2077"></i>
                      <i style={{ background: "#1b5e3f" }} data-native-key="report-9-2078"></i>
                      <i style={{ background: "#0f3d27" }} data-native-key="report-9-2079"></i>
                      <span data-native-key="report-9-2080">{ui.text("report-9-2081", "more visits")}</span>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-2082", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-2082"
                  >
                    <table data-native-key="report-9-2083">
                      <thead data-native-key="report-9-2084">
                        <tr
                          data-native-key="report-9-2085"
                          onClick={(event) => ui.activate("report-9-2085", event)}
                        >
                          <th
                            className={ui.className("report-9-2086", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Day"}
                            aria-sort={"none"}
                            data-native-key="report-9-2086"
                            onClick={(event) => ui.activate("report-9-2086", event)}
                          >
                            {ui.text("report-9-2087", "Day")}
                          </th>
                          <th
                            className={ui.className("report-9-2088", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 8–10 h"}
                            aria-sort={"none"}
                            data-native-key="report-9-2088"
                            onClick={(event) => ui.activate("report-9-2088", event)}
                          >
                            {ui.text("report-9-2089", "8–10 h")}
                          </th>
                          <th
                            className={ui.className("report-9-2090", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 10–12 h"}
                            aria-sort={"none"}
                            data-native-key="report-9-2090"
                            onClick={(event) => ui.activate("report-9-2090", event)}
                          >
                            {ui.text("report-9-2091", "10–12 h")}
                          </th>
                          <th
                            className={ui.className("report-9-2092", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 12–2 h"}
                            aria-sort={"none"}
                            data-native-key="report-9-2092"
                            onClick={(event) => ui.activate("report-9-2092", event)}
                          >
                            {ui.text("report-9-2093", "12–2 h")}
                          </th>
                          <th
                            className={ui.className("report-9-2094", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 2–4 h"}
                            aria-sort={"none"}
                            data-native-key="report-9-2094"
                            onClick={(event) => ui.activate("report-9-2094", event)}
                          >
                            {ui.text("report-9-2095", "2–4 h")}
                          </th>
                          <th
                            className={ui.className("report-9-2096", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by 4–6 h"}
                            aria-sort={"none"}
                            data-native-key="report-9-2096"
                            onClick={(event) => ui.activate("report-9-2096", event)}
                          >
                            {ui.text("report-9-2097", "4–6 h")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-2098">
                        {ui.rows(
                          "report-9-2098",
                          <>
                            {ui.visible("report-9-2099") && (
                              <tr
                                data-native-key="report-9-2099"
                                onClick={(event) => ui.activate("report-9-2099", event)}
                              >
                                <td data-native-key="report-9-2100">{ui.text("report-9-2101", "Mon")}</td>
                                <td data-native-key="report-9-2102">{ui.text("report-9-2103", "30")}</td>
                                <td data-native-key="report-9-2104">{ui.text("report-9-2105", "237")}</td>
                                <td data-native-key="report-9-2106">{ui.text("report-9-2107", "150")}</td>
                                <td data-native-key="report-9-2108">{ui.text("report-9-2109", "69")}</td>
                                <td data-native-key="report-9-2110">{ui.text("report-9-2111", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2112") && (
                              <tr
                                data-native-key="report-9-2112"
                                onClick={(event) => ui.activate("report-9-2112", event)}
                              >
                                <td data-native-key="report-9-2113">{ui.text("report-9-2114", "Tue")}</td>
                                <td data-native-key="report-9-2115">{ui.text("report-9-2116", "25")}</td>
                                <td data-native-key="report-9-2117">{ui.text("report-9-2118", "236")}</td>
                                <td data-native-key="report-9-2119">{ui.text("report-9-2120", "148")}</td>
                                <td data-native-key="report-9-2121">{ui.text("report-9-2122", "58")}</td>
                                <td data-native-key="report-9-2123">{ui.text("report-9-2124", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2125") && (
                              <tr
                                data-native-key="report-9-2125"
                                onClick={(event) => ui.activate("report-9-2125", event)}
                              >
                                <td data-native-key="report-9-2126">{ui.text("report-9-2127", "Wed")}</td>
                                <td data-native-key="report-9-2128">{ui.text("report-9-2129", "28")}</td>
                                <td data-native-key="report-9-2130">{ui.text("report-9-2131", "235")}</td>
                                <td data-native-key="report-9-2132">{ui.text("report-9-2133", "153")}</td>
                                <td data-native-key="report-9-2134">{ui.text("report-9-2135", "63")}</td>
                                <td data-native-key="report-9-2136">{ui.text("report-9-2137", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2138") && (
                              <tr
                                data-native-key="report-9-2138"
                                onClick={(event) => ui.activate("report-9-2138", event)}
                              >
                                <td data-native-key="report-9-2139">{ui.text("report-9-2140", "Thu")}</td>
                                <td data-native-key="report-9-2141">{ui.text("report-9-2142", "28")}</td>
                                <td data-native-key="report-9-2143">{ui.text("report-9-2144", "232")}</td>
                                <td data-native-key="report-9-2145">{ui.text("report-9-2146", "147")}</td>
                                <td data-native-key="report-9-2147">{ui.text("report-9-2148", "68")}</td>
                                <td data-native-key="report-9-2149">{ui.text("report-9-2150", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2151") && (
                              <tr
                                data-native-key="report-9-2151"
                                onClick={(event) => ui.activate("report-9-2151", event)}
                              >
                                <td data-native-key="report-9-2152">{ui.text("report-9-2153", "Fri")}</td>
                                <td data-native-key="report-9-2154">{ui.text("report-9-2155", "18")}</td>
                                <td data-native-key="report-9-2156">{ui.text("report-9-2157", "238")}</td>
                                <td data-native-key="report-9-2158">{ui.text("report-9-2159", "150")}</td>
                                <td data-native-key="report-9-2160">{ui.text("report-9-2161", "68")}</td>
                                <td data-native-key="report-9-2162">{ui.text("report-9-2163", "0")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2164") && (
                              <tr
                                data-native-key="report-9-2164"
                                onClick={(event) => ui.activate("report-9-2164", event)}
                              >
                                <td data-native-key="report-9-2165">{ui.text("report-9-2166", "Sat")}</td>
                                <td data-native-key="report-9-2167">{ui.text("report-9-2168", "19")}</td>
                                <td data-native-key="report-9-2169">{ui.text("report-9-2170", "236")}</td>
                                <td data-native-key="report-9-2171">{ui.text("report-9-2172", "149")}</td>
                                <td data-native-key="report-9-2173">{ui.text("report-9-2174", "60")}</td>
                                <td data-native-key="report-9-2175">{ui.text("report-9-2176", "0")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-2177", "\n  ")}
              </div>
              {ui.text("report-9-2178", "\n\n  ")}
              <div
                className={ui.className("report-9-2179", "rc-sec v11box")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-2179"
                onClick={(event) => ui.activate("report-9-2179", event)}
              >
                <h3
                  className={ui.className("report-9-2180", "v11h")}
                  aria-expanded={"true"}
                  tabIndex={"0"}
                  data-native-key="report-9-2180"
                  onClick={(event) => ui.fold("report-9-2180", event)}
                >
                  {ui.text("report-9-2181", "Vendors & procurement")}
                  <button
                    type={"button"}
                    className={ui.className("report-9-2182", "v11chev")}
                    aria-label={"Fold or open this box"}
                    tabIndex={"-1"}
                    data-native-key="report-9-2182"
                    onClick={(event) => ui.activate("report-9-2182", event)}
                  ></button>
                </h3>
                <span data-native-key="report-9-2183">{ui.text("report-9-2184", "The Vendors module")}</span>
              </div>
              {ui.text("report-9-2185", "\n  ")}
              <div
                className={ui.className("report-9-2186", "rc-grid")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-2186"
                onClick={(event) => ui.activate("report-9-2186", event)}
              >
                {ui.text("report-9-2187", "\n    ")}
                <div
                  className={ui.className("report-9-2188", "rc-card v11box")}
                  data-chart={"vcat"}
                  style={{}}
                  data-native-key="report-9-2188"
                  onClick={(event) => ui.activate("report-9-2188", event)}
                >
                  {ui.text("report-9-2189", "\n  ")}
                  <div
                    className={ui.className("report-9-2190", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-2190"
                    onClick={(event) => ui.fold("report-9-2190", event)}
                  >
                    <div data-native-key="report-9-2191">
                      <h4
                        data-native-key="report-9-2192"
                        onClick={(event) => ui.fold("report-9-2192", event)}
                      >
                        {ui.text("report-9-2193", "Vendors by item category")}
                        <span className={ui.className("report-9-2194", "mk")} data-native-key="report-9-2194">
                          {ui.text("report-9-2195", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-2196", "sub")} data-native-key="report-9-2196">
                        {ui.text("report-9-2197", "Active vendors that supply each category — top 10")}
                      </div>
                    </div>
                    {ui.text("report-9-2198", "\n    ")}
                    <div
                      className={ui.className("report-9-2199", "rc-tools")}
                      data-native-key="report-9-2199"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-2200", "on")}
                        data-native-key="report-9-2200"
                        onClick={(event) => ui.activate("report-9-2200", event)}
                      >
                        {ui.text("report-9-2201", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-2202"
                        onClick={(event) => ui.activate("report-9-2202", event)}
                      >
                        {ui.text("report-9-2203", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-2204"
                        onClick={(event) => ui.activate("report-9-2204", event)}
                      >
                        {ui.text("report-9-2205", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-2206", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-2206"
                      onClick={(event) => ui.activate("report-9-2206", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-2207", "\n  ")}
                  <div className={ui.className("report-9-2208", "rc-plot")} data-native-key="report-9-2208">
                    <svg
                      viewBox={"0 0 560 306"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-2209"
                      onClick={(event) => ui.activate("report-9-2209", event)}
                    >
                      <g
                        className={ui.className("report-9-2210", "mk")}
                        tabIndex={"0"}
                        data-tv={"4"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Pipes & fittings"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2210"
                        onClick={(event) => ui.activate("report-9-2210", event)}
                      >
                        <rect
                          x={"0"}
                          y={"3"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2211"
                        ></rect>
                        <text
                          x={"0"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2212"
                        >
                          {ui.text("report-9-2213", "Pipes & fittings")}
                        </text>
                        <path
                          d={"M168 6h242.4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-242.4z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2214"
                        ></path>
                        <text
                          x={"422.4"}
                          y={"20"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2215"
                        >
                          {ui.text("report-9-2216", "4")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2217", "mk")}
                        tabIndex={"0"}
                        data-tv={"3"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Valves"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2217"
                        onClick={(event) => ui.activate("report-9-2217", event)}
                      >
                        <rect
                          x={"0"}
                          y={"33"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2218"
                        ></rect>
                        <text
                          x={"0"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2219"
                        >
                          {ui.text("report-9-2220", "Valves")}
                        </text>
                        <path
                          d={
                            "M168 36h180.79999999999998a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-180.79999999999998z"
                          }
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2221"
                        ></path>
                        <text
                          x={"360.79999999999995"}
                          y={"50"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2222"
                        >
                          {ui.text("report-9-2223", "3")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2224", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Burners"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2224"
                        onClick={(event) => ui.activate("report-9-2224", event)}
                      >
                        <rect
                          x={"0"}
                          y={"63"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2225"
                        ></rect>
                        <text
                          x={"0"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2226"
                        >
                          {ui.text("report-9-2227", "Burners")}
                        </text>
                        <path
                          d={"M168 66h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2228"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"80"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2229"
                        >
                          {ui.text("report-9-2230", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2231", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Regulators"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2231"
                        onClick={(event) => ui.activate("report-9-2231", event)}
                      >
                        <rect
                          x={"0"}
                          y={"93"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2232"
                        ></rect>
                        <text
                          x={"0"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2233"
                        >
                          {ui.text("report-9-2234", "Regulators")}
                        </text>
                        <path
                          d={"M168 96h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2235"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"110"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2236"
                        >
                          {ui.text("report-9-2237", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2238", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Filters & strainers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2238"
                        onClick={(event) => ui.activate("report-9-2238", event)}
                      >
                        <rect
                          x={"0"}
                          y={"123"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2239"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2240"
                        >
                          {ui.text("report-9-2241", "Filters & strainers")}
                        </text>
                        <path
                          d={"M168 126h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2242"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2243"
                        >
                          {ui.text("report-9-2244", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2245", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Vaporisers"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2245"
                        onClick={(event) => ui.activate("report-9-2245", event)}
                      >
                        <rect
                          x={"0"}
                          y={"153"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2246"
                        ></rect>
                        <text
                          x={"0"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2247"
                        >
                          {ui.text("report-9-2248", "Vaporisers")}
                        </text>
                        <path
                          d={"M168 156h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2249"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"170"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2250"
                        >
                          {ui.text("report-9-2251", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2252", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Cylinders & LPG"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2252"
                        onClick={(event) => ui.activate("report-9-2252", event)}
                      >
                        <rect
                          x={"0"}
                          y={"183"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2253"
                        ></rect>
                        <text
                          x={"0"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2254"
                        >
                          {ui.text("report-9-2255", "Cylinders & LPG")}
                        </text>
                        <path
                          d={"M168 186h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2256"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"200"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2257"
                        >
                          {ui.text("report-9-2258", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2259", "mk")}
                        tabIndex={"0"}
                        data-tv={"2"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Civil & fabrication"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2259"
                        onClick={(event) => ui.activate("report-9-2259", event)}
                      >
                        <rect
                          x={"0"}
                          y={"213"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2260"
                        ></rect>
                        <text
                          x={"0"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2261"
                        >
                          {ui.text("report-9-2262", "Civil & fabrication")}
                        </text>
                        <path
                          d={"M168 216h119.2a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-119.2z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2263"
                        ></path>
                        <text
                          x={"299.2"}
                          y={"230"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2264"
                        >
                          {ui.text("report-9-2265", "2")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2266", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Electrical & cables"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2266"
                        onClick={(event) => ui.activate("report-9-2266", event)}
                      >
                        <rect
                          x={"0"}
                          y={"243"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2267"
                        ></rect>
                        <text
                          x={"0"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2268"
                        >
                          {ui.text("report-9-2269", "Electrical & cables")}
                        </text>
                        <path
                          d={"M168 246h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2270"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"260"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2271"
                        >
                          {ui.text("report-9-2272", "1")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2273", "mk")}
                        tabIndex={"0"}
                        data-tv={"1"}
                        data-tn={"active vendors supplying this category"}
                        data-tt={"Gauges & instruments"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2273"
                        onClick={(event) => ui.activate("report-9-2273", event)}
                      >
                        <rect
                          x={"0"}
                          y={"273"}
                          width={"560"}
                          height={"30"}
                          fill={"transparent"}
                          data-native-key="report-9-2274"
                        ></rect>
                        <text
                          x={"0"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2275"
                        >
                          {ui.text("report-9-2276", "Gauges & instruments")}
                        </text>
                        <path
                          d={"M168 276h57.6a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-57.6z"}
                          fill={"#1B5E3F"}
                          data-native-key="report-9-2277"
                        ></path>
                        <text
                          x={"237.6"}
                          y={"290"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2278"
                        >
                          {ui.text("report-9-2279", "1")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-2280", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-2280"
                  >
                    <table data-native-key="report-9-2281">
                      <thead data-native-key="report-9-2282">
                        <tr
                          data-native-key="report-9-2283"
                          onClick={(event) => ui.activate("report-9-2283", event)}
                        >
                          <th
                            className={ui.className("report-9-2284", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-9-2284"
                            onClick={(event) => ui.activate("report-9-2284", event)}
                          >
                            {ui.text("report-9-2285", "Category")}
                          </th>
                          <th
                            className={ui.className("report-9-2286", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Vendors"}
                            aria-sort={"none"}
                            data-native-key="report-9-2286"
                            onClick={(event) => ui.activate("report-9-2286", event)}
                          >
                            {ui.text("report-9-2287", "Vendors")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-2288">
                        {ui.rows(
                          "report-9-2288",
                          <>
                            {ui.visible("report-9-2289") && (
                              <tr
                                data-native-key="report-9-2289"
                                onClick={(event) => ui.activate("report-9-2289", event)}
                              >
                                <td data-native-key="report-9-2290">
                                  {ui.text("report-9-2291", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-2292">{ui.text("report-9-2293", "4")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2294") && (
                              <tr
                                data-native-key="report-9-2294"
                                onClick={(event) => ui.activate("report-9-2294", event)}
                              >
                                <td data-native-key="report-9-2295">{ui.text("report-9-2296", "Valves")}</td>
                                <td data-native-key="report-9-2297">{ui.text("report-9-2298", "3")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2299") && (
                              <tr
                                data-native-key="report-9-2299"
                                onClick={(event) => ui.activate("report-9-2299", event)}
                              >
                                <td data-native-key="report-9-2300">{ui.text("report-9-2301", "Burners")}</td>
                                <td data-native-key="report-9-2302">{ui.text("report-9-2303", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2304") && (
                              <tr
                                data-native-key="report-9-2304"
                                onClick={(event) => ui.activate("report-9-2304", event)}
                              >
                                <td data-native-key="report-9-2305">
                                  {ui.text("report-9-2306", "Regulators")}
                                </td>
                                <td data-native-key="report-9-2307">{ui.text("report-9-2308", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2309") && (
                              <tr
                                data-native-key="report-9-2309"
                                onClick={(event) => ui.activate("report-9-2309", event)}
                              >
                                <td data-native-key="report-9-2310">
                                  {ui.text("report-9-2311", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-2312">{ui.text("report-9-2313", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2314") && (
                              <tr
                                data-native-key="report-9-2314"
                                onClick={(event) => ui.activate("report-9-2314", event)}
                              >
                                <td data-native-key="report-9-2315">
                                  {ui.text("report-9-2316", "Vaporisers")}
                                </td>
                                <td data-native-key="report-9-2317">{ui.text("report-9-2318", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2319") && (
                              <tr
                                data-native-key="report-9-2319"
                                onClick={(event) => ui.activate("report-9-2319", event)}
                              >
                                <td data-native-key="report-9-2320">
                                  {ui.text("report-9-2321", "Cylinders & LPG")}
                                </td>
                                <td data-native-key="report-9-2322">{ui.text("report-9-2323", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2324") && (
                              <tr
                                data-native-key="report-9-2324"
                                onClick={(event) => ui.activate("report-9-2324", event)}
                              >
                                <td data-native-key="report-9-2325">
                                  {ui.text("report-9-2326", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-9-2327">{ui.text("report-9-2328", "2")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2329") && (
                              <tr
                                data-native-key="report-9-2329"
                                onClick={(event) => ui.activate("report-9-2329", event)}
                              >
                                <td data-native-key="report-9-2330">
                                  {ui.text("report-9-2331", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-9-2332">{ui.text("report-9-2333", "1")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2334") && (
                              <tr
                                data-native-key="report-9-2334"
                                onClick={(event) => ui.activate("report-9-2334", event)}
                              >
                                <td data-native-key="report-9-2335">
                                  {ui.text("report-9-2336", "Gauges & instruments")}
                                </td>
                                <td data-native-key="report-9-2337">{ui.text("report-9-2338", "1")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-2339", "\n    ")}
                <div
                  className={ui.className("report-9-2340", "rc-card v11box")}
                  data-chart={"cover"}
                  style={{}}
                  data-native-key="report-9-2340"
                  onClick={(event) => ui.activate("report-9-2340", event)}
                >
                  {ui.text("report-9-2341", "\n  ")}
                  <div
                    className={ui.className("report-9-2342", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-2342"
                    onClick={(event) => ui.fold("report-9-2342", event)}
                  >
                    <div data-native-key="report-9-2343">
                      <h4
                        data-native-key="report-9-2344"
                        onClick={(event) => ui.fold("report-9-2344", event)}
                      >
                        {ui.text("report-9-2345", "BOQ coverage")}
                        <span className={ui.className("report-9-2346", "mk")} data-native-key="report-9-2346">
                          {ui.text("report-9-2347", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-2348", "sub")} data-native-key="report-9-2348">
                        {ui.text(
                          "report-9-2349",
                          "Heads of the standard installation BOQ that have an active vendor",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-2350", "\n    ")}
                    <div
                      className={ui.className("report-9-2351", "rc-tools")}
                      data-native-key="report-9-2351"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-2352", "on")}
                        data-native-key="report-9-2352"
                        onClick={(event) => ui.activate("report-9-2352", event)}
                      >
                        {ui.text("report-9-2353", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-2354"
                        onClick={(event) => ui.activate("report-9-2354", event)}
                      >
                        {ui.text("report-9-2355", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-2356"
                        onClick={(event) => ui.activate("report-9-2356", event)}
                      >
                        {ui.text("report-9-2357", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-2358", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-2358"
                      onClick={(event) => ui.activate("report-9-2358", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-2359", "\n  ")}
                  <div className={ui.className("report-9-2360", "rc-plot")} data-native-key="report-9-2360">
                    <div
                      className={ui.className("report-9-2361", "rc-meter")}
                      data-native-key="report-9-2361"
                    >
                      <div className={ui.className("report-9-2362", "m-top")} data-native-key="report-9-2362">
                        <b data-native-key="report-9-2363">{ui.text("report-9-2364", "9 of 13")}</b>
                        {ui.text("report-9-2365", " heads have an active vendor")}
                        <span data-native-key="report-9-2366">{ui.text("report-9-2367", "69 %")}</span>
                      </div>
                      <div
                        className={ui.className("report-9-2368", "m-track")}
                        data-native-key="report-9-2368"
                      >
                        <i style={{ width: "69.23076923076923%" }} data-native-key="report-9-2369"></i>
                      </div>
                      <div
                        className={ui.className("report-9-2370", "m-note")}
                        data-native-key="report-9-2370"
                      >
                        {ui.text(
                          "report-9-2371",
                          "Without an active vendor: Thermal insulation · Instrumentation & telemetry · Civil & foundation · Commissioning gases. Add a vendor from the Vendors list to close the gap.",
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-2372", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-2372"
                  >
                    <table data-native-key="report-9-2373">
                      <thead data-native-key="report-9-2374">
                        <tr
                          data-native-key="report-9-2375"
                          onClick={(event) => ui.activate("report-9-2375", event)}
                        >
                          <th
                            className={ui.className("report-9-2376", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Measure"}
                            aria-sort={"none"}
                            data-native-key="report-9-2376"
                            onClick={(event) => ui.activate("report-9-2376", event)}
                          >
                            {ui.text("report-9-2377", "Measure")}
                          </th>
                          <th
                            className={ui.className("report-9-2378", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Value"}
                            aria-sort={"none"}
                            data-native-key="report-9-2378"
                            onClick={(event) => ui.activate("report-9-2378", event)}
                          >
                            {ui.text("report-9-2379", "Value")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-2380">
                        {ui.rows(
                          "report-9-2380",
                          <>
                            {ui.visible("report-9-2381") && (
                              <tr
                                data-native-key="report-9-2381"
                                onClick={(event) => ui.activate("report-9-2381", event)}
                              >
                                <td data-native-key="report-9-2382">
                                  {ui.text("report-9-2383", "Heads with an active vendor")}
                                </td>
                                <td data-native-key="report-9-2384">{ui.text("report-9-2385", "9")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2386") && (
                              <tr
                                data-native-key="report-9-2386"
                                onClick={(event) => ui.activate("report-9-2386", event)}
                              >
                                <td data-native-key="report-9-2387">
                                  {ui.text("report-9-2388", "Heads in the BOQ")}
                                </td>
                                <td data-native-key="report-9-2389">{ui.text("report-9-2390", "13")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2391") && (
                              <tr
                                data-native-key="report-9-2391"
                                onClick={(event) => ui.activate("report-9-2391", event)}
                              >
                                <td data-native-key="report-9-2392">
                                  {ui.text("report-9-2393", "Coverage")}
                                </td>
                                <td data-native-key="report-9-2394">{ui.text("report-9-2395", "69 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-2396", "\n  ")}
              </div>
              {ui.text("report-9-2397", "\n  ")}
              <div
                className={ui.className("report-9-2398", "rc-grid one")}
                data-rvd={""}
                style={{ display: "none" }}
                data-native-key="report-9-2398"
                onClick={(event) => ui.activate("report-9-2398", event)}
              >
                {ui.text("report-9-2399", "\n    ")}
                <div
                  className={ui.className("report-9-2400", "rc-card v11box")}
                  data-chart={"spread"}
                  style={{}}
                  data-native-key="report-9-2400"
                  onClick={(event) => ui.activate("report-9-2400", event)}
                >
                  {ui.text("report-9-2401", "\n  ")}
                  <div
                    className={ui.className("report-9-2402", "rc-h v11h")}
                    aria-expanded={"true"}
                    tabIndex={"0"}
                    data-native-key="report-9-2402"
                    onClick={(event) => ui.fold("report-9-2402", event)}
                  >
                    <div data-native-key="report-9-2403">
                      <h4
                        data-native-key="report-9-2404"
                        onClick={(event) => ui.fold("report-9-2404", event)}
                      >
                        {ui.text("report-9-2405", "Price spread between quotes")}
                        <span className={ui.className("report-9-2406", "mk")} data-native-key="report-9-2406">
                          {ui.text("report-9-2407", "7")}
                        </span>
                      </h4>
                      <div className={ui.className("report-9-2408", "sub")} data-native-key="report-9-2408">
                        {ui.text(
                          "report-9-2409",
                          "How far the highest quote sits above L1 — the saving from picking L1",
                        )}
                      </div>
                    </div>
                    {ui.text("report-9-2410", "\n    ")}
                    <div
                      className={ui.className("report-9-2411", "rc-tools")}
                      data-native-key="report-9-2411"
                    >
                      <button
                        type={"button"}
                        data-view={"chart"}
                        className={ui.className("report-9-2412", "on")}
                        data-native-key="report-9-2412"
                        onClick={(event) => ui.activate("report-9-2412", event)}
                      >
                        {ui.text("report-9-2413", "Chart")}
                      </button>
                      <button
                        type={"button"}
                        data-view={"table"}
                        data-native-key="report-9-2414"
                        onClick={(event) => ui.activate("report-9-2414", event)}
                      >
                        {ui.text("report-9-2415", "Table")}
                      </button>
                      <button
                        type={"button"}
                        data-csv={""}
                        title={"Download this chart's data as CSV"}
                        data-native-key="report-9-2416"
                        onClick={(event) => ui.activate("report-9-2416", event)}
                      >
                        {ui.text("report-9-2417", "CSV")}
                      </button>
                    </div>
                    <button
                      type={"button"}
                      className={ui.className("report-9-2418", "v11chev")}
                      aria-label={"Fold or open this box"}
                      tabIndex={"-1"}
                      data-native-key="report-9-2418"
                      onClick={(event) => ui.activate("report-9-2418", event)}
                    ></button>
                  </div>
                  {ui.text("report-9-2419", "\n  ")}
                  <div className={ui.className("report-9-2420", "rc-plot")} data-native-key="report-9-2420">
                    <div
                      className={ui.className("report-9-2421", "rc-legend")}
                      data-native-key="report-9-2421"
                    >
                      <span data-native-key="report-9-2422">
                        <i style={{ background: "#1B5E3F" }} data-native-key="report-9-2423"></i>
                        {ui.text("report-9-2424", "L1 (lowest quote)")}
                      </span>
                      <span data-native-key="report-9-2425">
                        <i style={{ background: "#86b59c" }} data-native-key="report-9-2426"></i>
                        {ui.text("report-9-2427", "Highest quote")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 1000 234"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", overflow: "visible", fontFamily: "var(--font-body)" }}
                      data-native-key="report-9-2428"
                      onClick={(event) => ui.activate("report-9-2428", event)}
                    >
                      <line
                        x1={"230"}
                        x2={"230"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-2429"
                      ></line>
                      <text
                        x={"230"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-2430"
                      >
                        {ui.text("report-9-2431", "L1")}
                      </text>
                      <line
                        x1={"350"}
                        x2={"350"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-2432"
                      ></line>
                      <text
                        x={"350"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-2433"
                      >
                        {ui.text("report-9-2434", "+10 %")}
                      </text>
                      <line
                        x1={"470"}
                        x2={"470"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-2435"
                      ></line>
                      <text
                        x={"470"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-2436"
                      >
                        {ui.text("report-9-2437", "+20 %")}
                      </text>
                      <line
                        x1={"590"}
                        x2={"590"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-2438"
                      ></line>
                      <text
                        x={"590"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-2439"
                      >
                        {ui.text("report-9-2440", "+30 %")}
                      </text>
                      <line
                        x1={"710"}
                        x2={"710"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-2441"
                      ></line>
                      <text
                        x={"710"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-2442"
                      >
                        {ui.text("report-9-2443", "+40 %")}
                      </text>
                      <line
                        x1={"830"}
                        x2={"830"}
                        y1={"16"}
                        y2={"228"}
                        stroke={"#EBE2CD"}
                        data-native-key="report-9-2444"
                      ></line>
                      <text
                        x={"830"}
                        y={"10"}
                        fontSize={"10"}
                        fill={"#8A847C"}
                        textAnchor={"middle"}
                        data-native-key="report-9-2445"
                      >
                        {ui.text("report-9-2446", "+50 %")}
                      </text>
                      <g
                        className={ui.className("report-9-2447", "mk")}
                        tabIndex={"0"}
                        data-tv={"+35 % above L1"}
                        data-tn={"L1 ₹18,400 · highest ₹24,900"}
                        data-tt={"Gas filter DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2447"
                        onClick={(event) => ui.activate("report-9-2447", event)}
                      >
                        <rect
                          x={"0"}
                          y={"18"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-9-2448"
                        ></rect>
                        <text
                          x={"0"}
                          y={"38"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2449"
                        >
                          {ui.text("report-9-2450", "Gas filter DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"650"}
                          y1={"34"}
                          y2={"34"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2451"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"34"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2452"
                        ></circle>
                        <circle
                          cx={"650"}
                          cy={"34"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2453"
                        ></circle>
                        <text
                          x={"662"}
                          y={"38"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2454"
                        >
                          {ui.text("report-9-2455", "₹6,500 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2456", "mk")}
                        tabIndex={"0"}
                        data-tv={"+42 % above L1"}
                        data-tn={"L1 ₹3,150 · highest ₹4,480"}
                        data-tt={"Ball valve DN50"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2456"
                        onClick={(event) => ui.activate("report-9-2456", event)}
                      >
                        <rect
                          x={"0"}
                          y={"52"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-9-2457"
                        ></rect>
                        <text
                          x={"0"}
                          y={"72"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2458"
                        >
                          {ui.text("report-9-2459", "Ball valve DN50")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"734"}
                          y1={"68"}
                          y2={"68"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2460"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"68"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2461"
                        ></circle>
                        <circle
                          cx={"734"}
                          cy={"68"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2462"
                        ></circle>
                        <text
                          x={"746"}
                          y={"72"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2463"
                        >
                          {ui.text("report-9-2464", "₹1,330 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2465", "mk")}
                        tabIndex={"0"}
                        data-tv={"+25 % above L1"}
                        data-tn={"L1 ₹9,800 · highest ₹12,250"}
                        data-tt={"Regulator 2 bar"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2465"
                        onClick={(event) => ui.activate("report-9-2465", event)}
                      >
                        <rect
                          x={"0"}
                          y={"86"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-9-2466"
                        ></rect>
                        <text
                          x={"0"}
                          y={"106"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2467"
                        >
                          {ui.text("report-9-2468", "Regulator 2 bar")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"530"}
                          y1={"102"}
                          y2={"102"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2469"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"102"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2470"
                        ></circle>
                        <circle
                          cx={"530"}
                          cy={"102"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2471"
                        ></circle>
                        <text
                          x={"542"}
                          y={"106"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2472"
                        >
                          {ui.text("report-9-2473", "₹2,450 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2474", "mk")}
                        tabIndex={"0"}
                        data-tv={"+22 % above L1"}
                        data-tn={"L1 ₹1,68,000 · highest ₹2,05,000"}
                        data-tt={"Gas train DN80"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2474"
                        onClick={(event) => ui.activate("report-9-2474", event)}
                      >
                        <rect
                          x={"0"}
                          y={"120"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-9-2475"
                        ></rect>
                        <text
                          x={"0"}
                          y={"140"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2476"
                        >
                          {ui.text("report-9-2477", "Gas train DN80")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"494"}
                          y1={"136"}
                          y2={"136"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2478"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"136"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2479"
                        ></circle>
                        <circle
                          cx={"494"}
                          cy={"136"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2480"
                        ></circle>
                        <text
                          x={"506"}
                          y={"140"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2481"
                        >
                          {ui.text("report-9-2482", "₹37,000 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2483", "mk")}
                        tabIndex={"0"}
                        data-tv={"+24 % above L1"}
                        data-tn={"L1 ₹268 · highest ₹331"}
                        data-tt={"MS pipe 1"}
                        c={""}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2483"
                        onClick={(event) => ui.activate("report-9-2483", event)}
                      >
                        <rect
                          x={"0"}
                          y={"154"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-9-2484"
                        ></rect>
                        <text
                          x={"0"}
                          y={"174"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2485"
                        >
                          {ui.text("report-9-2486", 'MS pipe 1" C class (per m)')}
                        </text>
                        <line
                          x1={"230"}
                          x2={"518"}
                          y1={"170"}
                          y2={"170"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2487"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"170"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2488"
                        ></circle>
                        <circle
                          cx={"518"}
                          cy={"170"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2489"
                        ></circle>
                        <text
                          x={"530"}
                          y={"174"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2490"
                        >
                          {ui.text("report-9-2491", "₹63 saved / unit")}
                        </text>
                      </g>
                      <g
                        className={ui.className("report-9-2492", "mk")}
                        tabIndex={"0"}
                        data-tv={"+18 % above L1"}
                        data-tn={"L1 ₹3,42,000 · highest ₹4,05,000"}
                        data-tt={"Vaporiser 150 kg/hr"}
                        data-tc={"#1B5E3F"}
                        data-native-key="report-9-2492"
                        onClick={(event) => ui.activate("report-9-2492", event)}
                      >
                        <rect
                          x={"0"}
                          y={"188"}
                          width={"1000"}
                          height={"34"}
                          fill={"transparent"}
                          data-native-key="report-9-2493"
                        ></rect>
                        <text
                          x={"0"}
                          y={"208"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2494"
                        >
                          {ui.text("report-9-2495", "Vaporiser 150 kg/hr")}
                        </text>
                        <line
                          x1={"230"}
                          x2={"446"}
                          y1={"204"}
                          y2={"204"}
                          stroke={"#86b59c"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2496"
                        ></line>
                        <circle
                          cx={"230"}
                          cy={"204"}
                          r={"5"}
                          fill={"#1B5E3F"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2497"
                        ></circle>
                        <circle
                          cx={"446"}
                          cy={"204"}
                          r={"5"}
                          fill={"#86b59c"}
                          stroke={"#fff"}
                          strokeWidth={"2"}
                          data-native-key="report-9-2498"
                        ></circle>
                        <text
                          x={"458"}
                          y={"208"}
                          fontSize={"11"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          fontWeight={"600"}
                          data-native-key="report-9-2499"
                        >
                          {ui.text("report-9-2500", "₹63,000 saved / unit")}
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-2501", "rc-table")}
                    hidden={true}
                    data-native-key="report-9-2501"
                  >
                    <table data-native-key="report-9-2502">
                      <thead data-native-key="report-9-2503">
                        <tr
                          data-native-key="report-9-2504"
                          onClick={(event) => ui.activate("report-9-2504", event)}
                        >
                          <th
                            className={ui.className("report-9-2505", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            data-native-key="report-9-2505"
                            onClick={(event) => ui.activate("report-9-2505", event)}
                          >
                            {ui.text("report-9-2506", "Item")}
                          </th>
                          <th
                            className={ui.className("report-9-2507", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by L1 ₹"}
                            aria-sort={"none"}
                            data-native-key="report-9-2507"
                            onClick={(event) => ui.activate("report-9-2507", event)}
                          >
                            {ui.text("report-9-2508", "L1 ₹")}
                          </th>
                          <th
                            className={ui.className("report-9-2509", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Highest ₹"}
                            aria-sort={"none"}
                            data-native-key="report-9-2509"
                            onClick={(event) => ui.activate("report-9-2509", event)}
                          >
                            {ui.text("report-9-2510", "Highest ₹")}
                          </th>
                          <th
                            className={ui.className("report-9-2511", "gs-h")}
                            tabIndex={"0"}
                            title={"Sort by Spread"}
                            aria-sort={"none"}
                            data-native-key="report-9-2511"
                            onClick={(event) => ui.activate("report-9-2511", event)}
                          >
                            {ui.text("report-9-2512", "Spread")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-2513">
                        {ui.rows(
                          "report-9-2513",
                          <>
                            {ui.visible("report-9-2514") && (
                              <tr
                                data-native-key="report-9-2514"
                                onClick={(event) => ui.activate("report-9-2514", event)}
                              >
                                <td data-native-key="report-9-2515">
                                  {ui.text("report-9-2516", "Gas filter DN50")}
                                </td>
                                <td data-native-key="report-9-2517">{ui.text("report-9-2518", "18,400")}</td>
                                <td data-native-key="report-9-2519">{ui.text("report-9-2520", "24,900")}</td>
                                <td data-native-key="report-9-2521">{ui.text("report-9-2522", "+35 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2523") && (
                              <tr
                                data-native-key="report-9-2523"
                                onClick={(event) => ui.activate("report-9-2523", event)}
                              >
                                <td data-native-key="report-9-2524">
                                  {ui.text("report-9-2525", "Ball valve DN50")}
                                </td>
                                <td data-native-key="report-9-2526">{ui.text("report-9-2527", "3,150")}</td>
                                <td data-native-key="report-9-2528">{ui.text("report-9-2529", "4,480")}</td>
                                <td data-native-key="report-9-2530">{ui.text("report-9-2531", "+42 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2532") && (
                              <tr
                                data-native-key="report-9-2532"
                                onClick={(event) => ui.activate("report-9-2532", event)}
                              >
                                <td data-native-key="report-9-2533">
                                  {ui.text("report-9-2534", "Regulator 2 bar")}
                                </td>
                                <td data-native-key="report-9-2535">{ui.text("report-9-2536", "9,800")}</td>
                                <td data-native-key="report-9-2537">{ui.text("report-9-2538", "12,250")}</td>
                                <td data-native-key="report-9-2539">{ui.text("report-9-2540", "+25 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2541") && (
                              <tr
                                data-native-key="report-9-2541"
                                onClick={(event) => ui.activate("report-9-2541", event)}
                              >
                                <td data-native-key="report-9-2542">
                                  {ui.text("report-9-2543", "Gas train DN80")}
                                </td>
                                <td data-native-key="report-9-2544">
                                  {ui.text("report-9-2545", "1,68,000")}
                                </td>
                                <td data-native-key="report-9-2546">
                                  {ui.text("report-9-2547", "2,05,000")}
                                </td>
                                <td data-native-key="report-9-2548">{ui.text("report-9-2549", "+22 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2550") && (
                              <tr
                                data-native-key="report-9-2550"
                                onClick={(event) => ui.activate("report-9-2550", event)}
                              >
                                <td data-native-key="report-9-2551">
                                  {ui.text("report-9-2552", 'MS pipe 1" C class (per m)')}
                                </td>
                                <td data-native-key="report-9-2553">{ui.text("report-9-2554", "268")}</td>
                                <td data-native-key="report-9-2555">{ui.text("report-9-2556", "331")}</td>
                                <td data-native-key="report-9-2557">{ui.text("report-9-2558", "+24 %")}</td>
                              </tr>
                            )}
                            {ui.visible("report-9-2559") && (
                              <tr
                                data-native-key="report-9-2559"
                                onClick={(event) => ui.activate("report-9-2559", event)}
                              >
                                <td data-native-key="report-9-2560">
                                  {ui.text("report-9-2561", "Vaporiser 150 kg/hr")}
                                </td>
                                <td data-native-key="report-9-2562">
                                  {ui.text("report-9-2563", "3,42,000")}
                                </td>
                                <td data-native-key="report-9-2564">
                                  {ui.text("report-9-2565", "4,05,000")}
                                </td>
                                <td data-native-key="report-9-2566">{ui.text("report-9-2567", "+18 %")}</td>
                              </tr>
                            )}
                          </>,
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
                {ui.text("report-9-2568", "\n  ")}
              </div>
              {ui.text("report-9-2569", "\n")}
              <div className={ui.className("report-9-2570", "rv")} data-native-key="report-9-2570">
                <div className={ui.className("report-9-2571", "rv-hero")} data-native-key="report-9-2571">
                  <button
                    type={"button"}
                    className={ui.className("report-9-2572", "rv-back")}
                    data-rv={"back"}
                    data-native-key="report-9-2572"
                    onClick={(event) => ui.activate("report-9-2572", event)}
                  >
                    {ui.text("report-9-2573", "‹ All reports")}
                  </button>
                  <div className={ui.className("report-9-2574", "rv-hrow")} data-native-key="report-9-2574">
                    <div className={ui.className("report-9-2575", "rv-htxt")} data-native-key="report-9-2575">
                      <span
                        className={ui.className("report-9-2576", "rv-no")}
                        data-native-key="report-9-2576"
                      >
                        {ui.text("report-9-2577", "REPORT 09")}
                      </span>
                      <h2
                        data-native-key="report-9-2578"
                        onClick={(event) => ui.fold("report-9-2578", event)}
                      >
                        {ui.text("report-9-2579", "Vendor price comparison")}
                      </h2>
                      <p data-native-key="report-9-2580">
                        {ui.text(
                          "report-9-2581",
                          "Every item quoted by two or more vendors: L1, L2, L3, the spread above L1 and what picking L1 saves per unit.",
                        )}
                      </p>
                    </div>
                    <div className={ui.className("report-9-2582", "rv-dl")} data-native-key="report-9-2582">
                      <button
                        type={"button"}
                        className={ui.className("report-9-2583", "x")}
                        data-rv={"xlsx"}
                        data-native-key="report-9-2583"
                        onClick={(event) => ui.activate("report-9-2583", event)}
                      >
                        {ui.text("report-9-2584", "⬇ Excel")}
                      </button>
                      <button
                        type={"button"}
                        className={ui.className("report-9-2585", "p")}
                        data-rv={"pdf"}
                        data-native-key="report-9-2585"
                        onClick={(event) => ui.activate("report-9-2585", event)}
                      >
                        {ui.text("report-9-2586", "⬇ PDF")}
                      </button>
                    </div>
                  </div>
                </div>
                <div className={ui.className("report-9-2587", "card rv-ctl")} data-native-key="report-9-2587">
                  <label data-native-key="report-9-2588">
                    {ui.text("report-9-2589", "Period")}
                    <select
                      className={ui.className("report-9-2590", "select")}
                      data-rv={"p"}
                      data-native-key="report-9-2590"
                      value={ui.value("report-9-2590", "all")}
                      onChange={(event) => ui.change("report-9-2590", event.target.value, event)}
                    >
                      <option data-native-key="report-9-2591">
                        {ui.text("report-9-2592", "Whole report")}
                      </option>
                      <option data-native-key="report-9-2593">{ui.text("report-9-2594", "Today")}</option>
                      <option data-native-key="report-9-2595">{ui.text("report-9-2596", "Yesterday")}</option>
                      <option data-native-key="report-9-2597">{ui.text("report-9-2598", "This week")}</option>
                      <option data-native-key="report-9-2599">{ui.text("report-9-2600", "Last week")}</option>
                      <option data-native-key="report-9-2601">
                        {ui.text("report-9-2602", "This month")}
                      </option>
                      <option data-native-key="report-9-2603">
                        {ui.text("report-9-2604", "Last month")}
                      </option>
                      <option data-native-key="report-9-2605">
                        {ui.text("report-9-2606", "Last 3 months")}
                      </option>
                      <option data-native-key="report-9-2607">
                        {ui.text("report-9-2608", "Custom dates…")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-9-2609">
                    {ui.text("report-9-2610", "Category")}
                    <select
                      className={ui.className("report-9-2611", "select")}
                      data-rvf={"cat"}
                      data-native-key="report-9-2611"
                      value={ui.value("report-9-2611", "")}
                      onChange={(event) => ui.change("report-9-2611", event.target.value, event)}
                    >
                      <option data-native-key="report-9-2612">{ui.text("report-9-2613", "All")}</option>
                      <option data-native-key="report-9-2614">{ui.text("report-9-2615", "Burners")}</option>
                      <option data-native-key="report-9-2616">
                        {ui.text("report-9-2617", "Civil & fabrication")}
                      </option>
                      <option data-native-key="report-9-2618">
                        {ui.text("report-9-2619", "Detection & safety")}
                      </option>
                      <option data-native-key="report-9-2620">
                        {ui.text("report-9-2621", "Electrical & cables")}
                      </option>
                      <option data-native-key="report-9-2622">
                        {ui.text("report-9-2623", "Filters & strainers")}
                      </option>
                      <option data-native-key="report-9-2624">
                        {ui.text("report-9-2625", "Gas trains & controls")}
                      </option>
                      <option data-native-key="report-9-2626">
                        {ui.text("report-9-2627", "Manifolds & LOT")}
                      </option>
                      <option data-native-key="report-9-2628">
                        {ui.text("report-9-2629", "Pipes & fittings")}
                      </option>
                      <option data-native-key="report-9-2630">
                        {ui.text("report-9-2631", "Regulators")}
                      </option>
                      <option data-native-key="report-9-2632">
                        {ui.text("report-9-2633", "Services & labour")}
                      </option>
                      <option data-native-key="report-9-2634">{ui.text("report-9-2635", "Valves")}</option>
                      <option data-native-key="report-9-2636">
                        {ui.text("report-9-2637", "Vaporisers")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-9-2638">
                    {ui.text("report-9-2639", "Vendor")}
                    <select
                      className={ui.className("report-9-2640", "select")}
                      data-rvf={"v"}
                      data-native-key="report-9-2640"
                      value={ui.value("report-9-2640", "")}
                      onChange={(event) => ui.change("report-9-2640", event.target.value, event)}
                    >
                      <option data-native-key="report-9-2641">{ui.text("report-9-2642", "All")}</option>
                      <option data-native-key="report-9-2643">
                        {ui.text("report-9-2644", "Burner OEM – TBR")}
                      </option>
                      <option data-native-key="report-9-2645">
                        {ui.text("report-9-2646", "Civil & shed contractor")}
                      </option>
                      <option data-native-key="report-9-2647">
                        {ui.text("report-9-2648", "Electrical contractor (Kukatpally)")}
                      </option>
                      <option data-native-key="report-9-2649">
                        {ui.text("report-9-2650", "Fire safety dealer (Ameerpet)")}
                      </option>
                      <option data-native-key="report-9-2651">
                        {ui.text("report-9-2652", "Gas detection – Detect Right")}
                      </option>
                      <option data-native-key="report-9-2653">
                        {ui.text("report-9-2654", "Gas-train dealer – Madas (Mumbai)")}
                      </option>
                      <option data-native-key="report-9-2655">
                        {ui.text("report-9-2656", "Hose & fittings supplier (Ranigunj)")}
                      </option>
                      <option data-native-key="report-9-2657">
                        {ui.text("report-9-2658", "Industrial valves trader (Balanagar)")}
                      </option>
                      <option data-native-key="report-9-2659">
                        {ui.text("report-9-2660", "Manifold fabricator (Hyderabad)")}
                      </option>
                      <option data-native-key="report-9-2661">
                        {ui.text("report-9-2662", "Pipeline & fittings dealer (Hyderabad)")}
                      </option>
                      <option data-native-key="report-9-2663">
                        {ui.text("report-9-2664", "Valves & instrumentation stockist (Secunderabad)")}
                      </option>
                      <option data-native-key="report-9-2665">
                        {ui.text("report-9-2666", "Vaporiser OEM (forced draft)")}
                      </option>
                    </select>
                  </label>
                  <label data-native-key="report-9-2667">
                    {ui.text("report-9-2668", "Rank")}
                    <select
                      className={ui.className("report-9-2669", "select")}
                      data-rvf={"rk"}
                      data-native-key="report-9-2669"
                      value={ui.value("report-9-2669", "")}
                      onChange={(event) => ui.change("report-9-2669", event.target.value, event)}
                    >
                      <option data-native-key="report-9-2670">{ui.text("report-9-2671", "All")}</option>
                      <option data-native-key="report-9-2672">{ui.text("report-9-2673", "L1")}</option>
                      <option data-native-key="report-9-2674">{ui.text("report-9-2675", "L2")}</option>
                      <option data-native-key="report-9-2676">{ui.text("report-9-2677", "L3")}</option>
                    </select>
                  </label>
                  <button
                    type={"button"}
                    className={ui.className("report-9-2678", "btn")}
                    data-rv={"reset"}
                    data-native-key="report-9-2678"
                    onClick={(event) => ui.activate("report-9-2678", event)}
                  >
                    {ui.text("report-9-2679", "Reset")}
                  </button>
                  <div className={ui.className("report-9-2680", "rv-scope")} data-native-key="report-9-2680">
                    <b data-native-key="report-9-2681">
                      {ui.text("report-9-2682", "Quotes received 01-Sep-2026 to 30-Nov-2026")}
                    </b>
                    {ui.text("report-9-2683", " · No filters (everything) · 66 of 66 rows")}
                    <span
                      className={ui.className("report-9-2684", "rv-hint")}
                      data-native-key="report-9-2684"
                    >
                      {ui.text("report-9-2685", "Click any bar, slice or number to see the rows behind it")}
                    </span>
                  </div>
                </div>
                <div className={ui.className("report-9-2686", "rv-tiles")} data-native-key="report-9-2686">
                  <div
                    className={ui.className("report-9-2687", "rv-tile")}
                    data-kpi={"0"}
                    title={"Click to see the rows behind Items compared"}
                    style={{ "--a": "#1B5E3F", "--t": "#E6F0EA" }}
                    data-native-key="report-9-2687"
                    onClick={(event) => ui.activate("report-9-2687", event)}
                  >
                    <div className={ui.className("report-9-2688", "l")} data-native-key="report-9-2688">
                      {ui.text("report-9-2689", "Items compared")}
                    </div>
                    <div className={ui.className("report-9-2690", "v")} data-native-key="report-9-2690">
                      {ui.text("report-9-2691", "28")}
                    </div>
                    <div className={ui.className("report-9-2692", "s")} data-native-key="report-9-2692"></div>
                  </div>
                  <div
                    className={ui.className("report-9-2693", "rv-tile")}
                    data-kpi={"1"}
                    title={"Click to see the rows behind Quotes"}
                    style={{ "--a": "#C08A1E", "--t": "#FBF1DC" }}
                    data-native-key="report-9-2693"
                    onClick={(event) => ui.activate("report-9-2693", event)}
                  >
                    <div className={ui.className("report-9-2694", "l")} data-native-key="report-9-2694">
                      {ui.text("report-9-2695", "Quotes")}
                    </div>
                    <div className={ui.className("report-9-2696", "v")} data-native-key="report-9-2696">
                      {ui.text("report-9-2697", "66")}
                    </div>
                    <div className={ui.className("report-9-2698", "s")} data-native-key="report-9-2698"></div>
                  </div>
                  <div
                    className={ui.className("report-9-2699", "rv-tile")}
                    data-kpi={"2"}
                    title={"Click to see the rows behind Avg spread over L1"}
                    style={{ "--a": "#B5462B", "--t": "#F8E5DF" }}
                    data-native-key="report-9-2699"
                    onClick={(event) => ui.activate("report-9-2699", event)}
                  >
                    <div className={ui.className("report-9-2700", "l")} data-native-key="report-9-2700">
                      {ui.text("report-9-2701", "Avg spread over L1")}
                    </div>
                    <div className={ui.className("report-9-2702", "v")} data-native-key="report-9-2702">
                      {ui.text("report-9-2703", "9.1%")}
                    </div>
                    <div className={ui.className("report-9-2704", "s")} data-native-key="report-9-2704">
                      {ui.text("report-9-2705", "L2 and above")}
                    </div>
                  </div>
                  <div
                    className={ui.className("report-9-2706", "rv-tile")}
                    data-kpi={"3"}
                    title={"Click to see the rows behind Saved per unit set"}
                    style={{ "--a": "#2F5D8A", "--t": "#E3EBF4" }}
                    data-native-key="report-9-2706"
                    onClick={(event) => ui.activate("report-9-2706", event)}
                  >
                    <div className={ui.className("report-9-2707", "l")} data-native-key="report-9-2707">
                      {ui.text("report-9-2708", "Saved per unit set")}
                    </div>
                    <div className={ui.className("report-9-2709", "v")} data-native-key="report-9-2709">
                      {ui.text("report-9-2710", "₹3.15 L")}
                    </div>
                    <div className={ui.className("report-9-2711", "s")} data-native-key="report-9-2711">
                      {ui.text("report-9-2712", "picking L1 over L2, one of each item")}
                    </div>
                  </div>
                </div>
                <div className={ui.className("report-9-2713", "rv-bd")} data-native-key="report-9-2713">
                  <div
                    className={ui.className("report-9-2714", "rv-card")}
                    style={{ "--a": "#1B5E3F" }}
                    data-native-key="report-9-2714"
                  >
                    <h4 data-native-key="report-9-2715" onClick={(event) => ui.fold("report-9-2715", event)}>
                      {ui.text("report-9-2716", "Average spread above L1, by category")}
                    </h4>
                    <div className={ui.className("report-9-2717", "sub")} data-native-key="report-9-2717">
                      {ui.text("report-9-2718", "Average above l1")}
                    </div>
                    <svg
                      viewBox={"0 0 560 316"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-9-2719"
                      onClick={(event) => ui.activate("report-9-2719", event)}
                    >
                      <g
                        className={ui.className("report-9-2720", "dd")}
                        data-dd={"0"}
                        data-cat={"Valves"}
                        data-native-key="report-9-2720"
                        onClick={(event) => ui.activate("report-9-2720", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2721"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2722"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2723"
                        >
                          {ui.text("report-9-2724", "Valves")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2725"
                        >
                          {ui.text("report-9-2726", "9%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2727", "dd")}
                        data-dd={"0"}
                        data-cat={"Valves"}
                        x={"180"}
                        y={"7"}
                        width={"196.96153846153845"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2727"
                        onClick={(event) => ui.activate("report-9-2727", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2729", "dd")}
                        data-dd={"0"}
                        data-cat={"Pipes & fittings"}
                        data-native-key="report-9-2729"
                        onClick={(event) => ui.activate("report-9-2729", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2730"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2731"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2732"
                        >
                          {ui.text("report-9-2733", "Pipes & fittings")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2734"
                        >
                          {ui.text("report-9-2735", "8%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2736", "dd")}
                        data-dd={"0"}
                        data-cat={"Pipes & fittings"}
                        x={"180"}
                        y={"33"}
                        width={"180.88461538461542"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2736"
                        onClick={(event) => ui.activate("report-9-2736", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2738", "dd")}
                        data-dd={"0"}
                        data-cat={"Filters & strainers"}
                        data-native-key="report-9-2738"
                        onClick={(event) => ui.activate("report-9-2738", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2739"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2740"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2741"
                        >
                          {ui.text("report-9-2742", "Filters & strainers")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2743"
                        >
                          {ui.text("report-9-2744", "9%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2745", "dd")}
                        data-dd={"0"}
                        data-cat={"Filters & strainers"}
                        x={"180"}
                        y={"59"}
                        width={"204.1730769230769"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2745"
                        onClick={(event) => ui.activate("report-9-2745", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2747", "dd")}
                        data-dd={"0"}
                        data-cat={"Detection & safety"}
                        data-native-key="report-9-2747"
                        onClick={(event) => ui.activate("report-9-2747", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2748"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2749"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2750"
                        >
                          {ui.text("report-9-2751", "Detection & safety")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2752"
                        >
                          {ui.text("report-9-2753", "12%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2754", "dd")}
                        data-dd={"0"}
                        data-cat={"Detection & safety"}
                        x={"180"}
                        y={"85"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2754"
                        onClick={(event) => ui.activate("report-9-2754", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2756", "dd")}
                        data-dd={"0"}
                        data-cat={"Vaporisers"}
                        data-native-key="report-9-2756"
                        onClick={(event) => ui.activate("report-9-2756", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2757"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2758"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2759"
                        >
                          {ui.text("report-9-2760", "Vaporisers")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2761"
                        >
                          {ui.text("report-9-2762", "7%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2763", "dd")}
                        data-dd={"0"}
                        data-cat={"Vaporisers"}
                        x={"180"}
                        y={"111"}
                        width={"169.38461538461542"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2763"
                        onClick={(event) => ui.activate("report-9-2763", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2765", "dd")}
                        data-dd={"0"}
                        data-cat={"Regulators"}
                        data-native-key="report-9-2765"
                        onClick={(event) => ui.activate("report-9-2765", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2766"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2767"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2768"
                        >
                          {ui.text("report-9-2769", "Regulators")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2770"
                        >
                          {ui.text("report-9-2771", "7%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2772", "dd")}
                        data-dd={"0"}
                        data-cat={"Regulators"}
                        x={"180"}
                        y={"137"}
                        width={"156.53846153846158"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2772"
                        onClick={(event) => ui.activate("report-9-2772", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2774", "dd")}
                        data-dd={"0"}
                        data-cat={"Civil & fabrication"}
                        data-native-key="report-9-2774"
                        onClick={(event) => ui.activate("report-9-2774", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2775"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2776"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2777"
                        >
                          {ui.text("report-9-2778", "Civil & fabrication")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2779"
                        >
                          {ui.text("report-9-2780", "12%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2781", "dd")}
                        data-dd={"0"}
                        data-cat={"Civil & fabrication"}
                        x={"180"}
                        y={"163"}
                        width={"277.15384615384613"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2781"
                        onClick={(event) => ui.activate("report-9-2781", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2783", "dd")}
                        data-dd={"0"}
                        data-cat={"Services & labour"}
                        data-native-key="report-9-2783"
                        onClick={(event) => ui.activate("report-9-2783", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2784"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2785"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2786"
                        >
                          {ui.text("report-9-2787", "Services & labour")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2788"
                        >
                          {ui.text("report-9-2789", "12%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2790", "dd")}
                        data-dd={"0"}
                        data-cat={"Services & labour"}
                        x={"180"}
                        y={"189"}
                        width={"271.69230769230774"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2790"
                        onClick={(event) => ui.activate("report-9-2790", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2792", "dd")}
                        data-dd={"0"}
                        data-cat={"Manifolds & LOT"}
                        data-native-key="report-9-2792"
                        onClick={(event) => ui.activate("report-9-2792", event)}
                      >
                        <rect
                          x={"0"}
                          y={"212"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2793"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"215"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2794"
                        ></rect>
                        <text
                          x={"0"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2795"
                        >
                          {ui.text("report-9-2796", "Manifolds & LOT")}
                        </text>
                        <text
                          x={"560"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2797"
                        >
                          {ui.text("report-9-2798", "10%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2799", "dd")}
                        data-dd={"0"}
                        data-cat={"Manifolds & LOT"}
                        x={"180"}
                        y={"215"}
                        width={"225.23076923076925"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2799"
                        onClick={(event) => ui.activate("report-9-2799", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2801", "dd")}
                        data-dd={"0"}
                        data-cat={"Gas trains & controls"}
                        data-native-key="report-9-2801"
                        onClick={(event) => ui.activate("report-9-2801", event)}
                      >
                        <rect
                          x={"0"}
                          y={"238"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2802"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"241"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2803"
                        ></rect>
                        <text
                          x={"0"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2804"
                        >
                          {ui.text("report-9-2805", "Gas trains & controls")}
                        </text>
                        <text
                          x={"560"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2806"
                        >
                          {ui.text("report-9-2807", "9%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2808", "dd")}
                        data-dd={"0"}
                        data-cat={"Gas trains & controls"}
                        x={"180"}
                        y={"241"}
                        width={"209.42307692307696"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2808"
                        onClick={(event) => ui.activate("report-9-2808", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2810", "dd")}
                        data-dd={"0"}
                        data-cat={"Electrical & cables"}
                        data-native-key="report-9-2810"
                        onClick={(event) => ui.activate("report-9-2810", event)}
                      >
                        <rect
                          x={"0"}
                          y={"264"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2811"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"267"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2812"
                        ></rect>
                        <text
                          x={"0"}
                          y={"279"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2813"
                        >
                          {ui.text("report-9-2814", "Electrical & cables")}
                        </text>
                        <text
                          x={"560"}
                          y={"279"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2815"
                        >
                          {ui.text("report-9-2816", "8%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2817", "dd")}
                        data-dd={"0"}
                        data-cat={"Electrical & cables"}
                        x={"180"}
                        y={"267"}
                        width={"178.73076923076923"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2817"
                        onClick={(event) => ui.activate("report-9-2817", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2819", "dd")}
                        data-dd={"0"}
                        data-cat={"Burners"}
                        data-native-key="report-9-2819"
                        onClick={(event) => ui.activate("report-9-2819", event)}
                      >
                        <rect
                          x={"0"}
                          y={"290"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2820"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"293"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2821"
                        ></rect>
                        <text
                          x={"0"}
                          y={"305"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2822"
                        >
                          {ui.text("report-9-2823", "Burners")}
                        </text>
                        <text
                          x={"560"}
                          y={"305"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2824"
                        >
                          {ui.text("report-9-2825", "9%")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2826", "dd")}
                        data-dd={"0"}
                        data-cat={"Burners"}
                        x={"180"}
                        y={"293"}
                        width={"209.53846153846155"}
                        height={"16"}
                        rx={"4"}
                        fill={"#1B5E3F"}
                        data-native-key="report-9-2826"
                        onClick={(event) => ui.activate("report-9-2826", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-2828", "rv-card")}
                    style={{ "--a": "#C08A1E" }}
                    data-native-key="report-9-2828"
                  >
                    <h4 data-native-key="report-9-2829" onClick={(event) => ui.fold("report-9-2829", event)}>
                      {ui.text("report-9-2830", "L1 wins by vendor")}
                    </h4>
                    <div className={ui.className("report-9-2831", "sub")} data-native-key="report-9-2831">
                      {ui.text("report-9-2832", "How often each vendor is the lowest quote")}
                    </div>
                    <svg
                      viewBox={"0 0 560 316"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-9-2833"
                      onClick={(event) => ui.activate("report-9-2833", event)}
                    >
                      <g
                        className={ui.className("report-9-2834", "dd")}
                        data-dd={"1"}
                        data-cat={"Gas-train dealer – Madas (Mumbai)"}
                        data-native-key="report-9-2834"
                        onClick={(event) => ui.activate("report-9-2834", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2835"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2836"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2837"
                        >
                          {ui.text("report-9-2838", "Gas-train dealer – Madas (M…")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2839"
                        >
                          {ui.text("report-9-2840", "5")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2841", "dd")}
                        data-dd={"1"}
                        data-cat={"Gas-train dealer – Madas (Mumbai)"}
                        x={"180"}
                        y={"7"}
                        width={"284"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2841"
                        onClick={(event) => ui.activate("report-9-2841", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2843", "dd")}
                        data-dd={"1"}
                        data-cat={"Valves & instrumentation stockist (Secunderabad)"}
                        data-native-key="report-9-2843"
                        onClick={(event) => ui.activate("report-9-2843", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2844"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2845"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2846"
                        >
                          {ui.text("report-9-2847", "Valves & instrumentation st…")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2848"
                        >
                          {ui.text("report-9-2849", "4")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2850", "dd")}
                        data-dd={"1"}
                        data-cat={"Valves & instrumentation stockist (Secunderabad)"}
                        x={"180"}
                        y={"33"}
                        width={"227.20000000000002"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2850"
                        onClick={(event) => ui.activate("report-9-2850", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2852", "dd")}
                        data-dd={"1"}
                        data-cat={"Manifold fabricator (Hyderabad)"}
                        data-native-key="report-9-2852"
                        onClick={(event) => ui.activate("report-9-2852", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2853"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2854"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2855"
                        >
                          {ui.text("report-9-2856", "Manifold fabricator (Hydera…")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2857"
                        >
                          {ui.text("report-9-2858", "4")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2859", "dd")}
                        data-dd={"1"}
                        data-cat={"Manifold fabricator (Hyderabad)"}
                        x={"180"}
                        y={"59"}
                        width={"227.20000000000002"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2859"
                        onClick={(event) => ui.activate("report-9-2859", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2861", "dd")}
                        data-dd={"1"}
                        data-cat={"Pipeline & fittings dealer (Hyderabad)"}
                        data-native-key="report-9-2861"
                        onClick={(event) => ui.activate("report-9-2861", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2862"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2863"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2864"
                        >
                          {ui.text("report-9-2865", "Pipeline & fittings dealer …")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2866"
                        >
                          {ui.text("report-9-2867", "3")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2868", "dd")}
                        data-dd={"1"}
                        data-cat={"Pipeline & fittings dealer (Hyderabad)"}
                        x={"180"}
                        y={"85"}
                        width={"170.4"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2868"
                        onClick={(event) => ui.activate("report-9-2868", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2870", "dd")}
                        data-dd={"1"}
                        data-cat={"Vaporiser OEM (forced draft)"}
                        data-native-key="report-9-2870"
                        onClick={(event) => ui.activate("report-9-2870", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2871"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2872"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2873"
                        >
                          {ui.text("report-9-2874", "Vaporiser OEM (forced draft)")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2875"
                        >
                          {ui.text("report-9-2876", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2877", "dd")}
                        data-dd={"1"}
                        data-cat={"Vaporiser OEM (forced draft)"}
                        x={"180"}
                        y={"111"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2877"
                        onClick={(event) => ui.activate("report-9-2877", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2879", "dd")}
                        data-dd={"1"}
                        data-cat={"Gas detection – Detect Right"}
                        data-native-key="report-9-2879"
                        onClick={(event) => ui.activate("report-9-2879", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2880"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2881"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2882"
                        >
                          {ui.text("report-9-2883", "Gas detection – Detect Right")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2884"
                        >
                          {ui.text("report-9-2885", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2886", "dd")}
                        data-dd={"1"}
                        data-cat={"Gas detection – Detect Right"}
                        x={"180"}
                        y={"137"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2886"
                        onClick={(event) => ui.activate("report-9-2886", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2888", "dd")}
                        data-dd={"1"}
                        data-cat={"Electrical contractor (Kukatpally)"}
                        data-native-key="report-9-2888"
                        onClick={(event) => ui.activate("report-9-2888", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2889"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2890"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2891"
                        >
                          {ui.text("report-9-2892", "Electrical contractor (Kuka…")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2893"
                        >
                          {ui.text("report-9-2894", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2895", "dd")}
                        data-dd={"1"}
                        data-cat={"Electrical contractor (Kukatpally)"}
                        x={"180"}
                        y={"163"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2895"
                        onClick={(event) => ui.activate("report-9-2895", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2897", "dd")}
                        data-dd={"1"}
                        data-cat={"Civil & shed contractor"}
                        data-native-key="report-9-2897"
                        onClick={(event) => ui.activate("report-9-2897", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2898"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2899"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2900"
                        >
                          {ui.text("report-9-2901", "Civil & shed contractor")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2902"
                        >
                          {ui.text("report-9-2903", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2904", "dd")}
                        data-dd={"1"}
                        data-cat={"Civil & shed contractor"}
                        x={"180"}
                        y={"189"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2904"
                        onClick={(event) => ui.activate("report-9-2904", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2906", "dd")}
                        data-dd={"1"}
                        data-cat={"Industrial valves trader (Balanagar)"}
                        data-native-key="report-9-2906"
                        onClick={(event) => ui.activate("report-9-2906", event)}
                      >
                        <rect
                          x={"0"}
                          y={"212"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2907"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"215"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2908"
                        ></rect>
                        <text
                          x={"0"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2909"
                        >
                          {ui.text("report-9-2910", "Industrial valves trader (B…")}
                        </text>
                        <text
                          x={"560"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2911"
                        >
                          {ui.text("report-9-2912", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2913", "dd")}
                        data-dd={"1"}
                        data-cat={"Industrial valves trader (Balanagar)"}
                        x={"180"}
                        y={"215"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2913"
                        onClick={(event) => ui.activate("report-9-2913", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2915", "dd")}
                        data-dd={"1"}
                        data-cat={"Fire safety dealer (Ameerpet)"}
                        data-native-key="report-9-2915"
                        onClick={(event) => ui.activate("report-9-2915", event)}
                      >
                        <rect
                          x={"0"}
                          y={"238"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2916"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"241"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2917"
                        ></rect>
                        <text
                          x={"0"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2918"
                        >
                          {ui.text("report-9-2919", "Fire safety dealer (Ameerpe…")}
                        </text>
                        <text
                          x={"560"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2920"
                        >
                          {ui.text("report-9-2921", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2922", "dd")}
                        data-dd={"1"}
                        data-cat={"Fire safety dealer (Ameerpet)"}
                        x={"180"}
                        y={"241"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2922"
                        onClick={(event) => ui.activate("report-9-2922", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2924", "dd")}
                        data-dd={"1"}
                        data-cat={"Hose & fittings supplier (Ranigunj)"}
                        data-native-key="report-9-2924"
                        onClick={(event) => ui.activate("report-9-2924", event)}
                      >
                        <rect
                          x={"0"}
                          y={"264"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2925"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"267"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2926"
                        ></rect>
                        <text
                          x={"0"}
                          y={"279"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2927"
                        >
                          {ui.text("report-9-2928", "Hose & fittings supplier (R…")}
                        </text>
                        <text
                          x={"560"}
                          y={"279"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2929"
                        >
                          {ui.text("report-9-2930", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2931", "dd")}
                        data-dd={"1"}
                        data-cat={"Hose & fittings supplier (Ranigunj)"}
                        x={"180"}
                        y={"267"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2931"
                        onClick={(event) => ui.activate("report-9-2931", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2933", "dd")}
                        data-dd={"1"}
                        data-cat={"Burner OEM – TBR"}
                        data-native-key="report-9-2933"
                        onClick={(event) => ui.activate("report-9-2933", event)}
                      >
                        <rect
                          x={"0"}
                          y={"290"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2934"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"293"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2935"
                        ></rect>
                        <text
                          x={"0"}
                          y={"305"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2936"
                        >
                          {ui.text("report-9-2937", "Burner OEM – TBR")}
                        </text>
                        <text
                          x={"560"}
                          y={"305"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2938"
                        >
                          {ui.text("report-9-2939", "1")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2940", "dd")}
                        data-dd={"1"}
                        data-cat={"Burner OEM – TBR"}
                        x={"180"}
                        y={"293"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"4"}
                        fill={"#C08A1E"}
                        data-native-key="report-9-2940"
                        onClick={(event) => ui.activate("report-9-2940", event)}
                      ></rect>
                    </svg>
                  </div>
                  <div
                    className={ui.className("report-9-2942", "rv-card")}
                    style={{ "--a": "#B5462B" }}
                    data-native-key="report-9-2942"
                  >
                    <h4 data-native-key="report-9-2943" onClick={(event) => ui.fold("report-9-2943", event)}>
                      {ui.text("report-9-2944", "Quotes by category")}
                    </h4>
                    <div className={ui.className("report-9-2945", "sub")} data-native-key="report-9-2945">
                      {ui.text("report-9-2946", "Count of rows")}
                    </div>
                    <div className={ui.className("report-9-2947", "rvc-leg")} data-native-key="report-9-2947">
                      <span data-native-key="report-9-2948">
                        <i style={{ background: "#2E8B57" }} data-native-key="report-9-2949"></i>
                        {ui.text("report-9-2950", "L1")}
                      </span>
                      <span data-native-key="report-9-2951">
                        <i style={{ background: "#2F5D8A" }} data-native-key="report-9-2952"></i>
                        {ui.text("report-9-2953", "L2")}
                      </span>
                      <span data-native-key="report-9-2954">
                        <i style={{ background: "#2F5D8A" }} data-native-key="report-9-2955"></i>
                        {ui.text("report-9-2956", "L3")}
                      </span>
                    </div>
                    <svg
                      viewBox={"0 0 560 316"}
                      width={"100%"}
                      role={"img"}
                      style={{ display: "block", fontFamily: "inherit", overflow: "visible" }}
                      data-native-key="report-9-2957"
                      onClick={(event) => ui.activate("report-9-2957", event)}
                    >
                      <g
                        className={ui.className("report-9-2958", "dd")}
                        data-dd={"2"}
                        data-cat={"Valves"}
                        data-native-key="report-9-2958"
                        onClick={(event) => ui.activate("report-9-2958", event)}
                      >
                        <rect
                          x={"0"}
                          y={"4"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2959"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"7"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2960"
                        ></rect>
                        <text
                          x={"0"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2961"
                        >
                          {ui.text("report-9-2962", "Valves")}
                        </text>
                        <text
                          x={"560"}
                          y={"19"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2963"
                        >
                          {ui.text("report-9-2964", "10")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2965", "dd")}
                        data-dd={"2"}
                        data-cat={"Valves"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"7"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-2965"
                        onClick={(event) => ui.activate("report-9-2965", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-2967", "dd")}
                        data-dd={"2"}
                        data-cat={"Valves"}
                        data-sv={"L2"}
                        x={"293.6"}
                        y={"7"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-2967"
                        onClick={(event) => ui.activate("report-9-2967", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-2969", "dd")}
                        data-dd={"2"}
                        data-cat={"Valves"}
                        data-sv={"L3"}
                        x={"407.20000000000005"}
                        y={"7"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-2969"
                        onClick={(event) => ui.activate("report-9-2969", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2971", "dd")}
                        data-dd={"2"}
                        data-cat={"Pipes & fittings"}
                        data-native-key="report-9-2971"
                        onClick={(event) => ui.activate("report-9-2971", event)}
                      >
                        <rect
                          x={"0"}
                          y={"30"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2972"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"33"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2973"
                        ></rect>
                        <text
                          x={"0"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2974"
                        >
                          {ui.text("report-9-2975", "Pipes & fittings")}
                        </text>
                        <text
                          x={"560"}
                          y={"45"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2976"
                        >
                          {ui.text("report-9-2977", "10")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2978", "dd")}
                        data-dd={"2"}
                        data-cat={"Pipes & fittings"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"33"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-2978"
                        onClick={(event) => ui.activate("report-9-2978", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-2980", "dd")}
                        data-dd={"2"}
                        data-cat={"Pipes & fittings"}
                        data-sv={"L2"}
                        x={"293.6"}
                        y={"33"}
                        width={"113.60000000000001"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-2980"
                        onClick={(event) => ui.activate("report-9-2980", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-2982", "dd")}
                        data-dd={"2"}
                        data-cat={"Pipes & fittings"}
                        data-sv={"L3"}
                        x={"407.20000000000005"}
                        y={"33"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-2982"
                        onClick={(event) => ui.activate("report-9-2982", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2984", "dd")}
                        data-dd={"2"}
                        data-cat={"Filters & strainers"}
                        data-native-key="report-9-2984"
                        onClick={(event) => ui.activate("report-9-2984", event)}
                      >
                        <rect
                          x={"0"}
                          y={"56"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2985"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"59"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2986"
                        ></rect>
                        <text
                          x={"0"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-2987"
                        >
                          {ui.text("report-9-2988", "Filters & strainers")}
                        </text>
                        <text
                          x={"560"}
                          y={"71"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-2989"
                        >
                          {ui.text("report-9-2990", "6")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-2991", "dd")}
                        data-dd={"2"}
                        data-cat={"Filters & strainers"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"59"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-2991"
                        onClick={(event) => ui.activate("report-9-2991", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-2993", "dd")}
                        data-dd={"2"}
                        data-cat={"Filters & strainers"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"59"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-2993"
                        onClick={(event) => ui.activate("report-9-2993", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-2995", "dd")}
                        data-dd={"2"}
                        data-cat={"Filters & strainers"}
                        data-sv={"L3"}
                        x={"293.6"}
                        y={"59"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-2995"
                        onClick={(event) => ui.activate("report-9-2995", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-2997", "dd")}
                        data-dd={"2"}
                        data-cat={"Detection & safety"}
                        data-native-key="report-9-2997"
                        onClick={(event) => ui.activate("report-9-2997", event)}
                      >
                        <rect
                          x={"0"}
                          y={"82"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-2998"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"85"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-2999"
                        ></rect>
                        <text
                          x={"0"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3000"
                        >
                          {ui.text("report-9-3001", "Detection & safety")}
                        </text>
                        <text
                          x={"560"}
                          y={"97"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3002"
                        >
                          {ui.text("report-9-3003", "6")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3004", "dd")}
                        data-dd={"2"}
                        data-cat={"Detection & safety"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"85"}
                        width={"85.2"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3004"
                        onClick={(event) => ui.activate("report-9-3004", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3006", "dd")}
                        data-dd={"2"}
                        data-cat={"Detection & safety"}
                        data-sv={"L2"}
                        x={"265.2"}
                        y={"85"}
                        width={"85.2"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3006"
                        onClick={(event) => ui.activate("report-9-3006", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3008", "dd")}
                        data-dd={"2"}
                        data-cat={"Vaporisers"}
                        data-native-key="report-9-3008"
                        onClick={(event) => ui.activate("report-9-3008", event)}
                      >
                        <rect
                          x={"0"}
                          y={"108"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3009"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"111"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3010"
                        ></rect>
                        <text
                          x={"0"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3011"
                        >
                          {ui.text("report-9-3012", "Vaporisers")}
                        </text>
                        <text
                          x={"560"}
                          y={"123"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3013"
                        >
                          {ui.text("report-9-3014", "5")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3015", "dd")}
                        data-dd={"2"}
                        data-cat={"Vaporisers"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"111"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3015"
                        onClick={(event) => ui.activate("report-9-3015", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3017", "dd")}
                        data-dd={"2"}
                        data-cat={"Vaporisers"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"111"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3017"
                        onClick={(event) => ui.activate("report-9-3017", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3019", "dd")}
                        data-dd={"2"}
                        data-cat={"Vaporisers"}
                        data-sv={"L3"}
                        x={"293.6"}
                        y={"111"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3019"
                        onClick={(event) => ui.activate("report-9-3019", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3021", "dd")}
                        data-dd={"2"}
                        data-cat={"Regulators"}
                        data-native-key="report-9-3021"
                        onClick={(event) => ui.activate("report-9-3021", event)}
                      >
                        <rect
                          x={"0"}
                          y={"134"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3022"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"137"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3023"
                        ></rect>
                        <text
                          x={"0"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3024"
                        >
                          {ui.text("report-9-3025", "Regulators")}
                        </text>
                        <text
                          x={"560"}
                          y={"149"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3026"
                        >
                          {ui.text("report-9-3027", "5")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3028", "dd")}
                        data-dd={"2"}
                        data-cat={"Regulators"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"137"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3028"
                        onClick={(event) => ui.activate("report-9-3028", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3030", "dd")}
                        data-dd={"2"}
                        data-cat={"Regulators"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"137"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3030"
                        onClick={(event) => ui.activate("report-9-3030", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3032", "dd")}
                        data-dd={"2"}
                        data-cat={"Regulators"}
                        data-sv={"L3"}
                        x={"293.6"}
                        y={"137"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3032"
                        onClick={(event) => ui.activate("report-9-3032", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3034", "dd")}
                        data-dd={"2"}
                        data-cat={"Civil & fabrication"}
                        data-native-key="report-9-3034"
                        onClick={(event) => ui.activate("report-9-3034", event)}
                      >
                        <rect
                          x={"0"}
                          y={"160"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3035"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"163"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3036"
                        ></rect>
                        <text
                          x={"0"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3037"
                        >
                          {ui.text("report-9-3038", "Civil & fabrication")}
                        </text>
                        <text
                          x={"560"}
                          y={"175"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3039"
                        >
                          {ui.text("report-9-3040", "5")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3041", "dd")}
                        data-dd={"2"}
                        data-cat={"Civil & fabrication"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"163"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3041"
                        onClick={(event) => ui.activate("report-9-3041", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3043", "dd")}
                        data-dd={"2"}
                        data-cat={"Civil & fabrication"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"163"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3043"
                        onClick={(event) => ui.activate("report-9-3043", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3045", "dd")}
                        data-dd={"2"}
                        data-cat={"Civil & fabrication"}
                        data-sv={"L3"}
                        x={"293.6"}
                        y={"163"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3045"
                        onClick={(event) => ui.activate("report-9-3045", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3047", "dd")}
                        data-dd={"2"}
                        data-cat={"Services & labour"}
                        data-native-key="report-9-3047"
                        onClick={(event) => ui.activate("report-9-3047", event)}
                      >
                        <rect
                          x={"0"}
                          y={"186"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3048"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"189"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3049"
                        ></rect>
                        <text
                          x={"0"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3050"
                        >
                          {ui.text("report-9-3051", "Services & labour")}
                        </text>
                        <text
                          x={"560"}
                          y={"201"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3052"
                        >
                          {ui.text("report-9-3053", "5")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3054", "dd")}
                        data-dd={"2"}
                        data-cat={"Services & labour"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"189"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3054"
                        onClick={(event) => ui.activate("report-9-3054", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3056", "dd")}
                        data-dd={"2"}
                        data-cat={"Services & labour"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"189"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3056"
                        onClick={(event) => ui.activate("report-9-3056", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3058", "dd")}
                        data-dd={"2"}
                        data-cat={"Services & labour"}
                        data-sv={"L3"}
                        x={"293.6"}
                        y={"189"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3058"
                        onClick={(event) => ui.activate("report-9-3058", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3060", "dd")}
                        data-dd={"2"}
                        data-cat={"Manifolds & LOT"}
                        data-native-key="report-9-3060"
                        onClick={(event) => ui.activate("report-9-3060", event)}
                      >
                        <rect
                          x={"0"}
                          y={"212"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3061"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"215"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3062"
                        ></rect>
                        <text
                          x={"0"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3063"
                        >
                          {ui.text("report-9-3064", "Manifolds & LOT")}
                        </text>
                        <text
                          x={"560"}
                          y={"227"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3065"
                        >
                          {ui.text("report-9-3066", "4")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3067", "dd")}
                        data-dd={"2"}
                        data-cat={"Manifolds & LOT"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"215"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3067"
                        onClick={(event) => ui.activate("report-9-3067", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3069", "dd")}
                        data-dd={"2"}
                        data-cat={"Manifolds & LOT"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"215"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3069"
                        onClick={(event) => ui.activate("report-9-3069", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3071", "dd")}
                        data-dd={"2"}
                        data-cat={"Gas trains & controls"}
                        data-native-key="report-9-3071"
                        onClick={(event) => ui.activate("report-9-3071", event)}
                      >
                        <rect
                          x={"0"}
                          y={"238"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3072"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"241"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3073"
                        ></rect>
                        <text
                          x={"0"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3074"
                        >
                          {ui.text("report-9-3075", "Gas trains & controls")}
                        </text>
                        <text
                          x={"560"}
                          y={"253"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3076"
                        >
                          {ui.text("report-9-3077", "4")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3078", "dd")}
                        data-dd={"2"}
                        data-cat={"Gas trains & controls"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"241"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3078"
                        onClick={(event) => ui.activate("report-9-3078", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3080", "dd")}
                        data-dd={"2"}
                        data-cat={"Gas trains & controls"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"241"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3080"
                        onClick={(event) => ui.activate("report-9-3080", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3082", "dd")}
                        data-dd={"2"}
                        data-cat={"Electrical & cables"}
                        data-native-key="report-9-3082"
                        onClick={(event) => ui.activate("report-9-3082", event)}
                      >
                        <rect
                          x={"0"}
                          y={"264"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3083"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"267"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3084"
                        ></rect>
                        <text
                          x={"0"}
                          y={"279"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3085"
                        >
                          {ui.text("report-9-3086", "Electrical & cables")}
                        </text>
                        <text
                          x={"560"}
                          y={"279"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3087"
                        >
                          {ui.text("report-9-3088", "4")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3089", "dd")}
                        data-dd={"2"}
                        data-cat={"Electrical & cables"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"267"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3089"
                        onClick={(event) => ui.activate("report-9-3089", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3091", "dd")}
                        data-dd={"2"}
                        data-cat={"Electrical & cables"}
                        data-sv={"L2"}
                        x={"236.8"}
                        y={"267"}
                        width={"56.800000000000004"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3091"
                        onClick={(event) => ui.activate("report-9-3091", event)}
                      ></rect>
                      <g
                        className={ui.className("report-9-3093", "dd")}
                        data-dd={"2"}
                        data-cat={"Burners"}
                        data-native-key="report-9-3093"
                        onClick={(event) => ui.activate("report-9-3093", event)}
                      >
                        <rect
                          x={"0"}
                          y={"290"}
                          width={"560"}
                          height={"24"}
                          fill={"transparent"}
                          data-native-key="report-9-3094"
                        ></rect>
                        <rect
                          x={"180"}
                          y={"293"}
                          width={"284"}
                          height={"16"}
                          rx={"4"}
                          fill={"#F4F1EA"}
                          data-native-key="report-9-3095"
                        ></rect>
                        <text
                          x={"0"}
                          y={"305"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"start"}
                          data-native-key="report-9-3096"
                        >
                          {ui.text("report-9-3097", "Burners")}
                        </text>
                        <text
                          x={"560"}
                          y={"305"}
                          fontSize={"11.5"}
                          fill={"#1F2421"}
                          textAnchor={"end"}
                          fontWeight={"700"}
                          data-native-key="report-9-3098"
                        >
                          {ui.text("report-9-3099", "2")}
                        </text>
                      </g>
                      <rect
                        className={ui.className("report-9-3100", "dd")}
                        data-dd={"2"}
                        data-cat={"Burners"}
                        data-sv={"L1"}
                        x={"180"}
                        y={"293"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2E8B57"}
                        data-native-key="report-9-3100"
                        onClick={(event) => ui.activate("report-9-3100", event)}
                      ></rect>
                      <rect
                        className={ui.className("report-9-3102", "dd")}
                        data-dd={"2"}
                        data-cat={"Burners"}
                        data-sv={"L2"}
                        x={"208.4"}
                        y={"293"}
                        width={"28.400000000000002"}
                        height={"16"}
                        rx={"0"}
                        fill={"#2F5D8A"}
                        data-native-key="report-9-3102"
                        onClick={(event) => ui.activate("report-9-3102", event)}
                      ></rect>
                    </svg>
                  </div>
                </div>
                <div
                  className={ui.className("report-9-3104", "rv-card rv-rows")}
                  style={{ "--a": "#2F5D8A" }}
                  data-native-key="report-9-3104"
                >
                  <h4 data-native-key="report-9-3105" onClick={(event) => ui.fold("report-9-3105", event)}>
                    {ui.text("report-9-3106", "All rows")}
                  </h4>
                  <div className={ui.className("report-9-3107", "sub")} data-native-key="report-9-3107">
                    {ui.text(
                      "report-9-3108",
                      "Exactly what the Excel Data sheet holds · click a lead to open it · source: Vendors › Items & quotes and Price comparison",
                    )}
                  </div>
                  <div className={ui.className("report-9-3109", "rv-tbl")} data-native-key="report-9-3109">
                    <table className={ui.className("report-9-3110", "rv-t")} data-native-key="report-9-3110">
                      <thead data-native-key="report-9-3111">
                        <tr
                          data-native-key="report-9-3112"
                          onClick={(event) => ui.activate("report-9-3112", event)}
                        >
                          <th
                            className={ui.className("report-9-3113", "gs-h stk")}
                            data-rvs={"item"}
                            tabIndex={"0"}
                            title={"Sort by Item ID"}
                            aria-sort={"none"}
                            data-native-key="report-9-3113"
                            onClick={(event) => ui.activate("report-9-3113", event)}
                          >
                            {ui.text("report-9-3114", "Item ID")}
                          </th>
                          <th
                            className={ui.className("report-9-3115", "w gs-h stk stk2")}
                            data-rvs={"it"}
                            tabIndex={"0"}
                            title={"Sort by Item"}
                            aria-sort={"none"}
                            style={{ left: "0px" }}
                            data-native-key="report-9-3115"
                            onClick={(event) => ui.activate("report-9-3115", event)}
                          >
                            {ui.text("report-9-3116", "Item")}
                          </th>
                          <th
                            className={ui.className("report-9-3117", "gs-h")}
                            data-rvs={"cat"}
                            tabIndex={"0"}
                            title={"Sort by Category"}
                            aria-sort={"none"}
                            data-native-key="report-9-3117"
                            onClick={(event) => ui.activate("report-9-3117", event)}
                          >
                            {ui.text("report-9-3118", "Category")}
                          </th>
                          <th
                            className={ui.className("report-9-3119", "gs-h")}
                            data-rvs={"unit"}
                            tabIndex={"0"}
                            title={"Sort by Unit"}
                            aria-sort={"none"}
                            data-native-key="report-9-3119"
                            onClick={(event) => ui.activate("report-9-3119", event)}
                          >
                            {ui.text("report-9-3120", "Unit")}
                          </th>
                          <th
                            className={ui.className("report-9-3121", "w gs-h")}
                            data-rvs={"v"}
                            tabIndex={"0"}
                            title={"Sort by Vendor"}
                            aria-sort={"none"}
                            data-native-key="report-9-3121"
                            onClick={(event) => ui.activate("report-9-3121", event)}
                          >
                            {ui.text("report-9-3122", "Vendor")}
                          </th>
                          <th
                            className={ui.className("report-9-3123", "gs-h")}
                            data-rvs={"city"}
                            tabIndex={"0"}
                            title={"Sort by City"}
                            aria-sort={"none"}
                            data-native-key="report-9-3123"
                            onClick={(event) => ui.activate("report-9-3123", event)}
                          >
                            {ui.text("report-9-3124", "City")}
                          </th>
                          <th
                            className={ui.className("report-9-3125", "r gs-h")}
                            data-rvs={"pr"}
                            tabIndex={"0"}
                            title={"Sort by Price ₹/unit (ex GST)"}
                            aria-sort={"none"}
                            data-native-key="report-9-3125"
                            onClick={(event) => ui.activate("report-9-3125", event)}
                          >
                            {ui.text("report-9-3126", "Price ₹/unit (ex GST)")}
                          </th>
                          <th
                            className={ui.className("report-9-3127", "r gs-h")}
                            data-rvs={"gst"}
                            tabIndex={"0"}
                            title={"Sort by GST %"}
                            aria-sort={"none"}
                            data-native-key="report-9-3127"
                            onClick={(event) => ui.activate("report-9-3127", event)}
                          >
                            {ui.text("report-9-3128", "GST %")}
                          </th>
                          <th
                            className={ui.className("report-9-3129", "r gs-h")}
                            data-rvs={"landed"}
                            tabIndex={"0"}
                            title={"Sort by Price incl. GST"}
                            aria-sort={"none"}
                            data-native-key="report-9-3129"
                            onClick={(event) => ui.activate("report-9-3129", event)}
                          >
                            {ui.text("report-9-3130", "Price incl. GST")}
                          </th>
                          <th
                            className={ui.className("report-9-3131", "r gs-h")}
                            data-rvs={"lt"}
                            tabIndex={"0"}
                            title={"Sort by Lead time (days)"}
                            aria-sort={"none"}
                            data-native-key="report-9-3131"
                            onClick={(event) => ui.activate("report-9-3131", event)}
                          >
                            {ui.text("report-9-3132", "Lead time (days)")}
                          </th>
                          <th
                            className={ui.className("report-9-3133", "w gs-h")}
                            data-rvs={"pay"}
                            tabIndex={"0"}
                            title={"Sort by Payment terms"}
                            aria-sort={"none"}
                            data-native-key="report-9-3133"
                            onClick={(event) => ui.activate("report-9-3133", event)}
                          >
                            {ui.text("report-9-3134", "Payment terms")}
                          </th>
                          <th
                            className={ui.className("report-9-3135", "gs-h")}
                            data-rvs={"valid"}
                            tabIndex={"0"}
                            title={"Sort by Valid till"}
                            aria-sort={"none"}
                            data-native-key="report-9-3135"
                            onClick={(event) => ui.activate("report-9-3135", event)}
                          >
                            {ui.text("report-9-3136", "Valid till")}
                          </th>
                          <th
                            className={ui.className("report-9-3137", "gs-h")}
                            data-rvs={"rk"}
                            tabIndex={"0"}
                            title={"Sort by Rank"}
                            aria-sort={"none"}
                            data-native-key="report-9-3137"
                            onClick={(event) => ui.activate("report-9-3137", event)}
                          >
                            {ui.text("report-9-3138", "Rank")}
                          </th>
                          <th
                            className={ui.className("report-9-3139", "r gs-h")}
                            data-rvs={"sp"}
                            tabIndex={"0"}
                            title={"Sort by Above L1"}
                            aria-sort={"none"}
                            data-native-key="report-9-3139"
                            onClick={(event) => ui.activate("report-9-3139", event)}
                          >
                            {ui.text("report-9-3140", "Above L1")}
                          </th>
                          <th
                            className={ui.className("report-9-3141", "r gs-h")}
                            data-rvs={"extra"}
                            tabIndex={"0"}
                            title={"Sort by ₹ above L1"}
                            aria-sort={"none"}
                            data-native-key="report-9-3141"
                            onClick={(event) => ui.activate("report-9-3141", event)}
                          >
                            {ui.text("report-9-3142", "₹ above L1")}
                          </th>
                          <th
                            className={ui.className("report-9-3143", "gs-h")}
                            data-rvs={"q"}
                            tabIndex={"0"}
                            title={"Sort by Quote date"}
                            aria-sort={"none"}
                            data-native-key="report-9-3143"
                            onClick={(event) => ui.activate("report-9-3143", event)}
                          >
                            {ui.text("report-9-3144", "Quote date")}
                          </th>
                        </tr>
                      </thead>
                      <tbody data-native-key="report-9-3145">
                        {ui.rows(
                          "report-9-3145",
                          <>
                            {ui.visible("report-9-3146") && (
                              <tr
                                data-native-key="report-9-3146"
                                onClick={(event) => ui.activate("report-9-3146", event)}
                              >
                                <td
                                  className={ui.className("report-9-3147", "stk")}
                                  data-native-key="report-9-3147"
                                >
                                  {ui.text("report-9-3148", "IT-0101")}
                                </td>
                                <td
                                  className={ui.className("report-9-3149", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3149"
                                >
                                  {ui.text("report-9-3150", "Gas Filter - FM060000-D20 (Madas)")}
                                </td>
                                <td data-native-key="report-9-3151">
                                  {ui.text("report-9-3152", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-3153">{ui.text("report-9-3154", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3155", "w")}
                                  data-native-key="report-9-3155"
                                >
                                  {ui.text("report-9-3156", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-3157">{ui.text("report-9-3158", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-3159", "r num")}
                                  data-native-key="report-9-3159"
                                >
                                  {ui.text("report-9-3160", "₹3,049.65")}
                                </td>
                                <td
                                  className={ui.className("report-9-3161", "r num")}
                                  data-native-key="report-9-3161"
                                >
                                  {ui.text("report-9-3162", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3163", "r num")}
                                  data-native-key="report-9-3163"
                                >
                                  {ui.text("report-9-3164", "₹3,598.59")}
                                </td>
                                <td
                                  className={ui.className("report-9-3165", "r num")}
                                  data-native-key="report-9-3165"
                                >
                                  {ui.text("report-9-3166", "3")}
                                </td>
                                <td
                                  className={ui.className("report-9-3167", "w")}
                                  data-native-key="report-9-3167"
                                >
                                  {ui.text("report-9-3168", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-3169">
                                  {ui.text("report-9-3170", "11-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3171">
                                  <span
                                    className={ui.className("report-9-3172", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3172"
                                  >
                                    {ui.text("report-9-3173", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3174", "r num")}
                                  data-native-key="report-9-3174"
                                >
                                  {ui.text("report-9-3175", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3176", "r num")}
                                  data-native-key="report-9-3176"
                                >
                                  {ui.text("report-9-3177", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3178">
                                  {ui.text("report-9-3179", "08-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3180") && (
                              <tr
                                data-native-key="report-9-3180"
                                onClick={(event) => ui.activate("report-9-3180", event)}
                              >
                                <td
                                  className={ui.className("report-9-3181", "stk")}
                                  data-native-key="report-9-3181"
                                >
                                  {ui.text("report-9-3182", "IT-0101")}
                                </td>
                                <td
                                  className={ui.className("report-9-3183", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3183"
                                >
                                  {ui.text("report-9-3184", "Gas Filter - FM060000-D20 (Madas)")}
                                </td>
                                <td data-native-key="report-9-3185">
                                  {ui.text("report-9-3186", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-3187">{ui.text("report-9-3188", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3189", "w")}
                                  data-native-key="report-9-3189"
                                >
                                  {ui.text("report-9-3190", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3191">
                                  {ui.text("report-9-3192", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-3193", "r num")}
                                  data-native-key="report-9-3193"
                                >
                                  {ui.text("report-9-3194", "₹3,163.93")}
                                </td>
                                <td
                                  className={ui.className("report-9-3195", "r num")}
                                  data-native-key="report-9-3195"
                                >
                                  {ui.text("report-9-3196", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3197", "r num")}
                                  data-native-key="report-9-3197"
                                >
                                  {ui.text("report-9-3198", "₹3,733.44")}
                                </td>
                                <td
                                  className={ui.className("report-9-3199", "r num")}
                                  data-native-key="report-9-3199"
                                >
                                  {ui.text("report-9-3200", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-3201", "w")}
                                  data-native-key="report-9-3201"
                                >
                                  {ui.text("report-9-3202", "30 days")}
                                </td>
                                <td data-native-key="report-9-3203">
                                  {ui.text("report-9-3204", "25-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3205">
                                  <span
                                    className={ui.className("report-9-3206", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3206"
                                  >
                                    {ui.text("report-9-3207", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3208", "r num")}
                                  data-native-key="report-9-3208"
                                >
                                  {ui.text("report-9-3209", "3.8%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3210", "r num")}
                                  data-native-key="report-9-3210"
                                >
                                  {ui.text("report-9-3211", "₹114.28")}
                                </td>
                                <td data-native-key="report-9-3212">
                                  {ui.text("report-9-3213", "17-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3214") && (
                              <tr
                                data-native-key="report-9-3214"
                                onClick={(event) => ui.activate("report-9-3214", event)}
                              >
                                <td
                                  className={ui.className("report-9-3215", "stk")}
                                  data-native-key="report-9-3215"
                                >
                                  {ui.text("report-9-3216", "IT-0101")}
                                </td>
                                <td
                                  className={ui.className("report-9-3217", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3217"
                                >
                                  {ui.text("report-9-3218", "Gas Filter - FM060000-D20 (Madas)")}
                                </td>
                                <td data-native-key="report-9-3219">
                                  {ui.text("report-9-3220", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-3221">{ui.text("report-9-3222", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3223", "w")}
                                  data-native-key="report-9-3223"
                                >
                                  {ui.text(
                                    "report-9-3224",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-3225">
                                  {ui.text("report-9-3226", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3227", "r num")}
                                  data-native-key="report-9-3227"
                                >
                                  {ui.text("report-9-3228", "₹3,532.27")}
                                </td>
                                <td
                                  className={ui.className("report-9-3229", "r num")}
                                  data-native-key="report-9-3229"
                                >
                                  {ui.text("report-9-3230", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3231", "r num")}
                                  data-native-key="report-9-3231"
                                >
                                  {ui.text("report-9-3232", "₹4,168.08")}
                                </td>
                                <td
                                  className={ui.className("report-9-3233", "r num")}
                                  data-native-key="report-9-3233"
                                >
                                  {ui.text("report-9-3234", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-3235", "w")}
                                  data-native-key="report-9-3235"
                                >
                                  {ui.text("report-9-3236", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-3237">
                                  {ui.text("report-9-3238", "02-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3239">
                                  <span
                                    className={ui.className("report-9-3240", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3240"
                                  >
                                    {ui.text("report-9-3241", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3242", "r num")}
                                  data-native-key="report-9-3242"
                                >
                                  {ui.text("report-9-3243", "15.8%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3244", "r num")}
                                  data-native-key="report-9-3244"
                                >
                                  {ui.text("report-9-3245", "₹482.62")}
                                </td>
                                <td data-native-key="report-9-3246">
                                  {ui.text("report-9-3247", "10-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3248") && (
                              <tr
                                data-native-key="report-9-3248"
                                onClick={(event) => ui.activate("report-9-3248", event)}
                              >
                                <td
                                  className={ui.className("report-9-3249", "stk")}
                                  data-native-key="report-9-3249"
                                >
                                  {ui.text("report-9-3250", "IT-0102")}
                                </td>
                                <td
                                  className={ui.className("report-9-3251", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3251"
                                >
                                  {ui.text("report-9-3252", "Y Strainer 25MM 300# Flanged")}
                                </td>
                                <td data-native-key="report-9-3253">
                                  {ui.text("report-9-3254", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-3255">{ui.text("report-9-3256", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3257", "w")}
                                  data-native-key="report-9-3257"
                                >
                                  {ui.text(
                                    "report-9-3258",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-3259">
                                  {ui.text("report-9-3260", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3261", "r num")}
                                  data-native-key="report-9-3261"
                                >
                                  {ui.text("report-9-3262", "₹2,380.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3263", "r num")}
                                  data-native-key="report-9-3263"
                                >
                                  {ui.text("report-9-3264", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3265", "r num")}
                                  data-native-key="report-9-3265"
                                >
                                  {ui.text("report-9-3266", "₹2,808.40")}
                                </td>
                                <td
                                  className={ui.className("report-9-3267", "r num")}
                                  data-native-key="report-9-3267"
                                >
                                  {ui.text("report-9-3268", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-3269", "w")}
                                  data-native-key="report-9-3269"
                                >
                                  {ui.text("report-9-3270", "45 days")}
                                </td>
                                <td data-native-key="report-9-3271">
                                  {ui.text("report-9-3272", "15-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3273">
                                  <span
                                    className={ui.className("report-9-3274", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3274"
                                  >
                                    {ui.text("report-9-3275", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3276", "r num")}
                                  data-native-key="report-9-3276"
                                >
                                  {ui.text("report-9-3277", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3278", "r num")}
                                  data-native-key="report-9-3278"
                                >
                                  {ui.text("report-9-3279", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3280">
                                  {ui.text("report-9-3281", "13-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3282") && (
                              <tr
                                data-native-key="report-9-3282"
                                onClick={(event) => ui.activate("report-9-3282", event)}
                              >
                                <td
                                  className={ui.className("report-9-3283", "stk")}
                                  data-native-key="report-9-3283"
                                >
                                  {ui.text("report-9-3284", "IT-0102")}
                                </td>
                                <td
                                  className={ui.className("report-9-3285", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3285"
                                >
                                  {ui.text("report-9-3286", "Y Strainer 25MM 300# Flanged")}
                                </td>
                                <td data-native-key="report-9-3287">
                                  {ui.text("report-9-3288", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-3289">{ui.text("report-9-3290", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3291", "w")}
                                  data-native-key="report-9-3291"
                                >
                                  {ui.text("report-9-3292", "Industrial valves trader (Balanagar)")}
                                </td>
                                <td data-native-key="report-9-3293">
                                  {ui.text("report-9-3294", "Balanagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-3295", "r num")}
                                  data-native-key="report-9-3295"
                                >
                                  {ui.text("report-9-3296", "₹2,484.65")}
                                </td>
                                <td
                                  className={ui.className("report-9-3297", "r num")}
                                  data-native-key="report-9-3297"
                                >
                                  {ui.text("report-9-3298", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3299", "r num")}
                                  data-native-key="report-9-3299"
                                >
                                  {ui.text("report-9-3300", "₹2,931.89")}
                                </td>
                                <td
                                  className={ui.className("report-9-3301", "r num")}
                                  data-native-key="report-9-3301"
                                >
                                  {ui.text("report-9-3302", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-3303", "w")}
                                  data-native-key="report-9-3303"
                                >
                                  {ui.text("report-9-3304", "30 days")}
                                </td>
                                <td data-native-key="report-9-3305">
                                  {ui.text("report-9-3306", "31-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-3307">
                                  <span
                                    className={ui.className("report-9-3308", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3308"
                                  >
                                    {ui.text("report-9-3309", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3310", "r num")}
                                  data-native-key="report-9-3310"
                                >
                                  {ui.text("report-9-3311", "4.4%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3312", "r num")}
                                  data-native-key="report-9-3312"
                                >
                                  {ui.text("report-9-3313", "₹104.65")}
                                </td>
                                <td data-native-key="report-9-3314">
                                  {ui.text("report-9-3315", "29-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3316") && (
                              <tr
                                data-native-key="report-9-3316"
                                onClick={(event) => ui.activate("report-9-3316", event)}
                              >
                                <td
                                  className={ui.className("report-9-3317", "stk")}
                                  data-native-key="report-9-3317"
                                >
                                  {ui.text("report-9-3318", "IT-0102")}
                                </td>
                                <td
                                  className={ui.className("report-9-3319", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3319"
                                >
                                  {ui.text("report-9-3320", "Y Strainer 25MM 300# Flanged")}
                                </td>
                                <td data-native-key="report-9-3321">
                                  {ui.text("report-9-3322", "Filters & strainers")}
                                </td>
                                <td data-native-key="report-9-3323">{ui.text("report-9-3324", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3325", "w")}
                                  data-native-key="report-9-3325"
                                >
                                  {ui.text("report-9-3326", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3327">
                                  {ui.text("report-9-3328", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-3329", "r num")}
                                  data-native-key="report-9-3329"
                                >
                                  {ui.text("report-9-3330", "₹2,651.47")}
                                </td>
                                <td
                                  className={ui.className("report-9-3331", "r num")}
                                  data-native-key="report-9-3331"
                                >
                                  {ui.text("report-9-3332", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3333", "r num")}
                                  data-native-key="report-9-3333"
                                >
                                  {ui.text("report-9-3334", "₹3,128.73")}
                                </td>
                                <td
                                  className={ui.className("report-9-3335", "r num")}
                                  data-native-key="report-9-3335"
                                >
                                  {ui.text("report-9-3336", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-3337", "w")}
                                  data-native-key="report-9-3337"
                                >
                                  {ui.text("report-9-3338", "30 days")}
                                </td>
                                <td data-native-key="report-9-3339">
                                  {ui.text("report-9-3340", "29-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3341">
                                  <span
                                    className={ui.className("report-9-3342", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3342"
                                  >
                                    {ui.text("report-9-3343", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3344", "r num")}
                                  data-native-key="report-9-3344"
                                >
                                  {ui.text("report-9-3345", "11.4%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3346", "r num")}
                                  data-native-key="report-9-3346"
                                >
                                  {ui.text("report-9-3347", "₹271.47")}
                                </td>
                                <td data-native-key="report-9-3348">
                                  {ui.text("report-9-3349", "26-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3350") && (
                              <tr
                                data-native-key="report-9-3350"
                                onClick={(event) => ui.activate("report-9-3350", event)}
                              >
                                <td
                                  className={ui.className("report-9-3351", "stk")}
                                  data-native-key="report-9-3351"
                                >
                                  {ui.text("report-9-3352", "IT-0103")}
                                </td>
                                <td
                                  className={ui.className("report-9-3353", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3353"
                                >
                                  {ui.text("report-9-3354", "25MM Ball Valve Single Piece Flanged Firesafe")}
                                </td>
                                <td data-native-key="report-9-3355">{ui.text("report-9-3356", "Valves")}</td>
                                <td data-native-key="report-9-3357">{ui.text("report-9-3358", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3359", "w")}
                                  data-native-key="report-9-3359"
                                >
                                  {ui.text(
                                    "report-9-3360",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-3361">
                                  {ui.text("report-9-3362", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3363", "r num")}
                                  data-native-key="report-9-3363"
                                >
                                  {ui.text("report-9-3364", "₹5,100.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3365", "r num")}
                                  data-native-key="report-9-3365"
                                >
                                  {ui.text("report-9-3366", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3367", "r num")}
                                  data-native-key="report-9-3367"
                                >
                                  {ui.text("report-9-3368", "₹6,018.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3369", "r num")}
                                  data-native-key="report-9-3369"
                                >
                                  {ui.text("report-9-3370", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-3371", "w")}
                                  data-native-key="report-9-3371"
                                >
                                  {ui.text("report-9-3372", "30 days")}
                                </td>
                                <td data-native-key="report-9-3373">
                                  {ui.text("report-9-3374", "17-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-3375">
                                  <span
                                    className={ui.className("report-9-3376", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3376"
                                  >
                                    {ui.text("report-9-3377", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3378", "r num")}
                                  data-native-key="report-9-3378"
                                >
                                  {ui.text("report-9-3379", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3380", "r num")}
                                  data-native-key="report-9-3380"
                                >
                                  {ui.text("report-9-3381", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3382">
                                  {ui.text("report-9-3383", "04-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3384") && (
                              <tr
                                data-native-key="report-9-3384"
                                onClick={(event) => ui.activate("report-9-3384", event)}
                              >
                                <td
                                  className={ui.className("report-9-3385", "stk")}
                                  data-native-key="report-9-3385"
                                >
                                  {ui.text("report-9-3386", "IT-0103")}
                                </td>
                                <td
                                  className={ui.className("report-9-3387", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3387"
                                >
                                  {ui.text("report-9-3388", "25MM Ball Valve Single Piece Flanged Firesafe")}
                                </td>
                                <td data-native-key="report-9-3389">{ui.text("report-9-3390", "Valves")}</td>
                                <td data-native-key="report-9-3391">{ui.text("report-9-3392", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3393", "w")}
                                  data-native-key="report-9-3393"
                                >
                                  {ui.text("report-9-3394", "Industrial valves trader (Balanagar)")}
                                </td>
                                <td data-native-key="report-9-3395">
                                  {ui.text("report-9-3396", "Balanagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-3397", "r num")}
                                  data-native-key="report-9-3397"
                                >
                                  {ui.text("report-9-3398", "₹5,463.57")}
                                </td>
                                <td
                                  className={ui.className("report-9-3399", "r num")}
                                  data-native-key="report-9-3399"
                                >
                                  {ui.text("report-9-3400", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3401", "r num")}
                                  data-native-key="report-9-3401"
                                >
                                  {ui.text("report-9-3402", "₹6,447.01")}
                                </td>
                                <td
                                  className={ui.className("report-9-3403", "r num")}
                                  data-native-key="report-9-3403"
                                >
                                  {ui.text("report-9-3404", "21")}
                                </td>
                                <td
                                  className={ui.className("report-9-3405", "w")}
                                  data-native-key="report-9-3405"
                                >
                                  {ui.text("report-9-3406", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-3407">
                                  {ui.text("report-9-3408", "02-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-3409">
                                  <span
                                    className={ui.className("report-9-3410", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3410"
                                  >
                                    {ui.text("report-9-3411", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3412", "r num")}
                                  data-native-key="report-9-3412"
                                >
                                  {ui.text("report-9-3413", "7.1%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3414", "r num")}
                                  data-native-key="report-9-3414"
                                >
                                  {ui.text("report-9-3415", "₹363.57")}
                                </td>
                                <td data-native-key="report-9-3416">
                                  {ui.text("report-9-3417", "17-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3418") && (
                              <tr
                                data-native-key="report-9-3418"
                                onClick={(event) => ui.activate("report-9-3418", event)}
                              >
                                <td
                                  className={ui.className("report-9-3419", "stk")}
                                  data-native-key="report-9-3419"
                                >
                                  {ui.text("report-9-3420", "IT-0104")}
                                </td>
                                <td
                                  className={ui.className("report-9-3421", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3421"
                                >
                                  {ui.text("report-9-3422", "40 MM Three Piece CS Fire-safe Ball Valve")}
                                </td>
                                <td data-native-key="report-9-3423">{ui.text("report-9-3424", "Valves")}</td>
                                <td data-native-key="report-9-3425">{ui.text("report-9-3426", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3427", "w")}
                                  data-native-key="report-9-3427"
                                >
                                  {ui.text(
                                    "report-9-3428",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-3429">
                                  {ui.text("report-9-3430", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3431", "r num")}
                                  data-native-key="report-9-3431"
                                >
                                  {ui.text("report-9-3432", "₹7,450.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3433", "r num")}
                                  data-native-key="report-9-3433"
                                >
                                  {ui.text("report-9-3434", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3435", "r num")}
                                  data-native-key="report-9-3435"
                                >
                                  {ui.text("report-9-3436", "₹8,791.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3437", "r num")}
                                  data-native-key="report-9-3437"
                                >
                                  {ui.text("report-9-3438", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-3439", "w")}
                                  data-native-key="report-9-3439"
                                >
                                  {ui.text("report-9-3440", "30 days")}
                                </td>
                                <td data-native-key="report-9-3441">
                                  {ui.text("report-9-3442", "13-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-3443">
                                  <span
                                    className={ui.className("report-9-3444", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3444"
                                  >
                                    {ui.text("report-9-3445", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3446", "r num")}
                                  data-native-key="report-9-3446"
                                >
                                  {ui.text("report-9-3447", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3448", "r num")}
                                  data-native-key="report-9-3448"
                                >
                                  {ui.text("report-9-3449", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3450">
                                  {ui.text("report-9-3451", "03-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3452") && (
                              <tr
                                data-native-key="report-9-3452"
                                onClick={(event) => ui.activate("report-9-3452", event)}
                              >
                                <td
                                  className={ui.className("report-9-3453", "stk")}
                                  data-native-key="report-9-3453"
                                >
                                  {ui.text("report-9-3454", "IT-0104")}
                                </td>
                                <td
                                  className={ui.className("report-9-3455", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3455"
                                >
                                  {ui.text("report-9-3456", "40 MM Three Piece CS Fire-safe Ball Valve")}
                                </td>
                                <td data-native-key="report-9-3457">{ui.text("report-9-3458", "Valves")}</td>
                                <td data-native-key="report-9-3459">{ui.text("report-9-3460", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3461", "w")}
                                  data-native-key="report-9-3461"
                                >
                                  {ui.text("report-9-3462", "Industrial valves trader (Balanagar)")}
                                </td>
                                <td data-native-key="report-9-3463">
                                  {ui.text("report-9-3464", "Balanagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-3465", "r num")}
                                  data-native-key="report-9-3465"
                                >
                                  {ui.text("report-9-3466", "₹7,889.26")}
                                </td>
                                <td
                                  className={ui.className("report-9-3467", "r num")}
                                  data-native-key="report-9-3467"
                                >
                                  {ui.text("report-9-3468", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3469", "r num")}
                                  data-native-key="report-9-3469"
                                >
                                  {ui.text("report-9-3470", "₹9,309.33")}
                                </td>
                                <td
                                  className={ui.className("report-9-3471", "r num")}
                                  data-native-key="report-9-3471"
                                >
                                  {ui.text("report-9-3472", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-3473", "w")}
                                  data-native-key="report-9-3473"
                                >
                                  {ui.text("report-9-3474", "30 days")}
                                </td>
                                <td data-native-key="report-9-3475">
                                  {ui.text("report-9-3476", "25-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-3477">
                                  <span
                                    className={ui.className("report-9-3478", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3478"
                                  >
                                    {ui.text("report-9-3479", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3480", "r num")}
                                  data-native-key="report-9-3480"
                                >
                                  {ui.text("report-9-3481", "5.9%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3482", "r num")}
                                  data-native-key="report-9-3482"
                                >
                                  {ui.text("report-9-3483", "₹439.26")}
                                </td>
                                <td data-native-key="report-9-3484">
                                  {ui.text("report-9-3485", "21-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3486") && (
                              <tr
                                data-native-key="report-9-3486"
                                onClick={(event) => ui.activate("report-9-3486", event)}
                              >
                                <td
                                  className={ui.className("report-9-3487", "stk")}
                                  data-native-key="report-9-3487"
                                >
                                  {ui.text("report-9-3488", "IT-0104")}
                                </td>
                                <td
                                  className={ui.className("report-9-3489", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3489"
                                >
                                  {ui.text("report-9-3490", "40 MM Three Piece CS Fire-safe Ball Valve")}
                                </td>
                                <td data-native-key="report-9-3491">{ui.text("report-9-3492", "Valves")}</td>
                                <td data-native-key="report-9-3493">{ui.text("report-9-3494", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3495", "w")}
                                  data-native-key="report-9-3495"
                                >
                                  {ui.text("report-9-3496", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3497">
                                  {ui.text("report-9-3498", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-3499", "r num")}
                                  data-native-key="report-9-3499"
                                >
                                  {ui.text("report-9-3500", "₹8,564.09")}
                                </td>
                                <td
                                  className={ui.className("report-9-3501", "r num")}
                                  data-native-key="report-9-3501"
                                >
                                  {ui.text("report-9-3502", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3503", "r num")}
                                  data-native-key="report-9-3503"
                                >
                                  {ui.text("report-9-3504", "₹10,105.63")}
                                </td>
                                <td
                                  className={ui.className("report-9-3505", "r num")}
                                  data-native-key="report-9-3505"
                                >
                                  {ui.text("report-9-3506", "21")}
                                </td>
                                <td
                                  className={ui.className("report-9-3507", "w")}
                                  data-native-key="report-9-3507"
                                >
                                  {ui.text("report-9-3508", "45 days")}
                                </td>
                                <td data-native-key="report-9-3509">
                                  {ui.text("report-9-3510", "26-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3511">
                                  <span
                                    className={ui.className("report-9-3512", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3512"
                                  >
                                    {ui.text("report-9-3513", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3514", "r num")}
                                  data-native-key="report-9-3514"
                                >
                                  {ui.text("report-9-3515", "14.9%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3516", "r num")}
                                  data-native-key="report-9-3516"
                                >
                                  {ui.text("report-9-3517", "₹1,114.09")}
                                </td>
                                <td data-native-key="report-9-3518">
                                  {ui.text("report-9-3519", "15-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3520") && (
                              <tr
                                data-native-key="report-9-3520"
                                onClick={(event) => ui.activate("report-9-3520", event)}
                              >
                                <td
                                  className={ui.className("report-9-3521", "stk")}
                                  data-native-key="report-9-3521"
                                >
                                  {ui.text("report-9-3522", "IT-0105")}
                                </td>
                                <td
                                  className={ui.className("report-9-3523", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3523"
                                >
                                  {ui.text("report-9-3524", "50 mm Excess Flow Check valve")}
                                </td>
                                <td data-native-key="report-9-3525">{ui.text("report-9-3526", "Valves")}</td>
                                <td data-native-key="report-9-3527">{ui.text("report-9-3528", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3529", "w")}
                                  data-native-key="report-9-3529"
                                >
                                  {ui.text("report-9-3530", "Industrial valves trader (Balanagar)")}
                                </td>
                                <td data-native-key="report-9-3531">
                                  {ui.text("report-9-3532", "Balanagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-3533", "r num")}
                                  data-native-key="report-9-3533"
                                >
                                  {ui.text("report-9-3534", "₹9,800.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3535", "r num")}
                                  data-native-key="report-9-3535"
                                >
                                  {ui.text("report-9-3536", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3537", "r num")}
                                  data-native-key="report-9-3537"
                                >
                                  {ui.text("report-9-3538", "₹11,564.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3539", "r num")}
                                  data-native-key="report-9-3539"
                                >
                                  {ui.text("report-9-3540", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-3541", "w")}
                                  data-native-key="report-9-3541"
                                >
                                  {ui.text("report-9-3542", "Advance")}
                                </td>
                                <td data-native-key="report-9-3543">
                                  {ui.text("report-9-3544", "31-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3545">
                                  <span
                                    className={ui.className("report-9-3546", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3546"
                                  >
                                    {ui.text("report-9-3547", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3548", "r num")}
                                  data-native-key="report-9-3548"
                                >
                                  {ui.text("report-9-3549", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3550", "r num")}
                                  data-native-key="report-9-3550"
                                >
                                  {ui.text("report-9-3551", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3552">
                                  {ui.text("report-9-3553", "24-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3554") && (
                              <tr
                                data-native-key="report-9-3554"
                                onClick={(event) => ui.activate("report-9-3554", event)}
                              >
                                <td
                                  className={ui.className("report-9-3555", "stk")}
                                  data-native-key="report-9-3555"
                                >
                                  {ui.text("report-9-3556", "IT-0105")}
                                </td>
                                <td
                                  className={ui.className("report-9-3557", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3557"
                                >
                                  {ui.text("report-9-3558", "50 mm Excess Flow Check valve")}
                                </td>
                                <td data-native-key="report-9-3559">{ui.text("report-9-3560", "Valves")}</td>
                                <td data-native-key="report-9-3561">{ui.text("report-9-3562", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3563", "w")}
                                  data-native-key="report-9-3563"
                                >
                                  {ui.text(
                                    "report-9-3564",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-3565">
                                  {ui.text("report-9-3566", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3567", "r num")}
                                  data-native-key="report-9-3567"
                                >
                                  {ui.text("report-9-3568", "₹10,081.59")}
                                </td>
                                <td
                                  className={ui.className("report-9-3569", "r num")}
                                  data-native-key="report-9-3569"
                                >
                                  {ui.text("report-9-3570", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3571", "r num")}
                                  data-native-key="report-9-3571"
                                >
                                  {ui.text("report-9-3572", "₹11,896.28")}
                                </td>
                                <td
                                  className={ui.className("report-9-3573", "r num")}
                                  data-native-key="report-9-3573"
                                >
                                  {ui.text("report-9-3574", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-3575", "w")}
                                  data-native-key="report-9-3575"
                                >
                                  {ui.text("report-9-3576", "30 days")}
                                </td>
                                <td data-native-key="report-9-3577">
                                  {ui.text("report-9-3578", "29-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3579">
                                  <span
                                    className={ui.className("report-9-3580", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3580"
                                  >
                                    {ui.text("report-9-3581", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3582", "r num")}
                                  data-native-key="report-9-3582"
                                >
                                  {ui.text("report-9-3583", "2.9%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3584", "r num")}
                                  data-native-key="report-9-3584"
                                >
                                  {ui.text("report-9-3585", "₹281.59")}
                                </td>
                                <td data-native-key="report-9-3586">
                                  {ui.text("report-9-3587", "14-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3588") && (
                              <tr
                                data-native-key="report-9-3588"
                                onClick={(event) => ui.activate("report-9-3588", event)}
                              >
                                <td
                                  className={ui.className("report-9-3589", "stk")}
                                  data-native-key="report-9-3589"
                                >
                                  {ui.text("report-9-3590", "IT-0106")}
                                </td>
                                <td
                                  className={ui.className("report-9-3591", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3591"
                                >
                                  {ui.text("report-9-3592", "Over Pressure Shut-Off valve with Bypass skid")}
                                </td>
                                <td data-native-key="report-9-3593">{ui.text("report-9-3594", "Valves")}</td>
                                <td data-native-key="report-9-3595">{ui.text("report-9-3596", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3597", "w")}
                                  data-native-key="report-9-3597"
                                >
                                  {ui.text("report-9-3598", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-3599">{ui.text("report-9-3600", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-3601", "r num")}
                                  data-native-key="report-9-3601"
                                >
                                  {ui.text("report-9-3602", "₹48,500.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3603", "r num")}
                                  data-native-key="report-9-3603"
                                >
                                  {ui.text("report-9-3604", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3605", "r num")}
                                  data-native-key="report-9-3605"
                                >
                                  {ui.text("report-9-3606", "₹57,230.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3607", "r num")}
                                  data-native-key="report-9-3607"
                                >
                                  {ui.text("report-9-3608", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-3609", "w")}
                                  data-native-key="report-9-3609"
                                >
                                  {ui.text("report-9-3610", "30 days")}
                                </td>
                                <td data-native-key="report-9-3611">
                                  {ui.text("report-9-3612", "19-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3613">
                                  <span
                                    className={ui.className("report-9-3614", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3614"
                                  >
                                    {ui.text("report-9-3615", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3616", "r num")}
                                  data-native-key="report-9-3616"
                                >
                                  {ui.text("report-9-3617", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3618", "r num")}
                                  data-native-key="report-9-3618"
                                >
                                  {ui.text("report-9-3619", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3620">
                                  {ui.text("report-9-3621", "29-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3622") && (
                              <tr
                                data-native-key="report-9-3622"
                                onClick={(event) => ui.activate("report-9-3622", event)}
                              >
                                <td
                                  className={ui.className("report-9-3623", "stk")}
                                  data-native-key="report-9-3623"
                                >
                                  {ui.text("report-9-3624", "IT-0106")}
                                </td>
                                <td
                                  className={ui.className("report-9-3625", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3625"
                                >
                                  {ui.text("report-9-3626", "Over Pressure Shut-Off valve with Bypass skid")}
                                </td>
                                <td data-native-key="report-9-3627">{ui.text("report-9-3628", "Valves")}</td>
                                <td data-native-key="report-9-3629">{ui.text("report-9-3630", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3631", "w")}
                                  data-native-key="report-9-3631"
                                >
                                  {ui.text("report-9-3632", "Industrial valves trader (Balanagar)")}
                                </td>
                                <td data-native-key="report-9-3633">
                                  {ui.text("report-9-3634", "Balanagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-3635", "r num")}
                                  data-native-key="report-9-3635"
                                >
                                  {ui.text("report-9-3636", "₹51,189.84")}
                                </td>
                                <td
                                  className={ui.className("report-9-3637", "r num")}
                                  data-native-key="report-9-3637"
                                >
                                  {ui.text("report-9-3638", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3639", "r num")}
                                  data-native-key="report-9-3639"
                                >
                                  {ui.text("report-9-3640", "₹60,404.01")}
                                </td>
                                <td
                                  className={ui.className("report-9-3641", "r num")}
                                  data-native-key="report-9-3641"
                                >
                                  {ui.text("report-9-3642", "3")}
                                </td>
                                <td
                                  className={ui.className("report-9-3643", "w")}
                                  data-native-key="report-9-3643"
                                >
                                  {ui.text("report-9-3644", "Advance")}
                                </td>
                                <td data-native-key="report-9-3645">
                                  {ui.text("report-9-3646", "05-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3647">
                                  <span
                                    className={ui.className("report-9-3648", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3648"
                                  >
                                    {ui.text("report-9-3649", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3650", "r num")}
                                  data-native-key="report-9-3650"
                                >
                                  {ui.text("report-9-3651", "5.5%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3652", "r num")}
                                  data-native-key="report-9-3652"
                                >
                                  {ui.text("report-9-3653", "₹2,689.84")}
                                </td>
                                <td data-native-key="report-9-3654">
                                  {ui.text("report-9-3655", "25-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3656") && (
                              <tr
                                data-native-key="report-9-3656"
                                onClick={(event) => ui.activate("report-9-3656", event)}
                              >
                                <td
                                  className={ui.className("report-9-3657", "stk")}
                                  data-native-key="report-9-3657"
                                >
                                  {ui.text("report-9-3658", "IT-0106")}
                                </td>
                                <td
                                  className={ui.className("report-9-3659", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3659"
                                >
                                  {ui.text("report-9-3660", "Over Pressure Shut-Off valve with Bypass skid")}
                                </td>
                                <td data-native-key="report-9-3661">{ui.text("report-9-3662", "Valves")}</td>
                                <td data-native-key="report-9-3663">{ui.text("report-9-3664", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3665", "w")}
                                  data-native-key="report-9-3665"
                                >
                                  {ui.text(
                                    "report-9-3666",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-3667">
                                  {ui.text("report-9-3668", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3669", "r num")}
                                  data-native-key="report-9-3669"
                                >
                                  {ui.text("report-9-3670", "₹55,681.74")}
                                </td>
                                <td
                                  className={ui.className("report-9-3671", "r num")}
                                  data-native-key="report-9-3671"
                                >
                                  {ui.text("report-9-3672", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3673", "r num")}
                                  data-native-key="report-9-3673"
                                >
                                  {ui.text("report-9-3674", "₹65,704.45")}
                                </td>
                                <td
                                  className={ui.className("report-9-3675", "r num")}
                                  data-native-key="report-9-3675"
                                >
                                  {ui.text("report-9-3676", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-3677", "w")}
                                  data-native-key="report-9-3677"
                                >
                                  {ui.text("report-9-3678", "Advance")}
                                </td>
                                <td data-native-key="report-9-3679">
                                  {ui.text("report-9-3680", "20-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3681">
                                  <span
                                    className={ui.className("report-9-3682", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3682"
                                  >
                                    {ui.text("report-9-3683", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3684", "r num")}
                                  data-native-key="report-9-3684"
                                >
                                  {ui.text("report-9-3685", "14.8%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3686", "r num")}
                                  data-native-key="report-9-3686"
                                >
                                  {ui.text("report-9-3687", "₹7,181.74")}
                                </td>
                                <td data-native-key="report-9-3688">
                                  {ui.text("report-9-3689", "15-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3690") && (
                              <tr
                                data-native-key="report-9-3690"
                                onClick={(event) => ui.activate("report-9-3690", event)}
                              >
                                <td
                                  className={ui.className("report-9-3691", "stk")}
                                  data-native-key="report-9-3691"
                                >
                                  {ui.text("report-9-3692", "IT-0107")}
                                </td>
                                <td
                                  className={ui.className("report-9-3693", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3693"
                                >
                                  {ui.text(
                                    "report-9-3694",
                                    "LOT Cylinder Manifold, 2 × 425/450 kg, 25MM outlet",
                                  )}
                                </td>
                                <td data-native-key="report-9-3695">
                                  {ui.text("report-9-3696", "Manifolds & LOT")}
                                </td>
                                <td data-native-key="report-9-3697">{ui.text("report-9-3698", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3699", "w")}
                                  data-native-key="report-9-3699"
                                >
                                  {ui.text("report-9-3700", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3701">
                                  {ui.text("report-9-3702", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-3703", "r num")}
                                  data-native-key="report-9-3703"
                                >
                                  {ui.text("report-9-3704", "₹28,746.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3705", "r num")}
                                  data-native-key="report-9-3705"
                                >
                                  {ui.text("report-9-3706", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3707", "r num")}
                                  data-native-key="report-9-3707"
                                >
                                  {ui.text("report-9-3708", "₹33,920.28")}
                                </td>
                                <td
                                  className={ui.className("report-9-3709", "r num")}
                                  data-native-key="report-9-3709"
                                >
                                  {ui.text("report-9-3710", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-3711", "w")}
                                  data-native-key="report-9-3711"
                                >
                                  {ui.text("report-9-3712", "Advance")}
                                </td>
                                <td data-native-key="report-9-3713">
                                  {ui.text("report-9-3714", "14-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-3715">
                                  <span
                                    className={ui.className("report-9-3716", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3716"
                                  >
                                    {ui.text("report-9-3717", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3718", "r num")}
                                  data-native-key="report-9-3718"
                                >
                                  {ui.text("report-9-3719", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3720", "r num")}
                                  data-native-key="report-9-3720"
                                >
                                  {ui.text("report-9-3721", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3722">
                                  {ui.text("report-9-3723", "02-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3724") && (
                              <tr
                                data-native-key="report-9-3724"
                                onClick={(event) => ui.activate("report-9-3724", event)}
                              >
                                <td
                                  className={ui.className("report-9-3725", "stk")}
                                  data-native-key="report-9-3725"
                                >
                                  {ui.text("report-9-3726", "IT-0107")}
                                </td>
                                <td
                                  className={ui.className("report-9-3727", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3727"
                                >
                                  {ui.text(
                                    "report-9-3728",
                                    "LOT Cylinder Manifold, 2 × 425/450 kg, 25MM outlet",
                                  )}
                                </td>
                                <td data-native-key="report-9-3729">
                                  {ui.text("report-9-3730", "Manifolds & LOT")}
                                </td>
                                <td data-native-key="report-9-3731">{ui.text("report-9-3732", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3733", "w")}
                                  data-native-key="report-9-3733"
                                >
                                  {ui.text("report-9-3734", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3735">
                                  {ui.text("report-9-3736", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-3737", "r num")}
                                  data-native-key="report-9-3737"
                                >
                                  {ui.text("report-9-3738", "₹30,098.95")}
                                </td>
                                <td
                                  className={ui.className("report-9-3739", "r num")}
                                  data-native-key="report-9-3739"
                                >
                                  {ui.text("report-9-3740", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3741", "r num")}
                                  data-native-key="report-9-3741"
                                >
                                  {ui.text("report-9-3742", "₹35,516.76")}
                                </td>
                                <td
                                  className={ui.className("report-9-3743", "r num")}
                                  data-native-key="report-9-3743"
                                >
                                  {ui.text("report-9-3744", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-3745", "w")}
                                  data-native-key="report-9-3745"
                                >
                                  {ui.text("report-9-3746", "45 days")}
                                </td>
                                <td data-native-key="report-9-3747">
                                  {ui.text("report-9-3748", "16-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3749">
                                  <span
                                    className={ui.className("report-9-3750", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3750"
                                  >
                                    {ui.text("report-9-3751", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3752", "r num")}
                                  data-native-key="report-9-3752"
                                >
                                  {ui.text("report-9-3753", "4.7%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3754", "r num")}
                                  data-native-key="report-9-3754"
                                >
                                  {ui.text("report-9-3755", "₹1,352.95")}
                                </td>
                                <td data-native-key="report-9-3756">
                                  {ui.text("report-9-3757", "10-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3758") && (
                              <tr
                                data-native-key="report-9-3758"
                                onClick={(event) => ui.activate("report-9-3758", event)}
                              >
                                <td
                                  className={ui.className("report-9-3759", "stk")}
                                  data-native-key="report-9-3759"
                                >
                                  {ui.text("report-9-3760", "IT-0108")}
                                </td>
                                <td
                                  className={ui.className("report-9-3761", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3761"
                                >
                                  {ui.text(
                                    "report-9-3762",
                                    "10 Cylinder LPG LOT Manifold (SCH80) with ASA300 valve",
                                  )}
                                </td>
                                <td data-native-key="report-9-3763">
                                  {ui.text("report-9-3764", "Manifolds & LOT")}
                                </td>
                                <td data-native-key="report-9-3765">{ui.text("report-9-3766", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3767", "w")}
                                  data-native-key="report-9-3767"
                                >
                                  {ui.text("report-9-3768", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3769">
                                  {ui.text("report-9-3770", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-3771", "r num")}
                                  data-native-key="report-9-3771"
                                >
                                  {ui.text("report-9-3772", "₹96,500.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3773", "r num")}
                                  data-native-key="report-9-3773"
                                >
                                  {ui.text("report-9-3774", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3775", "r num")}
                                  data-native-key="report-9-3775"
                                >
                                  {ui.text("report-9-3776", "₹1,13,870.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3777", "r num")}
                                  data-native-key="report-9-3777"
                                >
                                  {ui.text("report-9-3778", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-3779", "w")}
                                  data-native-key="report-9-3779"
                                >
                                  {ui.text("report-9-3780", "45 days")}
                                </td>
                                <td data-native-key="report-9-3781">
                                  {ui.text("report-9-3782", "27-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3783">
                                  <span
                                    className={ui.className("report-9-3784", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3784"
                                  >
                                    {ui.text("report-9-3785", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3786", "r num")}
                                  data-native-key="report-9-3786"
                                >
                                  {ui.text("report-9-3787", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3788", "r num")}
                                  data-native-key="report-9-3788"
                                >
                                  {ui.text("report-9-3789", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3790">
                                  {ui.text("report-9-3791", "09-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3792") && (
                              <tr
                                data-native-key="report-9-3792"
                                onClick={(event) => ui.activate("report-9-3792", event)}
                              >
                                <td
                                  className={ui.className("report-9-3793", "stk")}
                                  data-native-key="report-9-3793"
                                >
                                  {ui.text("report-9-3794", "IT-0108")}
                                </td>
                                <td
                                  className={ui.className("report-9-3795", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3795"
                                >
                                  {ui.text(
                                    "report-9-3796",
                                    "10 Cylinder LPG LOT Manifold (SCH80) with ASA300 valve",
                                  )}
                                </td>
                                <td data-native-key="report-9-3797">
                                  {ui.text("report-9-3798", "Manifolds & LOT")}
                                </td>
                                <td data-native-key="report-9-3799">{ui.text("report-9-3800", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3801", "w")}
                                  data-native-key="report-9-3801"
                                >
                                  {ui.text("report-9-3802", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3803">
                                  {ui.text("report-9-3804", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-3805", "r num")}
                                  data-native-key="report-9-3805"
                                >
                                  {ui.text("report-9-3806", "₹1,10,788.98")}
                                </td>
                                <td
                                  className={ui.className("report-9-3807", "r num")}
                                  data-native-key="report-9-3807"
                                >
                                  {ui.text("report-9-3808", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3809", "r num")}
                                  data-native-key="report-9-3809"
                                >
                                  {ui.text("report-9-3810", "₹1,30,731.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3811", "r num")}
                                  data-native-key="report-9-3811"
                                >
                                  {ui.text("report-9-3812", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-3813", "w")}
                                  data-native-key="report-9-3813"
                                >
                                  {ui.text("report-9-3814", "30 days")}
                                </td>
                                <td data-native-key="report-9-3815">
                                  {ui.text("report-9-3816", "17-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-3817">
                                  <span
                                    className={ui.className("report-9-3818", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3818"
                                  >
                                    {ui.text("report-9-3819", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3820", "r num")}
                                  data-native-key="report-9-3820"
                                >
                                  {ui.text("report-9-3821", "14.8%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3822", "r num")}
                                  data-native-key="report-9-3822"
                                >
                                  {ui.text("report-9-3823", "₹14,288.98")}
                                </td>
                                <td data-native-key="report-9-3824">
                                  {ui.text("report-9-3825", "04-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3826") && (
                              <tr
                                data-native-key="report-9-3826"
                                onClick={(event) => ui.activate("report-9-3826", event)}
                              >
                                <td
                                  className={ui.className("report-9-3827", "stk")}
                                  data-native-key="report-9-3827"
                                >
                                  {ui.text("report-9-3828", "IT-0109")}
                                </td>
                                <td
                                  className={ui.className("report-9-3829", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3829"
                                >
                                  {ui.text(
                                    "report-9-3830",
                                    "VapoRight WBC Hot Water Bath Vaporiser 150 kg/hr",
                                  )}
                                </td>
                                <td data-native-key="report-9-3831">
                                  {ui.text("report-9-3832", "Vaporisers")}
                                </td>
                                <td data-native-key="report-9-3833">{ui.text("report-9-3834", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3835", "w")}
                                  data-native-key="report-9-3835"
                                >
                                  {ui.text("report-9-3836", "Vaporiser OEM (forced draft)")}
                                </td>
                                <td data-native-key="report-9-3837">
                                  {ui.text("report-9-3838", "Ahmedabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3839", "r num")}
                                  data-native-key="report-9-3839"
                                >
                                  {ui.text("report-9-3840", "₹1,84,290.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3841", "r num")}
                                  data-native-key="report-9-3841"
                                >
                                  {ui.text("report-9-3842", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3843", "r num")}
                                  data-native-key="report-9-3843"
                                >
                                  {ui.text("report-9-3844", "₹2,17,462.20")}
                                </td>
                                <td
                                  className={ui.className("report-9-3845", "r num")}
                                  data-native-key="report-9-3845"
                                >
                                  {ui.text("report-9-3846", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-3847", "w")}
                                  data-native-key="report-9-3847"
                                >
                                  {ui.text("report-9-3848", "30 days")}
                                </td>
                                <td data-native-key="report-9-3849">
                                  {ui.text("report-9-3850", "05-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-3851">
                                  <span
                                    className={ui.className("report-9-3852", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3852"
                                  >
                                    {ui.text("report-9-3853", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3854", "r num")}
                                  data-native-key="report-9-3854"
                                >
                                  {ui.text("report-9-3855", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3856", "r num")}
                                  data-native-key="report-9-3856"
                                >
                                  {ui.text("report-9-3857", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3858">
                                  {ui.text("report-9-3859", "11-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3860") && (
                              <tr
                                data-native-key="report-9-3860"
                                onClick={(event) => ui.activate("report-9-3860", event)}
                              >
                                <td
                                  className={ui.className("report-9-3861", "stk")}
                                  data-native-key="report-9-3861"
                                >
                                  {ui.text("report-9-3862", "IT-0109")}
                                </td>
                                <td
                                  className={ui.className("report-9-3863", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3863"
                                >
                                  {ui.text(
                                    "report-9-3864",
                                    "VapoRight WBC Hot Water Bath Vaporiser 150 kg/hr",
                                  )}
                                </td>
                                <td data-native-key="report-9-3865">
                                  {ui.text("report-9-3866", "Vaporisers")}
                                </td>
                                <td data-native-key="report-9-3867">{ui.text("report-9-3868", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3869", "w")}
                                  data-native-key="report-9-3869"
                                >
                                  {ui.text("report-9-3870", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-3871">{ui.text("report-9-3872", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-3873", "r num")}
                                  data-native-key="report-9-3873"
                                >
                                  {ui.text("report-9-3874", "₹1,92,289.73")}
                                </td>
                                <td
                                  className={ui.className("report-9-3875", "r num")}
                                  data-native-key="report-9-3875"
                                >
                                  {ui.text("report-9-3876", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3877", "r num")}
                                  data-native-key="report-9-3877"
                                >
                                  {ui.text("report-9-3878", "₹2,26,901.88")}
                                </td>
                                <td
                                  className={ui.className("report-9-3879", "r num")}
                                  data-native-key="report-9-3879"
                                >
                                  {ui.text("report-9-3880", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-3881", "w")}
                                  data-native-key="report-9-3881"
                                >
                                  {ui.text("report-9-3882", "30 days")}
                                </td>
                                <td data-native-key="report-9-3883">
                                  {ui.text("report-9-3884", "26-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-3885">
                                  <span
                                    className={ui.className("report-9-3886", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3886"
                                  >
                                    {ui.text("report-9-3887", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3888", "r num")}
                                  data-native-key="report-9-3888"
                                >
                                  {ui.text("report-9-3889", "4.3%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3890", "r num")}
                                  data-native-key="report-9-3890"
                                >
                                  {ui.text("report-9-3891", "₹7,999.73")}
                                </td>
                                <td data-native-key="report-9-3892">
                                  {ui.text("report-9-3893", "02-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3894") && (
                              <tr
                                data-native-key="report-9-3894"
                                onClick={(event) => ui.activate("report-9-3894", event)}
                              >
                                <td
                                  className={ui.className("report-9-3895", "stk")}
                                  data-native-key="report-9-3895"
                                >
                                  {ui.text("report-9-3896", "IT-0110")}
                                </td>
                                <td
                                  className={ui.className("report-9-3897", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3897"
                                >
                                  {ui.text("report-9-3898", "Forced Draft Ambient Air Vaporizer 50 kg/hr")}
                                </td>
                                <td data-native-key="report-9-3899">
                                  {ui.text("report-9-3900", "Vaporisers")}
                                </td>
                                <td data-native-key="report-9-3901">{ui.text("report-9-3902", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3903", "w")}
                                  data-native-key="report-9-3903"
                                >
                                  {ui.text("report-9-3904", "Vaporiser OEM (forced draft)")}
                                </td>
                                <td data-native-key="report-9-3905">
                                  {ui.text("report-9-3906", "Ahmedabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-3907", "r num")}
                                  data-native-key="report-9-3907"
                                >
                                  {ui.text("report-9-3908", "₹1,32,000.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3909", "r num")}
                                  data-native-key="report-9-3909"
                                >
                                  {ui.text("report-9-3910", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3911", "r num")}
                                  data-native-key="report-9-3911"
                                >
                                  {ui.text("report-9-3912", "₹1,55,760.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-3913", "r num")}
                                  data-native-key="report-9-3913"
                                >
                                  {ui.text("report-9-3914", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-3915", "w")}
                                  data-native-key="report-9-3915"
                                >
                                  {ui.text("report-9-3916", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-3917">
                                  {ui.text("report-9-3918", "01-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-3919">
                                  <span
                                    className={ui.className("report-9-3920", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-3920"
                                  >
                                    {ui.text("report-9-3921", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3922", "r num")}
                                  data-native-key="report-9-3922"
                                >
                                  {ui.text("report-9-3923", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3924", "r num")}
                                  data-native-key="report-9-3924"
                                >
                                  {ui.text("report-9-3925", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-3926">
                                  {ui.text("report-9-3927", "19-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3928") && (
                              <tr
                                data-native-key="report-9-3928"
                                onClick={(event) => ui.activate("report-9-3928", event)}
                              >
                                <td
                                  className={ui.className("report-9-3929", "stk")}
                                  data-native-key="report-9-3929"
                                >
                                  {ui.text("report-9-3930", "IT-0110")}
                                </td>
                                <td
                                  className={ui.className("report-9-3931", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3931"
                                >
                                  {ui.text("report-9-3932", "Forced Draft Ambient Air Vaporizer 50 kg/hr")}
                                </td>
                                <td data-native-key="report-9-3933">
                                  {ui.text("report-9-3934", "Vaporisers")}
                                </td>
                                <td data-native-key="report-9-3935">{ui.text("report-9-3936", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3937", "w")}
                                  data-native-key="report-9-3937"
                                >
                                  {ui.text("report-9-3938", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-3939">
                                  {ui.text("report-9-3940", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-3941", "r num")}
                                  data-native-key="report-9-3941"
                                >
                                  {ui.text("report-9-3942", "₹1,42,807.01")}
                                </td>
                                <td
                                  className={ui.className("report-9-3943", "r num")}
                                  data-native-key="report-9-3943"
                                >
                                  {ui.text("report-9-3944", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3945", "r num")}
                                  data-native-key="report-9-3945"
                                >
                                  {ui.text("report-9-3946", "₹1,68,512.27")}
                                </td>
                                <td
                                  className={ui.className("report-9-3947", "r num")}
                                  data-native-key="report-9-3947"
                                >
                                  {ui.text("report-9-3948", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-3949", "w")}
                                  data-native-key="report-9-3949"
                                >
                                  {ui.text("report-9-3950", "30 days")}
                                </td>
                                <td data-native-key="report-9-3951">
                                  {ui.text("report-9-3952", "25-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-3953">
                                  <span
                                    className={ui.className("report-9-3954", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3954"
                                  >
                                    {ui.text("report-9-3955", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3956", "r num")}
                                  data-native-key="report-9-3956"
                                >
                                  {ui.text("report-9-3957", "8.2%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3958", "r num")}
                                  data-native-key="report-9-3958"
                                >
                                  {ui.text("report-9-3959", "₹10,807.01")}
                                </td>
                                <td data-native-key="report-9-3960">
                                  {ui.text("report-9-3961", "13-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3962") && (
                              <tr
                                data-native-key="report-9-3962"
                                onClick={(event) => ui.activate("report-9-3962", event)}
                              >
                                <td
                                  className={ui.className("report-9-3963", "stk")}
                                  data-native-key="report-9-3963"
                                >
                                  {ui.text("report-9-3964", "IT-0110")}
                                </td>
                                <td
                                  className={ui.className("report-9-3965", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3965"
                                >
                                  {ui.text("report-9-3966", "Forced Draft Ambient Air Vaporizer 50 kg/hr")}
                                </td>
                                <td data-native-key="report-9-3967">
                                  {ui.text("report-9-3968", "Vaporisers")}
                                </td>
                                <td data-native-key="report-9-3969">{ui.text("report-9-3970", "No.")}</td>
                                <td
                                  className={ui.className("report-9-3971", "w")}
                                  data-native-key="report-9-3971"
                                >
                                  {ui.text("report-9-3972", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-3973">{ui.text("report-9-3974", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-3975", "r num")}
                                  data-native-key="report-9-3975"
                                >
                                  {ui.text("report-9-3976", "₹1,44,520.86")}
                                </td>
                                <td
                                  className={ui.className("report-9-3977", "r num")}
                                  data-native-key="report-9-3977"
                                >
                                  {ui.text("report-9-3978", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-3979", "r num")}
                                  data-native-key="report-9-3979"
                                >
                                  {ui.text("report-9-3980", "₹1,70,534.61")}
                                </td>
                                <td
                                  className={ui.className("report-9-3981", "r num")}
                                  data-native-key="report-9-3981"
                                >
                                  {ui.text("report-9-3982", "3")}
                                </td>
                                <td
                                  className={ui.className("report-9-3983", "w")}
                                  data-native-key="report-9-3983"
                                >
                                  {ui.text("report-9-3984", "Advance")}
                                </td>
                                <td data-native-key="report-9-3985">
                                  {ui.text("report-9-3986", "29-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-3987">
                                  <span
                                    className={ui.className("report-9-3988", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-3988"
                                  >
                                    {ui.text("report-9-3989", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-3990", "r num")}
                                  data-native-key="report-9-3990"
                                >
                                  {ui.text("report-9-3991", "9.5%")}
                                </td>
                                <td
                                  className={ui.className("report-9-3992", "r num")}
                                  data-native-key="report-9-3992"
                                >
                                  {ui.text("report-9-3993", "₹12,520.86")}
                                </td>
                                <td data-native-key="report-9-3994">
                                  {ui.text("report-9-3995", "16-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-3996") && (
                              <tr
                                data-native-key="report-9-3996"
                                onClick={(event) => ui.activate("report-9-3996", event)}
                              >
                                <td
                                  className={ui.className("report-9-3997", "stk")}
                                  data-native-key="report-9-3997"
                                >
                                  {ui.text("report-9-3998", "IT-0111")}
                                </td>
                                <td
                                  className={ui.className("report-9-3999", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-3999"
                                >
                                  {ui.text(
                                    "report-9-4000",
                                    "Regu Right Pressure Reducing Station 250 kg/hr with standby",
                                  )}
                                </td>
                                <td data-native-key="report-9-4001">
                                  {ui.text("report-9-4002", "Regulators")}
                                </td>
                                <td data-native-key="report-9-4003">{ui.text("report-9-4004", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4005", "w")}
                                  data-native-key="report-9-4005"
                                >
                                  {ui.text("report-9-4006", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-4007">{ui.text("report-9-4008", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-4009", "r num")}
                                  data-native-key="report-9-4009"
                                >
                                  {ui.text("report-9-4010", "₹1,18,400.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4011", "r num")}
                                  data-native-key="report-9-4011"
                                >
                                  {ui.text("report-9-4012", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4013", "r num")}
                                  data-native-key="report-9-4013"
                                >
                                  {ui.text("report-9-4014", "₹1,39,712.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4015", "r num")}
                                  data-native-key="report-9-4015"
                                >
                                  {ui.text("report-9-4016", "21")}
                                </td>
                                <td
                                  className={ui.className("report-9-4017", "w")}
                                  data-native-key="report-9-4017"
                                >
                                  {ui.text("report-9-4018", "45 days")}
                                </td>
                                <td data-native-key="report-9-4019">
                                  {ui.text("report-9-4020", "31-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4021">
                                  <span
                                    className={ui.className("report-9-4022", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4022"
                                  >
                                    {ui.text("report-9-4023", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4024", "r num")}
                                  data-native-key="report-9-4024"
                                >
                                  {ui.text("report-9-4025", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4026", "r num")}
                                  data-native-key="report-9-4026"
                                >
                                  {ui.text("report-9-4027", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4028">
                                  {ui.text("report-9-4029", "19-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4030") && (
                              <tr
                                data-native-key="report-9-4030"
                                onClick={(event) => ui.activate("report-9-4030", event)}
                              >
                                <td
                                  className={ui.className("report-9-4031", "stk")}
                                  data-native-key="report-9-4031"
                                >
                                  {ui.text("report-9-4032", "IT-0111")}
                                </td>
                                <td
                                  className={ui.className("report-9-4033", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4033"
                                >
                                  {ui.text(
                                    "report-9-4034",
                                    "Regu Right Pressure Reducing Station 250 kg/hr with standby",
                                  )}
                                </td>
                                <td data-native-key="report-9-4035">
                                  {ui.text("report-9-4036", "Regulators")}
                                </td>
                                <td data-native-key="report-9-4037">{ui.text("report-9-4038", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4039", "w")}
                                  data-native-key="report-9-4039"
                                >
                                  {ui.text("report-9-4040", "Vaporiser OEM (forced draft)")}
                                </td>
                                <td data-native-key="report-9-4041">
                                  {ui.text("report-9-4042", "Ahmedabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4043", "r num")}
                                  data-native-key="report-9-4043"
                                >
                                  {ui.text("report-9-4044", "₹1,33,383.08")}
                                </td>
                                <td
                                  className={ui.className("report-9-4045", "r num")}
                                  data-native-key="report-9-4045"
                                >
                                  {ui.text("report-9-4046", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4047", "r num")}
                                  data-native-key="report-9-4047"
                                >
                                  {ui.text("report-9-4048", "₹1,57,392.03")}
                                </td>
                                <td
                                  className={ui.className("report-9-4049", "r num")}
                                  data-native-key="report-9-4049"
                                >
                                  {ui.text("report-9-4050", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-4051", "w")}
                                  data-native-key="report-9-4051"
                                >
                                  {ui.text("report-9-4052", "45 days")}
                                </td>
                                <td data-native-key="report-9-4053">
                                  {ui.text("report-9-4054", "05-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4055">
                                  <span
                                    className={ui.className("report-9-4056", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4056"
                                  >
                                    {ui.text("report-9-4057", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4058", "r num")}
                                  data-native-key="report-9-4058"
                                >
                                  {ui.text("report-9-4059", "12.7%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4060", "r num")}
                                  data-native-key="report-9-4060"
                                >
                                  {ui.text("report-9-4061", "₹14,983.08")}
                                </td>
                                <td data-native-key="report-9-4062">
                                  {ui.text("report-9-4063", "30-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4064") && (
                              <tr
                                data-native-key="report-9-4064"
                                onClick={(event) => ui.activate("report-9-4064", event)}
                              >
                                <td
                                  className={ui.className("report-9-4065", "stk")}
                                  data-native-key="report-9-4065"
                                >
                                  {ui.text("report-9-4066", "IT-0112")}
                                </td>
                                <td
                                  className={ui.className("report-9-4067", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4067"
                                >
                                  {ui.text("report-9-4068", "Regulator - Vanaz R-5106")}
                                </td>
                                <td data-native-key="report-9-4069">
                                  {ui.text("report-9-4070", "Regulators")}
                                </td>
                                <td data-native-key="report-9-4071">{ui.text("report-9-4072", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4073", "w")}
                                  data-native-key="report-9-4073"
                                >
                                  {ui.text(
                                    "report-9-4074",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-4075">
                                  {ui.text("report-9-4076", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4077", "r num")}
                                  data-native-key="report-9-4077"
                                >
                                  {ui.text("report-9-4078", "₹6,150.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4079", "r num")}
                                  data-native-key="report-9-4079"
                                >
                                  {ui.text("report-9-4080", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4081", "r num")}
                                  data-native-key="report-9-4081"
                                >
                                  {ui.text("report-9-4082", "₹7,257.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4083", "r num")}
                                  data-native-key="report-9-4083"
                                >
                                  {ui.text("report-9-4084", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-4085", "w")}
                                  data-native-key="report-9-4085"
                                >
                                  {ui.text("report-9-4086", "30 days")}
                                </td>
                                <td data-native-key="report-9-4087">
                                  {ui.text("report-9-4088", "25-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4089">
                                  <span
                                    className={ui.className("report-9-4090", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4090"
                                  >
                                    {ui.text("report-9-4091", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4092", "r num")}
                                  data-native-key="report-9-4092"
                                >
                                  {ui.text("report-9-4093", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4094", "r num")}
                                  data-native-key="report-9-4094"
                                >
                                  {ui.text("report-9-4095", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4096">
                                  {ui.text("report-9-4097", "10-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4098") && (
                              <tr
                                data-native-key="report-9-4098"
                                onClick={(event) => ui.activate("report-9-4098", event)}
                              >
                                <td
                                  className={ui.className("report-9-4099", "stk")}
                                  data-native-key="report-9-4099"
                                >
                                  {ui.text("report-9-4100", "IT-0112")}
                                </td>
                                <td
                                  className={ui.className("report-9-4101", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4101"
                                >
                                  {ui.text("report-9-4102", "Regulator - Vanaz R-5106")}
                                </td>
                                <td data-native-key="report-9-4103">
                                  {ui.text("report-9-4104", "Regulators")}
                                </td>
                                <td data-native-key="report-9-4105">{ui.text("report-9-4106", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4107", "w")}
                                  data-native-key="report-9-4107"
                                >
                                  {ui.text("report-9-4108", "Industrial valves trader (Balanagar)")}
                                </td>
                                <td data-native-key="report-9-4109">
                                  {ui.text("report-9-4110", "Balanagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-4111", "r num")}
                                  data-native-key="report-9-4111"
                                >
                                  {ui.text("report-9-4112", "₹6,346.98")}
                                </td>
                                <td
                                  className={ui.className("report-9-4113", "r num")}
                                  data-native-key="report-9-4113"
                                >
                                  {ui.text("report-9-4114", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4115", "r num")}
                                  data-native-key="report-9-4115"
                                >
                                  {ui.text("report-9-4116", "₹7,489.44")}
                                </td>
                                <td
                                  className={ui.className("report-9-4117", "r num")}
                                  data-native-key="report-9-4117"
                                >
                                  {ui.text("report-9-4118", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-4119", "w")}
                                  data-native-key="report-9-4119"
                                >
                                  {ui.text("report-9-4120", "45 days")}
                                </td>
                                <td data-native-key="report-9-4121">
                                  {ui.text("report-9-4122", "30-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4123">
                                  <span
                                    className={ui.className("report-9-4124", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4124"
                                  >
                                    {ui.text("report-9-4125", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4126", "r num")}
                                  data-native-key="report-9-4126"
                                >
                                  {ui.text("report-9-4127", "3.2%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4128", "r num")}
                                  data-native-key="report-9-4128"
                                >
                                  {ui.text("report-9-4129", "₹196.98")}
                                </td>
                                <td data-native-key="report-9-4130">
                                  {ui.text("report-9-4131", "28-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4132") && (
                              <tr
                                data-native-key="report-9-4132"
                                onClick={(event) => ui.activate("report-9-4132", event)}
                              >
                                <td
                                  className={ui.className("report-9-4133", "stk")}
                                  data-native-key="report-9-4133"
                                >
                                  {ui.text("report-9-4134", "IT-0112")}
                                </td>
                                <td
                                  className={ui.className("report-9-4135", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4135"
                                >
                                  {ui.text("report-9-4136", "Regulator - Vanaz R-5106")}
                                </td>
                                <td data-native-key="report-9-4137">
                                  {ui.text("report-9-4138", "Regulators")}
                                </td>
                                <td data-native-key="report-9-4139">{ui.text("report-9-4140", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4141", "w")}
                                  data-native-key="report-9-4141"
                                >
                                  {ui.text("report-9-4142", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-4143">{ui.text("report-9-4144", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-4145", "r num")}
                                  data-native-key="report-9-4145"
                                >
                                  {ui.text("report-9-4146", "₹6,426.80")}
                                </td>
                                <td
                                  className={ui.className("report-9-4147", "r num")}
                                  data-native-key="report-9-4147"
                                >
                                  {ui.text("report-9-4148", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4149", "r num")}
                                  data-native-key="report-9-4149"
                                >
                                  {ui.text("report-9-4150", "₹7,583.62")}
                                </td>
                                <td
                                  className={ui.className("report-9-4151", "r num")}
                                  data-native-key="report-9-4151"
                                >
                                  {ui.text("report-9-4152", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-4153", "w")}
                                  data-native-key="report-9-4153"
                                >
                                  {ui.text("report-9-4154", "45 days")}
                                </td>
                                <td data-native-key="report-9-4155">
                                  {ui.text("report-9-4156", "25-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4157">
                                  <span
                                    className={ui.className("report-9-4158", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4158"
                                  >
                                    {ui.text("report-9-4159", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4160", "r num")}
                                  data-native-key="report-9-4160"
                                >
                                  {ui.text("report-9-4161", "4.5%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4162", "r num")}
                                  data-native-key="report-9-4162"
                                >
                                  {ui.text("report-9-4163", "₹276.80")}
                                </td>
                                <td data-native-key="report-9-4164">
                                  {ui.text("report-9-4165", "12-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4166") && (
                              <tr
                                data-native-key="report-9-4166"
                                onClick={(event) => ui.activate("report-9-4166", event)}
                              >
                                <td
                                  className={ui.className("report-9-4167", "stk")}
                                  data-native-key="report-9-4167"
                                >
                                  {ui.text("report-9-4168", "IT-0113")}
                                </td>
                                <td
                                  className={ui.className("report-9-4169", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4169"
                                >
                                  {ui.text("report-9-4170", "Detect Right Fixed Gas Detector (catalytic)")}
                                </td>
                                <td data-native-key="report-9-4171">
                                  {ui.text("report-9-4172", "Detection & safety")}
                                </td>
                                <td data-native-key="report-9-4173">{ui.text("report-9-4174", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4175", "w")}
                                  data-native-key="report-9-4175"
                                >
                                  {ui.text("report-9-4176", "Gas detection – Detect Right")}
                                </td>
                                <td data-native-key="report-9-4177">
                                  {ui.text("report-9-4178", "Bengaluru")}
                                </td>
                                <td
                                  className={ui.className("report-9-4179", "r num")}
                                  data-native-key="report-9-4179"
                                >
                                  {ui.text("report-9-4180", "₹16,675.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4181", "r num")}
                                  data-native-key="report-9-4181"
                                >
                                  {ui.text("report-9-4182", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4183", "r num")}
                                  data-native-key="report-9-4183"
                                >
                                  {ui.text("report-9-4184", "₹19,676.50")}
                                </td>
                                <td
                                  className={ui.className("report-9-4185", "r num")}
                                  data-native-key="report-9-4185"
                                >
                                  {ui.text("report-9-4186", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-4187", "w")}
                                  data-native-key="report-9-4187"
                                >
                                  {ui.text("report-9-4188", "Advance")}
                                </td>
                                <td data-native-key="report-9-4189">
                                  {ui.text("report-9-4190", "10-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4191">
                                  <span
                                    className={ui.className("report-9-4192", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4192"
                                  >
                                    {ui.text("report-9-4193", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4194", "r num")}
                                  data-native-key="report-9-4194"
                                >
                                  {ui.text("report-9-4195", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4196", "r num")}
                                  data-native-key="report-9-4196"
                                >
                                  {ui.text("report-9-4197", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4198">
                                  {ui.text("report-9-4199", "16-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4200") && (
                              <tr
                                data-native-key="report-9-4200"
                                onClick={(event) => ui.activate("report-9-4200", event)}
                              >
                                <td
                                  className={ui.className("report-9-4201", "stk")}
                                  data-native-key="report-9-4201"
                                >
                                  {ui.text("report-9-4202", "IT-0113")}
                                </td>
                                <td
                                  className={ui.className("report-9-4203", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4203"
                                >
                                  {ui.text("report-9-4204", "Detect Right Fixed Gas Detector (catalytic)")}
                                </td>
                                <td data-native-key="report-9-4205">
                                  {ui.text("report-9-4206", "Detection & safety")}
                                </td>
                                <td data-native-key="report-9-4207">{ui.text("report-9-4208", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4209", "w")}
                                  data-native-key="report-9-4209"
                                >
                                  {ui.text("report-9-4210", "Fire safety dealer (Ameerpet)")}
                                </td>
                                <td data-native-key="report-9-4211">
                                  {ui.text("report-9-4212", "Ameerpet")}
                                </td>
                                <td
                                  className={ui.className("report-9-4213", "r num")}
                                  data-native-key="report-9-4213"
                                >
                                  {ui.text("report-9-4214", "₹18,604.45")}
                                </td>
                                <td
                                  className={ui.className("report-9-4215", "r num")}
                                  data-native-key="report-9-4215"
                                >
                                  {ui.text("report-9-4216", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4217", "r num")}
                                  data-native-key="report-9-4217"
                                >
                                  {ui.text("report-9-4218", "₹21,953.25")}
                                </td>
                                <td
                                  className={ui.className("report-9-4219", "r num")}
                                  data-native-key="report-9-4219"
                                >
                                  {ui.text("report-9-4220", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-4221", "w")}
                                  data-native-key="report-9-4221"
                                >
                                  {ui.text("report-9-4222", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-4223">
                                  {ui.text("report-9-4224", "14-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4225">
                                  <span
                                    className={ui.className("report-9-4226", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4226"
                                  >
                                    {ui.text("report-9-4227", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4228", "r num")}
                                  data-native-key="report-9-4228"
                                >
                                  {ui.text("report-9-4229", "11.6%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4230", "r num")}
                                  data-native-key="report-9-4230"
                                >
                                  {ui.text("report-9-4231", "₹1,929.45")}
                                </td>
                                <td data-native-key="report-9-4232">
                                  {ui.text("report-9-4233", "04-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4234") && (
                              <tr
                                data-native-key="report-9-4234"
                                onClick={(event) => ui.activate("report-9-4234", event)}
                              >
                                <td
                                  className={ui.className("report-9-4235", "stk")}
                                  data-native-key="report-9-4235"
                                >
                                  {ui.text("report-9-4236", "IT-0114")}
                                </td>
                                <td
                                  className={ui.className("report-9-4237", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4237"
                                >
                                  {ui.text("report-9-4238", "Gas Leak Monitoring Controller, 8 channel")}
                                </td>
                                <td data-native-key="report-9-4239">
                                  {ui.text("report-9-4240", "Detection & safety")}
                                </td>
                                <td data-native-key="report-9-4241">{ui.text("report-9-4242", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4243", "w")}
                                  data-native-key="report-9-4243"
                                >
                                  {ui.text("report-9-4244", "Gas detection – Detect Right")}
                                </td>
                                <td data-native-key="report-9-4245">
                                  {ui.text("report-9-4246", "Bengaluru")}
                                </td>
                                <td
                                  className={ui.className("report-9-4247", "r num")}
                                  data-native-key="report-9-4247"
                                >
                                  {ui.text("report-9-4248", "₹58,200.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4249", "r num")}
                                  data-native-key="report-9-4249"
                                >
                                  {ui.text("report-9-4250", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4251", "r num")}
                                  data-native-key="report-9-4251"
                                >
                                  {ui.text("report-9-4252", "₹68,676.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4253", "r num")}
                                  data-native-key="report-9-4253"
                                >
                                  {ui.text("report-9-4254", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-4255", "w")}
                                  data-native-key="report-9-4255"
                                >
                                  {ui.text("report-9-4256", "45 days")}
                                </td>
                                <td data-native-key="report-9-4257">
                                  {ui.text("report-9-4258", "10-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4259">
                                  <span
                                    className={ui.className("report-9-4260", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4260"
                                  >
                                    {ui.text("report-9-4261", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4262", "r num")}
                                  data-native-key="report-9-4262"
                                >
                                  {ui.text("report-9-4263", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4264", "r num")}
                                  data-native-key="report-9-4264"
                                >
                                  {ui.text("report-9-4265", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4266">
                                  {ui.text("report-9-4267", "08-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4268") && (
                              <tr
                                data-native-key="report-9-4268"
                                onClick={(event) => ui.activate("report-9-4268", event)}
                              >
                                <td
                                  className={ui.className("report-9-4269", "stk")}
                                  data-native-key="report-9-4269"
                                >
                                  {ui.text("report-9-4270", "IT-0114")}
                                </td>
                                <td
                                  className={ui.className("report-9-4271", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4271"
                                >
                                  {ui.text("report-9-4272", "Gas Leak Monitoring Controller, 8 channel")}
                                </td>
                                <td data-native-key="report-9-4273">
                                  {ui.text("report-9-4274", "Detection & safety")}
                                </td>
                                <td data-native-key="report-9-4275">{ui.text("report-9-4276", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4277", "w")}
                                  data-native-key="report-9-4277"
                                >
                                  {ui.text("report-9-4278", "Fire safety dealer (Ameerpet)")}
                                </td>
                                <td data-native-key="report-9-4279">
                                  {ui.text("report-9-4280", "Ameerpet")}
                                </td>
                                <td
                                  className={ui.className("report-9-4281", "r num")}
                                  data-native-key="report-9-4281"
                                >
                                  {ui.text("report-9-4282", "₹63,892.52")}
                                </td>
                                <td
                                  className={ui.className("report-9-4283", "r num")}
                                  data-native-key="report-9-4283"
                                >
                                  {ui.text("report-9-4284", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4285", "r num")}
                                  data-native-key="report-9-4285"
                                >
                                  {ui.text("report-9-4286", "₹75,393.17")}
                                </td>
                                <td
                                  className={ui.className("report-9-4287", "r num")}
                                  data-native-key="report-9-4287"
                                >
                                  {ui.text("report-9-4288", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-4289", "w")}
                                  data-native-key="report-9-4289"
                                >
                                  {ui.text("report-9-4290", "30 days")}
                                </td>
                                <td data-native-key="report-9-4291">
                                  {ui.text("report-9-4292", "24-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4293">
                                  <span
                                    className={ui.className("report-9-4294", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4294"
                                  >
                                    {ui.text("report-9-4295", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4296", "r num")}
                                  data-native-key="report-9-4296"
                                >
                                  {ui.text("report-9-4297", "9.8%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4298", "r num")}
                                  data-native-key="report-9-4298"
                                >
                                  {ui.text("report-9-4299", "₹5,692.52")}
                                </td>
                                <td data-native-key="report-9-4300">
                                  {ui.text("report-9-4301", "16-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4302") && (
                              <tr
                                data-native-key="report-9-4302"
                                onClick={(event) => ui.activate("report-9-4302", event)}
                              >
                                <td
                                  className={ui.className("report-9-4303", "stk")}
                                  data-native-key="report-9-4303"
                                >
                                  {ui.text("report-9-4304", "IT-0115")}
                                </td>
                                <td
                                  className={ui.className("report-9-4305", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4305"
                                >
                                  {ui.text("report-9-4306", "Fire Extinguisher ABC 9 kg")}
                                </td>
                                <td data-native-key="report-9-4307">
                                  {ui.text("report-9-4308", "Detection & safety")}
                                </td>
                                <td data-native-key="report-9-4309">{ui.text("report-9-4310", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4311", "w")}
                                  data-native-key="report-9-4311"
                                >
                                  {ui.text("report-9-4312", "Fire safety dealer (Ameerpet)")}
                                </td>
                                <td data-native-key="report-9-4313">
                                  {ui.text("report-9-4314", "Ameerpet")}
                                </td>
                                <td
                                  className={ui.className("report-9-4315", "r num")}
                                  data-native-key="report-9-4315"
                                >
                                  {ui.text("report-9-4316", "₹3,650.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4317", "r num")}
                                  data-native-key="report-9-4317"
                                >
                                  {ui.text("report-9-4318", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4319", "r num")}
                                  data-native-key="report-9-4319"
                                >
                                  {ui.text("report-9-4320", "₹4,307.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4321", "r num")}
                                  data-native-key="report-9-4321"
                                >
                                  {ui.text("report-9-4322", "21")}
                                </td>
                                <td
                                  className={ui.className("report-9-4323", "w")}
                                  data-native-key="report-9-4323"
                                >
                                  {ui.text("report-9-4324", "45 days")}
                                </td>
                                <td data-native-key="report-9-4325">
                                  {ui.text("report-9-4326", "03-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4327">
                                  <span
                                    className={ui.className("report-9-4328", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4328"
                                  >
                                    {ui.text("report-9-4329", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4330", "r num")}
                                  data-native-key="report-9-4330"
                                >
                                  {ui.text("report-9-4331", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4332", "r num")}
                                  data-native-key="report-9-4332"
                                >
                                  {ui.text("report-9-4333", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4334">
                                  {ui.text("report-9-4335", "14-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4336") && (
                              <tr
                                data-native-key="report-9-4336"
                                onClick={(event) => ui.activate("report-9-4336", event)}
                              >
                                <td
                                  className={ui.className("report-9-4337", "stk")}
                                  data-native-key="report-9-4337"
                                >
                                  {ui.text("report-9-4338", "IT-0115")}
                                </td>
                                <td
                                  className={ui.className("report-9-4339", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4339"
                                >
                                  {ui.text("report-9-4340", "Fire Extinguisher ABC 9 kg")}
                                </td>
                                <td data-native-key="report-9-4341">
                                  {ui.text("report-9-4342", "Detection & safety")}
                                </td>
                                <td data-native-key="report-9-4343">{ui.text("report-9-4344", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4345", "w")}
                                  data-native-key="report-9-4345"
                                >
                                  {ui.text("report-9-4346", "Gas detection – Detect Right")}
                                </td>
                                <td data-native-key="report-9-4347">
                                  {ui.text("report-9-4348", "Bengaluru")}
                                </td>
                                <td
                                  className={ui.className("report-9-4349", "r num")}
                                  data-native-key="report-9-4349"
                                >
                                  {ui.text("report-9-4350", "₹4,218.19")}
                                </td>
                                <td
                                  className={ui.className("report-9-4351", "r num")}
                                  data-native-key="report-9-4351"
                                >
                                  {ui.text("report-9-4352", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4353", "r num")}
                                  data-native-key="report-9-4353"
                                >
                                  {ui.text("report-9-4354", "₹4,977.46")}
                                </td>
                                <td
                                  className={ui.className("report-9-4355", "r num")}
                                  data-native-key="report-9-4355"
                                >
                                  {ui.text("report-9-4356", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-4357", "w")}
                                  data-native-key="report-9-4357"
                                >
                                  {ui.text("report-9-4358", "30 days")}
                                </td>
                                <td data-native-key="report-9-4359">
                                  {ui.text("report-9-4360", "04-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4361">
                                  <span
                                    className={ui.className("report-9-4362", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4362"
                                  >
                                    {ui.text("report-9-4363", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4364", "r num")}
                                  data-native-key="report-9-4364"
                                >
                                  {ui.text("report-9-4365", "15.6%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4366", "r num")}
                                  data-native-key="report-9-4366"
                                >
                                  {ui.text("report-9-4367", "₹568.19")}
                                </td>
                                <td data-native-key="report-9-4368">
                                  {ui.text("report-9-4369", "25-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4370") && (
                              <tr
                                data-native-key="report-9-4370"
                                onClick={(event) => ui.activate("report-9-4370", event)}
                              >
                                <td
                                  className={ui.className("report-9-4371", "stk")}
                                  data-native-key="report-9-4371"
                                >
                                  {ui.text("report-9-4372", "IT-0116")}
                                </td>
                                <td
                                  className={ui.className("report-9-4373", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4373"
                                >
                                  {ui.text("report-9-4374", "25MM Mild Steel SCH80 Seamless Pipeline")}
                                </td>
                                <td data-native-key="report-9-4375">
                                  {ui.text("report-9-4376", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4377">{ui.text("report-9-4378", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-4379", "w")}
                                  data-native-key="report-9-4379"
                                >
                                  {ui.text("report-9-4380", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4381">
                                  {ui.text("report-9-4382", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4383", "r num")}
                                  data-native-key="report-9-4383"
                                >
                                  {ui.text("report-9-4384", "₹1,180.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4385", "r num")}
                                  data-native-key="report-9-4385"
                                >
                                  {ui.text("report-9-4386", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4387", "r num")}
                                  data-native-key="report-9-4387"
                                >
                                  {ui.text("report-9-4388", "₹1,392.40")}
                                </td>
                                <td
                                  className={ui.className("report-9-4389", "r num")}
                                  data-native-key="report-9-4389"
                                >
                                  {ui.text("report-9-4390", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-4391", "w")}
                                  data-native-key="report-9-4391"
                                >
                                  {ui.text("report-9-4392", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-4393">
                                  {ui.text("report-9-4394", "10-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4395">
                                  <span
                                    className={ui.className("report-9-4396", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4396"
                                  >
                                    {ui.text("report-9-4397", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4398", "r num")}
                                  data-native-key="report-9-4398"
                                >
                                  {ui.text("report-9-4399", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4400", "r num")}
                                  data-native-key="report-9-4400"
                                >
                                  {ui.text("report-9-4401", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4402">
                                  {ui.text("report-9-4403", "21-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4404") && (
                              <tr
                                data-native-key="report-9-4404"
                                onClick={(event) => ui.activate("report-9-4404", event)}
                              >
                                <td
                                  className={ui.className("report-9-4405", "stk")}
                                  data-native-key="report-9-4405"
                                >
                                  {ui.text("report-9-4406", "IT-0116")}
                                </td>
                                <td
                                  className={ui.className("report-9-4407", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4407"
                                >
                                  {ui.text("report-9-4408", "25MM Mild Steel SCH80 Seamless Pipeline")}
                                </td>
                                <td data-native-key="report-9-4409">
                                  {ui.text("report-9-4410", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4411">{ui.text("report-9-4412", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-4413", "w")}
                                  data-native-key="report-9-4413"
                                >
                                  {ui.text("report-9-4414", "Hose & fittings supplier (Ranigunj)")}
                                </td>
                                <td data-native-key="report-9-4415">
                                  {ui.text("report-9-4416", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4417", "r num")}
                                  data-native-key="report-9-4417"
                                >
                                  {ui.text("report-9-4418", "₹1,227.87")}
                                </td>
                                <td
                                  className={ui.className("report-9-4419", "r num")}
                                  data-native-key="report-9-4419"
                                >
                                  {ui.text("report-9-4420", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4421", "r num")}
                                  data-native-key="report-9-4421"
                                >
                                  {ui.text("report-9-4422", "₹1,448.89")}
                                </td>
                                <td
                                  className={ui.className("report-9-4423", "r num")}
                                  data-native-key="report-9-4423"
                                >
                                  {ui.text("report-9-4424", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-4425", "w")}
                                  data-native-key="report-9-4425"
                                >
                                  {ui.text("report-9-4426", "Advance")}
                                </td>
                                <td data-native-key="report-9-4427">
                                  {ui.text("report-9-4428", "19-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4429">
                                  <span
                                    className={ui.className("report-9-4430", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4430"
                                  >
                                    {ui.text("report-9-4431", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4432", "r num")}
                                  data-native-key="report-9-4432"
                                >
                                  {ui.text("report-9-4433", "4.1%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4434", "r num")}
                                  data-native-key="report-9-4434"
                                >
                                  {ui.text("report-9-4435", "₹47.87")}
                                </td>
                                <td data-native-key="report-9-4436">
                                  {ui.text("report-9-4437", "03-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4438") && (
                              <tr
                                data-native-key="report-9-4438"
                                onClick={(event) => ui.activate("report-9-4438", event)}
                              >
                                <td
                                  className={ui.className("report-9-4439", "stk")}
                                  data-native-key="report-9-4439"
                                >
                                  {ui.text("report-9-4440", "IT-0116")}
                                </td>
                                <td
                                  className={ui.className("report-9-4441", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4441"
                                >
                                  {ui.text("report-9-4442", "25MM Mild Steel SCH80 Seamless Pipeline")}
                                </td>
                                <td data-native-key="report-9-4443">
                                  {ui.text("report-9-4444", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4445">{ui.text("report-9-4446", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-4447", "w")}
                                  data-native-key="report-9-4447"
                                >
                                  {ui.text("report-9-4448", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4449">
                                  {ui.text("report-9-4450", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-4451", "r num")}
                                  data-native-key="report-9-4451"
                                >
                                  {ui.text("report-9-4452", "₹1,312.39")}
                                </td>
                                <td
                                  className={ui.className("report-9-4453", "r num")}
                                  data-native-key="report-9-4453"
                                >
                                  {ui.text("report-9-4454", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4455", "r num")}
                                  data-native-key="report-9-4455"
                                >
                                  {ui.text("report-9-4456", "₹1,548.62")}
                                </td>
                                <td
                                  className={ui.className("report-9-4457", "r num")}
                                  data-native-key="report-9-4457"
                                >
                                  {ui.text("report-9-4458", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-4459", "w")}
                                  data-native-key="report-9-4459"
                                >
                                  {ui.text("report-9-4460", "Advance")}
                                </td>
                                <td data-native-key="report-9-4461">
                                  {ui.text("report-9-4462", "18-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4463">
                                  <span
                                    className={ui.className("report-9-4464", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4464"
                                  >
                                    {ui.text("report-9-4465", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4466", "r num")}
                                  data-native-key="report-9-4466"
                                >
                                  {ui.text("report-9-4467", "11.2%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4468", "r num")}
                                  data-native-key="report-9-4468"
                                >
                                  {ui.text("report-9-4469", "₹132.39")}
                                </td>
                                <td data-native-key="report-9-4470">
                                  {ui.text("report-9-4471", "21-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4472") && (
                              <tr
                                data-native-key="report-9-4472"
                                onClick={(event) => ui.activate("report-9-4472", event)}
                              >
                                <td
                                  className={ui.className("report-9-4473", "stk")}
                                  data-native-key="report-9-4473"
                                >
                                  {ui.text("report-9-4474", "IT-0117")}
                                </td>
                                <td
                                  className={ui.className("report-9-4475", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4475"
                                >
                                  {ui.text("report-9-4476", "40MM MS Forged Socket Weld Elbow")}
                                </td>
                                <td data-native-key="report-9-4477">
                                  {ui.text("report-9-4478", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4479">{ui.text("report-9-4480", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4481", "w")}
                                  data-native-key="report-9-4481"
                                >
                                  {ui.text("report-9-4482", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4483">
                                  {ui.text("report-9-4484", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4485", "r num")}
                                  data-native-key="report-9-4485"
                                >
                                  {ui.text("report-9-4486", "₹365.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4487", "r num")}
                                  data-native-key="report-9-4487"
                                >
                                  {ui.text("report-9-4488", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4489", "r num")}
                                  data-native-key="report-9-4489"
                                >
                                  {ui.text("report-9-4490", "₹430.70")}
                                </td>
                                <td
                                  className={ui.className("report-9-4491", "r num")}
                                  data-native-key="report-9-4491"
                                >
                                  {ui.text("report-9-4492", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-4493", "w")}
                                  data-native-key="report-9-4493"
                                >
                                  {ui.text("report-9-4494", "30 days")}
                                </td>
                                <td data-native-key="report-9-4495">
                                  {ui.text("report-9-4496", "14-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4497">
                                  <span
                                    className={ui.className("report-9-4498", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4498"
                                  >
                                    {ui.text("report-9-4499", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4500", "r num")}
                                  data-native-key="report-9-4500"
                                >
                                  {ui.text("report-9-4501", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4502", "r num")}
                                  data-native-key="report-9-4502"
                                >
                                  {ui.text("report-9-4503", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4504">
                                  {ui.text("report-9-4505", "19-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4506") && (
                              <tr
                                data-native-key="report-9-4506"
                                onClick={(event) => ui.activate("report-9-4506", event)}
                              >
                                <td
                                  className={ui.className("report-9-4507", "stk")}
                                  data-native-key="report-9-4507"
                                >
                                  {ui.text("report-9-4508", "IT-0117")}
                                </td>
                                <td
                                  className={ui.className("report-9-4509", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4509"
                                >
                                  {ui.text("report-9-4510", "40MM MS Forged Socket Weld Elbow")}
                                </td>
                                <td data-native-key="report-9-4511">
                                  {ui.text("report-9-4512", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4513">{ui.text("report-9-4514", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4515", "w")}
                                  data-native-key="report-9-4515"
                                >
                                  {ui.text("report-9-4516", "Hose & fittings supplier (Ranigunj)")}
                                </td>
                                <td data-native-key="report-9-4517">
                                  {ui.text("report-9-4518", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4519", "r num")}
                                  data-native-key="report-9-4519"
                                >
                                  {ui.text("report-9-4520", "₹395.11")}
                                </td>
                                <td
                                  className={ui.className("report-9-4521", "r num")}
                                  data-native-key="report-9-4521"
                                >
                                  {ui.text("report-9-4522", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4523", "r num")}
                                  data-native-key="report-9-4523"
                                >
                                  {ui.text("report-9-4524", "₹466.23")}
                                </td>
                                <td
                                  className={ui.className("report-9-4525", "r num")}
                                  data-native-key="report-9-4525"
                                >
                                  {ui.text("report-9-4526", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-4527", "w")}
                                  data-native-key="report-9-4527"
                                >
                                  {ui.text("report-9-4528", "30 days")}
                                </td>
                                <td data-native-key="report-9-4529">
                                  {ui.text("report-9-4530", "23-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4531">
                                  <span
                                    className={ui.className("report-9-4532", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4532"
                                  >
                                    {ui.text("report-9-4533", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4534", "r num")}
                                  data-native-key="report-9-4534"
                                >
                                  {ui.text("report-9-4535", "8.3%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4536", "r num")}
                                  data-native-key="report-9-4536"
                                >
                                  {ui.text("report-9-4537", "₹30.11")}
                                </td>
                                <td data-native-key="report-9-4538">
                                  {ui.text("report-9-4539", "23-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4540") && (
                              <tr
                                data-native-key="report-9-4540"
                                onClick={(event) => ui.activate("report-9-4540", event)}
                              >
                                <td
                                  className={ui.className("report-9-4541", "stk")}
                                  data-native-key="report-9-4541"
                                >
                                  {ui.text("report-9-4542", "IT-0118")}
                                </td>
                                <td
                                  className={ui.className("report-9-4543", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4543"
                                >
                                  {ui.text("report-9-4544", "MS Flange ASA 150 50MM")}
                                </td>
                                <td data-native-key="report-9-4545">
                                  {ui.text("report-9-4546", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4547">{ui.text("report-9-4548", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4549", "w")}
                                  data-native-key="report-9-4549"
                                >
                                  {ui.text("report-9-4550", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4551">
                                  {ui.text("report-9-4552", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4553", "r num")}
                                  data-native-key="report-9-4553"
                                >
                                  {ui.text("report-9-4554", "₹690.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4555", "r num")}
                                  data-native-key="report-9-4555"
                                >
                                  {ui.text("report-9-4556", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4557", "r num")}
                                  data-native-key="report-9-4557"
                                >
                                  {ui.text("report-9-4558", "₹814.20")}
                                </td>
                                <td
                                  className={ui.className("report-9-4559", "r num")}
                                  data-native-key="report-9-4559"
                                >
                                  {ui.text("report-9-4560", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-4561", "w")}
                                  data-native-key="report-9-4561"
                                >
                                  {ui.text("report-9-4562", "Advance")}
                                </td>
                                <td data-native-key="report-9-4563">
                                  {ui.text("report-9-4564", "11-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4565">
                                  <span
                                    className={ui.className("report-9-4566", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4566"
                                  >
                                    {ui.text("report-9-4567", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4568", "r num")}
                                  data-native-key="report-9-4568"
                                >
                                  {ui.text("report-9-4569", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4570", "r num")}
                                  data-native-key="report-9-4570"
                                >
                                  {ui.text("report-9-4571", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4572">
                                  {ui.text("report-9-4573", "22-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4574") && (
                              <tr
                                data-native-key="report-9-4574"
                                onClick={(event) => ui.activate("report-9-4574", event)}
                              >
                                <td
                                  className={ui.className("report-9-4575", "stk")}
                                  data-native-key="report-9-4575"
                                >
                                  {ui.text("report-9-4576", "IT-0118")}
                                </td>
                                <td
                                  className={ui.className("report-9-4577", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4577"
                                >
                                  {ui.text("report-9-4578", "MS Flange ASA 150 50MM")}
                                </td>
                                <td data-native-key="report-9-4579">
                                  {ui.text("report-9-4580", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4581">{ui.text("report-9-4582", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4583", "w")}
                                  data-native-key="report-9-4583"
                                >
                                  {ui.text("report-9-4584", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4585">
                                  {ui.text("report-9-4586", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-4587", "r num")}
                                  data-native-key="report-9-4587"
                                >
                                  {ui.text("report-9-4588", "₹738.47")}
                                </td>
                                <td
                                  className={ui.className("report-9-4589", "r num")}
                                  data-native-key="report-9-4589"
                                >
                                  {ui.text("report-9-4590", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4591", "r num")}
                                  data-native-key="report-9-4591"
                                >
                                  {ui.text("report-9-4592", "₹871.39")}
                                </td>
                                <td
                                  className={ui.className("report-9-4593", "r num")}
                                  data-native-key="report-9-4593"
                                >
                                  {ui.text("report-9-4594", "21")}
                                </td>
                                <td
                                  className={ui.className("report-9-4595", "w")}
                                  data-native-key="report-9-4595"
                                >
                                  {ui.text("report-9-4596", "30 days")}
                                </td>
                                <td data-native-key="report-9-4597">
                                  {ui.text("report-9-4598", "26-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4599">
                                  <span
                                    className={ui.className("report-9-4600", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4600"
                                  >
                                    {ui.text("report-9-4601", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4602", "r num")}
                                  data-native-key="report-9-4602"
                                >
                                  {ui.text("report-9-4603", "7.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4604", "r num")}
                                  data-native-key="report-9-4604"
                                >
                                  {ui.text("report-9-4605", "₹48.47")}
                                </td>
                                <td data-native-key="report-9-4606">
                                  {ui.text("report-9-4607", "14-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4608") && (
                              <tr
                                data-native-key="report-9-4608"
                                onClick={(event) => ui.activate("report-9-4608", event)}
                              >
                                <td
                                  className={ui.className("report-9-4609", "stk")}
                                  data-native-key="report-9-4609"
                                >
                                  {ui.text("report-9-4610", "IT-0118")}
                                </td>
                                <td
                                  className={ui.className("report-9-4611", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4611"
                                >
                                  {ui.text("report-9-4612", "MS Flange ASA 150 50MM")}
                                </td>
                                <td data-native-key="report-9-4613">
                                  {ui.text("report-9-4614", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4615">{ui.text("report-9-4616", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4617", "w")}
                                  data-native-key="report-9-4617"
                                >
                                  {ui.text("report-9-4618", "Hose & fittings supplier (Ranigunj)")}
                                </td>
                                <td data-native-key="report-9-4619">
                                  {ui.text("report-9-4620", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4621", "r num")}
                                  data-native-key="report-9-4621"
                                >
                                  {ui.text("report-9-4622", "₹787.75")}
                                </td>
                                <td
                                  className={ui.className("report-9-4623", "r num")}
                                  data-native-key="report-9-4623"
                                >
                                  {ui.text("report-9-4624", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4625", "r num")}
                                  data-native-key="report-9-4625"
                                >
                                  {ui.text("report-9-4626", "₹929.54")}
                                </td>
                                <td
                                  className={ui.className("report-9-4627", "r num")}
                                  data-native-key="report-9-4627"
                                >
                                  {ui.text("report-9-4628", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-4629", "w")}
                                  data-native-key="report-9-4629"
                                >
                                  {ui.text("report-9-4630", "30 days")}
                                </td>
                                <td data-native-key="report-9-4631">
                                  {ui.text("report-9-4632", "24-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4633">
                                  <span
                                    className={ui.className("report-9-4634", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4634"
                                  >
                                    {ui.text("report-9-4635", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4636", "r num")}
                                  data-native-key="report-9-4636"
                                >
                                  {ui.text("report-9-4637", "14.2%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4638", "r num")}
                                  data-native-key="report-9-4638"
                                >
                                  {ui.text("report-9-4639", "₹97.75")}
                                </td>
                                <td data-native-key="report-9-4640">
                                  {ui.text("report-9-4641", "08-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4642") && (
                              <tr
                                data-native-key="report-9-4642"
                                onClick={(event) => ui.activate("report-9-4642", event)}
                              >
                                <td
                                  className={ui.className("report-9-4643", "stk")}
                                  data-native-key="report-9-4643"
                                >
                                  {ui.text("report-9-4644", "IT-0119")}
                                </td>
                                <td
                                  className={ui.className("report-9-4645", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4645"
                                >
                                  {ui.text("report-9-4646", "15mm ID 1 m LPG LOT Hose EN 1762 Type D")}
                                </td>
                                <td data-native-key="report-9-4647">
                                  {ui.text("report-9-4648", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4649">{ui.text("report-9-4650", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4651", "w")}
                                  data-native-key="report-9-4651"
                                >
                                  {ui.text("report-9-4652", "Hose & fittings supplier (Ranigunj)")}
                                </td>
                                <td data-native-key="report-9-4653">
                                  {ui.text("report-9-4654", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4655", "r num")}
                                  data-native-key="report-9-4655"
                                >
                                  {ui.text("report-9-4656", "₹2,150.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4657", "r num")}
                                  data-native-key="report-9-4657"
                                >
                                  {ui.text("report-9-4658", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4659", "r num")}
                                  data-native-key="report-9-4659"
                                >
                                  {ui.text("report-9-4660", "₹2,537.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4661", "r num")}
                                  data-native-key="report-9-4661"
                                >
                                  {ui.text("report-9-4662", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-4663", "w")}
                                  data-native-key="report-9-4663"
                                >
                                  {ui.text("report-9-4664", "45 days")}
                                </td>
                                <td data-native-key="report-9-4665">
                                  {ui.text("report-9-4666", "23-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4667">
                                  <span
                                    className={ui.className("report-9-4668", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4668"
                                  >
                                    {ui.text("report-9-4669", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4670", "r num")}
                                  data-native-key="report-9-4670"
                                >
                                  {ui.text("report-9-4671", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4672", "r num")}
                                  data-native-key="report-9-4672"
                                >
                                  {ui.text("report-9-4673", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4674">
                                  {ui.text("report-9-4675", "28-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4676") && (
                              <tr
                                data-native-key="report-9-4676"
                                onClick={(event) => ui.activate("report-9-4676", event)}
                              >
                                <td
                                  className={ui.className("report-9-4677", "stk")}
                                  data-native-key="report-9-4677"
                                >
                                  {ui.text("report-9-4678", "IT-0119")}
                                </td>
                                <td
                                  className={ui.className("report-9-4679", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4679"
                                >
                                  {ui.text("report-9-4680", "15mm ID 1 m LPG LOT Hose EN 1762 Type D")}
                                </td>
                                <td data-native-key="report-9-4681">
                                  {ui.text("report-9-4682", "Pipes & fittings")}
                                </td>
                                <td data-native-key="report-9-4683">{ui.text("report-9-4684", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4685", "w")}
                                  data-native-key="report-9-4685"
                                >
                                  {ui.text("report-9-4686", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4687">
                                  {ui.text("report-9-4688", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4689", "r num")}
                                  data-native-key="report-9-4689"
                                >
                                  {ui.text("report-9-4690", "₹2,199.68")}
                                </td>
                                <td
                                  className={ui.className("report-9-4691", "r num")}
                                  data-native-key="report-9-4691"
                                >
                                  {ui.text("report-9-4692", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4693", "r num")}
                                  data-native-key="report-9-4693"
                                >
                                  {ui.text("report-9-4694", "₹2,595.62")}
                                </td>
                                <td
                                  className={ui.className("report-9-4695", "r num")}
                                  data-native-key="report-9-4695"
                                >
                                  {ui.text("report-9-4696", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-4697", "w")}
                                  data-native-key="report-9-4697"
                                >
                                  {ui.text("report-9-4698", "Advance")}
                                </td>
                                <td data-native-key="report-9-4699">
                                  {ui.text("report-9-4700", "23-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4701">
                                  <span
                                    className={ui.className("report-9-4702", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4702"
                                  >
                                    {ui.text("report-9-4703", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4704", "r num")}
                                  data-native-key="report-9-4704"
                                >
                                  {ui.text("report-9-4705", "2.3%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4706", "r num")}
                                  data-native-key="report-9-4706"
                                >
                                  {ui.text("report-9-4707", "₹49.68")}
                                </td>
                                <td data-native-key="report-9-4708">
                                  {ui.text("report-9-4709", "26-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4710") && (
                              <tr
                                data-native-key="report-9-4710"
                                onClick={(event) => ui.activate("report-9-4710", event)}
                              >
                                <td
                                  className={ui.className("report-9-4711", "stk")}
                                  data-native-key="report-9-4711"
                                >
                                  {ui.text("report-9-4712", "IT-0120")}
                                </td>
                                <td
                                  className={ui.className("report-9-4713", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4713"
                                >
                                  {ui.text("report-9-4714", "Modulating gas burner 10,00,000 kcal TFH")}
                                </td>
                                <td data-native-key="report-9-4715">{ui.text("report-9-4716", "Burners")}</td>
                                <td data-native-key="report-9-4717">{ui.text("report-9-4718", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4719", "w")}
                                  data-native-key="report-9-4719"
                                >
                                  {ui.text("report-9-4720", "Burner OEM – TBR")}
                                </td>
                                <td data-native-key="report-9-4721">{ui.text("report-9-4722", "Pune")}</td>
                                <td
                                  className={ui.className("report-9-4723", "r num")}
                                  data-native-key="report-9-4723"
                                >
                                  {ui.text("report-9-4724", "₹4,12,000.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4725", "r num")}
                                  data-native-key="report-9-4725"
                                >
                                  {ui.text("report-9-4726", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4727", "r num")}
                                  data-native-key="report-9-4727"
                                >
                                  {ui.text("report-9-4728", "₹4,86,160.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4729", "r num")}
                                  data-native-key="report-9-4729"
                                >
                                  {ui.text("report-9-4730", "3")}
                                </td>
                                <td
                                  className={ui.className("report-9-4731", "w")}
                                  data-native-key="report-9-4731"
                                >
                                  {ui.text("report-9-4732", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-4733">
                                  {ui.text("report-9-4734", "28-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4735">
                                  <span
                                    className={ui.className("report-9-4736", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4736"
                                  >
                                    {ui.text("report-9-4737", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4738", "r num")}
                                  data-native-key="report-9-4738"
                                >
                                  {ui.text("report-9-4739", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4740", "r num")}
                                  data-native-key="report-9-4740"
                                >
                                  {ui.text("report-9-4741", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4742">
                                  {ui.text("report-9-4743", "13-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4744") && (
                              <tr
                                data-native-key="report-9-4744"
                                onClick={(event) => ui.activate("report-9-4744", event)}
                              >
                                <td
                                  className={ui.className("report-9-4745", "stk")}
                                  data-native-key="report-9-4745"
                                >
                                  {ui.text("report-9-4746", "IT-0120")}
                                </td>
                                <td
                                  className={ui.className("report-9-4747", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4747"
                                >
                                  {ui.text("report-9-4748", "Modulating gas burner 10,00,000 kcal TFH")}
                                </td>
                                <td data-native-key="report-9-4749">{ui.text("report-9-4750", "Burners")}</td>
                                <td data-native-key="report-9-4751">{ui.text("report-9-4752", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4753", "w")}
                                  data-native-key="report-9-4753"
                                >
                                  {ui.text("report-9-4754", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-4755">{ui.text("report-9-4756", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-4757", "r num")}
                                  data-native-key="report-9-4757"
                                >
                                  {ui.text("report-9-4758", "₹4,49,389.80")}
                                </td>
                                <td
                                  className={ui.className("report-9-4759", "r num")}
                                  data-native-key="report-9-4759"
                                >
                                  {ui.text("report-9-4760", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4761", "r num")}
                                  data-native-key="report-9-4761"
                                >
                                  {ui.text("report-9-4762", "₹5,30,279.96")}
                                </td>
                                <td
                                  className={ui.className("report-9-4763", "r num")}
                                  data-native-key="report-9-4763"
                                >
                                  {ui.text("report-9-4764", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-4765", "w")}
                                  data-native-key="report-9-4765"
                                >
                                  {ui.text("report-9-4766", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-4767">
                                  {ui.text("report-9-4768", "25-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4769">
                                  <span
                                    className={ui.className("report-9-4770", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4770"
                                  >
                                    {ui.text("report-9-4771", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4772", "r num")}
                                  data-native-key="report-9-4772"
                                >
                                  {ui.text("report-9-4773", "9.1%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4774", "r num")}
                                  data-native-key="report-9-4774"
                                >
                                  {ui.text("report-9-4775", "₹37,389.80")}
                                </td>
                                <td data-native-key="report-9-4776">
                                  {ui.text("report-9-4777", "04-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4778") && (
                              <tr
                                data-native-key="report-9-4778"
                                onClick={(event) => ui.activate("report-9-4778", event)}
                              >
                                <td
                                  className={ui.className("report-9-4779", "stk")}
                                  data-native-key="report-9-4779"
                                >
                                  {ui.text("report-9-4780", "IT-0121")}
                                </td>
                                <td
                                  className={ui.className("report-9-4781", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4781"
                                >
                                  {ui.text(
                                    "report-9-4782",
                                    "Burner Regulation 50MM up to 300 kg/hr with OPSO",
                                  )}
                                </td>
                                <td data-native-key="report-9-4783">
                                  {ui.text("report-9-4784", "Gas trains & controls")}
                                </td>
                                <td data-native-key="report-9-4785">{ui.text("report-9-4786", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4787", "w")}
                                  data-native-key="report-9-4787"
                                >
                                  {ui.text("report-9-4788", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-4789">{ui.text("report-9-4790", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-4791", "r num")}
                                  data-native-key="report-9-4791"
                                >
                                  {ui.text("report-9-4792", "₹86,500.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4793", "r num")}
                                  data-native-key="report-9-4793"
                                >
                                  {ui.text("report-9-4794", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4795", "r num")}
                                  data-native-key="report-9-4795"
                                >
                                  {ui.text("report-9-4796", "₹1,02,070.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4797", "r num")}
                                  data-native-key="report-9-4797"
                                >
                                  {ui.text("report-9-4798", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-4799", "w")}
                                  data-native-key="report-9-4799"
                                >
                                  {ui.text("report-9-4800", "45 days")}
                                </td>
                                <td data-native-key="report-9-4801">
                                  {ui.text("report-9-4802", "26-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-4803">
                                  <span
                                    className={ui.className("report-9-4804", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4804"
                                  >
                                    {ui.text("report-9-4805", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4806", "r num")}
                                  data-native-key="report-9-4806"
                                >
                                  {ui.text("report-9-4807", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4808", "r num")}
                                  data-native-key="report-9-4808"
                                >
                                  {ui.text("report-9-4809", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4810">
                                  {ui.text("report-9-4811", "02-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4812") && (
                              <tr
                                data-native-key="report-9-4812"
                                onClick={(event) => ui.activate("report-9-4812", event)}
                              >
                                <td
                                  className={ui.className("report-9-4813", "stk")}
                                  data-native-key="report-9-4813"
                                >
                                  {ui.text("report-9-4814", "IT-0121")}
                                </td>
                                <td
                                  className={ui.className("report-9-4815", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4815"
                                >
                                  {ui.text(
                                    "report-9-4816",
                                    "Burner Regulation 50MM up to 300 kg/hr with OPSO",
                                  )}
                                </td>
                                <td data-native-key="report-9-4817">
                                  {ui.text("report-9-4818", "Gas trains & controls")}
                                </td>
                                <td data-native-key="report-9-4819">{ui.text("report-9-4820", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4821", "w")}
                                  data-native-key="report-9-4821"
                                >
                                  {ui.text("report-9-4822", "Burner OEM – TBR")}
                                </td>
                                <td data-native-key="report-9-4823">{ui.text("report-9-4824", "Pune")}</td>
                                <td
                                  className={ui.className("report-9-4825", "r num")}
                                  data-native-key="report-9-4825"
                                >
                                  {ui.text("report-9-4826", "₹89,170.98")}
                                </td>
                                <td
                                  className={ui.className("report-9-4827", "r num")}
                                  data-native-key="report-9-4827"
                                >
                                  {ui.text("report-9-4828", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4829", "r num")}
                                  data-native-key="report-9-4829"
                                >
                                  {ui.text("report-9-4830", "₹1,05,221.76")}
                                </td>
                                <td
                                  className={ui.className("report-9-4831", "r num")}
                                  data-native-key="report-9-4831"
                                >
                                  {ui.text("report-9-4832", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-4833", "w")}
                                  data-native-key="report-9-4833"
                                >
                                  {ui.text("report-9-4834", "Advance")}
                                </td>
                                <td data-native-key="report-9-4835">
                                  {ui.text("report-9-4836", "20-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4837">
                                  <span
                                    className={ui.className("report-9-4838", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4838"
                                  >
                                    {ui.text("report-9-4839", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4840", "r num")}
                                  data-native-key="report-9-4840"
                                >
                                  {ui.text("report-9-4841", "3.1%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4842", "r num")}
                                  data-native-key="report-9-4842"
                                >
                                  {ui.text("report-9-4843", "₹2,670.98")}
                                </td>
                                <td data-native-key="report-9-4844">
                                  {ui.text("report-9-4845", "13-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4846") && (
                              <tr
                                data-native-key="report-9-4846"
                                onClick={(event) => ui.activate("report-9-4846", event)}
                              >
                                <td
                                  className={ui.className("report-9-4847", "stk")}
                                  data-native-key="report-9-4847"
                                >
                                  {ui.text("report-9-4848", "IT-0122")}
                                </td>
                                <td
                                  className={ui.className("report-9-4849", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4849"
                                >
                                  {ui.text("report-9-4850", "Multiblock Solenoid Valve MB-DLE 412")}
                                </td>
                                <td data-native-key="report-9-4851">
                                  {ui.text("report-9-4852", "Gas trains & controls")}
                                </td>
                                <td data-native-key="report-9-4853">{ui.text("report-9-4854", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4855", "w")}
                                  data-native-key="report-9-4855"
                                >
                                  {ui.text("report-9-4856", "Gas-train dealer – Madas (Mumbai)")}
                                </td>
                                <td data-native-key="report-9-4857">{ui.text("report-9-4858", "Mumbai")}</td>
                                <td
                                  className={ui.className("report-9-4859", "r num")}
                                  data-native-key="report-9-4859"
                                >
                                  {ui.text("report-9-4860", "₹41,200.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4861", "r num")}
                                  data-native-key="report-9-4861"
                                >
                                  {ui.text("report-9-4862", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4863", "r num")}
                                  data-native-key="report-9-4863"
                                >
                                  {ui.text("report-9-4864", "₹48,616.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4865", "r num")}
                                  data-native-key="report-9-4865"
                                >
                                  {ui.text("report-9-4866", "3")}
                                </td>
                                <td
                                  className={ui.className("report-9-4867", "w")}
                                  data-native-key="report-9-4867"
                                >
                                  {ui.text("report-9-4868", "Advance")}
                                </td>
                                <td data-native-key="report-9-4869">
                                  {ui.text("report-9-4870", "06-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4871">
                                  <span
                                    className={ui.className("report-9-4872", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4872"
                                  >
                                    {ui.text("report-9-4873", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4874", "r num")}
                                  data-native-key="report-9-4874"
                                >
                                  {ui.text("report-9-4875", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4876", "r num")}
                                  data-native-key="report-9-4876"
                                >
                                  {ui.text("report-9-4877", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4878">
                                  {ui.text("report-9-4879", "05-Sep-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4880") && (
                              <tr
                                data-native-key="report-9-4880"
                                onClick={(event) => ui.activate("report-9-4880", event)}
                              >
                                <td
                                  className={ui.className("report-9-4881", "stk")}
                                  data-native-key="report-9-4881"
                                >
                                  {ui.text("report-9-4882", "IT-0122")}
                                </td>
                                <td
                                  className={ui.className("report-9-4883", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4883"
                                >
                                  {ui.text("report-9-4884", "Multiblock Solenoid Valve MB-DLE 412")}
                                </td>
                                <td data-native-key="report-9-4885">
                                  {ui.text("report-9-4886", "Gas trains & controls")}
                                </td>
                                <td data-native-key="report-9-4887">{ui.text("report-9-4888", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4889", "w")}
                                  data-native-key="report-9-4889"
                                >
                                  {ui.text(
                                    "report-9-4890",
                                    "Valves & instrumentation stockist (Secunderabad)",
                                  )}
                                </td>
                                <td data-native-key="report-9-4891">
                                  {ui.text("report-9-4892", "Secunderabad")}
                                </td>
                                <td
                                  className={ui.className("report-9-4893", "r num")}
                                  data-native-key="report-9-4893"
                                >
                                  {ui.text("report-9-4894", "₹47,405.22")}
                                </td>
                                <td
                                  className={ui.className("report-9-4895", "r num")}
                                  data-native-key="report-9-4895"
                                >
                                  {ui.text("report-9-4896", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4897", "r num")}
                                  data-native-key="report-9-4897"
                                >
                                  {ui.text("report-9-4898", "₹55,938.16")}
                                </td>
                                <td
                                  className={ui.className("report-9-4899", "r num")}
                                  data-native-key="report-9-4899"
                                >
                                  {ui.text("report-9-4900", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-4901", "w")}
                                  data-native-key="report-9-4901"
                                >
                                  {ui.text("report-9-4902", "30 days")}
                                </td>
                                <td data-native-key="report-9-4903">
                                  {ui.text("report-9-4904", "01-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-4905">
                                  <span
                                    className={ui.className("report-9-4906", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4906"
                                  >
                                    {ui.text("report-9-4907", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4908", "r num")}
                                  data-native-key="report-9-4908"
                                >
                                  {ui.text("report-9-4909", "15.1%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4910", "r num")}
                                  data-native-key="report-9-4910"
                                >
                                  {ui.text("report-9-4911", "₹6,205.22")}
                                </td>
                                <td data-native-key="report-9-4912">
                                  {ui.text("report-9-4913", "05-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4914") && (
                              <tr
                                data-native-key="report-9-4914"
                                onClick={(event) => ui.activate("report-9-4914", event)}
                              >
                                <td
                                  className={ui.className("report-9-4915", "stk")}
                                  data-native-key="report-9-4915"
                                >
                                  {ui.text("report-9-4916", "IT-0123")}
                                </td>
                                <td
                                  className={ui.className("report-9-4917", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4917"
                                >
                                  {ui.text("report-9-4918", "1.1 kV XLPE armoured control cable 4×4 sqmm")}
                                </td>
                                <td data-native-key="report-9-4919">
                                  {ui.text("report-9-4920", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-9-4921">{ui.text("report-9-4922", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-4923", "w")}
                                  data-native-key="report-9-4923"
                                >
                                  {ui.text("report-9-4924", "Electrical contractor (Kukatpally)")}
                                </td>
                                <td data-native-key="report-9-4925">
                                  {ui.text("report-9-4926", "Kukatpally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4927", "r num")}
                                  data-native-key="report-9-4927"
                                >
                                  {ui.text("report-9-4928", "₹312.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4929", "r num")}
                                  data-native-key="report-9-4929"
                                >
                                  {ui.text("report-9-4930", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4931", "r num")}
                                  data-native-key="report-9-4931"
                                >
                                  {ui.text("report-9-4932", "₹368.16")}
                                </td>
                                <td
                                  className={ui.className("report-9-4933", "r num")}
                                  data-native-key="report-9-4933"
                                >
                                  {ui.text("report-9-4934", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-4935", "w")}
                                  data-native-key="report-9-4935"
                                >
                                  {ui.text("report-9-4936", "30 days")}
                                </td>
                                <td data-native-key="report-9-4937">
                                  {ui.text("report-9-4938", "21-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4939">
                                  <span
                                    className={ui.className("report-9-4940", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-4940"
                                  >
                                    {ui.text("report-9-4941", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4942", "r num")}
                                  data-native-key="report-9-4942"
                                >
                                  {ui.text("report-9-4943", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4944", "r num")}
                                  data-native-key="report-9-4944"
                                >
                                  {ui.text("report-9-4945", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-4946">
                                  {ui.text("report-9-4947", "27-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4948") && (
                              <tr
                                data-native-key="report-9-4948"
                                onClick={(event) => ui.activate("report-9-4948", event)}
                              >
                                <td
                                  className={ui.className("report-9-4949", "stk")}
                                  data-native-key="report-9-4949"
                                >
                                  {ui.text("report-9-4950", "IT-0123")}
                                </td>
                                <td
                                  className={ui.className("report-9-4951", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4951"
                                >
                                  {ui.text("report-9-4952", "1.1 kV XLPE armoured control cable 4×4 sqmm")}
                                </td>
                                <td data-native-key="report-9-4953">
                                  {ui.text("report-9-4954", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-9-4955">{ui.text("report-9-4956", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-4957", "w")}
                                  data-native-key="report-9-4957"
                                >
                                  {ui.text("report-9-4958", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-4959">
                                  {ui.text("report-9-4960", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4961", "r num")}
                                  data-native-key="report-9-4961"
                                >
                                  {ui.text("report-9-4962", "₹352.06")}
                                </td>
                                <td
                                  className={ui.className("report-9-4963", "r num")}
                                  data-native-key="report-9-4963"
                                >
                                  {ui.text("report-9-4964", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4965", "r num")}
                                  data-native-key="report-9-4965"
                                >
                                  {ui.text("report-9-4966", "₹415.43")}
                                </td>
                                <td
                                  className={ui.className("report-9-4967", "r num")}
                                  data-native-key="report-9-4967"
                                >
                                  {ui.text("report-9-4968", "21")}
                                </td>
                                <td
                                  className={ui.className("report-9-4969", "w")}
                                  data-native-key="report-9-4969"
                                >
                                  {ui.text("report-9-4970", "30 days")}
                                </td>
                                <td data-native-key="report-9-4971">
                                  {ui.text("report-9-4972", "31-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-4973">
                                  <span
                                    className={ui.className("report-9-4974", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-4974"
                                  >
                                    {ui.text("report-9-4975", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-4976", "r num")}
                                  data-native-key="report-9-4976"
                                >
                                  {ui.text("report-9-4977", "12.8%")}
                                </td>
                                <td
                                  className={ui.className("report-9-4978", "r num")}
                                  data-native-key="report-9-4978"
                                >
                                  {ui.text("report-9-4979", "₹40.06")}
                                </td>
                                <td data-native-key="report-9-4980">
                                  {ui.text("report-9-4981", "22-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-4982") && (
                              <tr
                                data-native-key="report-9-4982"
                                onClick={(event) => ui.activate("report-9-4982", event)}
                              >
                                <td
                                  className={ui.className("report-9-4983", "stk")}
                                  data-native-key="report-9-4983"
                                >
                                  {ui.text("report-9-4984", "IT-0124")}
                                </td>
                                <td
                                  className={ui.className("report-9-4985", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-4985"
                                >
                                  {ui.text("report-9-4986", "Flameproof Weatherproof Single Light")}
                                </td>
                                <td data-native-key="report-9-4987">
                                  {ui.text("report-9-4988", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-9-4989">{ui.text("report-9-4990", "No.")}</td>
                                <td
                                  className={ui.className("report-9-4991", "w")}
                                  data-native-key="report-9-4991"
                                >
                                  {ui.text("report-9-4992", "Electrical contractor (Kukatpally)")}
                                </td>
                                <td data-native-key="report-9-4993">
                                  {ui.text("report-9-4994", "Kukatpally")}
                                </td>
                                <td
                                  className={ui.className("report-9-4995", "r num")}
                                  data-native-key="report-9-4995"
                                >
                                  {ui.text("report-9-4996", "₹4,850.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-4997", "r num")}
                                  data-native-key="report-9-4997"
                                >
                                  {ui.text("report-9-4998", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-4999", "r num")}
                                  data-native-key="report-9-4999"
                                >
                                  {ui.text("report-9-5000", "₹5,723.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5001", "r num")}
                                  data-native-key="report-9-5001"
                                >
                                  {ui.text("report-9-5002", "7")}
                                </td>
                                <td
                                  className={ui.className("report-9-5003", "w")}
                                  data-native-key="report-9-5003"
                                >
                                  {ui.text("report-9-5004", "30 days")}
                                </td>
                                <td data-native-key="report-9-5005">
                                  {ui.text("report-9-5006", "02-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-5007">
                                  <span
                                    className={ui.className("report-9-5008", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-5008"
                                  >
                                    {ui.text("report-9-5009", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5010", "r num")}
                                  data-native-key="report-9-5010"
                                >
                                  {ui.text("report-9-5011", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5012", "r num")}
                                  data-native-key="report-9-5012"
                                >
                                  {ui.text("report-9-5013", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-5014">
                                  {ui.text("report-9-5015", "22-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5016") && (
                              <tr
                                data-native-key="report-9-5016"
                                onClick={(event) => ui.activate("report-9-5016", event)}
                              >
                                <td
                                  className={ui.className("report-9-5017", "stk")}
                                  data-native-key="report-9-5017"
                                >
                                  {ui.text("report-9-5018", "IT-0124")}
                                </td>
                                <td
                                  className={ui.className("report-9-5019", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5019"
                                >
                                  {ui.text("report-9-5020", "Flameproof Weatherproof Single Light")}
                                </td>
                                <td data-native-key="report-9-5021">
                                  {ui.text("report-9-5022", "Electrical & cables")}
                                </td>
                                <td data-native-key="report-9-5023">{ui.text("report-9-5024", "No.")}</td>
                                <td
                                  className={ui.className("report-9-5025", "w")}
                                  data-native-key="report-9-5025"
                                >
                                  {ui.text("report-9-5026", "Fire safety dealer (Ameerpet)")}
                                </td>
                                <td data-native-key="report-9-5027">
                                  {ui.text("report-9-5028", "Ameerpet")}
                                </td>
                                <td
                                  className={ui.className("report-9-5029", "r num")}
                                  data-native-key="report-9-5029"
                                >
                                  {ui.text("report-9-5030", "₹4,978.62")}
                                </td>
                                <td
                                  className={ui.className("report-9-5031", "r num")}
                                  data-native-key="report-9-5031"
                                >
                                  {ui.text("report-9-5032", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5033", "r num")}
                                  data-native-key="report-9-5033"
                                >
                                  {ui.text("report-9-5034", "₹5,874.77")}
                                </td>
                                <td
                                  className={ui.className("report-9-5035", "r num")}
                                  data-native-key="report-9-5035"
                                >
                                  {ui.text("report-9-5036", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-5037", "w")}
                                  data-native-key="report-9-5037"
                                >
                                  {ui.text("report-9-5038", "30 days")}
                                </td>
                                <td data-native-key="report-9-5039">
                                  {ui.text("report-9-5040", "05-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-5041">
                                  <span
                                    className={ui.className("report-9-5042", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5042"
                                  >
                                    {ui.text("report-9-5043", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5044", "r num")}
                                  data-native-key="report-9-5044"
                                >
                                  {ui.text("report-9-5045", "2.6%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5046", "r num")}
                                  data-native-key="report-9-5046"
                                >
                                  {ui.text("report-9-5047", "₹128.62")}
                                </td>
                                <td data-native-key="report-9-5048">
                                  {ui.text("report-9-5049", "09-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5050") && (
                              <tr
                                data-native-key="report-9-5050"
                                onClick={(event) => ui.activate("report-9-5050", event)}
                              >
                                <td
                                  className={ui.className("report-9-5051", "stk")}
                                  data-native-key="report-9-5051"
                                >
                                  {ui.text("report-9-5052", "IT-0125")}
                                </td>
                                <td
                                  className={ui.className("report-9-5053", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5053"
                                >
                                  {ui.text("report-9-5054", "150 sqm LPG shed, plinth and bund (civil)")}
                                </td>
                                <td data-native-key="report-9-5055">
                                  {ui.text("report-9-5056", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-9-5057">{ui.text("report-9-5058", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5059", "w")}
                                  data-native-key="report-9-5059"
                                >
                                  {ui.text("report-9-5060", "Civil & shed contractor")}
                                </td>
                                <td data-native-key="report-9-5061">
                                  {ui.text("report-9-5062", "L B Nagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-5063", "r num")}
                                  data-native-key="report-9-5063"
                                >
                                  {ui.text("report-9-5064", "₹13,50,000.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5065", "r num")}
                                  data-native-key="report-9-5065"
                                >
                                  {ui.text("report-9-5066", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5067", "r num")}
                                  data-native-key="report-9-5067"
                                >
                                  {ui.text("report-9-5068", "₹15,93,000.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5069", "r num")}
                                  data-native-key="report-9-5069"
                                >
                                  {ui.text("report-9-5070", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-5071", "w")}
                                  data-native-key="report-9-5071"
                                >
                                  {ui.text("report-9-5072", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-5073">
                                  {ui.text("report-9-5074", "13-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-5075">
                                  <span
                                    className={ui.className("report-9-5076", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-5076"
                                  >
                                    {ui.text("report-9-5077", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5078", "r num")}
                                  data-native-key="report-9-5078"
                                >
                                  {ui.text("report-9-5079", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5080", "r num")}
                                  data-native-key="report-9-5080"
                                >
                                  {ui.text("report-9-5081", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-5082">
                                  {ui.text("report-9-5083", "03-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5084") && (
                              <tr
                                data-native-key="report-9-5084"
                                onClick={(event) => ui.activate("report-9-5084", event)}
                              >
                                <td
                                  className={ui.className("report-9-5085", "stk")}
                                  data-native-key="report-9-5085"
                                >
                                  {ui.text("report-9-5086", "IT-0125")}
                                </td>
                                <td
                                  className={ui.className("report-9-5087", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5087"
                                >
                                  {ui.text("report-9-5088", "150 sqm LPG shed, plinth and bund (civil)")}
                                </td>
                                <td data-native-key="report-9-5089">
                                  {ui.text("report-9-5090", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-9-5091">{ui.text("report-9-5092", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5093", "w")}
                                  data-native-key="report-9-5093"
                                >
                                  {ui.text("report-9-5094", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-5095">
                                  {ui.text("report-9-5096", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-5097", "r num")}
                                  data-native-key="report-9-5097"
                                >
                                  {ui.text("report-9-5098", "₹15,46,631.11")}
                                </td>
                                <td
                                  className={ui.className("report-9-5099", "r num")}
                                  data-native-key="report-9-5099"
                                >
                                  {ui.text("report-9-5100", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5101", "r num")}
                                  data-native-key="report-9-5101"
                                >
                                  {ui.text("report-9-5102", "₹18,25,024.71")}
                                </td>
                                <td
                                  className={ui.className("report-9-5103", "r num")}
                                  data-native-key="report-9-5103"
                                >
                                  {ui.text("report-9-5104", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-5105", "w")}
                                  data-native-key="report-9-5105"
                                >
                                  {ui.text("report-9-5106", "30 days")}
                                </td>
                                <td data-native-key="report-9-5107">
                                  {ui.text("report-9-5108", "11-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-5109">
                                  <span
                                    className={ui.className("report-9-5110", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5110"
                                  >
                                    {ui.text("report-9-5111", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5112", "r num")}
                                  data-native-key="report-9-5112"
                                >
                                  {ui.text("report-9-5113", "14.6%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5114", "r num")}
                                  data-native-key="report-9-5114"
                                >
                                  {ui.text("report-9-5115", "₹1,96,631.11")}
                                </td>
                                <td data-native-key="report-9-5116">
                                  {ui.text("report-9-5117", "09-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5118") && (
                              <tr
                                data-native-key="report-9-5118"
                                onClick={(event) => ui.activate("report-9-5118", event)}
                              >
                                <td
                                  className={ui.className("report-9-5119", "stk")}
                                  data-native-key="report-9-5119"
                                >
                                  {ui.text("report-9-5120", "IT-0126")}
                                </td>
                                <td
                                  className={ui.className("report-9-5121", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5121"
                                >
                                  {ui.text(
                                    "report-9-5122",
                                    "Supply and fabrication of 100 MM MS pipes incl. erection",
                                  )}
                                </td>
                                <td data-native-key="report-9-5123">
                                  {ui.text("report-9-5124", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-9-5125">{ui.text("report-9-5126", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-5127", "w")}
                                  data-native-key="report-9-5127"
                                >
                                  {ui.text("report-9-5128", "Civil & shed contractor")}
                                </td>
                                <td data-native-key="report-9-5129">
                                  {ui.text("report-9-5130", "L B Nagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-5131", "r num")}
                                  data-native-key="report-9-5131"
                                >
                                  {ui.text("report-9-5132", "₹1,480.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5133", "r num")}
                                  data-native-key="report-9-5133"
                                >
                                  {ui.text("report-9-5134", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5135", "r num")}
                                  data-native-key="report-9-5135"
                                >
                                  {ui.text("report-9-5136", "₹1,746.40")}
                                </td>
                                <td
                                  className={ui.className("report-9-5137", "r num")}
                                  data-native-key="report-9-5137"
                                >
                                  {ui.text("report-9-5138", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-5139", "w")}
                                  data-native-key="report-9-5139"
                                >
                                  {ui.text("report-9-5140", "45 days")}
                                </td>
                                <td data-native-key="report-9-5141">
                                  {ui.text("report-9-5142", "20-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-5143">
                                  <span
                                    className={ui.className("report-9-5144", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-5144"
                                  >
                                    {ui.text("report-9-5145", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5146", "r num")}
                                  data-native-key="report-9-5146"
                                >
                                  {ui.text("report-9-5147", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5148", "r num")}
                                  data-native-key="report-9-5148"
                                >
                                  {ui.text("report-9-5149", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-5150">
                                  {ui.text("report-9-5151", "24-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5152") && (
                              <tr
                                data-native-key="report-9-5152"
                                onClick={(event) => ui.activate("report-9-5152", event)}
                              >
                                <td
                                  className={ui.className("report-9-5153", "stk")}
                                  data-native-key="report-9-5153"
                                >
                                  {ui.text("report-9-5154", "IT-0126")}
                                </td>
                                <td
                                  className={ui.className("report-9-5155", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5155"
                                >
                                  {ui.text(
                                    "report-9-5156",
                                    "Supply and fabrication of 100 MM MS pipes incl. erection",
                                  )}
                                </td>
                                <td data-native-key="report-9-5157">
                                  {ui.text("report-9-5158", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-9-5159">{ui.text("report-9-5160", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-5161", "w")}
                                  data-native-key="report-9-5161"
                                >
                                  {ui.text("report-9-5162", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-5163">
                                  {ui.text("report-9-5164", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-5165", "r num")}
                                  data-native-key="report-9-5165"
                                >
                                  {ui.text("report-9-5166", "₹1,607.27")}
                                </td>
                                <td
                                  className={ui.className("report-9-5167", "r num")}
                                  data-native-key="report-9-5167"
                                >
                                  {ui.text("report-9-5168", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5169", "r num")}
                                  data-native-key="report-9-5169"
                                >
                                  {ui.text("report-9-5170", "₹1,896.58")}
                                </td>
                                <td
                                  className={ui.className("report-9-5171", "r num")}
                                  data-native-key="report-9-5171"
                                >
                                  {ui.text("report-9-5172", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-5173", "w")}
                                  data-native-key="report-9-5173"
                                >
                                  {ui.text("report-9-5174", "30 days")}
                                </td>
                                <td data-native-key="report-9-5175">
                                  {ui.text("report-9-5176", "09-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-5177">
                                  <span
                                    className={ui.className("report-9-5178", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5178"
                                  >
                                    {ui.text("report-9-5179", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5180", "r num")}
                                  data-native-key="report-9-5180"
                                >
                                  {ui.text("report-9-5181", "8.6%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5182", "r num")}
                                  data-native-key="report-9-5182"
                                >
                                  {ui.text("report-9-5183", "₹127.27")}
                                </td>
                                <td data-native-key="report-9-5184">
                                  {ui.text("report-9-5185", "03-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5186") && (
                              <tr
                                data-native-key="report-9-5186"
                                onClick={(event) => ui.activate("report-9-5186", event)}
                              >
                                <td
                                  className={ui.className("report-9-5187", "stk")}
                                  data-native-key="report-9-5187"
                                >
                                  {ui.text("report-9-5188", "IT-0126")}
                                </td>
                                <td
                                  className={ui.className("report-9-5189", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5189"
                                >
                                  {ui.text(
                                    "report-9-5190",
                                    "Supply and fabrication of 100 MM MS pipes incl. erection",
                                  )}
                                </td>
                                <td data-native-key="report-9-5191">
                                  {ui.text("report-9-5192", "Civil & fabrication")}
                                </td>
                                <td data-native-key="report-9-5193">{ui.text("report-9-5194", "Metre")}</td>
                                <td
                                  className={ui.className("report-9-5195", "w")}
                                  data-native-key="report-9-5195"
                                >
                                  {ui.text("report-9-5196", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-5197">
                                  {ui.text("report-9-5198", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-5199", "r num")}
                                  data-native-key="report-9-5199"
                                >
                                  {ui.text("report-9-5200", "₹1,670.40")}
                                </td>
                                <td
                                  className={ui.className("report-9-5201", "r num")}
                                  data-native-key="report-9-5201"
                                >
                                  {ui.text("report-9-5202", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5203", "r num")}
                                  data-native-key="report-9-5203"
                                >
                                  {ui.text("report-9-5204", "₹1,971.07")}
                                </td>
                                <td
                                  className={ui.className("report-9-5205", "r num")}
                                  data-native-key="report-9-5205"
                                >
                                  {ui.text("report-9-5206", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-5207", "w")}
                                  data-native-key="report-9-5207"
                                >
                                  {ui.text("report-9-5208", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-5209">
                                  {ui.text("report-9-5210", "15-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-5211">
                                  <span
                                    className={ui.className("report-9-5212", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5212"
                                  >
                                    {ui.text("report-9-5213", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5214", "r num")}
                                  data-native-key="report-9-5214"
                                >
                                  {ui.text("report-9-5215", "12.9%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5216", "r num")}
                                  data-native-key="report-9-5216"
                                >
                                  {ui.text("report-9-5217", "₹190.40")}
                                </td>
                                <td data-native-key="report-9-5218">
                                  {ui.text("report-9-5219", "07-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5220") && (
                              <tr
                                data-native-key="report-9-5220"
                                onClick={(event) => ui.activate("report-9-5220", event)}
                              >
                                <td
                                  className={ui.className("report-9-5221", "stk")}
                                  data-native-key="report-9-5221"
                                >
                                  {ui.text("report-9-5222", "IT-0127")}
                                </td>
                                <td
                                  className={ui.className("report-9-5223", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5223"
                                >
                                  {ui.text("report-9-5224", "Installation, pressure testing & commissioning")}
                                </td>
                                <td data-native-key="report-9-5225">
                                  {ui.text("report-9-5226", "Services & labour")}
                                </td>
                                <td data-native-key="report-9-5227">{ui.text("report-9-5228", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5229", "w")}
                                  data-native-key="report-9-5229"
                                >
                                  {ui.text("report-9-5230", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-5231">
                                  {ui.text("report-9-5232", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-5233", "r num")}
                                  data-native-key="report-9-5233"
                                >
                                  {ui.text("report-9-5234", "₹65,000.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5235", "r num")}
                                  data-native-key="report-9-5235"
                                >
                                  {ui.text("report-9-5236", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5237", "r num")}
                                  data-native-key="report-9-5237"
                                >
                                  {ui.text("report-9-5238", "₹76,700.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5239", "r num")}
                                  data-native-key="report-9-5239"
                                >
                                  {ui.text("report-9-5240", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-5241", "w")}
                                  data-native-key="report-9-5241"
                                >
                                  {ui.text("report-9-5242", "45 days")}
                                </td>
                                <td data-native-key="report-9-5243">
                                  {ui.text("report-9-5244", "25-Feb-2027")}
                                </td>
                                <td data-native-key="report-9-5245">
                                  <span
                                    className={ui.className("report-9-5246", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-5246"
                                  >
                                    {ui.text("report-9-5247", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5248", "r num")}
                                  data-native-key="report-9-5248"
                                >
                                  {ui.text("report-9-5249", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5250", "r num")}
                                  data-native-key="report-9-5250"
                                >
                                  {ui.text("report-9-5251", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-5252">
                                  {ui.text("report-9-5253", "15-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5254") && (
                              <tr
                                data-native-key="report-9-5254"
                                onClick={(event) => ui.activate("report-9-5254", event)}
                              >
                                <td
                                  className={ui.className("report-9-5255", "stk")}
                                  data-native-key="report-9-5255"
                                >
                                  {ui.text("report-9-5256", "IT-0127")}
                                </td>
                                <td
                                  className={ui.className("report-9-5257", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5257"
                                >
                                  {ui.text("report-9-5258", "Installation, pressure testing & commissioning")}
                                </td>
                                <td data-native-key="report-9-5259">
                                  {ui.text("report-9-5260", "Services & labour")}
                                </td>
                                <td data-native-key="report-9-5261">{ui.text("report-9-5262", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5263", "w")}
                                  data-native-key="report-9-5263"
                                >
                                  {ui.text("report-9-5264", "Civil & shed contractor")}
                                </td>
                                <td data-native-key="report-9-5265">
                                  {ui.text("report-9-5266", "L B Nagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-5267", "r num")}
                                  data-native-key="report-9-5267"
                                >
                                  {ui.text("report-9-5268", "₹74,303.29")}
                                </td>
                                <td
                                  className={ui.className("report-9-5269", "r num")}
                                  data-native-key="report-9-5269"
                                >
                                  {ui.text("report-9-5270", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5271", "r num")}
                                  data-native-key="report-9-5271"
                                >
                                  {ui.text("report-9-5272", "₹87,677.88")}
                                </td>
                                <td
                                  className={ui.className("report-9-5273", "r num")}
                                  data-native-key="report-9-5273"
                                >
                                  {ui.text("report-9-5274", "30")}
                                </td>
                                <td
                                  className={ui.className("report-9-5275", "w")}
                                  data-native-key="report-9-5275"
                                >
                                  {ui.text("report-9-5276", "50% advance, 50% on delivery")}
                                </td>
                                <td data-native-key="report-9-5277">
                                  {ui.text("report-9-5278", "02-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-5279">
                                  <span
                                    className={ui.className("report-9-5280", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5280"
                                  >
                                    {ui.text("report-9-5281", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5282", "r num")}
                                  data-native-key="report-9-5282"
                                >
                                  {ui.text("report-9-5283", "14.3%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5284", "r num")}
                                  data-native-key="report-9-5284"
                                >
                                  {ui.text("report-9-5285", "₹9,303.29")}
                                </td>
                                <td data-native-key="report-9-5286">
                                  {ui.text("report-9-5287", "13-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5288") && (
                              <tr
                                data-native-key="report-9-5288"
                                onClick={(event) => ui.activate("report-9-5288", event)}
                              >
                                <td
                                  className={ui.className("report-9-5289", "stk")}
                                  data-native-key="report-9-5289"
                                >
                                  {ui.text("report-9-5290", "IT-0128")}
                                </td>
                                <td
                                  className={ui.className("report-9-5291", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5291"
                                >
                                  {ui.text("report-9-5292", "Nitrogen testing")}
                                </td>
                                <td data-native-key="report-9-5293">
                                  {ui.text("report-9-5294", "Services & labour")}
                                </td>
                                <td data-native-key="report-9-5295">{ui.text("report-9-5296", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5297", "w")}
                                  data-native-key="report-9-5297"
                                >
                                  {ui.text("report-9-5298", "Manifold fabricator (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-5299">
                                  {ui.text("report-9-5300", "Jeedimetla")}
                                </td>
                                <td
                                  className={ui.className("report-9-5301", "r num")}
                                  data-native-key="report-9-5301"
                                >
                                  {ui.text("report-9-5302", "₹12,500.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5303", "r num")}
                                  data-native-key="report-9-5303"
                                >
                                  {ui.text("report-9-5304", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5305", "r num")}
                                  data-native-key="report-9-5305"
                                >
                                  {ui.text("report-9-5306", "₹14,750.00")}
                                </td>
                                <td
                                  className={ui.className("report-9-5307", "r num")}
                                  data-native-key="report-9-5307"
                                >
                                  {ui.text("report-9-5308", "10")}
                                </td>
                                <td
                                  className={ui.className("report-9-5309", "w")}
                                  data-native-key="report-9-5309"
                                >
                                  {ui.text("report-9-5310", "30 days")}
                                </td>
                                <td data-native-key="report-9-5311">
                                  {ui.text("report-9-5312", "29-Dec-2026")}
                                </td>
                                <td data-native-key="report-9-5313">
                                  <span
                                    className={ui.className("report-9-5314", "rv-pill")}
                                    style={{ background: "#E3F1E7", color: "#1B5E3F" }}
                                    data-native-key="report-9-5314"
                                  >
                                    {ui.text("report-9-5315", "L1")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5316", "r num")}
                                  data-native-key="report-9-5316"
                                >
                                  {ui.text("report-9-5317", "0.0%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5318", "r num")}
                                  data-native-key="report-9-5318"
                                >
                                  {ui.text("report-9-5319", "₹0.00")}
                                </td>
                                <td data-native-key="report-9-5320">
                                  {ui.text("report-9-5321", "13-Nov-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5322") && (
                              <tr
                                data-native-key="report-9-5322"
                                onClick={(event) => ui.activate("report-9-5322", event)}
                              >
                                <td
                                  className={ui.className("report-9-5323", "stk")}
                                  data-native-key="report-9-5323"
                                >
                                  {ui.text("report-9-5324", "IT-0128")}
                                </td>
                                <td
                                  className={ui.className("report-9-5325", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5325"
                                >
                                  {ui.text("report-9-5326", "Nitrogen testing")}
                                </td>
                                <td data-native-key="report-9-5327">
                                  {ui.text("report-9-5328", "Services & labour")}
                                </td>
                                <td data-native-key="report-9-5329">{ui.text("report-9-5330", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5331", "w")}
                                  data-native-key="report-9-5331"
                                >
                                  {ui.text("report-9-5332", "Civil & shed contractor")}
                                </td>
                                <td data-native-key="report-9-5333">
                                  {ui.text("report-9-5334", "L B Nagar")}
                                </td>
                                <td
                                  className={ui.className("report-9-5335", "r num")}
                                  data-native-key="report-9-5335"
                                >
                                  {ui.text("report-9-5336", "₹13,453.90")}
                                </td>
                                <td
                                  className={ui.className("report-9-5337", "r num")}
                                  data-native-key="report-9-5337"
                                >
                                  {ui.text("report-9-5338", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5339", "r num")}
                                  data-native-key="report-9-5339"
                                >
                                  {ui.text("report-9-5340", "₹15,875.60")}
                                </td>
                                <td
                                  className={ui.className("report-9-5341", "r num")}
                                  data-native-key="report-9-5341"
                                >
                                  {ui.text("report-9-5342", "5")}
                                </td>
                                <td
                                  className={ui.className("report-9-5343", "w")}
                                  data-native-key="report-9-5343"
                                >
                                  {ui.text("report-9-5344", "Advance")}
                                </td>
                                <td data-native-key="report-9-5345">
                                  {ui.text("report-9-5346", "11-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-5347">
                                  <span
                                    className={ui.className("report-9-5348", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5348"
                                  >
                                    {ui.text("report-9-5349", "L2")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5350", "r num")}
                                  data-native-key="report-9-5350"
                                >
                                  {ui.text("report-9-5351", "7.6%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5352", "r num")}
                                  data-native-key="report-9-5352"
                                >
                                  {ui.text("report-9-5353", "₹953.90")}
                                </td>
                                <td data-native-key="report-9-5354">
                                  {ui.text("report-9-5355", "08-Oct-2026")}
                                </td>
                              </tr>
                            )}
                            {ui.visible("report-9-5356") && (
                              <tr
                                data-native-key="report-9-5356"
                                onClick={(event) => ui.activate("report-9-5356", event)}
                              >
                                <td
                                  className={ui.className("report-9-5357", "stk")}
                                  data-native-key="report-9-5357"
                                >
                                  {ui.text("report-9-5358", "IT-0128")}
                                </td>
                                <td
                                  className={ui.className("report-9-5359", "w stk stk2")}
                                  style={{ left: "0px" }}
                                  data-native-key="report-9-5359"
                                >
                                  {ui.text("report-9-5360", "Nitrogen testing")}
                                </td>
                                <td data-native-key="report-9-5361">
                                  {ui.text("report-9-5362", "Services & labour")}
                                </td>
                                <td data-native-key="report-9-5363">{ui.text("report-9-5364", "Job")}</td>
                                <td
                                  className={ui.className("report-9-5365", "w")}
                                  data-native-key="report-9-5365"
                                >
                                  {ui.text("report-9-5366", "Pipeline & fittings dealer (Hyderabad)")}
                                </td>
                                <td data-native-key="report-9-5367">
                                  {ui.text("report-9-5368", "Cherlapally")}
                                </td>
                                <td
                                  className={ui.className("report-9-5369", "r num")}
                                  data-native-key="report-9-5369"
                                >
                                  {ui.text("report-9-5370", "₹14,172.67")}
                                </td>
                                <td
                                  className={ui.className("report-9-5371", "r num")}
                                  data-native-key="report-9-5371"
                                >
                                  {ui.text("report-9-5372", "18")}
                                </td>
                                <td
                                  className={ui.className("report-9-5373", "r num")}
                                  data-native-key="report-9-5373"
                                >
                                  {ui.text("report-9-5374", "₹16,723.75")}
                                </td>
                                <td
                                  className={ui.className("report-9-5375", "r num")}
                                  data-native-key="report-9-5375"
                                >
                                  {ui.text("report-9-5376", "14")}
                                </td>
                                <td
                                  className={ui.className("report-9-5377", "w")}
                                  data-native-key="report-9-5377"
                                >
                                  {ui.text("report-9-5378", "45 days")}
                                </td>
                                <td data-native-key="report-9-5379">
                                  {ui.text("report-9-5380", "11-Jan-2027")}
                                </td>
                                <td data-native-key="report-9-5381">
                                  <span
                                    className={ui.className("report-9-5382", "rv-pill")}
                                    style={{ background: "#E4ECF5", color: "#2F5D8A" }}
                                    data-native-key="report-9-5382"
                                  >
                                    {ui.text("report-9-5383", "L3")}
                                  </span>
                                </td>
                                <td
                                  className={ui.className("report-9-5384", "r num")}
                                  data-native-key="report-9-5384"
                                >
                                  {ui.text("report-9-5385", "13.4%")}
                                </td>
                                <td
                                  className={ui.className("report-9-5386", "r num")}
                                  data-native-key="report-9-5386"
                                >
                                  {ui.text("report-9-5387", "₹1,672.67")}
                                </td>
                                <td data-native-key="report-9-5388">
                                  {ui.text("report-9-5389", "13-Nov-2026")}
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
        {ui.text("report-9-5391", "\n")}
        <div
          className={ui.className("report-9-5392", "rc-tip")}
          hidden={true}
          data-native-key="report-9-5392"
        ></div>
      </section>
    </div>
  );
}
